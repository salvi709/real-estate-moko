import { useState } from 'react';
import { DESTINATIONS, TESTIMONIALS, type DestinationItem } from '../data/estates';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: DestinationItem['name']) => void;
}

export function DestinationsSection({ onSelectDestination }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="max-w-[1360px] mx-auto px-6 lg:px-12 py-12 lg:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
            Destinations
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-espresso text-balance">
            Places of enduring character.
          </h2>
        </div>
        <p className="font-body text-body-sm text-espresso/80 max-w-sm">
          Explore our primary European desks and select a destination to filter curated residences.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {DESTINATIONS.map((dest) => (
          <button
            key={dest.id}
            type="button"
            onClick={() => onSelectDestination(dest.name)}
            className={`group relative overflow-hidden rounded-xl border border-stone aspect-[3/4] block w-full text-left cursor-pointer ${
              dest.staggered ? 'lg:mt-8' : ''
            }`}
          >
            <ResilientImage
              src={dest.imageUrl}
              alt={dest.imageAlt}
              fallbackTitle={dest.name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-image-reveal"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/45 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between gap-2">
              <div>
                <h3 className="font-headline text-headline-sm text-warm-ivory">{dest.name}</h3>
                <span className="font-body text-label-sm uppercase text-warm-ivory/90 tabular-nums">
                  {dest.countLabel}
                </span>
              </div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-warm-ivory/40 text-warm-ivory group-hover:bg-warm-ivory group-hover:text-espresso transition-colors duration-state-change shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  north_east
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="bg-pure-white border-t border-stone py-12 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="bg-warm-ivory/60 border border-stone rounded-2xl p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
                Client Perspectives
              </span>
              <span className="font-body text-label-sm uppercase text-muted-taupe tabular-nums">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
            <blockquote className="font-headline text-headline-md-mobile lg:text-headline-lg text-espresso text-pretty transition-opacity duration-surface-enter">
              {current.quote}
            </blockquote>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="font-body text-title-md text-espresso">{current.author}</span>
              <span className="text-stone-border" aria-hidden="true">
                ·
              </span>
              <span className="font-body text-body-sm text-espresso/80">{current.context}</span>
            </div>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-stone-border bg-pure-white text-espresso hover:border-espresso hover:bg-espresso hover:text-warm-ivory transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-stone-border bg-pure-white text-espresso hover:border-espresso hover:bg-espresso hover:text-warm-ivory transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
