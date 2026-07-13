"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className={clsx("max-w-xl mb-16", center && "mx-auto text-center", className)}
    >
      <div className={clsx("eyebrow", center && "center justify-center")}>{eyebrow}</div>
      <h2 className="section-title">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0 }}
          className="relative inline-block"
        >
          {title}
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 -bottom-1.5 h-px w-full bg-gold"
          />
        </motion.span>
      </h2>
      {subtitle && <p className={clsx("section-sub", center && "mx-auto")}>{subtitle}</p>}
    </motion.div>
  );
}
