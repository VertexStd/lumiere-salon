import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { packages } from "@/data/packages";
import clsx from "clsx";

export default function Packages() {
  return (
    <section id="packages" className="py-[72px] md:py-28">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Beauty Packages"
          title="Curated for every occasion."
          subtitle="From a single bridal day to year-round membership — choose the plan that fits your rhythm."
          center
          className="max-w-lg"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 0.05}>
              <div
                className={clsx(
                  "relative h-full flex flex-col border rounded-sm p-8 transition-transform duration-300 hover:-translate-y-1.5",
                  pkg.featured
                    ? "border-gold bg-gradient-to-b from-rose to-white dark:from-[#241f22] dark:to-[#1b212b]"
                    : "border-borderc dark:border-white/10 bg-white dark:bg-[#1b212b]"
                )}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-[#20241a] text-[10px] uppercase tracking-wider font-bold px-3.5 py-1 rounded-full">
                    Most Loved
                  </span>
                )}
                <h4 className="font-serif text-lg text-primary dark:text-cream">{pkg.name}</h4>
                <div className="font-serif text-3xl text-gold my-3.5">
                  {pkg.price} <span className="text-[13px] text-bodytext dark:text-[#c9cdd4] font-sans">/ {pkg.note}</span>
                </div>
                <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-[12.5px] text-bodytext dark:text-[#c9cdd4] flex items-start gap-2">
                      <Check size={14} className="text-gold shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={clsx("btn btn-sm w-full", pkg.featured ? "btn-gold" : "btn-outline-dark")}
                >
                  Book Now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
