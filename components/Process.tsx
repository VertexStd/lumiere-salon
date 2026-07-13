import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="py-28 md:py-[72px]">
      <div className="max-w-container mx-auto px-8 sm:px-5">
        <SectionHeading
          eyebrow="The Experience"
          title="Seven steps to your reveal."
          subtitle="Every appointment, from a first colour consultation to a returning bridal client, follows this same considered path."
        />
        <Reveal>
          <div className="relative pl-[70px] sm:pl-14">
            <div className="absolute left-[22px] sm:left-[19px] top-1.5 bottom-1.5 w-px bg-borderc dark:bg-white/10" />
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative pb-13 last:pb-0" style={{ paddingBottom: i === processSteps.length - 1 ? 0 : "52px" }}>
                <div className="absolute -left-[70px] sm:-left-14 top-0 w-[45px] h-[45px] sm:w-[38px] sm:h-[38px] rounded-full bg-white dark:bg-[#1b212b] border border-gold flex items-center justify-center font-serif text-sm sm:text-xs text-gold">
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
