"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { galleryItems } from "@/data/gallery";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length)),
    []
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryItems.length)),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, prev, next]);

  return (
    <section id="gallery" className="py-[72px] md:py-28 bg-rose dark:bg-[#241f22]">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Salon"
          title="A look inside."
          subtitle="Editorial glimpses of the work, the space and the artistry behind every appointment."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[170px] md:auto-rows-[190px] gap-3.5">
          {galleryItems.map((item, i) => (
            <button
              key={item.caption}
              onClick={() => setActiveIndex(i)}
              className={`relative overflow-hidden rounded-sm group text-left ${
                i === 0 ? "col-span-2 row-span-2" : i === 4 ? "col-span-2" : ""
              }`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141819]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-[13px] uppercase tracking-wider font-semibold">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0c0f]/95 z-[3000] flex items-center justify-center p-4 sm:p-10"
            onClick={close}
          >
            <button
              className="absolute top-7 right-7 w-11 h-11 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-colors"
              onClick={close}
            >
              <X size={20} />
            </button>
            <button
              className="absolute top-1/2 -translate-y-1/2 left-5 w-11 h-11 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="relative max-w-[900px] max-h-[80vh] w-full h-[70vh]" onClick={(e) => e.stopPropagation()}>
              <Image
                src={galleryItems[activeIndex].image}
                alt={galleryItems[activeIndex].caption}
                fill
                className="object-contain rounded"
              />
            </div>
            <button
              className="absolute top-1/2 -translate-y-1/2 right-5 w-11 h-11 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-8 left-0 right-0 text-center text-white/70 text-[13px] uppercase tracking-wider">
              {galleryItems[activeIndex].caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
