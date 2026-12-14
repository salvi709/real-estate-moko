import { useState } from 'react';
import { EDITORIAL_IMAGES, PROPERTY_LISTINGS, type PropertyListing } from '../data/estates';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onViewProperty: (property: PropertyListing) => void;
}

export function HeroSection({ onViewProperty }: HeroSectionProps) {
  const featuredMonographs = PROPERTY_LISTINGS.filter((item) => item.featured);
  const [monographIndex, setMonographIndex] = useState(0);
  const activeMonograph = featuredMonographs[monographIndex] ?? featuredMonographs[0];

  const handlePrevMonograph = () => {
    setMonographIndex((prev) => (prev - 1 + featuredMonographs.length) % featuredMonographs.length);
  };

  const handleNextMonograph = () => {
    setMonographIndex((prev) => (prev + 1) % featuredMonographs.length);
  };

  return (
    <section id="hero" className="pt-4 px-4 lg:px-12">
      <div className="relative max-w-[1360px] mx-auto min-h-[780px] rounded-2xl overflow-hidden bg-espresso-deep text-warm-ivory flex flex-col justify-end p-6 lg:p-16 pb-12">
        <ResilientImage
          src={EDITORIAL_IMAGES.heroVilla.url}
          alt={EDITORIAL_IMAGES.heroVilla.alt}
          fallbackTitle="Atelier Estates"
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Refined gradient scrim for editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/45 to-espresso-deep/35 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pt-32 pb-6">
          {/* Asymmetric Left Editorial Block */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6 hero-enter">
            <div className="inline-flex items-center gap-2 self-start bg-espresso-deep/75 border border-warm-ivory/20 rounded-sm px-4 py-1.5 backdrop-blur-sm">
              <span className="font-body text-label-sm uppercase text-warm-ivory tracking-widest whitespace-nowrap">
                International Architectural Advisory
              </span>
            </div>

            <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-warm-ivory text-balance">
              Spaces that move you.
            </h1>

            <p className="font-body text-body-lg text-warm-ivory/90 max-w-prose text-pretty hero-enter hero-enter-delay-1">
              Discover exceptional properties and find a place that feels like yours.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 hero-enter hero-enter-delay-2">
              <a
                href="#featured-properties"
                className="inline-flex items-center justify-center gap-2 bg-espresso text-warm-ivory px-8 py-4 rounded-md border border-antique-brass hover:bg-antique-brass hover:text-espresso-deep transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
              >
                <span className="font-body text-label-lg uppercase">Explore Properties</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#editorial-intro"
                className="inline-flex items-center justify-center bg-espresso-deep/65 text-warm-ivory px-8 py-4 rounded-md border border-warm-ivory/45 hover:bg-warm-ivory hover:text-espresso transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
              >
                <span className="font-body text-label-lg uppercase">Discover Our Approach</span>
              </a>
            </div>
          </div>

          {/* Asymmetric Right Floating Architectural Detail Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col lg:items-end justify-end gap-6 hero-enter hero-enter-delay-2">
            <div className="bg-espresso-deep/85 border border-warm-ivory/20 rounded-xl p-6 max-w-xs w-full flex flex-col gap-3 backdrop-blur-md shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-label-sm uppercase text-antique-brass tracking-widest whitespace-nowrap">
                  Featured Monograph
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevMonograph}
                    aria-label="Previous featured monograph"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-sm text-warm-ivory/75 hover:text-antique-brass hover:bg-warm-ivory/10 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <span className="font-body text-label-sm uppercase text-warm-ivory/80 tabular-nums whitespace-nowrap px-0.5">
                    {activeMonograph.monographCode}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMonograph}
                    aria-label="Next featured monograph"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-sm text-warm-ivory/75 hover:text-antique-brass hover:bg-warm-ivory/10 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onViewProperty(activeMonograph)}
                className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass rounded-sm"
              >
                <p className="font-headline text-headline-sm text-warm-ivory group-hover:text-antique-brass transition-colors leading-tight">
                  {activeMonograph.shortTitle}
                </p>
                <p className="font-body text-body-sm text-warm-ivory/80 tabular-nums mt-1.5">
                  {activeMonograph.materialSummary} · {activeMonograph.priceDisplay}
                </p>
                <span className="inline-flex items-center gap-1 font-body text-label-sm uppercase text-antique-brass tracking-widest mt-3 group-hover:translate-x-0.5 transition-transform">
                  <span>Inspect Monograph</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </button>
            </div>

            <a
              href="#property-search"
              className="inline-flex items-center gap-2 text-warm-ivory/90 hover:text-antique-brass transition-colors duration-state-change"
            >
              <span className="font-body text-label-sm uppercase tracking-widest whitespace-nowrap">
                Scroll to explore
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                south
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
