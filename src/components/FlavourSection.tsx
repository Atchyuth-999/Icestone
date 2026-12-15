import React from 'react';
import { motion } from 'motion/react';
import { Heart, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import type { FlavourCategory, FlavourItem } from '../types/store';
import {
  FlavourArtwork,
  ResilientImage,
  SURFACE_BG,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface FlavourSectionProps {
  flavours: FlavourItem[];
  selectedCategory: FlavourCategory | 'All';
  onSelectCategory: (cat: FlavourCategory | 'All') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showFavouritesOnly: boolean;
  onToggleFavouritesOnly: () => void;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onAddToCart: (flavour: FlavourItem) => void;
  onSelectFlavour: (flavour: FlavourItem) => void;
}

const FILTER_CATEGORIES: Array<FlavourCategory | 'All'> = [
  'All',
  'Classic Scoops',
  'Fruit Flavours',
  'Chocolate Collection',
  'Premium Gelato',
  'Sundaes',
  'Ice Cream Cakes',
  'Milkshakes',
  'Seasonal Specials',
];

export function FlavourSection({
  flavours,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  showFavouritesOnly,
  onToggleFavouritesOnly,
  favourites,
  onToggleFavourite,
  onAddToCart,
  onSelectFlavour,
}: FlavourSectionProps) {
  const filteredFlavours = flavours.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesFav = !showFavouritesOnly || favourites.includes(item.id);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.shortDescription.toLowerCase().includes(q) ||
      item.tastingNotes.some((n) => n.toLowerCase().includes(q));
    return matchesCategory && matchesFav && matchesSearch;
  });

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || showFavouritesOnly;

  return (
    <section id="flavours" className="py-16 md:py-24 bg-[#FFF1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/75">
              Our Signature Flavours · 10 Handcrafted Creations
            </p>
            <h2 className="text-[#432D23]">
              Scoops Designed To Brighten Every Craving
            </h2>
            <p className="text-[#5C4033] text-[15px]">
              From velvety Belgian cocoa to sun-ripened Alphonso mango and crisp cookie swirls, tap any flavour to explore tasting notes or add straight to your bag.
            </p>
          </div>

          {/* Search & Favourites Filter */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#5C4033]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search flavours or notes..."
                aria-label="Search ice cream flavours"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FFF8EB] border border-[#5C4033]/18 text-[14px] text-[#5C4033] placeholder:text-[#5C4033]/55 focus:border-[#5C4033] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C4033]/70 hover:text-[#432D23] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleFavouritesOnly}
              aria-pressed={showFavouritesOnly}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer ${
                showFavouritesOnly
                  ? 'bg-[#FFB6C1] text-[#432D23] border-[#5C4033]/25'
                  : 'bg-[#FFF8EB] text-[#5C4033] border-[#5C4033]/15 hover:bg-[#FFE4E9]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${showFavouritesOnly ? 'fill-[#5C4033]' : ''}`}
              />
              Saved ({favourites.length})
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter flavours by category"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-9 -mx-1 px-1"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer border ${
                  active
                    ? 'bg-[#5C4033] text-[#FFF1D6] border-[#5C4033]'
                    : 'bg-[#FFF8EB] text-[#5C4033] border-[#5C4033]/15 hover:bg-[#FFB6C1]/45'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Empty Filter State */}
        {filteredFlavours.length === 0 ? (
          <div className="rounded-[28px] bg-[#FFF8EB] border border-[#5C4033]/12 p-12 text-center space-y-4">
            <SlidersHorizontal className="w-8 h-8 text-[#5C4033]/65 mx-auto" />
            <h3 className="text-[#432D23]">No matching scoops right now</h3>
            <p className="text-[#5C4033] text-[15px] max-w-md mx-auto">
              Try another flavour keyword or reset your filters to view all ten Scoop Society creations.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
                if (showFavouritesOnly) onToggleFavouritesOnly();
              }}
              className="px-6 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold cursor-pointer"
            >
              Show All Flavours
            </button>
          </div>
        ) : (
          /* Asymmetrical Editorial Product Grid — Varied surface tones & proportions */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredFlavours.map((flavour, index) => {
              const isFav = favourites.includes(flavour.id);
              const isWideEditorial =
                !hasActiveFilters && Boolean(flavour.featuredSpan);

              // Subtle distinct frame shape rhythm across cards
              const imageRadiusClass =
                index % 3 === 0
                  ? 'rounded-[22px]'
                  : index % 3 === 1
                    ? 'rounded-t-[120px] rounded-b-[20px]'
                    : 'rounded-[28px_12px_28px_12px]';

              return (
                <motion.article
                  key={flavour.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.04, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative rounded-[28px] p-5 sm:p-6 border border-[#5C4033]/12 transition-transform duration-200 hover:-translate-y-1 flex flex-col ${
                    isWideEditorial
                      ? `lg:col-span-2 lg:flex-row lg:items-center gap-6 ${SURFACE_BG[flavour.surface]}/65`
                      : `justify-between gap-4 ${SURFACE_SOFT_BG[flavour.surface]}`
                  }`}
                >
                  {/* Visual Media Container */}
                  <div
                    onClick={() => onSelectFlavour(flavour)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectFlavour(flavour);
                      }
                    }}
                    aria-label={`View details for ${flavour.name}`}
                    className={`relative overflow-hidden cursor-pointer shrink-0 bg-[#FFF8EB] ${imageRadiusClass} ${
                      isWideEditorial
                        ? 'w-full lg:w-[46%] aspect-[4/3]'
                        : 'w-full aspect-[4/3]'
                    }`}
                  >
                    {flavour.image ? (
                      <ResilientImage
                        src={flavour.image}
                        alt={`${flavour.name} artisanal ice cream`}
                        surface={flavour.surface}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : flavour.illustrationKey ? (
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-105">
                        <FlavourArtwork illustrationKey={flavour.illustrationKey} />
                      </div>
                    ) : null}

                    {/* Favourite Heart Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavourite(flavour.id);
                      }}
                      aria-label={
                        isFav
                          ? `Remove ${flavour.name} from saved flavours`
                          : `Save ${flavour.name} to favourites`
                      }
                      aria-pressed={isFav}
                      className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#FFF1D6]/92 text-[#5C4033] border border-[#5C4033]/15 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#5C4033] text-[#5C4033]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2">
                      {/* Clean unboxed metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-[#5C4033]/80">
                        <span>{flavour.category}</span>
                        {flavour.isBestseller && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#432D23] underline decoration-[#5C4033]/35 underline-offset-4">
                              Bestseller
                            </span>
                          </>
                        )}
                        {!flavour.isBestseller && flavour.isSeasonal && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#432D23]">Seasonal Batch</span>
                          </>
                        )}
                      </div>

                      <h4 className="text-[#432D23] font-bold">
                        <button
                          type="button"
                          onClick={() => onSelectFlavour(flavour)}
                          className="text-left hover:underline decoration-2 underline-offset-4 cursor-pointer"
                        >
                          {flavour.name}
                        </button>
                      </h4>

                      <p className="text-[14px] text-[#5C4033] leading-[1.6]">
                        {flavour.shortDescription}
                      </p>

                      {isWideEditorial && (
                        <p className="text-[12px] font-medium text-[#5C4033]/80 pt-1">
                          Notes: {flavour.tastingNotes.join(' · ')}
                        </p>
                      )}
                    </div>

                    {/* Footer Price + Actions */}
                    <div className="pt-3 border-t border-[#5C4033]/10 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] font-medium text-[#5C4033]/75">
                          Single Scoop
                        </span>
                        <span className="text-[18px] font-bold text-[#432D23] tabular-nums">
                          ${flavour.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectFlavour(flavour)}
                          className="px-3.5 py-2 rounded-full text-[13px] font-semibold text-[#5C4033] hover:bg-[#FFF1D6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(flavour)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
