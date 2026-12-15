import React from 'react';
import { Instagram, Facebook, Share2, ArrowUp } from 'lucide-react';
import { BRAND, CATEGORY_TILES } from '../data/storeData';
import type { FlavourCategory } from '../types/store';
import { BrandLogoMark, MeltingWaveDivider } from './DessertIllustrations';

interface FooterProps {
  onSelectCategory: (category: FlavourCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#5C4033] text-[#FFF1D6]">
      <MeltingWaveDivider topColor="#FFF1D6" bottomColor="#5C4033" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#FFF1D6]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="w-10 h-10" />
              <span className="text-[20px] font-bold tracking-tight text-[#FFF1D6]">
                {BRAND.name}
              </span>
            </div>
            <p className="text-[14px] text-[#FFF1D6]/85 leading-[1.65] max-w-xs">
              {BRAND.tagline} Handcrafted scoops, warm waffle cones, and colourful dessert joy.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#gallery"
                aria-label="Scoop Society Gallery"
                className="w-10 h-10 rounded-full bg-[#FFF1D6]/12 text-[#FFF1D6] hover:bg-[#FFB6C1] hover:text-[#432D23] transition-colors flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#about"
                aria-label="Scoop Society Community"
                className="w-10 h-10 rounded-full bg-[#FFF1D6]/12 text-[#FFF1D6] hover:bg-[#A8DADC] hover:text-[#432D23] transition-colors flex items-center justify-center"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Share Scoop Society"
                className="w-10 h-10 rounded-full bg-[#FFF1D6]/12 text-[#FFF1D6] hover:bg-[#CDB4DB] hover:text-[#432D23] transition-colors flex items-center justify-center"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-[14px] font-semibold text-[#FFB6C1]">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-[14px] text-[#FFF1D6]/85">
              <li>
                <a href="#home" className="hover:text-[#FFB6C1] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#flavours" className="hover:text-[#FFB6C1] transition-colors">
                  Our Flavours
                </a>
              </li>
              <li>
                <a href="#bestsellers" className="hover:text-[#FFB6C1] transition-colors">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FFB6C1] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#FFB6C1] transition-colors">
                  Special Offers
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFB6C1] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-[14px] font-semibold text-[#A8DADC]">
              Categories
            </h5>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#FFF1D6]/85">
              {CATEGORY_TILES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className="text-left hover:text-[#FFB6C1] transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-[14px] font-semibold text-[#CDB4DB]">
              Parlour Contact
            </h5>
            <div className="space-y-2 text-[13.5px] text-[#FFF1D6]/85 leading-[1.6]">
              <p>{BRAND.contactAddress}</p>
              <p className="tabular-nums">{BRAND.contactPhone}</p>
              <p>{BRAND.contactEmail}</p>
              <p className="text-[#FFF1D6]/70 pt-1">{BRAND.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#FFF1D6]/75">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Frontend store showcase — demo cart &amp; sample content only.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#FFF1D6] hover:text-[#FFB6C1] transition-colors font-medium cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
