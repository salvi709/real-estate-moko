import type { PropertyListing } from '../data/estates';
import { ResilientImage } from './ResilientImage';

interface FeaturedPropertiesProps {
  properties: PropertyListing[];
  showAll: boolean;
  hasActiveFilters: boolean;
  activeFilterSummary: string;
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onViewProperty: (property: PropertyListing) => void;
  onToggleShowAll: () => void;
  onResetFilters: () => void;
}

export function FeaturedProperties({
  properties,
  showAll,
  hasActiveFilters,
  activeFilterSummary,
  shortlistIds,
  onToggleShortlist,
  onViewProperty,
  onToggleShowAll,
  onResetFilters,
}: FeaturedPropertiesProps) {
  return (
    <section id="featured-properties" className="bg-pure-white border-y border-stone py-12 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-2">
            <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
              {hasActiveFilters ? activeFilterSummary : 'Curated Portfolio'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-espresso text-balance">
              {hasActiveFilters ? 'Matching Properties' : showAll ? 'All Curated Properties' : 'Featured Properties'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center gap-1 bg-transparent text-espresso px-6 py-2 rounded-md border border-stone-border hover:border-espresso transition-colors duration-state-change uppercase tracking-widest cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg uppercase">Clear Filters</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleShowAll}
              className="inline-flex items-center justify-center gap-2 bg-warm-ivory text-espresso px-6 py-2 rounded-md border border-stone-border hover:border-espresso hover:bg-espresso hover:text-warm-ivory transition-colors duration-state-change uppercase tracking-widest cursor-pointer whitespace-nowrap"
            >
              <span className="font-body text-label-lg uppercase">
                {showAll ? 'Show Featured 4' : 'View All Properties'}
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {showAll ? 'grid_view' : 'arrow_forward'}
              </span>
            </button>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="bg-warm-ivory/60 border border-stone rounded-xl p-12 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-antique-brass-dark text-[32px]" aria-hidden="true">
              search_off
            </span>
            <h3 className="font-headline text-headline-sm text-espresso">
              No properties match those exact criteria.
            </h3>
            <p className="font-body text-body-md text-muted-taupe max-w-md">
              Many of our acquisitions are held off-market through our Private Desk. Reset filters to view the open
              portfolio or contact an advisor directly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center bg-espresso text-warm-ivory px-8 py-2 rounded-md hover:bg-espresso-deep transition-colors uppercase tracking-widest cursor-pointer"
              >
                <span className="font-body text-label-lg uppercase">Reset Filters</span>
              </button>
              <a
                href="#inquiry-section"
                className="inline-flex items-center justify-center border border-stone-border text-espresso px-8 py-2 rounded-md hover:border-espresso transition-colors uppercase tracking-widest"
              >
                <span className="font-body text-label-lg uppercase">Ask Private Desk</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {properties.map((property, index) => {
              const isWide =
                properties.length <= 4
                  ? property.gridSpan === 'wide'
                  : index % 4 === 0 || index % 4 === 3;
              const isShortlisted = shortlistIds.includes(property.id);

              return (
                <article
                  key={property.id}
                  className={`${
                    isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                  } group bg-warm-ivory/45 border border-stone hover:border-antique-brass hover:shadow-md rounded-lg p-4 lg:p-6 transition-all duration-state-change flex flex-col gap-6`}
                >
                  <div
                    className={`relative ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[5/4]'
                    } rounded-xl overflow-hidden bg-stone cursor-pointer`}
                    onClick={() => onViewProperty(property)}
                  >
                    <ResilientImage
                      src={property.imageUrl}
                      alt={property.imageAlt}
                      fallbackTitle={property.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-image-reveal"
                    />
                    <span className="absolute top-4 left-4 bg-warm-ivory/95 text-espresso font-body text-label-sm uppercase px-4 py-1 rounded-sm backdrop-blur-sm">
                      {property.badgeLabel}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(property.id);
                      }}
                      aria-label={isShortlisted ? `Remove ${property.title} from saved` : `Save ${property.title}`}
                      className={`absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-state-change cursor-pointer ${
                        isShortlisted
                          ? 'bg-espresso text-warm-ivory border-espresso'
                          : 'bg-warm-ivory/95 text-espresso border-stone-border hover:border-espresso'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={isShortlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        aria-hidden="true"
                      >
                        bookmark
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-4 px-1">
                    {isWide ? (
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <div>
                          <span className="font-body text-label-sm uppercase text-antique-brass-dark tracking-widest block mb-1">
                            {property.architect} · {property.yearCompleted}
                          </span>
                          <h3 className="font-headline text-headline-md text-espresso">
                            <button
                              type="button"
                              onClick={() => onViewProperty(property)}
                              className="text-left hover:text-antique-brass-dark transition-colors cursor-pointer"
                            >
                              {property.title}
                            </button>
                          </h3>
                          <p className="font-body text-body-sm text-espresso/80">{property.location}</p>
                        </div>
                        <span className="font-headline text-headline-sm text-espresso tabular-nums shrink-0">
                          {property.priceDisplay}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1">
                        <span className="font-body text-label-sm uppercase text-antique-brass-dark tracking-widest">
                          {property.architect} · {property.yearCompleted}
                        </span>
                        <h3 className="font-headline text-headline-sm text-espresso">
                          <button
                            type="button"
                            onClick={() => onViewProperty(property)}
                            className="text-left hover:text-antique-brass-dark transition-colors cursor-pointer"
                          >
                            {property.title}
                          </button>
                        </h3>
                        <p className="font-body text-body-sm text-espresso/80">{property.location}</p>
                        <span className="font-headline text-headline-sm text-espresso tabular-nums pt-1">
                          {property.priceDisplay}
                        </span>
                      </div>
                    )}

                    <div className="pt-4 border-t border-stone flex items-center justify-between gap-4">
                      <span className="font-body text-body-sm text-espresso/80 tabular-nums">
                        {property.specsSummary}
                      </span>
                      <button
                        type="button"
                        onClick={() => onViewProperty(property)}
                        className="inline-flex items-center gap-2 font-body text-label-lg uppercase text-espresso group-hover:text-antique-brass-dark transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                      >
                        <span>View Property</span>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-border group-hover:bg-espresso group-hover:text-warm-ivory group-hover:border-espresso transition-colors duration-state-change">
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            north_east
                          </span>
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
