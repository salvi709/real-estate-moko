import { useEffect, useMemo, useState } from 'react';
import { DestinationsSection, TestimonialsSection } from './components/DestinationsAndTestimonials';
import { AboutAgency, BenchmarksBand, EditorialIntro, ServicesSection } from './components/EditorialSections';
import { FeaturedProperties } from './components/FeaturedProperties';
import { HeroSection } from './components/HeroSection';
import { Footer, InquirySection, type InquiryPrefill } from './components/InquiryAndFooter';
import { Navbar } from './components/Navbar';
import { LegalModal, PropertyModal, ShortlistModal } from './components/PropertyModal';
import { PropertySearchBar } from './components/PropertySearchBar';
import {
  PROPERTY_LISTINGS,
  type BudgetBand,
  type DestinationItem,
  type PropertyListing,
  type PropertyType,
  type SearchCategory,
  type ServiceDiscipline,
} from './data/estates';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('buy');
  const [categoryTouched, setCategoryTouched] = useState(false);
  const [locationQuery, setLocationQuery] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>('all');
  const [budget, setBudget] = useState<BudgetBand>('any');
  const [showAll, setShowAll] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('atelier_shortlist');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('atelier_shortlist', JSON.stringify(shortlistIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [shortlistIds]);

  const hasActiveFilters =
    categoryTouched || locationQuery.trim().length > 0 || propertyType !== 'all' || budget !== 'any';

  const filteredProperties = useMemo(() => {
    if (!hasActiveFilters) {
      return showAll ? PROPERTY_LISTINGS : PROPERTY_LISTINGS.filter((item) => item.featured);
    }

    return PROPERTY_LISTINGS.filter((item) => {
      if (categoryTouched && item.category !== activeCategory) {
        return false;
      }
      if (propertyType !== 'all' && item.propertyType !== propertyType) {
        return false;
      }
      if (budget !== 'any' && item.budgetBand !== budget) {
        return false;
      }
      const query = locationQuery.trim().toLowerCase();
      if (query) {
        const haystack = `${item.title} ${item.location} ${item.market}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, budget, categoryTouched, hasActiveFilters, locationQuery, propertyType, showAll]);

  const statusMessage = useMemo(() => {
    if (hasActiveFilters) {
      const noun = filteredProperties.length === 1 ? 'property' : 'properties';
      return `${filteredProperties.length} matching ${noun} in current selection`;
    }
    if (activeCategory === 'rent') return 'Curated seasonal & long-term residences';
    if (activeCategory === 'commercial') return 'Architectural flagship & gallery spaces';
    return 'Curated residential & commercial advisory';
  }, [activeCategory, filteredProperties.length, hasActiveFilters]);

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    if (categoryTouched) {
      parts.push(activeCategory === 'buy' ? 'For Sale' : activeCategory === 'rent' ? 'For Lease' : 'Commercial');
    }
    if (locationQuery.trim()) parts.push(locationQuery.trim());
    if (propertyType !== 'all') parts.push(propertyType);
    if (budget !== 'any') parts.push(`€${budget}M`);
    return parts.length > 0 ? `Filtered Portfolio · ${parts.join(' · ')}` : 'Curated Portfolio';
  }, [activeCategory, budget, categoryTouched, locationQuery, propertyType]);

  const handleToggleShortlist = (id: string) => {
    setShortlistIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleResetFilters = () => {
    setActiveCategory('buy');
    setCategoryTouched(false);
    setLocationQuery('');
    setPropertyType('all');
    setBudget('any');
  };

  const handleCategorySelect = (category: SearchCategory) => {
    setActiveCategory(category);
    setCategoryTouched(true);
  };

  const handleSearchSubmit = () => {
    setCategoryTouched(true);
    const el = document.getElementById('featured-properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDestination = (destination: DestinationItem['name']) => {
    setCategoryTouched(false);
    setPropertyType('all');
    setBudget('any');
    setLocationQuery(destination);
    const el = document.getElementById('featured-properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceDiscipline) => {
    setInquiryPrefill({
      interest: service.inquiryValue,
      location: '',
      message: `Inquiry regarding ${service.title}.`,
      nonce: Date.now(),
    });
    const el = document.getElementById('inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestDossier = (property: PropertyListing) => {
    setSelectedProperty(null);
    setInquiryPrefill({
      interest: property.category,
      location: property.market,
      message: `I would like to request the private architectural dossier and arrange a viewing for ${property.title} (${property.location}).`,
      nonce: Date.now(),
    });
    const el = document.getElementById('inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFilterFromFooter = (category: SearchCategory, type: PropertyType | 'all' = 'all') => {
    setActiveCategory(category);
    setCategoryTouched(true);
    setPropertyType(type);
    setLocationQuery('');
    setBudget('any');
    const el = document.getElementById('featured-properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const shortlistProperties = useMemo(
    () => PROPERTY_LISTINGS.filter((item) => shortlistIds.includes(item.id)),
    [shortlistIds]
  );

  return (
    <div className="min-h-screen bg-warm-ivory text-espresso">
      <Navbar
        onSelectCategory={handleCategorySelect}
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <main>
        <HeroSection onViewProperty={setSelectedProperty} />

        <PropertySearchBar
          activeCategory={activeCategory}
          onCategoryChange={handleCategorySelect}
          locationQuery={locationQuery}
          onLocationChange={setLocationQuery}
          propertyType={propertyType}
          onPropertyTypeChange={setPropertyType}
          budget={budget}
          onBudgetChange={setBudget}
          statusMessage={statusMessage}
          onSearchSubmit={handleSearchSubmit}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        <EditorialIntro />

        <FeaturedProperties
          properties={filteredProperties}
          showAll={showAll}
          hasActiveFilters={hasActiveFilters}
          activeFilterSummary={activeFilterSummary}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onViewProperty={setSelectedProperty}
          onToggleShowAll={() => setShowAll((prev) => !prev)}
          onResetFilters={handleResetFilters}
        />

        <BenchmarksBand />

        <AboutAgency />

        <ServicesSection onSelectService={handleSelectService} />

        <DestinationsSection onSelectDestination={handleSelectDestination} />

        <TestimonialsSection />

        <InquirySection prefill={inquiryPrefill} />
      </main>

      <Footer onFilterFromFooter={handleFilterFromFooter} onOpenLegal={setLegalDoc} />

      <PropertyModal
        property={selectedProperty}
        allProperties={filteredProperties.length > 0 ? filteredProperties : PROPERTY_LISTINGS}
        isShortlisted={selectedProperty ? shortlistIds.includes(selectedProperty.id) : false}
        onToggleShortlist={handleToggleShortlist}
        onNavigateProperty={setSelectedProperty}
        onRequestDossier={handleRequestDossier}
        onClose={() => setSelectedProperty(null)}
      />

      <ShortlistModal
        open={shortlistOpen}
        items={shortlistProperties}
        onClose={() => setShortlistOpen(false)}
        onViewProperty={setSelectedProperty}
        onRemove={handleToggleShortlist}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
