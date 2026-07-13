export type Testimonial = {
  name: string;
  service: string;
  text: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Valentina R.",
    service: "Balayage & Cut",
    text: "The most attentive colour consultation I've ever had. My balayage has never looked this natural.",
    image: "https://images.unsplash.com/photo-1711645169736-53327e726205?auto=format&fit=crop&w=100&q=80",
  },
  {
    name: "Camilla D.",
    service: "Bridal Package",
    text: "From the trial to the wedding morning, every detail was considered. I felt like the best version of myself.",
    image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=100&q=80",
  },
  {
    name: "Francesca T.",
    service: "Hydra Facial",
    text: "My skin has genuinely changed since I started coming here. Worth every appointment.",
    image: "https://images.unsplash.com/photo-1714415182234-0672970be61a?auto=format&fit=crop&w=100&q=80",
  },
  {
    name: "Giorgia M.",
    service: "Luxury Manicure",
    text: "Meticulous, relaxing, and the gel never chips before my next visit. My standard now.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=100&q=80",
  },
  {
    name: "Beatrice L.",
    service: "Massage & Spa",
    text: "An hour here undoes an entire stressful week. The room, the scent, the hands — all perfect.",
    image: "https://images.unsplash.com/photo-1562337404-3044c84ac061?auto=format&fit=crop&w=100&q=80",
  },
  {
    name: "Alessandra P.",
    service: "Keratin Treatment",
    text: "My hair has never been this manageable. Compliments every single day since.",
    image: "https://images.unsplash.com/photo-1602693130669-9c9e53cc320c?auto=format&fit=crop&w=100&q=80",
  },
];
