import { useEffect, useState } from 'react';
import type { SearchCategory } from '../data/estates';

interface NavbarProps {
  onSelectCategory: (category: SearchCategory) => void;
  shortlistCount: number;
  onOpenShortlist: () => void;
}

export function Navbar({ onSelectCategory, shortlistCount, onOpenShortlist }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'featured-properties' | 'about-agency'>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids: Array<'hero' | 'featured-properties' | 'about-agency'> = [
      'hero',
      'featured-properties',
      'about-agency',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id as 'hero' | 'featured-properties' | 'about-agency';
            setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCategoryNav = (category: SearchCategory) => {
    onSelectCategory(category);
    setMobileOpen(false);
    const el = document.getElementById('featured-properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const closeAndScroll = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-12 pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1360px] mx-auto px-6 py-2 rounded-xl border shadow-sm transition-colors duration-surface-enter flex items-center justify-between gap-8 ${
          scrolled
            ? 'bg-warm-ivory/95 text-espresso border-stone backdrop-blur-sm'
            : 'bg-espresso-deep/80 text-warm-ivory border-warm-ivory/15 backdrop-blur-sm'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            closeAndScroll('hero');
          }}
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass rounded-sm px-1 py-1 whitespace-nowrap shrink-0"
        >
          <span className="font-body text-label-lg uppercase tracking-widest whitespace-nowrap shrink-0">
            ATELIER E S T A T E S
          </span>
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('hero');
            }}
            className={`relative py-1 font-body text-label-md uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeSection === 'hero'
                ? 'text-antique-brass'
                : 'hover:text-antique-brass'
            }`}
          >
            Home
          </a>
          <a
            href="#featured-properties"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('featured-properties');
            }}
            className={`relative py-1 font-body text-label-md uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeSection === 'featured-properties'
                ? 'text-antique-brass'
                : 'hover:text-antique-brass'
            }`}
          >
            Properties
          </a>
          <button
            type="button"
            onClick={() => handleCategoryNav('buy')}
            className="relative py-1 font-body text-label-md uppercase tracking-widest hover:text-antique-brass transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('rent')}
            className="relative py-1 font-body text-label-md uppercase tracking-widest hover:text-antique-brass transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Rent
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('commercial')}
            className="relative py-1 font-body text-label-md uppercase tracking-widest hover:text-antique-brass transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Commercial
          </button>
          <a
            href="#about-agency"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('about-agency');
            }}
            className={`relative py-1 font-body text-label-md uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeSection === 'about-agency'
                ? 'text-antique-brass'
                : 'hover:text-antique-brass'
            }`}
          >
            About
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          {shortlistCount > 0 && (
            <button
              type="button"
              onClick={onOpenShortlist}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md border text-label-md uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                scrolled
                  ? 'border-stone-border text-espresso hover:border-espresso'
                  : 'border-warm-ivory/30 text-warm-ivory hover:border-antique-brass hover:text-antique-brass'
              }`}
              aria-label={`View ${shortlistCount} saved properties`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                bookmark
              </span>
              <span className="tabular-nums">Saved ({shortlistCount})</span>
            </button>
          )}

          <a
            href="#inquiry-section"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('inquiry-section');
            }}
            className={`hidden sm:inline-flex items-center justify-center gap-1 px-6 py-2 rounded-md border transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap shrink-0 ${
              scrolled
                ? 'bg-espresso text-warm-ivory border-espresso hover:bg-antique-brass hover:border-antique-brass hover:text-espresso-deep'
                : 'bg-warm-ivory text-espresso border-warm-ivory hover:bg-antique-brass hover:border-antique-brass hover:text-espresso-deep'
            }`}
          >
            <span className="font-body text-label-lg uppercase whitespace-nowrap">Contact Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-stone-border/40 rounded-md cursor-pointer"
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-1 max-w-[1360px] mx-auto bg-warm-ivory text-espresso border border-stone rounded-xl px-6 py-6 shadow-md flex flex-col gap-4">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('hero');
            }}
            className="font-body text-label-lg uppercase py-1 border-b border-stone"
          >
            Home
          </a>
          <a
            href="#featured-properties"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('featured-properties');
            }}
            className="font-body text-label-lg uppercase py-1 border-b border-stone"
          >
            Properties
          </a>
          <button
            type="button"
            onClick={() => handleCategoryNav('buy')}
            className="text-left font-body text-label-lg uppercase py-1 border-b border-stone cursor-pointer"
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('rent')}
            className="text-left font-body text-label-lg uppercase py-1 border-b border-stone cursor-pointer"
          >
            Rent
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('commercial')}
            className="text-left font-body text-label-lg uppercase py-1 border-b border-stone cursor-pointer"
          >
            Commercial
          </button>
          <a
            href="#about-agency"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('about-agency');
            }}
            className="font-body text-label-lg uppercase py-1 border-b border-stone"
          >
            About
          </a>
          {shortlistCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenShortlist();
              }}
              className="text-left font-body text-label-lg uppercase py-1 border-b border-stone flex items-center justify-between cursor-pointer"
            >
              <span>Saved Properties</span>
              <span className="tabular-nums">{shortlistCount}</span>
            </button>
          )}
          <a
            href="#inquiry-section"
            onClick={(e) => {
              e.preventDefault();
              closeAndScroll('inquiry-section');
            }}
            className="inline-flex items-center justify-center bg-espresso text-warm-ivory px-6 py-4 rounded-md uppercase tracking-widest mt-1"
          >
            <span className="font-body text-label-lg uppercase">Contact Us</span>
          </a>
        </div>
      )}
    </header>
  );
}
