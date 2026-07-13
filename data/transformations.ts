export type Transformation = {
  before: string;
  after: string;
  title: string;
  time: string;
  products: string;
  result: string;
};

export const transformations: Transformation[] = [
  {
    before: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80",
    title: "Balayage Transformation",
    time: "3.5 hrs",
    products: "Olaplex, Wella Illumina",
    result: "From box-dyed brunette to a soft, dimensional caramel balayage.",
  },
  {
    before: "https://images.unsplash.com/photo-1637777269308-6a072f24e8a4?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80",
    title: "Bridal Makeup Reveal",
    time: "1.5 hrs",
    products: "Chanel, Charlotte Tilbury",
    result: "A luminous, long-wear bridal face designed to photograph beautifully.",
  },
  {
    before: "https://images.unsplash.com/photo-1649751295468-953038600bef?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1637777269327-c4d5c7944d7b?auto=format&fit=crop&w=600&q=80",
    title: "Luxury Facial Glow",
    time: "60 min",
    products: "HydraFacial, SkinCeuticals",
    result: "Visibly plumped, even-toned skin after one signature Hydra Facial.",
  },
  {
    before: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=600&q=80",
    title: "Hair Extensions",
    time: "2 hrs",
    products: "Great Lengths tape-ins",
    result: "Added length and fullness matched seamlessly to natural hair.",
  },
  {
    before: "https://images.unsplash.com/photo-1630843599725-32ead7671867?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1659391542239-9648f307c0b1?auto=format&fit=crop&w=600&q=80",
    title: "Nail Art Detail",
    time: "75 min",
    products: "OPI Gel, hand-painted detail",
    result: "A custom hand-painted design finished with long-wear gel gloss.",
  },
  {
    before: "https://images.unsplash.com/photo-1641814250010-9887d86eedfd?auto=format&fit=crop&w=600&q=80",
    after: "https://images.unsplash.com/photo-1610992015836-7c249d75782d?auto=format&fit=crop&w=600&q=80",
    title: "Colour Correction",
    time: "4 hrs",
    products: "Redken, Olaplex bond-builder",
    result: "Brassy, uneven colour corrected into a cool, even blonde.",
  },
];
