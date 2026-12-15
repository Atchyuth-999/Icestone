import React from 'react';
import { motion } from 'motion/react';
import { BRAND, IMAGES, QUALITY_PILLARS } from '../data/storeData';
import {
  FloatingBerryAccent,
  MeltingWaveDivider,
  ResilientImage,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface StoryAndIngredientsProps {
  onExploreFlavours: () => void;
}

export function StoryAndIngredients({
  onExploreFlavours,
}: StoryAndIngredientsProps) {
  return (
    <>
      {/* SECTION 6 — OUR STORY */}
      <section id="about" className="bg-[#A8DADC]/55 relative overflow-hidden">
        <MeltingWaveDivider
          topColor="#FFF1D6"
          bottomColor="rgba(168,218,220,0.55)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Visual Collage Left */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[34px] overflow-hidden border-[5px] border-[#FFF1D6] shadow-[0_20px_50px_rgba(92,64,51,0.14)] aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.parlourSundaeShake}
                  alt="Scoop Society parlour counter featuring a layered strawberry caramel sundae, tall spun berry milkshake, fresh strawberries and dark chocolate chunks"
                  surface="cream"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Mini Flavour Detail Inset */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -right-3 bg-[#FFF1D6] border border-[#5C4033]/15 rounded-[22px] p-3.5 shadow-[0_14px_30px_rgba(92,64,51,0.12)] max-w-[290px]">
                <div className="w-16 h-16 rounded-[14px] overflow-hidden shrink-0">
                  <ResilientImage
                    src={IMAGES.vanillaWaffle}
                    alt="Fresh waffle cones and vanilla bean scoops"
                    surface="cream"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#5C4033]/75">
                    Our Parlour Craft
                  </p>
                  <p className="text-[14px] font-bold text-[#432D23] leading-snug">
                    Churned with care for a velvety, joyful melt
                  </p>
                </div>
              </div>

              <div className="hidden md:block absolute -top-5 -left-4 pointer-events-none">
                <FloatingBerryAccent className="w-12 h-12" />
              </div>
            </motion.div>

            {/* Editorial Narrative Right */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/85">
                Our Story · The {BRAND.name} Philosophy
              </p>

              <h2 className="text-[#432D23]">
                Not Just Ice Cream. A Little Happiness In Every Scoop.
              </h2>

              <div className="space-y-4 text-[15px] text-[#5C4033] leading-[1.72]">
                <p>
                  {BRAND.name} began with a playful obsession: turning everyday afternoon walks and late-night dessert runs into colourful moments worth remembering.
                </p>
                <p>
                  Rather than rushing batches off a line, we focus on texture, vivid flavour pairings, and joyful contrasts — silky vanilla cream beside crisp toasted waffle, bright fruit ripples swirled through rich cocoa, and chilled cups layered to the brim.
                </p>
                <p>
                  Whether you are reaching for a nostalgic Classic Vanilla cone or discovering a seasonal fruit creation, every scoop is made to feel fresh, generous, and unmistakably fun.
                </p>
              </div>

              {/* Clean Typographic Story Pillars */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#5C4033]/15">
                <div>
                  <span className="block text-[22px] font-extrabold text-[#432D23] tabular-nums">
                    10+
                  </span>
                  <span className="text-[12px] font-medium text-[#5C4033]">
                    Signature Recipes
                  </span>
                </div>
                <div>
                  <span className="block text-[22px] font-extrabold text-[#432D23] tabular-nums">
                    8
                  </span>
                  <span className="text-[12px] font-medium text-[#5C4033]">
                    Dessert Categories
                  </span>
                </div>
                <div>
                  <span className="block text-[22px] font-extrabold text-[#432D23]">
                    Fresh
                  </span>
                  <span className="text-[12px] font-medium text-[#5C4033]">
                    Rolled Waffle Cones
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onExploreFlavours}
                  className="px-6 py-3 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold hover:bg-[#432D23] transition-colors cursor-pointer"
                >
                  Taste Our Menu
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — INGREDIENTS & QUALITY */}
      <section className="bg-[#FFF1D6] bg-waffle-subtle">
        <MeltingWaveDivider
          topColor="rgba(168,218,220,0.55)"
          bottomColor="#FFF1D6"
          flip
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-22">
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5C4033]/75">
              Ingredients &amp; Quality · What Goes Into Every Batch
            </p>
            <h2 className="text-[#432D23]">
              Crafted For Creamy Texture And Bright, Honest Flavour
            </h2>
            <p className="text-[15px] text-[#5C4033]">
              Five simple standards guide how we balance creaminess, crunch, and colour across every tub behind our counter.
            </p>
          </div>

          {/* Asymmetrical 5-Card Quality Composition */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-5 lg:gap-6">
            {QUALITY_PILLARS.map((pillar, index) => {
              const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`${spanClass} rounded-[26px] p-6 sm:p-7 border border-[#5C4033]/12 flex flex-col justify-between gap-5 ${SURFACE_SOFT_BG[pillar.surface]}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#5C4033]/75 tabular-nums">
                      {pillar.number}.
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full border border-[#5C4033]/15 bg-[#FFF1D6] flex items-center justify-center text-[11px] font-bold text-[#5C4033]"
                    >
                      {index + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[#432D23] font-bold">{pillar.title}</h4>
                    <p className="text-[14px] text-[#5C4033] leading-[1.64]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
