import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="py-[72px] md:py-28">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Experience"
          title="Seven steps to your reveal."
          subtitle="Every appointment, from a first colour consultation to a returning bridal client, follows this same considered path."
        />
        <Reveal>
          <div className="relative pl-14 sm:pl-[70px]">
            <div className="absolute left-[19px] sm:left-[22px] top-1.5 bottom-1.5 w-px bg-borderc dark:bg-white/10" />
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative pb-13 last:pb-0" style={{ paddingBottom: i === processSteps.length - 1 ? 0 : "52px" }}>
                <div className="absolute -left-14 sm:-left-[70px] top-0 w-[38px] h-[38px] sm:w-[45px] sm:h-[45px] rounded-full bg-white dark:bg-[#1b212b] border border-gold flex items-center justify-center font-serif text-xs sm:text-sm text-gold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h4 className="font-serif text-xl text-primary dark:text-cream mb-2">{step.title}</h4>
                <p className="text-sm text-bodytext dark:text-[#c9cdd4] max-w-[520px]">{step.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
