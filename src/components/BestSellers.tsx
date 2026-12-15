import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Plus, Star } from 'lucide-react';
import { FLAVOURS, SCOOP_STYLE_MULTIPLIER } from '../data/storeData';
import type { FlavourItem, ScoopStyle } from '../types/store';
import { MeltingWaveDivider, ResilientImage } from './DessertIllustrations';

interface BestSellersProps {
  onAddToCart: (flavour: FlavourItem, style?: ScoopStyle) => void;
  onSelectFlavour: (flavour: FlavourItem) => void;
}

const SCOOP_STYLES: ScoopStyle[] = [
  'Single Scoop',
  'Double Scoop',
  'Take-Home Pint',
];

export function BestSellers({ onAddToCart, onSelectFlavour }: BestSellersProps) {
  const bestsellers = FLAVOURS.filter((f) => f.isBestseller);
  const lead = bestsellers[0]; // Strawberry Swirl
  const secondary = bestsellers.slice(1, 3); // Belgian Chocolate, Pistachio Dream
  const [selectedStyle, setSelectedStyle] = useState<ScoopStyle>('Double Scoop');

  if (!lead) return null;

  const leadPrice = lead.price + SCOOP_STYLE_MULTIPLIER[selectedStyle].extra;

  return (
    <section id="bestsellers" className="bg-[#CDB4DB]/45">
      <MeltingWaveDivider topColor="#FFF1D6" bottomColor="rgba(205,180,219,0.45)" flip />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/80">
              Most Loved At The Counter · Editorial Bestsellers
            </p>
            <h2 className="text-[#432D23]">
              Three Scoops Everyone Comes Back For
            </h2>
          </div>
          <p className="text-[14px] text-[#5C4033] max-w-sm">
            Our highest-requested creations — scoopable in freshly rolled cones, chilled cups, or take-home pints.
          </p>
        </div>

        {/* #1 Editorial Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-[32px] bg-[#FFF1D6] border border-[#5C4033]/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8"
        >
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[430px] bg-[#FFB6C1]">
            {lead.image && (
              <ResilientImage
                src={lead.image}
                alt={lead.name}
                surface="pink"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute top-5 left-5 bg-[#FFF1D6] text-[#432D23] px-4 py-1.5 rounded-full text-[12px] font-bold flex items-center gap-1.5 shadow-sm">
              <Star className="w-3.5 h-3.5 fill-[#5C4033] text-[#5C4033]" />
              #1 Parlour Bestseller
            </div>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-[12px] font-semibold text-[#5C4033]/75">
                {lead.category} · {lead.tastingNotes.join(' · ')}
              </p>
              <h3 className="text-[#432D23] text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold leading-tight">
                {lead.name}
              </h3>
              <p className="text-[#5C4033] text-[15px] leading-[1.68]">
                {lead.fullDescription}
              </p>

              {/* Interactive Scoop Format Selector */}
              <div className="pt-2 space-y-2.5">
                <span className="block text-[13px] font-semibold text-[#432D23]">
                  Choose your serve
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCOOP_STYLES.map((style) => {
                    const isSelected = selectedStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setSelectedStyle(style)}
                        className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFB6C1] text-[#432D23] border-[#5C4033]'
                            : 'bg-[#FFF8EB] text-[#5C4033] border-[#5C4033]/15 hover:bg-[#FFE4E9]'
                        }`}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[12px] text-[#5C4033]/75">
                  {SCOOP_STYLE_MULTIPLIER[selectedStyle].label}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#5C4033]/12 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[12px] text-[#5C4033]/75">
                  Selected Price
                </span>
                <span className="text-[26px] font-extrabold text-[#432D23] tabular-nums">
                  ${leadPrice.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectFlavour(lead)}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#A8DADC] text-[#432D23] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#DFF1F2] transition-colors cursor-pointer"
                >
                  Tasting Notes
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(lead, selectedStyle)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add To Bag
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Secondary Oversized Bestseller Duo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {secondary.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-[28px] overflow-hidden border border-[#5C4033]/12 flex flex-col justify-between ${
                idx === 0 ? 'bg-[#FFF8EB]' : 'bg-[#A8DADC]/70'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {item.image && (
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    surface={item.surface}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                )}
                <span className="absolute top-4 left-4 bg-[#FFF1D6]/95 text-[#432D23] px-3.5 py-1 rounded-full text-[12px] font-semibold">
                  Bestseller #{idx + 2}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-2">
                  <p className="text-[12px] font-semibold text-[#5C4033]/80">
                    {item.category} · {item.tastingNotes.slice(0, 2).join(' · ')}
                  </p>
                  <h3 className="text-[#432D23] font-bold">{item.name}</h3>
                  <p className="text-[14px] text-[#5C4033] leading-[1.62]">
                    {item.fullDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#5C4033]/12 flex items-center justify-between gap-3">
                  <span className="text-[22px] font-bold text-[#432D23] tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectFlavour(item)}
                      className="px-4 py-2 rounded-full text-[13px] font-semibold text-[#432D23] hover:bg-[#FFF1D6]/80 transition-colors cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, 'Single Scoop')}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add Scoop
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
