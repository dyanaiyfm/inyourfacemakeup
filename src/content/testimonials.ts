export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Yael Steren",
    role: "Fashion, Style & Beauty Influencer",
    quote:
      "I hired Dyana after seeing a look she did for Olivia Palermo at the VMAs. I am very particular with makeup, and Dyana exceeded my expectations. I can confidently recommend her services!",
    featured: true,
  },
  {
    name: "Tim Naylor",
    role: "Director & Cinematographer, St Marks Pictures",
    quote:
      "As one who considers makeup the best 'special effect' in my arsenal, Dyana is a true artist. Her eye, expertise, and overall professionalism helped get my talent looking their best. She's a gift to any production.",
    featured: true,
  },
  {
    name: "Toni Misthos",
    role: "Features Design Director, New York Post & Alexa",
    quote:
      "She is on top of her game and a very talented and creative person, as you can see in her work. Worked well within our budget and I would be happy to hire her again without hesitation.",
    featured: true,
  },
  {
    name: "Brad Starks",
    role: "Photographer & Producer",
    quote:
      "As the personal makeup artist to celebrities and top fashion models, Dyana creates looks that are flawless and accentuate one's natural beauty. Always one of my favorites to bring in on fashion, advertising, and personal projects.",
  },
  {
    name: "James Wolf",
    role: "Production Coordinator",
    quote:
      "She is able to achieve many, many looks — from horror and blood-effects work to highest-end glamour. I have seen her work with all skin types, complexions, races, and ages with equal aplomb. I recommend her unreservedly.",
  },
  {
    name: "Nick Karis",
    role: "Multimedia Director, QUE Productions",
    quote:
      "Dyana's ability to handle the work under pressure was flawless. Her skills as a makeup artist and hair stylist were exceptional, and her love for her craft was easily noticed by all.",
  },
  {
    name: "Katy Quinn",
    role: "Actress",
    quote:
      "It's hard to find someone who is fantastic at makeup AND hair, but she aces both. As an actress, I work with different stylists all the time. When I'm paying for the shoot, I only hire Dyana.",
  },
  {
    name: "Stephanie Flor",
    role: "On-Air Global Beauty Expert, Around The World Beauty",
    quote:
      "Dyana is a free-spirited, talented artist with years in the business. Her makeup is flawless and her professionalism on set is what I aspire to.",
  },
  {
    name: "Christopher Naselli",
    role: "Hairstylist, Exclusive Artist Management",
    quote:
      "She is by far the most talented and creative makeup artist I have ever met. Amazing vision, versatility, and a body of work that is very impressive. A true artist and a true talent.",
  },
  {
    name: "Marcia Sherrill",
    role: "Co-Founder, Sherrill City Guides",
    quote:
      "Dyana is the consummate professional. She will do all that it takes to complete a job and more. Her work is stunning, and frankly we are happy to have her sure hand for all of our projects.",
  },
];

export const featuredTestimonials = testimonials.filter((t) => t.featured);
