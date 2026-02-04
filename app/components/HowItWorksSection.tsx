"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    emoji: "📦",
    title: "Choose Your Plan",
    description: "Select the website package that fits your business.",
  },
  {
    number: "02",
    emoji: "📝",
    title: "Share Your Details",
    description: "Send us your business info via form or WhatsApp.",
  },
  {
    number: "03",
    emoji: "🚀",
    title: "Go Live in 24 Hours",
    description: "We deliver a ready-to-use, professional website.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-charcoal via-charcoal to-charcoal/95 border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Your website in{" "}
          <span className="text-neon">3 simple steps</span>
        </motion.h2>

        {/* Steps Container */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon/30 to-transparent" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
              >
                {/* Step Card */}
                <div className="relative h-full glass rounded-2xl p-6 md:p-8 border border-white/10 hover:border-neon/30 transition-all duration-300 group hover:scale-105">
                  {/* Glow effect on hover */}
                  <div className="absolute -inset-0.5 bg-neon/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />

                  {/* Step Number Badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 w-12 h-12 bg-neon rounded-full flex items-center justify-center shadow-lg shadow-neon/50 z-10">
                    <span className="text-white font-bold text-sm">{step.number}</span>
                  </div>

                  {/* Desktop Timeline Dot */}
                  <div className="hidden md:block absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-neon rounded-full border-4 border-charcoal shadow-lg shadow-neon/50 z-20" />

                  {/* Content */}
                  <div className="pt-8 md:pt-12 text-center md:text-left">
                    {/* Emoji */}
                    <div className="text-5xl md:text-6xl mb-4 flex justify-center md:justify-start">
                      {step.emoji}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for Desktop (between steps) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-24 -right-4 lg:-right-6 z-10">
                      <motion.div
                        animate={{
                          x: [0, 8, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="w-6 h-6 text-neon" />
                      </motion.div>
                    </div>
                  )}

                  {/* Mobile Arrow (below step) */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden flex justify-center mt-6 mb-4">
                      <motion.div
                        animate={{
                          y: [0, 8, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="w-6 h-6 text-neon rotate-90" />
                      </motion.div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-12 md:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-400 text-sm md:text-base mb-4">
            Ready to get started?
          </p>
          <motion.button
            onClick={() => {
              window.open("https://www.privyr.com/form/5QdqGzHM#fall-in-love-with-your-website", "_blank");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon text-white font-semibold text-sm md:text-base shadow-glow hover:shadow-glow-sm transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <CheckCircle2 className="w-5 h-5" />
            Start Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
