import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/storeData';
import { BrandLogoMark } from './DessertIllustrations';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOrderNow: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'flavours', label: 'Our Flavours', href: '#flavours' },
  { id: 'bestsellers', label: 'Best Sellers', href: '#bestsellers' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart, onOrderNow }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF1D6]/95 backdrop-blur-md border-b border-[#5C4033]/12 shadow-[0_6px_24px_rgba(92,64,51,0.06)]'
          : 'bg-[#FFB6C1]/95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo + Single-line Wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded-lg"
        >
          <BrandLogoMark className="w-9 h-9 transition-transform duration-200 group-hover:rotate-6" />
          <span className="text-lg font-bold tracking-tight text-[#5C4033] whitespace-nowrap shrink-0">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#432D23] font-semibold'
                    : 'text-[#5C4033]/85 hover:text-[#432D23]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#5C4033] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Cart + Order Now CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF1D6] text-[#5C4033] border border-[#5C4033]/15 hover:bg-[#FFF8EB] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOrderNow}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF1D6] text-[#5C4033] border border-[#5C4033]/15 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF1D6] border-b border-[#5C4033]/15 px-4 pt-3 pb-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-4 py-3 rounded-[14px] text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFB6C1]/60 text-[#432D23] font-semibold'
                      : 'text-[#5C4033] hover:bg-[#FFF8EB]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOrderNow();
              }}
              className="mt-2 w-full py-3 px-5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold cursor-pointer"
            >
              Order Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
