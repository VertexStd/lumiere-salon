import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { transformations } from "@/data/transformations";

export default function Transformations() {
  return (
    <section className="py-28 md:py-[72px] bg-white dark:bg-[#1b212b]">
      <div className="max-w-container mx-auto px-8 sm:px-5">
        <SectionHeading
          eyebrow="Real Results"
          title="Featured transformations."
          subtitle="A closer look at the work — the products, the process and the time behind each result."
        />
        <div className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
          {transformations.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 0.08}>
              <div className="bg-cream dark:bg-[#14181f] border border-borderc dark:border-white/10 rounded-sm overflow-hidden h-full">
                <div className="grid grid-cols-2">
                  <div className="relative h-[200px]">
                    <span className="absolute top-2.5 left-2.5 z-10 bg-[#141819]/75 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                      Before
                    </span>
                    <Image src={t.before} alt={`Before ${t.title}`} fill className="object-cover" />
                  </div>
                  <div className="relative h-[200px]">
                    <span className="absolute top-2.5 left-2.5 z-10 bg-[#141819]/75 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                      After
                    </span>
                    <Image src={t.after} alt={`After ${t.title}`} fill className="object-cover" />
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-lg text-primary dark:text-cream mb-2.5">{t.title}</h4>
                  <div className="flex gap-4 text-xs text-bodytext dark:text-[#c9cdd4] mb-3 flex-wrap">
                    <span>
                      <b className="text-gold">Time</b> {t.time}
                    </span>
                    <span>
                      <b className="text-gold">Products</b> {t.products}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-bodytext dark:text-[#c9cdd4] mb-4">{t.result}</p>
                  <a href="#contact" className="btn btn-outline-dark btn-sm">
                    Book Similar Service
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
