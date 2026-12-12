import type { FormEvent } from 'react';
import type { BudgetBand, PropertyType, SearchCategory } from '../data/estates';

interface PropertySearchBarProps {
  activeCategory: SearchCategory;
  onCategoryChange: (category: SearchCategory) => void;
  locationQuery: string;
  onLocationChange: (value: string) => void;
  propertyType: PropertyType | 'all';
  onPropertyTypeChange: (value: PropertyType | 'all') => void;
  budget: BudgetBand;
  onBudgetChange: (value: BudgetBand) => void;
  statusMessage: string;
  onSearchSubmit: () => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const TABS: { id: SearchCategory; label: string }[] = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'commercial', label: 'Commercial' },
];

export function PropertySearchBar({
  activeCategory,
  onCategoryChange,
  locationQuery,
  onLocationChange,
  propertyType,
  onPropertyTypeChange,
  budget,
  onBudgetChange,
  statusMessage,
  onSearchSubmit,
  hasActiveFilters,
  onResetFilters,
}: PropertySearchBarProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="property-search" className="relative z-20 max-w-[1240px] mx-auto px-6 lg:px-12 -mt-12">
      <div className="bg-pure-white border border-stone rounded-xl p-6 lg:p-8 shadow-md">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-4 mb-6">
          <div className="flex items-center gap-2" role="tablist" aria-label="Search category">
            {TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`font-body text-label-lg uppercase px-4 py-1.5 rounded-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-espresso text-warm-ivory'
                      : 'bg-warm-ivory text-espresso hover:bg-stone'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-4">
            <span className="font-body text-body-sm text-muted-taupe">{statusMessage}</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="font-body text-label-md uppercase text-antique-brass-dark hover:text-espresso underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Delicate Divided Search Controls */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <label className="lg:col-span-4 flex flex-col gap-1">
            <span className="font-body text-label-md uppercase text-espresso">Location</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-4 text-antique-brass-dark text-title-md pointer-events-none"
                aria-hidden="true"
              >
                location_on
              </span>
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => onLocationChange(e.target.value)}
                placeholder="Lisbon, Lake Como, Zurich..."
                className="w-full bg-warm-ivory/40 border border-stone-border rounded-md pl-11 pr-4 py-2 font-body text-body-md text-espresso placeholder:text-muted-taupe focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none transition-colors duration-state-change"
              />
            </div>
          </label>

          <label className="lg:col-span-3 flex flex-col gap-1">
            <span className="font-body text-label-md uppercase text-espresso">Property type</span>
            <select
              value={propertyType}
              onChange={(e) => onPropertyTypeChange(e.target.value as PropertyType | 'all')}
              className="w-full bg-warm-ivory/40 border border-stone-border rounded-md px-4 py-2 font-body text-body-md text-espresso focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none transition-colors duration-state-change"
            >
              <option value="all">All property types</option>
              <option value="villa">Architectural Villa</option>
              <option value="apartment">Penthouse &amp; Apartment</option>
              <option value="commercial">Commercial Space</option>
              <option value="land">Land &amp; Estate Plot</option>
            </select>
          </label>

          <label className="lg:col-span-3 flex flex-col gap-1">
            <span className="font-body text-label-md uppercase text-espresso">Budget</span>
            <select
              value={budget}
              onChange={(e) => onBudgetChange(e.target.value as BudgetBand)}
              className="w-full bg-warm-ivory/40 border border-stone-border rounded-md px-4 py-2 font-body text-body-md text-espresso focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none transition-colors duration-state-change"
            >
              <option value="any">Any budget</option>
              <option value="1-3">€1M – €3M</option>
              <option value="3-7">€3M – €7M</option>
              <option value="7+">€7M+</option>
            </select>
          </label>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-espresso text-warm-ivory px-6 py-2 h-10 rounded-md border border-espresso hover:bg-espresso-deep transition-colors duration-state-change uppercase tracking-widest cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
              <span className="font-body text-label-lg uppercase">Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
