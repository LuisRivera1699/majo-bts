"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useApprovedContributions } from "@/hooks/useContributions";
import {
  totalApprovedByGiftId,
  countApprovedByGiftId,
} from "@/hooks/useContributions";
import { ProgressBar } from "./ProgressBar";
import { ContributionModal } from "./ContributionModal";
import { getCampaignHeroImageUrl } from "@/lib/campaign";
import type { Gift } from "@/lib/types";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80";

interface SingleFundraiserPageProps {
  gift: Gift;
}

export function SingleFundraiserPage({ gift }: SingleFundraiserPageProps) {
  const { contributions } = useApprovedContributions();
  const [modalOpen, setModalOpen] = useState(false);
  const bgSrc = getCampaignHeroImageUrl();

  const totalRaised = totalApprovedByGiftId(contributions, gift.id);
  const contributorCount = countApprovedByGiftId(contributions, gift.id);
  const percentage =
    gift.totalCost > 0 ? (totalRaised / gift.totalCost) * 100 : 0;
  const isComplete = percentage >= 100;

  return (
    <div className="relative min-h-[100dvh] min-h-screen overflow-x-hidden flex flex-col">
      <div className="absolute inset-0 z-0">
        <Image
          src={bgSrc}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-campaign-void/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-campaign-void via-campaign-void/50 to-purple-900/40" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 py-6 sm:py-10 max-w-lg sm:max-w-xl mx-auto w-full">
        <motion.header
          className="text-center mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-body text-campaign-accentSoft/90 text-[clamp(0.65rem,2.5vw,0.8rem)] tracking-[0.25em] uppercase mb-2">
            Cumpleaños
          </p>
          <h1 className="font-display text-campaign-cream font-medium text-[clamp(1.75rem,6vw,2.75rem)] leading-tight">
            Majo
          </h1>
          <p className="font-body text-campaign-muted mt-2 text-[clamp(0.95rem,3.5vw,1.1rem)]">
            10 de mayo
          </p>
          <p className="font-body text-campaign-accentSoft/95 mt-4 max-w-md mx-auto text-[clamp(0.85rem,3.2vw,1rem)] leading-relaxed">
            Mi sueño es ir al concierto de BTS. Ayudame a conseguirlo — cada
            aporte cuenta.
          </p>
        </motion.header>

        <motion.article
          className="rounded-2xl border-2 border-campaign-accent/50 bg-campaign-surface/95 backdrop-blur-md shadow-[0_0_40px_-8px_rgba(232,121,249,0.45)] overflow-hidden flex flex-col ring-1 ring-campaign-accent/20"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className="relative aspect-[16/10] sm:aspect-[4/3] bg-campaign-void">
            <Image
              src={gift.imageUrl || PLACEHOLDER_IMAGE}
              alt={gift.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 640px"
            />
          </div>
          <div className="p-5 sm:p-6 flex flex-col flex-1">
            <h2 className="font-display text-xl sm:text-2xl text-campaign-accentSoft mb-2">
              {gift.name}
            </h2>
            <p className="font-body text-campaign-muted text-sm sm:text-base mb-4 leading-relaxed">
              {gift.description}
            </p>
            <p className="font-body text-campaign-muted text-sm mb-2">
              {contributorCount === 1
                ? "1 persona ha aportado"
                : `${contributorCount} personas han aportado`}
            </p>
            <ProgressBar
              totalCost={gift.totalCost}
              totalRaised={totalRaised}
              className="mb-4"
            />
            {isComplete ? (
              <p className="font-body text-campaign-accent font-medium text-center py-2">
                Meta alcanzada. Gracias.
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full rounded-xl bg-campaign-accent text-campaign-void font-body font-semibold py-3.5 sm:py-3 hover:bg-campaign-accentSoft transition-colors duration-300 text-base"
              >
                Aportar
              </button>
            )}
          </div>
        </motion.article>
      </div>

      {modalOpen && (
        <ContributionModal gift={gift} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}
