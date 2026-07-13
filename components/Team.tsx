import Image from "next/image";
import { Instagram, Linkedin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { team } from "@/data/team";

export default function Team() {
  return (
    <section id="team" className="py-[72px] md:py-28">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Meet the Experts"
          title="The hands behind the work."
          subtitle="A team of specialists, each devoted to a single craft, working together under one atelier."
          center
          className="max-w-lg"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 3) * 0.08}>
              <div className="bg-white dark:bg-[#1b212b] border border-borderc dark:border-white/10 rounded-sm overflow-hidden group">
                <div className="relative h-[320px] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3.5 left-3.5 flex gap-2">
                    <a
                      href="#"
                      aria-label="Instagram"
                      className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-colors"
                    >
                      <Instagram size={14} />
                    </a>
                    <a
                      href="#"
                      aria-label="LinkedIn"
                      className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-colors"
                    >
                      <Linkedin size={14} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-lg text-primary dark:text-cream">{member.name}</h4>
                  <div className="text-xs tracking-wider uppercase text-gold font-semibold my-1.5">
                    {member.role}
                  </div>
                  <p className="text-[13.5px] text-bodytext dark:text-[#c9cdd4]">
                    {member.years} · {member.specialization}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
