import React, { useEffect, useState } from 'react';
import { Heart, Plus, X } from 'lucide-react';
import { SCOOP_STYLE_MULTIPLIER } from '../data/storeData';
import type { FlavourItem, ScoopStyle } from '../types/store';
import {
  FlavourArtwork,
  ResilientImage,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface ProductModalProps {
  flavour: FlavourItem | null;
  isFavourite: boolean;
  onClose: () => void;
  onToggleFavourite: (id: string) => void;
  onAddToCart: (flavour: FlavourItem, style: ScoopStyle) => void;
}

const STYLES: ScoopStyle[] = ['Single Scoop', 'Double Scoop', 'Take-Home Pint'];

export function ProductModal({
  flavour,
  isFavourite,
  onClose,
  onToggleFavourite,
  onAddToCart,
}: ProductModalProps) {
  const [selectedStyle, setSelectedStyle] = useState<ScoopStyle>('Single Scoop');

  useEffect(() => {
    setSelectedStyle('Single Scoop');
  }, [flavour?.id]);

  useEffect(() => {
    if (!flavour) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flavour, onClose]);

  if (!flavour) return null;

  const computedPrice =
    flavour.price + SCOOP_STYLE_MULTIPLIER[selectedStyle].extra;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${flavour.name} flavour details`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#432D23]/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full rounded-[32px] overflow-hidden bg-[#FFF1D6] border border-[#5C4033]/18 shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close flavour details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFF1D6]/95 text-[#432D23] flex items-center justify-center shadow-sm hover:bg-[#FFB6C1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Left */}
        <div
          className={`md:col-span-5 min-h-[240px] md:min-h-[420px] ${SURFACE_SOFT_BG[flavour.surface]}`}
        >
          {flavour.image ? (
            <ResilientImage
              src={flavour.image}
              alt={flavour.name}
              surface={flavour.surface}
              className="w-full h-full object-cover"
            />
          ) : flavour.illustrationKey ? (
            <FlavourArtwork illustrationKey={flavour.illustrationKey} />
          ) : null}
        </div>

        {/* Contiguous Purchase Module Right */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3.5">
            <p className="text-[12px] font-semibold text-[#5C4033]/80">
              {flavour.category}
              {flavour.isBestseller ? ' · Parlour Bestseller' : ''}
              {flavour.isSeasonal ? ' · Seasonal Batch' : ''}
            </p>

            <h3 className="text-[#432D23] font-bold text-[24px] leading-tight pr-8">
              {flavour.name}
            </h3>

            <p className="text-[14.5px] text-[#5C4033] leading-[1.65]">
              {flavour.fullDescription}
            </p>

            <div className="space-y-1 text-[13px] text-[#5C4033]">
              <p>
                <strong className="text-[#432D23]">Tasting Notes:</strong>{' '}
                {flavour.tastingNotes.join(' · ')}
              </p>
              <p>
                <strong className="text-[#432D23]">Parlour Pairing:</strong>{' '}
                {flavour.servingSuggestion}
              </p>
            </div>

            {/* Serve Style Picker */}
            <div className="pt-2 space-y-2">
              <span className="block text-[13px] font-semibold text-[#432D23]">
                Select Scoop Format
              </span>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((style) => {
                  const active = selectedStyle === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setSelectedStyle(style)}
                      className={`px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                        active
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

          {/* Price + Buy Actions */}
          <div className="pt-4 border-t border-[#5C4033]/12 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] text-[#5C4033]/75">Price</span>
              <span className="text-[24px] font-extrabold text-[#432D23] tabular-nums">
                ${computedPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleFavourite(flavour.id)}
                aria-label={
                  isFavourite ? 'Remove from favourites' : 'Save to favourites'
                }
                aria-pressed={isFavourite}
                className="w-11 h-11 rounded-full bg-[#FFF8EB] border border-[#5C4033]/15 text-[#432D23] flex items-center justify-center hover:bg-[#FFE4E9] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${isFavourite ? 'fill-[#5C4033]' : ''}`}
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(flavour, selectedStyle);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add To Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
