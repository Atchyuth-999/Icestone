import React, { useState } from 'react';
import type { BrandSurface, FlavourItem } from '../types/store';

export const SURFACE_BG: Record<BrandSurface, string> = {
  pink: 'bg-[#FFB6C1]',
  cream: 'bg-[#FFF1D6]',
  mint: 'bg-[#A8DADC]',
  lavender: 'bg-[#CDB4DB]',
};

export const SURFACE_SOFT_BG: Record<BrandSurface, string> = {
  pink: 'bg-[#FFE4E9]',
  cream: 'bg-[#FFF8EB]',
  mint: 'bg-[#DFF1F2]',
  lavender: 'bg-[#EAE0F1]',
};

export function BrandLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="23" fill="#FFF1D6" stroke="#5C4033" strokeWidth="2" />
      {/* Waffle cone */}
      <path d="M16.5 25L24 41L31.5 25H16.5Z" fill="#E8B97E" stroke="#5C4033" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M19.5 29H28.5M21.5 34H26.5" stroke="#5C4033" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      {/* Bottom scoop — Mint */}
      <circle cx="19" cy="22" r="6.5" fill="#A8DADC" stroke="#5C4033" strokeWidth="1.8" />
      {/* Right scoop — Lavender */}
      <circle cx="29" cy="22" r="6.5" fill="#CDB4DB" stroke="#5C4033" strokeWidth="1.8" />
      {/* Top scoop — Strawberry Pink */}
      <circle cx="24" cy="15.5" r="7.2" fill="#FFB6C1" stroke="#5C4033" strokeWidth="1.8" />
      {/* Cherry crown */}
      <circle cx="24" cy="7.5" r="2.6" fill="#5C4033" />
      <path d="M24 5.5C25.5 3.5 28 3.5 29.2 4.6" stroke="#5C4033" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function MeltingWaveDivider({
  topColor = '#FFB6C1',
  bottomColor = '#FFF1D6',
  flip = false,
}: {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-12 sm:h-16 md:h-20 block ${flip ? 'scale-x-[-1]' : ''}`}
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V32C1395 32 1380 74 1335 74C1290 74 1280 28 1225 28C1170 28 1152 84 1098 84C1044 84 1030 38 972 38C914 38 898 68 845 68C792 68 776 22 715 22C654 22 634 86 572 86C510 86 492 34 432 34C372 34 352 72 292 72C232 72 214 26 150 26C86 26 62 66 0 54V0Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}

export function FloatingBerryAccent({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 54C21 54 14 40 16 28C18 19 25 16 32 16C39 16 46 19 48 28C50 40 43 54 32 54Z"
        fill="#FFB6C1"
        stroke="#5C4033"
        strokeWidth="2.4"
      />
      <path
        d="M23 18C24 12 28 10 32 14C36 10 40 12 41 18C37 17 34 19 32 21C30 19 27 17 23 18Z"
        fill="#A8DADC"
        stroke="#5C4033"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="29" r="1.7" fill="#5C4033" />
      <circle cx="33" cy="26" r="1.7" fill="#5C4033" />
      <circle cx="39" cy="31" r="1.7" fill="#5C4033" />
      <circle cx="28" cy="39" r="1.7" fill="#5C4033" />
      <circle cx="36" cy="41" r="1.7" fill="#5C4033" />
      <circle cx="32" cy="47" r="1.7" fill="#5C4033" />
    </svg>
  );
}

export function FloatingSwirlAccent({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="#CDB4DB" opacity="0.55" />
      <path
        d="M32 16C40 16 46 22 46 30C46 38 39 44 31 44C24 44 19 39 19 32C19 26 24 22 30 22C35 22 38 25 38 30C38 34 35 36 31 36"
        stroke="#5C4033"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FlavourArtwork({
  illustrationKey,
  className = 'w-full h-full',
}: {
  illustrationKey: NonNullable<FlavourItem['illustrationKey']>;
  className?: string;
}) {
  switch (illustrationKey) {
    case 'cookies-cream':
      return (
        <svg viewBox="0 0 400 300" fill="none" className={className} role="img" aria-label="Cookies and Cream scoop illustration">
          <rect width="400" height="300" fill="#EAE0F1" />
          <circle cx="200" cy="155" r="108" fill="#CDB4DB" opacity="0.55" />
          {/* Ceramic dessert cup */}
          <path d="M128 190H272L254 252C250 264 238 272 225 272H175C162 272 150 264 146 252L128 190Z" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
          <path d="M138 214H262" stroke="#CDB4DB" strokeWidth="6" strokeLinecap="round" />
          {/* Left scoop */}
          <circle cx="166" cy="158" r="46" fill="#FFF8EB" stroke="#5C4033" strokeWidth="3" />
          {/* Right scoop */}
          <circle cx="234" cy="158" r="46" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
          {/* Top scoop */}
          <circle cx="200" cy="112" r="50" fill="#FFF8EB" stroke="#5C4033" strokeWidth="3" />
          {/* Cookie wafer stuck in top */}
          <g transform="rotate(22 246 82)">
            <rect x="220" y="64" width="44" height="38" rx="19" fill="#5C4033" />
            <rect x="226" y="70" width="32" height="26" rx="13" stroke="#FFF1D6" strokeWidth="2.5" strokeDasharray="4 4" />
          </g>
          {/* Chocolate cookie crumbs */}
          <rect x="180" y="96" width="11" height="9" rx="3" fill="#5C4033" transform="rotate(14 180 96)" />
          <rect x="208" y="106" width="13" height="10" rx="3" fill="#5C4033" transform="rotate(-18 208 106)" />
          <rect x="192" y="128" width="10" height="8" rx="2.5" fill="#5C4033" transform="rotate(28 192 128)" />
          <rect x="150" y="148" width="11" height="9" rx="3" fill="#5C4033" transform="rotate(-12 150 148)" />
          <rect x="234" y="146" width="12" height="9" rx="3" fill="#5C4033" transform="rotate(20 234 146)" />
          <circle cx="170" cy="172" r="4.5" fill="#5C4033" />
          <circle cx="222" cy="170" r="5" fill="#5C4033" />
          <circle cx="202" cy="84" r="4" fill="#5C4033" />
        </svg>
      );

    case 'blueberry-cheesecake':
      return (
        <svg viewBox="0 0 400 300" fill="none" className={className} role="img" aria-label="Blueberry Cheesecake scoop illustration">
          <rect width="400" height="300" fill="#EAE0F1" />
          <ellipse cx="200" cy="245" rx="115" ry="22" fill="#CDB4DB" />
          {/* Chilled stoneware dish */}
          <path d="M116 196H284C278 232 248 254 200 254C152 254 122 232 116 196Z" fill="#FFF8EB" stroke="#5C4033" strokeWidth="3" />
          {/* Cheesecake scoops */}
          <circle cx="164" cy="160" r="45" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
          <circle cx="236" cy="160" r="45" fill="#FFF8EB" stroke="#5C4033" strokeWidth="3" />
          <circle cx="200" cy="114" r="52" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
          {/* Blueberry lavender compote drip */}
          <path
            d="M156 102C168 72 232 72 244 102C247 112 240 124 233 119C227 115 224 138 214 138C204 138 205 114 195 116C185 118 184 145 174 143C165 141 168 117 160 117C154 117 153 108 156 102Z"
            fill="#CDB4DB"
            stroke="#5C4033"
            strokeWidth="2.5"
          />
          {/* Plump blueberries */}
          <circle cx="186" cy="70" r="11" fill="#5C4033" />
          <circle cx="183" cy="67" r="3" fill="#CDB4DB" />
          <circle cx="212" cy="66" r="12" fill="#5C4033" />
          <circle cx="209" cy="63" r="3.2" fill="#CDB4DB" />
          <circle cx="144" cy="186" r="9" fill="#5C4033" />
          <circle cx="258" cy="185" r="9" fill="#5C4033" />
          {/* Graham biscuit crumble dots */}
          <circle cx="170" cy="162" r="4" fill="#D9A066" />
          <circle cx="180" cy="172" r="3.5" fill="#D9A066" />
          <circle cx="222" cy="158" r="4.5" fill="#D9A066" />
          <circle cx="238" cy="172" r="3.5" fill="#D9A066" />
          <circle cx="202" cy="152" r="4" fill="#D9A066" />
        </svg>
      );

    case 'salted-caramel':
      return (
        <svg viewBox="0 0 400 300" fill="none" className={className} role="img" aria-label="Salted Caramel waffle scoop illustration">
          <rect width="400" height="300" fill="#FFE4E9" />
          <circle cx="200" cy="150" r="112" fill="#FFB6C1" opacity="0.55" />
          {/* Waffle cone */}
          <path d="M150 165H250L200 278L150 165Z" fill="#E8B97E" stroke="#5C4033" strokeWidth="3" strokeLinejoin="round" />
          <path d="M164 192H236M175 218H225M186 244H214" stroke="#5C4033" strokeWidth="2" opacity="0.45" />
          <path d="M174 166L210 250M200 166L200 272M226 166L190 250" stroke="#5C4033" strokeWidth="2" opacity="0.35" />
          {/* Creamy caramel scoops */}
          <circle cx="200" cy="138" r="54" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
          <circle cx="200" cy="86" r="46" fill="#F8DFB8" stroke="#5C4033" strokeWidth="3" />
          {/* Amber caramel drizzle */}
          <path
            d="M158 76C174 48 228 48 242 78C246 88 238 98 232 94C226 90 226 116 216 116C207 116 208 92 199 94C190 96 190 124 180 122C172 120 175 94 166 95C158 96 154 84 158 76Z"
            fill="#D9944A"
            stroke="#5C4033"
            strokeWidth="2.5"
          />
          {/* Sea salt flakes */}
          <rect x="186" y="64" width="6" height="6" rx="1.5" fill="#FFF8EB" transform="rotate(24 186 64)" />
          <rect x="208" y="60" width="5.5" height="5.5" rx="1.5" fill="#FFF8EB" transform="rotate(-15 208 60)" />
          <rect x="198" y="76" width="5" height="5" rx="1.5" fill="#FFF8EB" transform="rotate(40 198 76)" />
          <rect x="220" y="76" width="5" height="5" rx="1.5" fill="#FFF8EB" />
        </svg>
      );

    case 'mint-choco-chip':
      return (
        <svg viewBox="0 0 400 300" fill="none" className={className} role="img" aria-label="Mint Chocolate Chip scoop illustration">
          <rect width="400" height="300" fill="#DFF1F2" />
          <circle cx="200" cy="148" r="108" fill="#A8DADC" opacity="0.65" />
          {/* Crisp waffle bowl */}
          <path d="M126 184H274L252 254H148L126 184Z" fill="#E8B97E" stroke="#5C4033" strokeWidth="3" strokeLinejoin="round" />
          <path d="M138 206H262M145 228H255" stroke="#5C4033" strokeWidth="2" opacity="0.4" />
          <path d="M164 184L174 254M200 184V254M236 184L226 254" stroke="#5C4033" strokeWidth="2" opacity="0.4" />
          {/* Mint scoops */}
          <circle cx="164" cy="152" r="46" fill="#A8DADC" stroke="#5C4033" strokeWidth="3" />
          <circle cx="236" cy="152" r="46" fill="#BFE5E7" stroke="#5C4033" strokeWidth="3" />
          <circle cx="200" cy="108" r="50" fill="#A8DADC" stroke="#5C4033" strokeWidth="3" />
          {/* Mint leaf crown */}
          <path d="M200 60C202 42 222 36 234 44C226 58 214 64 200 60Z" fill="#77B5B8" stroke="#5C4033" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M200 60C196 44 180 40 170 48C178 60 189 64 200 60Z" fill="#A8DADC" stroke="#5C4033" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Dark chocolate flecks */}
          <path d="M184 94L196 90L192 103Z" fill="#5C4033" />
          <path d="M214 96L226 102L216 110Z" fill="#5C4033" />
          <path d="M196 122L210 120L204 132Z" fill="#5C4033" />
          <path d="M150 144L162 140L158 153Z" fill="#5C4033" />
          <path d="M236 140L248 148L236 154Z" fill="#5C4033" />
          <path d="M174 166L185 162L180 174Z" fill="#5C4033" />
          <path d="M218 164L230 168L220 176Z" fill="#5C4033" />
        </svg>
      );

    case 'black-forest':
      return (
        <svg viewBox="0 0 400 300" fill="none" className={className} role="img" aria-label="Black Forest cherry chocolate scoop illustration">
          <rect width="400" height="300" fill="#FFE4E9" />
          <circle cx="200" cy="148" r="108" fill="#FFB6C1" opacity="0.6" />
          {/* Fluted sundae glass */}
          <path d="M132 184H268L244 238H156L132 184Z" fill="#FFF8EB" stroke="#5C4033" strokeWidth="3" strokeLinejoin="round" />
          <path d="M188 238H212L222 264H178L188 238Z" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" strokeLinejoin="round" />
          <line x1="158" y1="264" x2="242" y2="264" stroke="#5C4033" strokeWidth="4" strokeLinecap="round" />
          {/* Dark chocolate scoops */}
          <circle cx="168" cy="152" r="44" fill="#6D4C3D" stroke="#5C4033" strokeWidth="3" />
          <circle cx="232" cy="152" r="44" fill="#5C4033" stroke="#432D23" strokeWidth="3" />
          {/* Whipped vanilla swirl top */}
          <path
            d="M158 122C158 92 178 78 200 78C222 78 242 92 242 122C242 132 232 138 220 138H180C168 138 158 132 158 122Z"
            fill="#FFF1D6"
            stroke="#5C4033"
            strokeWidth="3"
          />
          {/* Cherry ripple drizzle */}
          <path
            d="M172 98C185 88 215 88 228 98C228 106 218 118 210 116C202 114 202 104 194 106C186 108 184 124 176 120C170 116 168 102 172 98Z"
            fill="#E06D82"
          />
          {/* Ruby cherry on top */}
          <circle cx="200" cy="64" r="15" fill="#C94A63" stroke="#5C4033" strokeWidth="2.8" />
          <circle cx="195" cy="59" r="3.5" fill="#FFB6C1" />
          <path d="M204 51C212 38 224 36 232 42" stroke="#5C4033" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CategoryVisualArt({
  iconKey,
  className = 'w-full h-full',
}: {
  iconKey: 'cake' | 'milkshake';
  className?: string;
}) {
  if (iconKey === 'cake') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className={className} role="img" aria-label="Ice Cream Cake illustration">
        <rect width="320" height="220" fill="#EAE0F1" />
        <ellipse cx="160" cy="176" rx="96" ry="18" fill="#CDB4DB" />
        <rect x="88" y="96" width="144" height="72" rx="14" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" />
        <rect x="88" y="130" width="144" height="16" fill="#FFB6C1" />
        {/* Dripping frosting */}
        <path
          d="M88 106C88 94 98 86 110 86H210C222 86 232 94 232 106V112C222 112 220 128 210 128C200 128 198 110 186 110C174 110 172 132 160 132C148 132 146 112 134 112C122 112 120 126 110 126C100 126 98 112 88 112V106Z"
          fill="#CDB4DB"
          stroke="#5C4033"
          strokeWidth="2.6"
        />
        {/* Topper scoops */}
        <circle cx="128" cy="76" r="14" fill="#FFB6C1" stroke="#5C4033" strokeWidth="2.5" />
        <circle cx="160" cy="70" r="16" fill="#A8DADC" stroke="#5C4033" strokeWidth="2.5" />
        <circle cx="192" cy="76" r="14" fill="#FFF8EB" stroke="#5C4033" strokeWidth="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 220" fill="none" className={className} role="img" aria-label="Hand-spun Milkshake illustration">
      <rect width="320" height="220" fill="#DFF1F2" />
      <circle cx="160" cy="112" r="82" fill="#A8DADC" opacity="0.55" />
      {/* Striped straw */}
      <path d="M182 32L166 90" stroke="#5C4033" strokeWidth="6" strokeLinecap="round" />
      <path d="M182 32L166 90" stroke="#FFB6C1" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
      {/* Tall glass */}
      <path d="M118 82H202L188 186H132L118 82Z" fill="#FFF1D6" stroke="#5C4033" strokeWidth="3" strokeLinejoin="round" />
      <path d="M126 112C144 104 176 120 194 110L186 178H134L126 112Z" fill="#FFB6C1" opacity="0.85" />
      {/* Whipped top */}
      <path
        d="M120 82C122 58 140 46 160 46C180 46 198 58 200 82H120Z"
        fill="#FFF8EB"
        stroke="#5C4033"
        strokeWidth="3"
      />
      <circle cx="160" cy="40" r="9" fill="#5C4033" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  surface = 'cream',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  surface?: BrandSurface;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${SURFACE_SOFT_BG[surface]}`}
      >
        <BrandLogoMark className="w-14 h-14 mb-3" />
        <p className="text-sm font-semibold text-[#5C4033]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
