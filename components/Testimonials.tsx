import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 md:py-[72px] bg-rose dark:bg-[#241f22]">
      <div className="max-w-container mx-auto px-8 sm:px-5">
        <SectionHeading
          eyebrow="Client Words"
          title="Trusted, appointment after appointment."
          center
          className="max-w-lg"
        />
        <div className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <div className="bg-white dark:bg-[#1b212b] border border-borderc dark:border-white/10 rounded-sm p-8 h-full">
                <div className="text-gold text-sm tracking-widest mb-4">★★★★★</div>
                <p className="text-[14.5px] text-bodytext dark:text-[#c9cdd4] italic mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <strong className="block text-sm text-primary dark:text-cream">{t.name}</strong>
                    <span className="text-[11.5px] text-gold uppercase tracking-wider">{t.service}</span>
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
