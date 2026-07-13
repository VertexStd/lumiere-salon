"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Experts", href: "#team" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-[1000] transition-all duration-300",
        scrolled
          ? "py-3.5 bg-cream/85 dark:bg-[#14181f]/85 backdrop-blur-lg border-b border-borderc dark:border-white/10"
          : "py-6"
      )}
    >
      {/* Developer credit — absolutely positioned so it sits in the top-right
          corner without taking up space in (or shifting) the nav layout */}
      <span
        className={clsx(
          "hidden sm:block absolute top-2 right-6 text-[10px] tracking-[0.08em] font-medium select-none pointer-events-none transition-colors duration-300",
          scrolled ? "text-bodytext/50 dark:text-white/35" : "text-white/55"
        )}
      >
        Crafted by <span className="text-gold/80">Vertex Studio</span>
      </span>

      <div className="max-w-container mx-auto px-8 sm:px-5 flex items-center justify-between">
        <a
          href="#home"
          className={clsx(
            "font-serif text-[22px] tracking-wide flex items-center gap-2",
            scrolled ? "text-primary dark:text-cream" : "text-white"
          )}
        >
          Lumière <span className="text-gold text-2xl leading-none">&</span> Co.
        </a>

        {/* desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={clsx(
                "text-[12.5px] tracking-wider uppercase font-semibold relative py-1 group",
                scrolled ? "text-bodytext dark:text-[#c9cdd4]" : "text-white/90"
              )}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={clsx(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-300",
              scrolled
                ? "border-borderc text-primary dark:text-cream dark:border-white/20"
                : "border-white/40 text-white"
            )}
          >
            {mounted && theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {scrolled && (
            <a href="#contact" className="btn btn-gold btn-sm hidden sm:inline-flex">
              Book Now
            </a>
          )}

          <button
            aria-label="Menu"
            className="lg:hidden flex flex-col gap-1.5 w-6"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <X size={22} className={scrolled ? "text-primary dark:text-cream" : "text-white"} />
            ) : (
              <Menu size={22} className={scrolled ? "text-primary dark:text-cream" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* mobile nav */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-0 right-0 h-screen w-[min(320px,80vw)] bg-cream dark:bg-[#1b212b] shadow-2xl flex flex-col justify-center items-start gap-7 px-10 lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-[15px] uppercase tracking-wider font-semibold text-primary dark:text-cream"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
