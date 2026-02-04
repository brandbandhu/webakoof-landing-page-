"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import VideoBackground from "./VideoBackground";

const WHATSAPP_NUMBER = "919876543210"; // Replace with actual number (no + or spaces)

function openForm() {
  window.open("https://www.privyr.com/form/5QdqGzHM#fall-in-love-with-your-website", "_blank");
}

function scrollToSamples() {
  const workSection = document.getElementById("our-work");
  if (workSection) {
    workSection.scrollIntoView({ behavior: "smooth" });
  }
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-10 pb-16 md:pt-16 md:pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal to-charcoal/95" />
      <VideoBackground />
      
      {/* Content Highlight Overlay */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-charcoal/60 via-charcoal/80 to-charcoal/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(10,10,10,0.7)_70%)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
        {/* Logo */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-neon/20 blur-2xl rounded-full animate-pulse" />
            <Image
              src="/webakoof-logo.png"
              alt="Webakoof logo"
              width={160}
              height={160}
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full object-contain relative z-10 drop-shadow-[0_0_20px_rgba(255,46,99,0.5)]"
              priority
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-bold tracking-tight mb-6 md:mb-8"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            lineHeight: "1.1",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Love at First{" "}
          <span className="italic text-neon drop-shadow-[0_0_15px_rgba(255,46,99,0.8)]">
            Site
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-gray-200 mb-4 md:mb-6 max-w-3xl mx-auto font-medium"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
            lineHeight: "1.6",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          Your business website, designed, hosted & secured — delivered in just{" "}
          <span className="text-neon font-semibold">24 hours</span>.
        </motion.p>

        {/* Supporting Line */}
        <motion.p
          className="text-gray-400 mb-10 md:mb-12 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        >
          No freelancers. No delays. Just results.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        >
          {/* Primary CTA */}
          <motion.button
            onClick={openForm}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-neon text-white font-bold text-base md:text-lg shadow-glow hover:shadow-glow-sm transition-all duration-300 animate-glow-pulse"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get My Website in 24 Hours
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={scrollToSamples}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-white/10 backdrop-blur-md text-white font-semibold text-base md:text-lg border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Live Samples
          </motion.button>
        </motion.div>

        {/* Glassmorphism Pricing Card */}
        <motion.div
          className="glass rounded-2xl p-6 sm:p-8 md:p-10 max-w-lg mx-auto border-neon/30 backdrop-blur-xl bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          {/* Glow effect behind card */}
          <div className="absolute -inset-1 bg-neon/20 blur-2xl rounded-2xl -z-10 opacity-50 animate-pulse" />
          
          <p className="text-neon font-semibold text-sm uppercase tracking-wider mb-3">
            Limited Time Offer
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Premium Business Website
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <span className="text-gray-400 line-through text-lg">
              ~₹25,000~
            </span>
            <span className="text-3xl sm:text-4xl font-bold text-neon">
              ₹11,999/-
            </span>
          </div>
          <p className="text-emerald-400/90 text-sm sm:text-base font-medium mb-4">
            Bonus: FREE Logo Design included.
          </p>
          <p className="text-amber-400/90 text-xs sm:text-sm">
            This offer is only valid until February 14th.
          </p>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 text-gray-300 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <svg
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </motion.div>
            ))}
          </div>
          <span className="text-sm font-medium">4.8 Stars on Google</span>
        </motion.div>
      </div>
    </section>
  );
}
