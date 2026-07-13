export type Package = {
  name: string;
  price: string;
  note: string;
  features: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    name: "Bridal Package",
    price: "€590",
    note: "one occasion",
    features: [
      "Trial + wedding-day hair",
      "Trial + wedding-day makeup",
      "Luxury manicure",
      "Complimentary champagne",
    ],
  },
  {
    name: "Luxury Hair Package",
    price: "€340",
    note: "per visit",
    features: [
      "Colour or balayage",
      "Keratin treatment",
      "Cut & luxury blow dry",
      "Take-home haircare set",
    ],
  },
  {
    name: "Spa Package",
    price: "€260",
    note: "per visit",
    features: [
      "75-min full body massage",
      "Signature facial",
      "Aromatherapy session",
      "Herbal tea ritual",
    ],
    featured: true,
  },
  {
    name: "Monthly Membership",
    price: "€149",
    note: "per month",
    features: [
      "One service of your choice monthly",
      "10% off all add-ons",
      "Priority booking",
      "Member-only events",
    ],
  },
  {
    name: "VIP Beauty Plan",
    price: "€420",
    note: "per month",
    features: [
      "Unlimited blow dry visits",
      "Quarterly colour refresh",
      "Monthly facial",
      "Dedicated concierge line",
    ],
  },
];
