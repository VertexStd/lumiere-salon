import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { featuredServices } from "@/data/services";

export default function FeaturedServices() {
  return (
    <section className="py-[72px] md:py-28">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Signature Treatments"
          title="Most requested."
          subtitle="A curated selection of the treatments our clients return for, season after season."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.06}>
              <div className="group bg-white dark:bg-[#1b212b] border border-borderc dark:border-white/10 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-28px_rgba(31,41,55,0.25)] h-full flex flex-col">
                <div className="relative h-[220px] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-3.5 left-3.5 bg-[#141819]/75 backdrop-blur-sm text-white text-xs px-3.5 py-1.5 rounded-full">
                    {s.price}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="font-serif text-lg text-primary dark:text-cream mb-2">{s.title}</h4>
                  <p className="text-[13.5px] text-bodytext dark:text-[#c9cdd4] mb-4 flex-1">{s.description}</p>
                  <div className="flex items-center justify-between border-t border-borderc dark:border-white/10 pt-4">
                    <span className="text-[11.5px] tracking-wider uppercase text-gold font-semibold">
                      {s.duration}
                    </span>
                    <a
                      href="#contact"
                      className="text-[11.5px] tracking-wider uppercase font-bold flex items-center gap-1.5 text-primary dark:text-cream"
                    >
                      Book Now <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
