"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
      <motion.h2 
        className="text-3xl md:text-5xl font-bold tracking-tighter mb-4"
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
        }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
          }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div 
        className={`h-1.5 w-24 bg-gradient-primary rounded-full mt-6 ${centered ? "mx-auto" : ""}`}
        variants={{
          hidden: { opacity: 0, scaleX: 0 },
          show: { opacity: 1, scaleX: 1, transition: { duration: 0.5, delay: 0.2 } }
        }}
      />
    </div>
  );
}
