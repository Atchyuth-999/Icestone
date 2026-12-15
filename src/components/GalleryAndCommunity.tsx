import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { BRAND, GALLERY_TILES } from '../data/storeData';
import type { GalleryTile } from '../types/store';
import {
  FlavourArtwork,
  MeltingWaveDivider,
  ResilientImage,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

export function GalleryAndCommunity() {
  const [lightboxItem, setLightboxItem] = useState<GalleryTile | null>(null);

  // Newsletter state (frontend-only validation & demo message)
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Contact form state (frontend-only validation & demo message)
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactDone, setContactDone] = useState(false);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterDone(false);
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidEmail(contactEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please write a short message (at least 10 characters).');
      return;
    }
    setContactError('');
    setContactDone(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <>
      {/* SECTION 10 — VISUAL GALLERY */}
      <section id="gallery" className="bg-[#CDB4DB]/35">
        <MeltingWaveDivider
          topColor="#FFF1D6"
          bottomColor="rgba(205,180,219,0.35)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/80">
                Parlour Gallery · Scoops, Cones &amp; Swirls
              </p>
              <h2 className="text-[#432D23]">
                A Peek Inside The {BRAND.name} Counter
              </h2>
            </div>
            <p className="text-[14px] text-[#5C4033] max-w-sm">
              Tap any photograph or dessert print to open a closer view.
            </p>
          </div>

          {/* Creative Asymmetrical Bento Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[220px] sm:auto-rows-[230px]">
            {GALLERY_TILES.map((tile, idx) => {
              const spanClass =
                idx === 0
                  ? 'sm:row-span-2'
                  : idx === 1
                    ? 'sm:col-span-2'
                    : idx === 4
                      ? 'sm:col-span-2'
                      : '';
              return (
                <motion.button
                  key={tile.id}
                  type="button"
                  onClick={() => setLightboxItem(tile)}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: idx * 0.04 }}
                  className={`group relative rounded-[24px] overflow-hidden border border-[#5C4033]/12 text-left cursor-pointer ${SURFACE_SOFT_BG[tile.surface]} ${spanClass}`}
                >
                  {tile.image ? (
                    <ResilientImage
                      src={tile.image}
                      alt={tile.title}
                      surface={tile.surface}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : tile.illustrationKey ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <FlavourArtwork illustrationKey={tile.illustrationKey} />
                    </div>
                  ) : null}

                  {/* Measured contrast scrim on hover / bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#432D23]/85 via-[#432D23]/45 to-transparent text-[#FFF1D6] translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                    <span className="block text-[11px] font-semibold text-[#FFB6C1]">
                      {tile.category}
                    </span>
                    <span className="block text-[14px] font-bold leading-snug">
                      {tile.title}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11 — NEWSLETTER & CONTACT */}
      <section id="contact" className="bg-[#FFF1D6]">
        <MeltingWaveDivider
          topColor="rgba(205,180,219,0.35)"
          bottomColor="#FFF1D6"
          flip
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22 space-y-12">
          {/* Newsletter Card */}
          <div className="rounded-[34px] bg-[#FFB6C1] border border-[#5C4033]/14 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#432D23]/80">
                Join The Scoop Club · Seasonal Flavour Alerts
              </p>
              <h2 className="text-[#432D23]">
                First Taste Of New Batches &amp; Sweet Surprises
              </h2>
              <p className="text-[15px] text-[#5C4033]">
                Sign up for our parlour notes when new seasonal fruit swirls and waffle specials roll out.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="space-y-3"
              >
                <label
                  htmlFor="newsletter-email"
                  className="block text-[13px] font-semibold text-[#432D23]"
                >
                  Email Address
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@example.com"
                    className="flex-1 px-5 py-3.5 rounded-full bg-[#FFF1D6] border border-[#5C4033]/20 text-[14px] text-[#432D23] placeholder:text-[#5C4033]/55 focus:border-[#5C4033] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#432D23] transition-colors cursor-pointer"
                  >
                    Subscribe
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                {newsletterError && (
                  <p role="alert" className="text-[13px] font-semibold text-[#432D23]">
                    {newsletterError}
                  </p>
                )}

                {newsletterDone && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-[16px] bg-[#FFF1D6] px-4 py-3 border border-[#5C4033]/15 text-[13px] text-[#432D23]"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#5C4033]" />
                    <span>
                      <strong>Demo confirmation:</strong> Thanks for trying the Scoop Club form! Because this is a frontend-only demonstration, no email address was stored or sent to a server.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Contact & Parlour Visit Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Parlour Info Left */}
            <div className="lg:col-span-5 rounded-[30px] bg-[#A8DADC]/65 border border-[#5C4033]/12 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/85">
                  Visit Or Say Hello · Contact Placeholders
                </p>
                <h3 className="text-[#432D23] font-bold">
                  Planning A Party, Cake Order, Or Flavour Question?
                </h3>
                <p className="text-[14px] text-[#5C4033] leading-[1.64]">
                  Drop us a note using the demo inquiry form. Replace the placeholder details below with your real shop address and hours anytime.
                </p>
              </div>

              <div className="space-y-3.5 text-[14px] text-[#432D23]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#5C4033]" />
                  <span>{BRAND.contactAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0 text-[#5C4033]" />
                  <span className="tabular-nums">{BRAND.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 shrink-0 text-[#5C4033]" />
                  <span>{BRAND.contactEmail}</span>
                </div>
                <p className="pt-2 text-[13px] font-medium text-[#5C4033]">
                  Hours: {BRAND.hours}
                </p>
              </div>
            </div>

            {/* Interactive Contact Form Right */}
            <div className="lg:col-span-7 rounded-[30px] bg-[#FFF8EB] border border-[#5C4033]/12 p-7 sm:p-9">
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-[#432D23]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-[14px] bg-[#FFF1D6] border border-[#5C4033]/18 text-[14px] text-[#432D23] placeholder:text-[#5C4033]/50 focus:border-[#5C4033] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-semibold text-[#432D23]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-[14px] bg-[#FFF1D6] border border-[#5C4033]/18 text-[14px] text-[#432D23] placeholder:text-[#5C4033]/50 focus:border-[#5C4033] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#432D23]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us about your favourite flavour or upcoming ice cream cake idea..."
                    className="w-full px-4 py-3 rounded-[14px] bg-[#FFF1D6] border border-[#5C4033]/18 text-[14px] text-[#432D23] placeholder:text-[#5C4033]/50 focus:border-[#5C4033] focus:outline-none resize-y"
                  />
                </div>

                {contactError && (
                  <p role="alert" className="text-[13px] font-semibold text-[#432D23]">
                    {contactError}
                  </p>
                )}

                {contactDone && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-[14px] bg-[#A8DADC]/50 px-4 py-3 border border-[#5C4033]/15 text-[13px] text-[#432D23]"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#5C4033]" />
                    <span>
                      <strong>Demo message validated!</strong> No message was transmitted — this frontend-only form demonstrates client-side validation.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold hover:bg-[#432D23] transition-colors cursor-pointer"
                >
                  Send Demo Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#432D23]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-[28px] overflow-hidden bg-[#FFF1D6] border border-[#5C4033]/20 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFF1D6]/95 text-[#432D23] flex items-center justify-center shadow-md hover:bg-[#FFB6C1] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full bg-[#FFF8EB]">
              {lightboxItem.image ? (
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  surface={lightboxItem.surface}
                  className="w-full h-full object-cover"
                />
              ) : lightboxItem.illustrationKey ? (
                <FlavourArtwork illustrationKey={lightboxItem.illustrationKey} />
              ) : null}
            </div>

            <div className="p-6 space-y-1">
              <p className="text-[12px] font-semibold text-[#5C4033]/75">
                {lightboxItem.category}
              </p>
              <h4 className="text-[#432D23] font-bold">{lightboxItem.title}</h4>
              <p className="text-[14px] text-[#5C4033]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
