export type ServiceCategory = {
  title: string;
  icon: "hair" | "beauty" | "nails" | "spa";
  items: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Hair",
    icon: "hair",
    items: [
      "Luxury Haircuts & Blow Dry",
      "Colour, Balayage & Highlights",
      "Hair Extensions & Hair Spa",
      "Keratin & Hair Botox",
      "Bridal Hairstyling",
    ],
  },
  {
    title: "Beauty",
    icon: "beauty",
    items: [
      "Professional & Bridal Makeup",
      "Eyebrow Styling & Lash Extensions",
      "Facials & Hydra Facial",
      "Skin Treatments",
      "Waxing & Threading",
    ],
  },
  {
    title: "Nail Studio",
    icon: "nails",
    items: [
      "Luxury Manicure & Pedicure",
      "Gel Nails & Nail Extensions",
      "Hand-painted Nail Art",
      "Spa Pedicure",
    ],
  },
  {
    title: "Spa & Wellness",
    icon: "spa",
    items: [
      "Massage Therapy",
      "Relaxation Spa & Aromatherapy",
      "Body Treatments",
      "Skin Rejuvenation",
    ],
  },
];

export type FeaturedService = {
  slug: string;
  image: string;
  title: string;
  description: string;
  duration: string;
  price: string;
};

export const featuredServices: FeaturedService[] = [
  {
    slug: "balayage-colour",
    image: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=80",
    title: "Balayage Colour",
    description: "Hand-painted, sun-kissed dimension tailored to your skin tone.",
    duration: "3 – 4 hrs",
    price: "From €190",
  },
  {
    slug: "bridal-hair-makeup",
    image: "https://images.unsplash.com/photo-1636023730877-233b9237d4ec?auto=format&fit=crop&w=800&q=80",
    title: "Bridal Hair & Makeup",
    description: "A trial and wedding-day look, styled to last through every dance.",
    duration: "3 hrs",
    price: "From €390",
  },
  {
    slug: "hydra-facial",
    image: "https://images.unsplash.com/photo-1619749623747-c256b910961a?auto=format&fit=crop&w=800&q=80",
    title: "Hydra Facial",
    description: "Deep cleanse, exfoliation and infusion for immediate radiance.",
    duration: "60 min",
    price: "From €120",
  },
  {
    slug: "luxury-manicure",
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
    title: "Luxury Manicure",
    description: "Precision shaping, cuticle care and a mirror-gloss finish.",
    duration: "50 min",
    price: "From €65",
  },
  {
    slug: "keratin-treatment",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    title: "Keratin Treatment",
    description: "Smooths and strengthens for up to twelve weeks of ease.",
    duration: "2.5 hrs",
    price: "From €210",
  },
  {
    slug: "professional-makeup",
    image: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&w=800&q=80",
    title: "Professional Makeup",
    description: "Editorial-grade application for events, shoots and evenings out.",
    duration: "45 min",
    price: "From €95",
  },
  {
    slug: "relaxation-massage",
    image: "https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?auto=format&fit=crop&w=800&q=80",
    title: "Relaxation Massage",
    description: "Full-body therapy to release tension and restore balance.",
    duration: "75 min",
    price: "From €140",
  },
  {
    slug: "lash-extensions",
    image: "https://images.unsplash.com/photo-1709477542149-f4e0e21d590b?auto=format&fit=crop&w=800&q=80",
    title: "Lash Extensions",
    description: "Semi-permanent length and volume, customised to your eye shape.",
    duration: "90 min",
    price: "From €110",
  },
];
