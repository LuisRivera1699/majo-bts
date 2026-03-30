"use client";

import { Hero } from "@/components/Hero";
import { ExplanatorySection } from "@/components/ExplanatorySection";
import { GiftsSection } from "@/components/GiftsSection";
import { SingleFundraiserPage } from "@/components/SingleFundraiserPage";
import { useGifts } from "@/hooks/useGifts";

export function HomePage() {
  const { gifts, loading, error } = useGifts();

  if (loading) {
    return (
      <div className="min-h-screen bg-campaign-void flex items-center justify-center">
        <p className="text-campaign-muted font-body">Cargando…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-campaign-void flex items-center justify-center px-4">
        <p className="text-campaign-muted text-center font-body">
          No pudimos cargar la campaña. Revisa tu conexión.
        </p>
      </div>
    );
  }

  const singleFundraiserMode =
    gifts.length === 1 &&
    gifts[0].type === "contribution" &&
    gifts[0].isSingleFundraiser === true;

  if (singleFundraiserMode) {
    return <SingleFundraiserPage gift={gifts[0]} />;
  }

  return (
    <div className="min-h-screen">
      <Hero />
      <ExplanatorySection />
      <GiftsSection />
    </div>
  );
}
