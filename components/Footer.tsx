"use client";

import { useState } from "react";
import { Instagram, Facebook, Music2, ArrowUp } from "lucide-react";

const exploreLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experts", href: "#team" },
  { label: "Packages", href: "#packages" },
];

const salonLinks = [
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer className="bg-primary dark:bg-[#0d1117] text-white/70 pt-20 pb-8">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-9 md:gap-12 pb-16 border-b border-white/10">
          <div>
            <div className="font-serif text-2xl text-white mb-4">
              Lumière <span className="text-gold">&</span> Co.
            </div>
            <p className="text-[13.5px] max-w-[280px]">
              Luxury Beauty. Timeless Confidence. A women&apos;s beauty atelier in the heart of Rome.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Music2, label: "TikTok" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-white text-xs tracking-wider uppercase mb-5">Explore</h5>
            <ul className="flex flex-col gap-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[13.5px] hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-xs tracking-wider uppercase mb-5">Salon</h5>
            <ul className="flex flex-col gap-3">
              {salonLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[13.5px] hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-xs tracking-wider uppercase mb-5">Newsletter</h5>
            <p className="text-[13px]">Beauty notes and seasonal offers, occasionally.</p>
            <form
              className="flex mt-3 border border-white/25 rounded overflow-hidden"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) {
                  setJoined(true);
                  setEmail("");
                }
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={joined ? "Thank you!" : "Your email"}
                className="flex-1 bg-transparent border-0 px-3.5 py-3 text-[13px] text-white placeholder:text-white/50 focus:outline-none"
              />
              <button className="bg-gold text-[#20241a] px-[18px] text-xs uppercase tracking-wider font-bold">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="flex justify-between items-center pt-7 text-[12.5px] flex-wrap gap-3.5">
          <span>© {new Date().getFullYear()} Lumière & Co. All rights reserved.</span>
          <a href="#home" className="flex items-center gap-2 hover:text-gold transition-colors">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
