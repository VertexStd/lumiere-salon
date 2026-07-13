import { Scissors, Sparkles, Hand, Flower2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { serviceCategories } from "@/data/services";

const icons = {
  hair: Scissors,
  beauty: Sparkles,
  nails: Hand,
  spa: Flower2,
};

export default function ServiceCategories() {
  return (
    <section id="services" className="py-[72px] md:py-28 bg-white dark:bg-[#1b212b]">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Craft"
          title="Services, by discipline."
          subtitle="Four studios under one roof — hair, beauty, nails and wellness — each led by its own specialists."
          center
          className="max-w-xl"
        />
        <Reveal>
          <div className="grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-7">
            {serviceCategories.map((cat) => {
              const Icon = icons[cat.icon];
              return (
                <div
                  key={cat.title}
                  className="bg-cream dark:bg-[#14181f] border border-borderc dark:border-white/10 p-9 rounded-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-22px_rgba(31,41,55,0.18)] hover:border-gold"
                >
                  <Icon className="w-[42px] h-[42px] text-gold mb-6" strokeWidth={1.4} />
                  <h3 className="font-serif text-[19px] text-primary dark:text-cream mb-3.5">{cat.title}</h3>
                  <ul className="text-[13.5px] text-bodytext dark:text-[#c9cdd4] flex flex-col gap-1.5">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
