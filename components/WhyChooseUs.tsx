import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const reasons = [
  {
    num: "01",
    title: "Certified Mastery",
    text: "Every stylist trains under internationally certified colour and cutting programmes before touching a client's hair.",
  },
  {
    num: "02",
    title: "Premium Formulations",
    text: "We work exclusively with European luxury haircare and skincare houses — nothing mass-market, ever.",
  },
  {
    num: "03",
    title: "Considered Spaces",
    text: "Marble, linen and low light replace the noise of a typical salon floor, so every visit feels unhurried.",
  },
  {
    num: "04",
    title: "Treatments Built for You",
    text: "No two consultations end in the same plan. Your colour, cut and skin are read fresh, every time.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-28 md:py-[72px]">
      <div className="max-w-container mx-auto px-8 sm:px-5">
        <SectionHeading
          eyebrow="Why Lumière"
          title="A standard of care you can feel."
          subtitle="Every detail — from the water temperature to the weight of a hairbrush — is considered. This is what eighteen years of devotion to craft looks like."
        />
        <Reveal>
          <div className="grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-px bg-borderc dark:bg-white/10 border border-borderc dark:border-white/10">
            {reasons.map((r) => (
              <div
                key={r.num}
                className="bg-white dark:bg-[#1b212b] p-11 sm:p-8 transition-colors duration-300 hover:bg-rose dark:hover:bg-[#241f22]"
              >
                <div className="font-serif text-[13px] text-gold tracking-wider mb-5">{r.num}</div>
                <h3 className="font-serif text-[19px] text-primary dark:text-cream mb-2.5">{r.title}</h3>
                <p className="text-sm text-bodytext dark:text-[#c9cdd4]">{r.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
