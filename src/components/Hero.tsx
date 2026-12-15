import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Plus, ShoppingBag } from 'lucide-react';
import { BRAND, FLAVOURS, IMAGES } from '../data/storeData';
import type { FlavourItem } from '../types/store';
import {
  FloatingBerryAccent,
  FloatingSwirlAccent,
  MeltingWaveDivider,
  ResilientImage,
} from './DessertIllustrations';

interface HeroProps {
  onExploreFlavours: () => void;
  onOrderScoop: () => void;
  onQuickAddHeroFlavour: (flavour: FlavourItem) => void;
}

export function Hero({
  onExploreFlavours,
  onOrderScoop,
  onQuickAddHeroFlavour,
}: HeroProps) {
  const heroFlavour = FLAVOURS[0]; // Strawberry Swirl

  return (
    <section id="home" className="relative bg-[#FFB6C1] overflow-hidden">
      {/* Sculpted organic pastel accents behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FFF1D6]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-8 w-96 h-96 rounded-full bg-[#CDB4DB]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#A8DADC]/30 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 text-left z-10"
          >
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/85">
              {BRAND.name} · Small-Batch Artisanal Ice Cream Parlour
            </p>

            <h1 className="text-[#432D23] font-extrabold tracking-tight text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08]">
              {BRAND.heroHeadline}
            </h1>

            <p className="text-[#5C4033] text-[15px] sm:text-[16px] leading-[1.68] max-w-xl">
              {BRAND.heroSubcopy}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreFlavours}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_10px_24px_rgba(92,64,51,0.2)] cursor-pointer"
              >
                Explore Flavours
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOrderScoop}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#A8DADC] text-[#432D23] text-[14px] font-semibold whitespace-nowrap shrink-0 border border-[#5C4033]/15 hover:bg-[#FFF1D6] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Your Scoop
              </button>
            </div>

            {/* Clean unboxed tasting metadata row */}
            <div className="pt-5 border-t border-[#5C4033]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#5C4033]">
              <span>10 Signature Flavours</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span>Fresh Waffle Cones</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span>Gelato, Sundaes &amp; Shakes</span>
            </div>
          </motion.div>

          {/* Right Oversized Product Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Playful decorative floating elements */}
            <div className="hidden sm:block absolute -top-5 left-4 z-20 animate-float-slow pointer-events-none">
              <FloatingBerryAccent className="w-14 h-14 drop-shadow-sm" />
            </div>
            <div className="hidden sm:block absolute top-12 -right-3 z-20 animate-float-reverse pointer-events-none">
              <FloatingSwirlAccent className="w-16 h-16" />
            </div>

            {/* Organic layered backdrop shapes */}
            <div
              aria-hidden="true"
              className="absolute inset-4 sm:inset-6 rounded-[48%_52%_44%_56%/54%_42%_58%_46%] bg-[#FFF1D6] rotate-3"
            />
            <div
              aria-hidden="true"
              className="absolute inset-6 sm:inset-8 rounded-[56%_44%_52%_48%/46%_54%_46%_54%] bg-[#A8DADC]/55 -rotate-3"
            />

            {/* Main Hero Ice Cream Visual */}
            <div className="relative z-10 w-full max-w-[490px] aspect-square rounded-[36px] overflow-hidden border-[5px] border-[#FFF1D6] shadow-[0_24px_60px_rgba(92,64,51,0.18)] bg-[#FFB6C1] animate-float-slow">
              <ResilientImage
                src={IMAGES.heroStrawberry}
                alt="Towering crisp waffle cone with triple scoops of Strawberry Swirl and Madagascar Vanilla Bean ice cream topped with glossy berry drizzle and fresh strawberries"
                surface="pink"
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {/* Interactive Featured Scoop Quick-Add Card */}
            <div className="absolute -bottom-4 left-3 sm:left-6 z-20 bg-[#FFF1D6] border border-[#5C4033]/15 rounded-[20px] px-4 py-3 shadow-[0_14px_32px_rgba(92,64,51,0.14)] flex items-center gap-4 max-w-[300px]">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#5C4033]/75">
                  Parlour Favourite · Triple Swirl
                </p>
                <p className="text-[15px] font-bold text-[#432D23] truncate">
                  {heroFlavour.name}
                </p>
                <p className="text-[13px] font-semibold text-[#5C4033] tabular-nums">
                  ${heroFlavour.price.toFixed(2)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onQuickAddHeroFlavour(heroFlavour)}
                aria-label={`Add ${heroFlavour.name} to cart`}
                className="w-10 h-10 rounded-full bg-[#5C4033] text-[#FFF1D6] hover:bg-[#432D23] hover:scale-105 transition-all duration-150 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {/* Clean circular flavour note sticker on top-right */}
            <div className="hidden md:flex flex-col items-center justify-center text-center absolute -top-3 right-6 z-20 w-24 h-24 rounded-full bg-[#CDB4DB] border-2 border-[#FFF1D6] shadow-md -rotate-6">
              <span className="text-[11px] font-semibold text-[#432D23] leading-tight">
                Churned
              </span>
              <span className="text-[16px] font-extrabold text-[#432D23] leading-tight">
                Fresh
              </span>
              <span className="text-[11px] font-medium text-[#5C4033] leading-tight">
                Every Day
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic melting ice cream divider into Vanilla Cream */}
      <MeltingWaveDivider topColor="#FFB6C1" bottomColor="#FFF1D6" />
    </section>
  );
}
