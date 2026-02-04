"use client";

import { motion } from "framer-motion";
import { Lock, Phone, MessageCircle } from "lucide-react";

const trustItems = [
  {
    icon: Lock,
    text: "Secure Payments",
  },
  {
    icon: Phone,
    text: "Real Human Support",
  },
  {
    icon: MessageCircle,
    text: "WhatsApp Assistance Available",
  },
];

export default function TrustStrip() {
  return (
    <section className="py-4 md:py-5 px-4 bg-gray-900 border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
          {trustItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.text}
                className="flex items-center gap-3 text-gray-300"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
              >
                {/* Icon with pink/neon border */}
                <div className="p-1.5 rounded-md bg-white/5 border border-neon/50">
                  <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-neon" />
                </div>

                {/* Text */}
                <span className="text-sm md:text-base font-medium whitespace-nowrap">
                  {item.text}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
