import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_TILES } from '../data/storeData';
import type { FlavourCategory } from '../types/store';
import {
  CategoryVisualArt,
  MeltingWaveDivider,
  ResilientImage,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface CategorySectionProps {
  onExploreCategory: (category: FlavourCategory) => void;
}

export function CategorySection({ onExploreCategory }: CategorySectionProps) {
  return (
    <section id="categories" className="bg-[#FFF1D6]">
      <MeltingWaveDivider
        topColor="rgba(205,180,219,0.45)"
        bottomColor="#FFF1D6"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/75">
              Explore By Category · Eight Ways To Treat Yourself
            </p>
            <h2 className="text-[#432D23]">
              Pick Your Mood, We&apos;ll Grab The Scoop
            </h2>
          </div>
          <p className="text-[14px] text-[#5C4033] max-w-sm">
            Select any category below to filter our signature flavours menu directly.
          </p>
        </div>

        {/* Asymmetrical 8-Category Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CATEGORY_TILES.map((cat, idx) => {
            const isHighlighted = idx === 1 || idx === 4;
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onExploreCategory(cat.name)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.04 }}
                className={`group text-left rounded-[26px] overflow-hidden border border-[#5C4033]/12 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(92,64,51,0.1)] flex flex-col cursor-pointer ${
                  SURFACE_SOFT_BG[cat.surface]
                } ${isHighlighted ? 'sm:row-span-1' : ''}`}
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#FFF8EB]">
                  {cat.image ? (
                    <ResilientImage
                      src={cat.image}
                      alt={cat.name}
                      surface={cat.surface}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : cat.iconKey === 'cake' || cat.iconKey === 'milkshake' ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <CategoryVisualArt iconKey={cat.iconKey} />
                    </div>
                  ) : null}
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-[#5C4033]/75">
                      {cat.itemCountLabel}
                    </p>
                    <h4 className="text-[#432D23] font-bold">{cat.name}</h4>
                    <p className="text-[13px] text-[#5C4033] leading-[1.5]">
                      {cat.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#432D23] pt-1">
                    Browse category
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
