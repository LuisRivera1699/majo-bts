"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles } from "./decorations/Sparkles";
import { getCampaignHeroImageUrl } from "@/lib/campaign";

export function Hero() {
  const bgSrc = getCampaignHeroImageUrl();
  return (
    <section className="hero-section relative flex flex-col items-center justify-center overflow-hidden bg-campaign-void">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <Image
          src={bgSrc}
          alt="Ambiente de concierto"
          fill
          className="object-cover md:object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-campaign-void/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-campaign-void/40 via-transparent to-campaign-void/80" />
      </motion.div>

      <div className="absolute top-6 left-4 sm:top-12 sm:left-8 z-10 opacity-90">
        <Sparkles className="w-12 h-12 sm:w-16 sm:h-16" />
      </div>
      <div className="absolute bottom-20 right-6 sm:bottom-24 sm:right-12 z-10 opacity-90">
        <Sparkles className="w-10 h-10 sm:w-14 sm:h-14 scale-x-[-1]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        <motion.p
          className="font-display text-campaign-accentSoft text-sm sm:text-base tracking-[0.3em] uppercase mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Cumpleaños
        </motion.p>
        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-campaign-cream font-medium tracking-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Majo
        </motion.h1>
        <motion.p
          className="font-body text-campaign-muted text-lg sm:text-xl mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          10 de mayo — ayudémosla a ir al concierto de BTS
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10"
        >
          <a
            href="#lista"
            className="inline-block rounded-full bg-campaign-accent text-campaign-void font-body font-semibold px-8 py-3 shadow-lg hover:bg-campaign-accentSoft transition-colors duration-300"
          >
            Ver meta y aportar
          </a>
        </motion.div>
      </div>
    </section>
  );
}
