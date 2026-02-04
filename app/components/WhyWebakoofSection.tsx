"use client";

import { motion } from "framer-motion";
import { Zap, Globe, Star, Users } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "24-Hour Delivery Guarantee",
    highlight: "24-Hour",
    description: "Get your professional website live in just one day. No delays, no excuses.",
    color: "from-yellow-500/20 to-orange-500/20",
    iconColor: "text-yellow-400",
  },
  {
    icon: Globe,
    title: "100+ Websites Delivered",
    highlight: "100+",
    description: "Trusted by businesses across industries. We've got the experience.",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Star,
    title: "4.9★ Client Satisfaction",
    highlight: "4.9★",
    description: "Rated excellent by our clients. Quality that speaks for itself.",
    color: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Users,
    title: "Built by Professionals, Not Freelancers",
    highlight: "Professionals",
    description: "Expert team dedicated to your success. No shortcuts, just results.",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
];

export default function WhyWebakoofSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-charcoal border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why <span className="text-neon">100+ businesses</span> choose Webakoof
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center mb-12 md:mb-16 text-sm md:text-base max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Experience the difference of working with a professional team dedicated to your success
        </motion.p>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                {/* Card */}
                <div className="relative h-full bg-gray-900/80 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-neon/30 transition-all duration-300 overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
                  />

                  {/* Glow Effect */}
                  <div className="absolute -inset-0.5 bg-neon/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-20" />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-4">
                      <div className={`p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors duration-300 inline-block`}>
                        <IconComponent className={`w-6 h-6 ${feature.iconColor}`} />
                      </div>
                    </div>

                    {/* Title with Highlighted Number */}
                    <h3 className="text-lg md:text-xl font-bold mb-3 text-white leading-tight">
                      {feature.title.split(feature.highlight).map((part, i, arr) => (
                        <span key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className="text-neon font-extrabold text-xl md:text-2xl">
                              {feature.highlight}
                            </span>
                          )}
                        </span>
                      ))}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-neon/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { label: "Happy Clients", value: "100+" },
            { label: "Projects Done", value: "150+" },
            { label: "Avg. Rating", value: "4.9★" },
            { label: "Support Hours", value: "24/7" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-gray-900/50 border border-white/5 hover:border-neon/20 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-2xl md:text-3xl font-bold text-neon mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
