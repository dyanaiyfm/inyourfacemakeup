"use server";

import { CONTACT_EMAIL } from "@/lib/site";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot — bots fill this in; humans never see it. Pretend success.
  const honeypot = String(formData.get("company") ?? "");
  if (honeypot.trim() !== "") {
    return { status: "sent" };
  }

  // Cap lengths so a bot cannot push a novel through the form.
  const field = (key: string, max: number) =>
    String(formData.get(key) ?? "")
      .trim()
      .slice(0, max);

  const name = field("name", 100);
  const email = field("email", 200);
  const subject = field("subject", 200);
  const eventDate = field("eventDate", 30);
  const message = field("message", 5000);

  if (!name || !email || !subject || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email, subject, and message.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "That email address doesn't look right — please check it.",
    };
  }

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    eventDate ? `Event date: ${eventDate}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const failure: ContactState = {
    status: "error",
    message: `Something went wrong sending your message. Please email ${CONTACT_EMAIL} directly.`,
  };

  const apiKey = process.env.RESEND_API_KEY;

  // No key means no email gets sent. Never fake success here — a silent
  // "Thank you!" loses a real enquiry with nobody the wiser.
  if (!apiKey) {
    console.error(
      `[contact] RESEND_API_KEY is not set — submission NOT delivered:\nSubject: ${subject}\n${body}`
    );
    return failure;
  }

  // Must be an address on a domain verified in Resend
  // (dyana.inurfacemakeup.com). resend.dev only delivers to the account owner.
  const from =
    process.env.CONTACT_FROM ??
    "InUrFace Makeup Website <website@dyana.inurfacemakeup.com>";

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `Website inquiry: ${subject}`,
      text: body,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return failure;
    }
    console.log(`[contact] Sent ${data?.id} — "${subject}" from ${email}`);
    return { status: "sent" };
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return failure;
  }
}
