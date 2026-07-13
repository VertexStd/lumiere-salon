"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1800&q=80"
          alt="Lumière & Co. salon interior, marble reception with soft gold lighting"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141819]/55 via-[#141819]/35 to-[#141819]/85" />
      </div>

      {/* floating decorative rings */}
      <div className="absolute w-[260px] h-[260px] rounded-full border border-gold/35 top-[12%] right-[8%] animate-float" />
      <div className="absolute w-[140px] h-[140px] rounded-full border border-gold/50 bottom-[16%] right-[22%] animate-float [animation-delay:2s]" />
      <div className="absolute w-[90px] h-[90px] rounded-full border border-gold/35 top-[38%] right-[2%] animate-float [animation-delay:4s]" />

      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 pt-16 max-w-[760px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 text-gold-soft text-[12.5px] tracking-[0.28em] uppercase font-semibold mb-6"
        >
          <span className="w-9 h-px bg-gold-soft" />
          Via dei Condotti, Roma
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-[clamp(40px,7vw,84px)] leading-[1.04] text-white font-medium mb-7 tracking-tight"
        >
          Where Beauty <br />
          Meets <em className="text-gold-soft not-italic italic font-medium">Elegance.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-white/80 max-w-[520px] mb-11 font-light"
        >
          Experience premium beauty treatments tailored to your style. From luxury
          hair services to skincare and bridal beauty, we help you look and feel
          extraordinary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex gap-4 flex-wrap mb-16"
        >
          <a href="#contact" className="btn btn-gold">
            Book an Appointment
          </a>
          <a href="#services" className="btn btn-outline">
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex gap-11 flex-wrap"
        >
          {[
            { value: "18+", label: "Years of Craft" },
            { value: "4.9", label: "Client Rating" },
            { value: "12k+", label: "Transformations" },
          ].map((stat) => (
            <div key={stat.label} className="border-l border-white/25 pl-4">
              <strong className="block font-serif text-2xl text-white">{stat.value}</strong>
              <span className="text-[11.5px] tracking-wider uppercase text-white/60">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 text-white/65">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-11 bg-gradient-to-b from-white/70 to-transparent animate-scrolldown" />
      </div>
    </section>
  );
}
