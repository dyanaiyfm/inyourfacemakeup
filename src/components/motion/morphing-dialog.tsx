"use client";

import Image, { type ImageLoader } from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type Transition,
  type Variants,
} from "motion/react";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type DialogCtx = {
  id: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.RefObject<HTMLDivElement | null>;
};

const Ctx = createContext<DialogCtx | null>(null);

function useDialog(): DialogCtx {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error(
      "MorphingDialog components must be nested inside <MorphingDialog>"
    );
  return ctx;
}

export function MorphingDialog({
  children,
  transition,
}: {
  children: React.ReactNode;
  transition?: Transition;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  return (
    <Ctx.Provider value={{ id, open, setOpen, triggerRef }}>
      <MotionConfig
        transition={transition ?? { duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </MotionConfig>
    </Ctx.Provider>
  );
}

export function MorphingDialogTrigger({
  children,
  className,
  "aria-label": ariaLabel,
  "data-cursor": dataCursor,
}: {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
  "data-cursor"?: string;
}) {
  const { id, open, setOpen, triggerRef } = useDialog();
  return (
    <motion.div
      ref={triggerRef}
      layoutId={`dialog-${id}`}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen(true);
        }
      }}
      aria-label={ariaLabel}
      data-cursor={dataCursor}
      className={cn(
        "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink",
        className
      )}
      style={{ visibility: open ? "hidden" : "visible" }}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { open, setOpen, triggerRef } = useDialog();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [open, setOpen, triggerRef]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-ink/90"
          />
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            {children}
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function MorphingDialogContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { id } = useDialog();
  return (
    <motion.div
      layoutId={`dialog-${id}`}
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      className={cn("pointer-events-auto relative", className)}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogClose({
  children,
  className,
  variants,
}: {
  children?: React.ReactNode;
  className?: string;
  variants?: Variants;
}) {
  const { setOpen } = useDialog();
  return (
    <motion.button
      type="button"
      aria-label="Close"
      onClick={() => setOpen(false)}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      className={cn("pointer-events-auto", className)}
    >
      {children ?? <XIcon className="h-5 w-5 text-ink-soft" />}
    </motion.button>
  );
}

export function MorphingDialogImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  className,
  priority,
  loader,
  placeholder,
  blurDataURL,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
  loader?: ImageLoader;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
}) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loader={loader}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        className={cn("object-contain", className)}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      loader={loader}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      className={className}
    />
  );
}
