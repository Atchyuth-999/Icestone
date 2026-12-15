import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Gift, Star } from 'lucide-react';
import { PLACEHOLDER_REVIEWS, SPECIAL_OFFERS } from '../data/storeData';
import type { FlavourCategory, SpecialOffer } from '../types/store';
import {
  MeltingWaveDivider,
  SURFACE_BG,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface OffersAndReviewsProps {
  onApplyOffer: (offer: SpecialOffer) => void;
  onExploreCategory: (cat: FlavourCategory) => void;
}

export function OffersAndReviews({
  onApplyOffer,
  onExploreCategory,
}: OffersAndReviewsProps) {
  return (
    <>
      {/* SECTION 8 — SPECIAL OFFERS */}
      <section id="offers" className="bg-[#FFB6C1]/55">
        <MeltingWaveDivider
          topColor="#FFF1D6"
          bottomColor="rgba(255,182,193,0.55)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/85">
                Special Offers · Sample Demo Promotions
              </p>
              <h2 className="text-[#432D23]">
                Sweet Ways To Share More Scoops
              </h2>
            </div>
            <p className="text-[13px] font-medium text-[#5C4033] max-w-sm">
              Note: All promotional offers below are frontend sample demonstrations for previewing bundle interactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {SPECIAL_OFFERS.map((offer, idx) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`rounded-[28px] p-6 sm:p-8 border border-[#5C4033]/14 flex flex-col justify-between gap-6 ${
                  idx === 0
                    ? 'bg-[#FFF1D6]'
                    : idx === 1
                      ? 'bg-[#A8DADC]/75'
                      : idx === 2
                        ? 'bg-[#CDB4DB]/75'
                        : 'bg-[#FFF8EB]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold text-[#5C4033]/85">
                      {offer.highlightNote}
                    </span>
                    <span className="text-[12px] font-bold tracking-wider text-[#432D23] font-mono">
                      {offer.code}
                    </span>
                  </div>

                  <h3 className="text-[#432D23] font-bold">{offer.title}</h3>

                  <p className="text-[14px] text-[#5C4033] leading-[1.64]">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#5C4033]/12 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5C4033]/80">
                    <Gift className="w-4 h-4" />
                    Demo preview offer
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      if (offer.targetCategory) {
                        onExploreCategory(offer.targetCategory);
                      } else {
                        onApplyOffer(offer);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] transition-colors cursor-pointer"
                  >
                    {offer.actionLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — CUSTOMER REVIEWS (CLEARLY LABELLED PLACEHOLDER CONTENT) */}
      <section id="reviews" className="bg-[#FFF1D6]">
        <MeltingWaveDivider
          topColor="rgba(255,182,193,0.55)"
          bottomColor="#FFF1D6"
          flip
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/75">
                Guest Impressions · Sample Placeholder Layout
              </p>
              <h2 className="text-[#432D23]">
                How Customer Reviews Will Shine Here
              </h2>
            </div>
            <p className="text-[13px] text-[#5C4033] max-w-sm">
              Clearly labelled placeholder cards ready to display genuine guest reviews once live store feedback is collected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLACEHOLDER_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`rounded-[26px] p-6 sm:p-7 border border-[#5C4033]/12 flex flex-col justify-between gap-6 ${SURFACE_SOFT_BG[review.surface]}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#5C4033]/80">
                      {review.sampleLabel}
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars sample rating`}
                    >
                      {Array.from({ length: review.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-3.5 h-3.5 fill-[#5C4033] text-[#5C4033]"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-[15px] text-[#432D23] leading-[1.66]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#5C4033]/10 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold text-[#432D23] shrink-0 ${SURFACE_BG[review.surface]}`}
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-[#432D23] truncate">
                      {review.visitorLabel}
                    </p>
                    <p className="text-[12px] text-[#5C4033]/80 truncate">
                      Featured Scoop: {review.flavourMentioned}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
