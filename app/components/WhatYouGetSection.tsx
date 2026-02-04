"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  "Mobile & Tablet Responsive Design",
  "Free Domain & Hosting",
  "SSL Security",
  "WhatsApp & Call Buttons",
  "Contact Form Integration",
  "SEO-Friendly Structure",
  "Fast Loading Speed",
  "45 days Support",
];

export default function WhatYouGetSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-charcoal via-charcoal to-charcoal/95 border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Everything your business website{" "}
          <span className="text-neon">needs</span>
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center mb-12 md:mb-16 text-sm md:text-base max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          All included in your package. No hidden costs, no surprises.
        </motion.p>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature}
              className="flex items-start gap-4 p-4 md:p-5 rounded-xl bg-gray-900/50 border border-white/10 hover:border-neon/30 hover:bg-gray-900/70 transition-all duration-300 group"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
            >
              {/* Check Icon */}
              <div className="flex-shrink-0 mt-0.5">
                <div className="w-6 h-6 rounded-full bg-neon/20 group-hover:bg-neon/30 flex items-center justify-center transition-colors duration-300">
                  <Check className="w-4 h-4 text-neon" strokeWidth={3} />
                </div>
              </div>

              {/* Feature Text */}
              <p className="text-gray-200 text-base md:text-lg font-medium flex-1 group-hover:text-white transition-colors duration-300">
                {feature}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
