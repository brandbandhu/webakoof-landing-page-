"use client";

import { motion } from "framer-motion";
import {
  Star,
  Zap,
  Award,
  Layers,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import VideoBackground from "./components/VideoBackground";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import WhyWebakoofSection from "./components/WhyWebakoofSection";
import WhatYouGetSection from "./components/WhatYouGetSection";

const WHATSAPP_NUMBER = "919876543210"; // Replace with actual number (no + or spaces)
const PHONE_DISPLAY = "+91 98765 43210"; // Replace with actual number for display

// Portfolio card displays at 280px (mobile) or 320px (desktop) wide, 16:9.
// Use a 16:9 source image at 960×540 px (or 1280×720 px) for clear HD on retina/DPR 2x–3x.
const PORTFOLIO_IMAGES: { src: string; alt: string }[] = [
  { src: "/portfolio-mockup.png", alt: "RMK Enterprises - responsive multi-device website mockup" },
  { src: "/portfolio-2.png", alt: "Impact Infra India - Building Landmarks, Crafting Excellence" },
  { src: "/portfolio-3.png", alt: "Ampal Agro - agricultural products responsive website mockup" },
  { src: "/portfolio-4.png", alt: "Rushivan Aagrotourism - Welcome to Rushivan Agro responsive website mockup" },
  { src: "/portfolio-5.png", alt: "Purpelo Fresh - Delicious Fresh Fruits, Farm Fresh Arrivals responsive website mockup" },
  { src: "/portfolio-6.png", alt: "Samarthya Employability Skills - Development Initiatives, sesd.in responsive website mockup" },
  { src: "/portfolio-7.png", alt: "Namaste Bharat - namastebharat24.com directory and listing responsive website mockup" },
  { src: "/portfolio-8.png", alt: "Vishwanirmal Ayurved - Ayurvedic Wellness Centre responsive website mockup" },
  { src: "/portfolio-9.png", alt: "TRANSVOLT ENGINEERING - We Boost The Energy By Cooling The Temperature, transvolt.thefuturecity.in responsive website mockup" },
  { src: "/portfolio-10.png", alt: "SKIN CITY - Effective Solutions for Vitiligo Treatment, skincityindia.in responsive website mockup" },
  { src: "/portfolio-11.png", alt: "Shree Lotus Solutions - Welcome to Shree Lotus Solutions, sustainable agriculture, shreelotussolutions.com responsive website mockup" },
  { src: "/portfolio-12.png", alt: "Sajuk - Pure Ingredients, Unmatched Taste! sajuk.in responsive website mockup" },
  { src: "/portfolio-13.png", alt: "MarathaShop - Women’s Fashion Style Redefined, marathashop.com responsive website mockup" },
  { src: "/portfolio-14.png", alt: "ABK Ambika Jewellers - Womens Day Special responsive website mockup" },
];

const PORTFOLIO_CARD_COUNT = PORTFOLIO_IMAGES.length;

function PortfolioCard({ image }: { image?: { src: string; alt: string } }) {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[320px] rounded-xl overflow-hidden glass border border-white/10">
      <div className="aspect-video relative bg-charcoal">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 280px, 320px"
            className="object-cover object-top"
            priority={false}
            quality={95}
            unoptimized={false}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col">
            <div className="flex gap-1.5 px-3 py-2 bg-white/5 border-b border-white/10">
              <div className="w-2 h-2 rounded-full bg-white/20" />
              <div className="w-2 h-2 rounded-full bg-white/20" />
              <div className="w-2 h-2 rounded-full bg-white/20" />
            </div>
            <div className="flex-1 p-3 flex gap-2">
              <div className="flex-1 h-full rounded bg-white/5" />
              <div className="w-1/4 rounded bg-neon/10" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function openWhatsApp() {
  const message = encodeURIComponent(
    "Hi! I'd like to claim the Valentine's offer for a Premium Business Website."
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Why Webakoof Section */}
      <WhyWebakoofSection />

      {/* Our Work Cards Section - Carousel */}
      <section id="our-work" className="py-16 md:py-20 px-4 bg-charcoal overflow-hidden">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our <span className="text-neon">Work</span>
        </motion.h2>
        <div className="relative flex overflow-hidden">
          <div className="flex gap-6 md:gap-8 animate-marquee py-2">
            {[
              {
                title: "Web Development",
                image: "/portfolio-mockup.png",
                alt: "Web Development Design",
              },
              {
                title: "Logo & Branding",
                image: "/portfolio-2.png",
                alt: "Logo & Branding Design",
              },
              {
                title: "UI/UX Design",
                image: "/portfolio-3.png",
                alt: "UI/UX Design",
              },
              {
                title: "E-Commerce",
                image: "/portfolio-4.png",
                alt: "E-Commerce Website",
              },
              {
                title: "Business Websites",
                image: "/portfolio-5.png",
                alt: "Business Website Design",
              },
              {
                title: "Landing Pages",
                image: "/portfolio-6.png",
                alt: "Landing Page Design",
              },
            ].map((work, i) => (
              <div
                key={`work-${i}`}
                className="group relative bg-gray-900 rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 w-[320px] sm:w-[380px]"
                onClick={() => {
                  // Portfolio gallery commented out for now
                  // document.getElementById("portfolio-gallery")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-800">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Title */}
                <div className="p-6 pb-8 text-center">
                  <h3 className="text-lg md:text-xl font-semibold text-white">{work.title}</h3>
                </div>

                {/* Orange Circular Button - Bottom Right */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50 group-hover:bg-orange-600 group-hover:shadow-orange-600/50 transition-all duration-300 group-hover:scale-110 z-10">
                  <ArrowUpRight className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              {
                title: "Web Development",
                image: "/portfolio-mockup.png",
                alt: "Web Development Design",
              },
              {
                title: "Logo & Branding",
                image: "/portfolio-2.png",
                alt: "Logo & Branding Design",
              },
              {
                title: "UI/UX Design",
                image: "/portfolio-3.png",
                alt: "UI/UX Design",
              },
              {
                title: "E-Commerce",
                image: "/portfolio-4.png",
                alt: "E-Commerce Website",
              },
              {
                title: "Business Websites",
                image: "/portfolio-5.png",
                alt: "Business Website Design",
              },
              {
                title: "Landing Pages",
                image: "/portfolio-6.png",
                alt: "Landing Page Design",
              },
            ].map((work, i) => (
              <div
                key={`work-dup-${i}`}
                className="group relative bg-gray-900 rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 w-[320px] sm:w-[380px]"
                onClick={() => {
                  // Portfolio gallery commented out for now
                  // document.getElementById("portfolio-gallery")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-800">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Title */}
                <div className="p-6 pb-8 text-center">
                  <h3 className="text-lg md:text-xl font-semibold text-white">{work.title}</h3>
                </div>

                {/* Orange Circular Button - Bottom Right */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50 group-hover:bg-orange-600 group-hover:shadow-orange-600/50 transition-all duration-300 group-hover:scale-110 z-10">
                  <ArrowUpRight className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <WhatYouGetSection />

      {/* Portfolio Preview - Marquee */}
      {/* Commented out for now - don't show */}
      {/*
      <section id="portfolio-gallery" className="py-16 md:py-20 px-4 overflow-hidden border-t border-white/5">
        <div className="relative flex overflow-hidden">
          <div className="flex gap-6 animate-marquee py-2">
            {[...Array(PORTFOLIO_CARD_COUNT)].map((_, i) => i + 1).map((i) => (
              <PortfolioCard key={i} image={PORTFOLIO_IMAGES[i - 1]} />
            ))}
            {[...Array(PORTFOLIO_CARD_COUNT)].map((_, i) => i + 1).map((i) => (
              <PortfolioCard key={`dup-${i}`} image={PORTFOLIO_IMAGES[i - 1]} />
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Footer / Final CTA */}
      <section
        id="contact-cta"
        className="py-16 md:py-24 px-4 border-t border-white/5"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.p
            className="text-xl sm:text-2xl text-gray-200 mb-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Don&apos;t let your business stay single in the digital world.
          </motion.p>
          <motion.a
            href="https://www.privyr.com/form/5QdqGzHM#fall-in-love-with-your-website"
            onClick={(e) => {
              e.preventDefault();
              window.open("https://www.privyr.com/form/5QdqGzHM#fall-in-love-with-your-website", "_blank");
            }}
            className="inline-flex items-center gap-2 py-4 px-8 rounded-xl bg-neon text-white font-bold text-lg shadow-glow hover:shadow-glow-sm transition-all duration-300 animate-glow-pulse"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-5 h-5" />
            Get Started Now
          </motion.a>
          <p className="text-gray-500 text-sm mt-6">
            © {new Date().getFullYear()} Webakoof. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
