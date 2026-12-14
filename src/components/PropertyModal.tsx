import { useEffect } from 'react';
import type { PropertyListing } from '../data/estates';
import { ResilientImage } from './ResilientImage';

interface PropertyModalProps {
  property: PropertyListing | null;
  allProperties: PropertyListing[];
  isShortlisted: boolean;
  onToggleShortlist: (id: string) => void;
  onNavigateProperty: (property: PropertyListing) => void;
  onRequestDossier: (property: PropertyListing) => void;
  onClose: () => void;
}

export function PropertyModal({
  property,
  allProperties,
  isShortlisted,
  onToggleShortlist,
  onNavigateProperty,
  onRequestDossier,
  onClose,
}: PropertyModalProps) {
  const currentIdx = property ? allProperties.findIndex((p) => p.id === property.id) : -1;

  const handlePrev = () => {
    if (allProperties.length <= 1 || currentIdx < 0) return;
    const prevIdx = (currentIdx - 1 + allProperties.length) % allProperties.length;
    onNavigateProperty(allProperties[prevIdx]);
  };

  const handleNext = () => {
    if (allProperties.length <= 1 || currentIdx < 0) return;
    const nextIdx = (currentIdx + 1) % allProperties.length;
    onNavigateProperty(allProperties[nextIdx]);
  };

  useEffect(() => {
    if (!property) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/75 p-4 lg:p-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      onClick={onClose}
    >
      <div
        className="bg-warm-ivory text-espresso border border-stone rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-stone overflow-hidden">
          <ResilientImage
            src={property.imageUrl}
            alt={property.imageAlt}
            fallbackTitle={property.title}
            priority
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property monograph"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-warm-ivory/95 text-espresso border border-stone-border hover:bg-espresso hover:text-warm-ivory transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <span className="absolute bottom-4 left-4 bg-warm-ivory/95 text-espresso font-body text-label-sm uppercase px-4 py-1 rounded-sm">
            {property.badgeLabel}
          </span>
          {allProperties.length > 1 && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous property"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-warm-ivory/95 text-espresso border border-stone-border hover:bg-espresso hover:text-warm-ivory transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next property"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-warm-ivory/95 text-espresso border border-stone-border hover:bg-espresso hover:text-warm-ivory transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          )}
        </div>

        <div className="p-6 lg:p-12 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-stone pb-6">
            <div>
              <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
                Monograph {property.monographCode} · {property.architect}
              </span>
              <h2 id="monograph-title" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-espresso mt-1">
                {property.title}
              </h2>
              <p className="font-body text-body-md text-muted-taupe">{property.location}</p>
            </div>
            <span className="font-headline text-headline-md text-espresso tabular-nums shrink-0">
              {property.priceDisplay}
            </span>
          </div>

          <p className="font-body text-body-lg text-espresso/90 text-pretty">{property.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-stone">
            <div>
              <span className="font-body text-label-sm uppercase text-antique-brass-dark block">Configuration</span>
              <span className="font-body text-body-md text-espresso tabular-nums">{property.specsSummary}</span>
            </div>
            <div>
              <span className="font-body text-label-sm uppercase text-antique-brass-dark block">Materials</span>
              <span className="font-body text-body-md text-espresso">{property.materialSummary}</span>
            </div>
            <div>
              <span className="font-body text-label-sm uppercase text-antique-brass-dark block">Completion</span>
              <span className="font-body text-body-md text-espresso tabular-nums">{property.yearCompleted}</span>
            </div>
          </div>

          <div>
            <h3 className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest mb-2">
              Architectural Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {property.highlights.map((highlight) => (
                <li key={highlight} className="font-body text-body-sm text-espresso/90 flex items-start gap-2">
                  <span className="material-symbols-outlined text-antique-brass-dark text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    check
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => onToggleShortlist(property.id)}
              className={`inline-flex items-center gap-2 px-6 py-2 rounded-md border transition-colors uppercase tracking-widest cursor-pointer ${
                isShortlisted
                  ? 'bg-stone text-espresso border-espresso'
                  : 'bg-transparent text-espresso border-stone-border hover:border-espresso'
              }`}
            >
              <span
                className="material-symbols-outlined text-[18px]"
                style={isShortlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                bookmark
              </span>
              <span className="font-body text-label-lg uppercase">
                {isShortlisted ? 'Saved to Shortlist' : 'Save Property'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onRequestDossier(property)}
              className="inline-flex items-center gap-2 bg-espresso text-warm-ivory px-8 py-2 rounded-md border border-espresso hover:bg-antique-brass hover:border-antique-brass hover:text-espresso-deep transition-colors uppercase tracking-widest cursor-pointer"
            >
              <span className="font-body text-label-lg uppercase">Request Private Dossier</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ShortlistModalProps {
  open: boolean;
  items: PropertyListing[];
  onClose: () => void;
  onViewProperty: (property: PropertyListing) => void;
  onRemove: (id: string) => void;
}

export function ShortlistModal({ open, items, onClose, onViewProperty, onRemove }: ShortlistModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/75 p-4 lg:p-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-title"
      onClick={onClose}
    >
      <div
        className="bg-warm-ivory text-espresso border border-stone rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-xl p-6 lg:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone pb-4">
          <div>
            <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
              Private Collection
            </span>
            <h2 id="shortlist-title" className="font-headline text-headline-md text-espresso">
              Saved Properties ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved properties"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-border hover:bg-espresso hover:text-warm-ivory transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {items.length === 0 ? (
          <p className="font-body text-body-md text-muted-taupe py-6 text-center">
            No properties saved yet. Bookmark any residence from the portfolio to build your private shortlist.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-pure-white border border-stone rounded-lg p-4"
              >
                <div className="flex items-center gap-4">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-20 h-16 rounded-md object-cover shrink-0 bg-stone"
                  />
                  <div>
                    <h3 className="font-headline text-title-lg text-espresso">{item.title}</h3>
                    <p className="font-body text-body-sm text-muted-taupe">
                      {item.location} · <span className="tabular-nums">{item.priceDisplay}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="font-body text-label-md uppercase text-muted-taupe hover:text-espresso px-2 py-1 cursor-pointer"
                  >
                    Remove
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewProperty(item);
                    }}
                    className="font-body text-label-md uppercase bg-espresso text-warm-ivory px-4 py-1.5 rounded-sm hover:bg-espresso-deep cursor-pointer"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/75 p-4 lg:p-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-title"
      onClick={onClose}
    >
      <div
        className="bg-warm-ivory text-espresso border border-stone rounded-2xl max-w-xl w-full p-6 lg:p-8 shadow-xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone pb-4">
          <h2 id="legal-title" className="font-headline text-headline-md text-espresso">
            {doc === 'privacy' ? 'Privacy & Discretion Policy' : 'Advisory Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-border hover:bg-espresso hover:text-warm-ivory transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        {doc === 'privacy' ? (
          <p className="font-body text-body-md text-espresso/90 text-pretty">
            Atelier Estates treats every client inquiry, architectural dossier request, and off-market mandate with
            strict Swiss confidentiality. Information submitted through this portal is stored solely to coordinate
            private viewings and advisory consultations.
          </p>
        ) : (
          <p className="font-body text-body-md text-espresso/90 text-pretty">
            All architectural specifications, surface measurements, and pricing figures displayed across Atelier Estates
            monographs are provided for advisory guidance and remain subject to formal due diligence and cross-border
            transfer verification.
          </p>
        )}
      </div>
    </div>
  );
}
