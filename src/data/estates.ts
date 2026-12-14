import heroVillaImg from '../assets/images/hero_villa_dusk_1797240428563.jpg';
import lisbonCourtyardImg from '../assets/images/lisbon_limestone_courtyard_1797240432025.jpg';
import mallorcaFincaImg from '../assets/images/mallorca_finca_estate_1797240430837.jpg';
import mayfairGalleryImg from '../assets/images/mayfair_gallery_house_1797240429496.jpg';
import penthouseZurichImg from '../assets/images/penthouse_zurich_interior_1797240430157.jpg';
import villaComoImg from '../assets/images/villa_como_golden_1797240428845.jpg';

export type SearchCategory = 'buy' | 'rent' | 'commercial';
export type PropertyType = 'villa' | 'apartment' | 'commercial' | 'land';
export type BudgetBand = 'any' | '1-3' | '3-7' | '7+';

export interface PropertyListing {
  id: string;
  monographCode: string;
  title: string;
  shortTitle: string;
  location: string;
  market: 'Lake Como' | 'Zurich' | 'London' | 'Mallorca' | 'Lisbon';
  category: SearchCategory;
  propertyType: PropertyType;
  badgeLabel: string;
  priceDisplay: string;
  priceNumericEur: number;
  budgetBand: Exclude<BudgetBand, 'any'>;
  specsSummary: string;
  materialSummary: string;
  areaSqm: number;
  yearCompleted: string;
  architect: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  gridSpan: 'wide' | 'narrow';
}

export interface DestinationItem {
  id: string;
  name: 'Lisbon' | 'Lake Como' | 'Zurich' | 'Mallorca';
  listingsCount: number;
  countLabel: string;
  imageUrl: string;
  imageAlt: string;
  staggered: boolean;
}

export interface ServiceDiscipline {
  id: string;
  indexLabel: string;
  icon: string;
  title: string;
  description: string;
  inquiryValue: 'buy' | 'rent' | 'commercial' | 'investment' | 'sell';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const EDITORIAL_IMAGES = {
  heroVilla: {
    url: heroVillaImg,
    alt: 'Contemporary luxury villa crafted from warm limestone and dark timber with infinity pool at dusk',
  },
  editorialIntro: {
    url: penthouseZurichImg,
    alt: 'Sunlit minimalist living room with sculpted travertine fireplace and tall oak-framed windows',
  },
  editorialCourtyard: {
    url: lisbonCourtyardImg,
    alt: 'Sunlit Mediterranean limestone courtyard with soft architectural archway',
  },
  aboutArchitecture: {
    url: mayfairGalleryImg,
    alt: 'Restored Portland stone townhouse and architectural gallery in twilight illumination',
  },
  aboutStudioDetail: {
    url: villaComoImg,
    alt: 'Terraced Mediterranean limestone villa overlooking serene alpine lake waters at golden hour',
  },
};

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'villa-solis-como',
    monographCode: '01 / 04',
    title: 'Villa Solis, Torno',
    shortTitle: 'Villa Solis, Lake Como',
    location: 'Lake Como, Lombardy, Italy',
    market: 'Lake Como',
    category: 'buy',
    propertyType: 'villa',
    badgeLabel: 'Villa · For Sale',
    priceDisplay: '€6,450,000',
    priceNumericEur: 6450000,
    budgetBand: '3-7',
    specsSummary: '5 Bed · 6 Bath · 640 m²',
    materialSummary: '640 m² · Limestone & Timber',
    areaSqm: 640,
    yearCompleted: '2024',
    architect: 'Studio Bellini & Partners',
    description:
      'Anchored into a terraced olive slope above Lake Como, Villa Solis pairs honed Moltrasio limestone with charred larch overhangs and uninterrupted water vistas.',
    highlights: [
      'Private stone boathouse and deep-water mooring',
      '22-meter heated cantilevered infinity lap pool',
      'Geothermal radiant climate control and acoustic glazing',
      'Separate guest pavilion with private garden terrace',
    ],
    imageUrl: villaComoImg,
    imageAlt: 'Contemporary limestone villa overlooking Lake Como at golden hour',
    featured: true,
    gridSpan: 'wide',
  },
  {
    id: 'seefeld-residence-zurich',
    monographCode: '02 / 04',
    title: 'Seefeld Residence IV',
    shortTitle: 'Seefeld Residence IV, Zurich',
    location: 'Zurich, Switzerland',
    market: 'Zurich',
    category: 'buy',
    propertyType: 'apartment',
    badgeLabel: 'Apartment · For Sale',
    priceDisplay: 'CHF 4,200,000',
    priceNumericEur: 4400000,
    budgetBand: '3-7',
    specsSummary: '3 Bed · 3 Bath · 265 m²',
    materialSummary: '265 m² · Smoked Oak & Travertine',
    areaSqm: 265,
    yearCompleted: '2023',
    architect: 'Vogel & Kästner Architekten',
    description:
      'Occupies the full upper floor of a discreet limestone corner building steps from Lake Zurich, finished with monolithic Roman travertine and brushed bronze joinery.',
    highlights: [
      'Direct private elevator arrival into gallery foyer',
      'Wrap-around south-west terrace facing the Glarus Alps',
      'Bespoke kitchen in honed travertine and oak cabinetry',
      'Two underground EV-equipped garage bays and wine vault',
    ],
    imageUrl: penthouseZurichImg,
    imageAlt: 'Minimalist luxury penthouse living room in Zurich with oak floors and travertine island',
    featured: true,
    gridSpan: 'narrow',
  },
  {
    id: 'mount-street-london',
    monographCode: '03 / 04',
    title: 'Mount Street Gallery House',
    shortTitle: 'Mount Street Gallery, London',
    location: 'Mayfair, London, United Kingdom',
    market: 'London',
    category: 'commercial',
    propertyType: 'commercial',
    badgeLabel: 'Commercial · For Lease',
    priceDisplay: '£28,500 / mo',
    priceNumericEur: 33500,
    budgetBand: '1-3',
    specsSummary: '4 Floors · 3 Bath · 510 m²',
    materialSummary: '510 m² · Portland Stone & Brass',
    areaSqm: 510,
    yearCompleted: '2022',
    architect: 'Alden & Marsh Studio',
    description:
      'A Grade II-listed Portland stone townhouse thoughtfully re-engineered for a private art gallery, design showroom, or single-family office headquarters in central Mayfair.',
    highlights: [
      '4.2-meter ground floor gallery ceiling with museum lighting track',
      'Private landscaped courtyard for collector receptions',
      'Boardroom suite and library overlooking Mount Street',
      'Passenger lift connecting basement archive to third floor',
    ],
    imageUrl: mayfairGalleryImg,
    imageAlt: 'Refined Portland stone commercial gallery and office townhouse in Mayfair, London',
    featured: true,
    gridSpan: 'narrow',
  },
  {
    id: 'finca-sa-serra-mallorca',
    monographCode: '04 / 04',
    title: 'Finca Sa Serra',
    shortTitle: 'Finca Sa Serra, Mallorca',
    location: 'Deià, Mallorca, Spain',
    market: 'Mallorca',
    category: 'buy',
    propertyType: 'villa',
    badgeLabel: 'Villa · For Sale',
    priceDisplay: '€5,800,000',
    priceNumericEur: 5800000,
    budgetBand: '3-7',
    specsSummary: '4 Bed · 5 Bath · 480 m²',
    materialSummary: '480 m² · Marés Stone & Cypress',
    areaSqm: 480,
    yearCompleted: '2024',
    architect: 'Estudi Tramuntana',
    description:
      'Set across 3.4 hectares of ancient Tramuntana stone terraces, Finca Sa Serra frames sea and mountain horizons through recessed lime-plaster loggias.',
    highlights: [
      'Dry-stone restored agricultural terraces and olive grove',
      '20-meter saltwater lap pool clad in local Santanyí stone',
      'Shaded summer dining pergola and outdoor stone hearth',
      'Off-grid solar array paired with cistern water recovery',
    ],
    imageUrl: mallorcaFincaImg,
    imageAlt: 'Minimalist limestone finca villa in Mallorca with rectangular lap pool',
    featured: true,
    gridSpan: 'wide',
  },
  {
    id: 'casa-principe-real-lisbon',
    monographCode: '05 / 08',
    title: 'Palacete do Príncipe Real',
    shortTitle: 'Palacete Príncipe Real, Lisbon',
    location: 'Príncipe Real, Lisbon, Portugal',
    market: 'Lisbon',
    category: 'buy',
    propertyType: 'apartment',
    badgeLabel: 'Residence · For Sale',
    priceDisplay: '€2,850,000',
    priceNumericEur: 2850000,
    budgetBand: '1-3',
    specsSummary: '4 Bed · 4 Bath · 310 m²',
    materialSummary: '310 m² · Lioz Limestone & Cedar',
    areaSqm: 310,
    yearCompleted: '2023',
    architect: 'Atelier Aires & Costa',
    description:
      'A restored Pombaline noble floor featuring tall French shutters, original hand-carved Lioz stonework, and a private winter courtyard.',
    highlights: [
      'Restored 18th-century stone archway and reception salon',
      'South-facing limestone courtyard with olive plantings',
      'Acoustic triple-glazed cedar window restorations',
      'Private staff apartment and subterranean storage',
    ],
    imageUrl: lisbonCourtyardImg,
    imageAlt: 'Lisbon limestone courtyard and architectural archway in morning light',
    featured: false,
    gridSpan: 'wide',
  },
  {
    id: 'villa-laglio-seasonal-rent',
    monographCode: '06 / 08',
    title: 'Casa del Cipresso, Laglio',
    shortTitle: 'Casa del Cipresso, Lake Como',
    location: 'Laglio, Lake Como, Italy',
    market: 'Lake Como',
    category: 'rent',
    propertyType: 'villa',
    badgeLabel: 'Villa · For Lease',
    priceDisplay: '€24,000 / mo',
    priceNumericEur: 24000,
    budgetBand: '1-3',
    specsSummary: '4 Bed · 4 Bath · 410 m²',
    materialSummary: '410 m² · Limestone & Chestnut',
    areaSqm: 410,
    yearCompleted: '2021',
    architect: 'Studio Conti Milano',
    description:
      'Available for seasonal or annual diplomatic lease, offering serene lakeside gardens, private dock access, and full household concierge stewardship.',
    highlights: [
      'Full-time groundskeeping and resident concierge',
      'Lakeside cedar dock and classic Riva mooring',
      'Private library and temperature-controlled cellar',
      '25 minutes from Milan Malpensa private aviation',
    ],
    imageUrl: heroVillaImg,
    imageAlt: 'Lake Como villa with cantilevered pool and dark timber detailing at dusk',
    featured: false,
    gridSpan: 'narrow',
  },
  {
    id: 'cap-formentor-land-plot',
    monographCode: '07 / 08',
    title: 'Parcela Cala Pi',
    shortTitle: 'Parcela Cala Pi, Mallorca',
    location: 'Santanyí, Mallorca, Spain',
    market: 'Mallorca',
    category: 'buy',
    propertyType: 'land',
    badgeLabel: 'Land Plot · For Sale',
    priceDisplay: '€7,900,000',
    priceNumericEur: 7900000,
    budgetBand: '7+',
    specsSummary: '2.8 Hectares · Approved License',
    materialSummary: 'Coastal Cliff · Building Permit',
    areaSqm: 28000,
    yearCompleted: 'Permitted',
    architect: 'Pre-approved Monograph Design',
    description:
      'A rare front-line Mediterranean coastal estate plot with an active municipal building license for a 720 m² low-profile limestone residence.',
    highlights: [
      'Unobstructed 210-degree south-facing sea horizon',
      'Approved architectural project and excavation permit',
      'Direct footpath access to secluded rocky cove',
      'Full municipal power and private well rights',
    ],
    imageUrl: mallorcaFincaImg,
    imageAlt: 'Mallorca limestone coastline and terraced grounds at golden hour',
    featured: false,
    gridSpan: 'narrow',
  },
  {
    id: 'limmatquai-atelier-rent',
    monographCode: '08 / 08',
    title: 'Limmatquai Penthouse Loft',
    shortTitle: 'Limmatquai Loft, Zurich',
    location: 'Old Town, Zurich, Switzerland',
    market: 'Zurich',
    category: 'rent',
    propertyType: 'apartment',
    badgeLabel: 'Penthouse · For Lease',
    priceDisplay: 'CHF 14,500 / mo',
    priceNumericEur: 15200,
    budgetBand: '1-3',
    specsSummary: '2 Bed · 3 Bath · 215 m²',
    materialSummary: '215 m² · Smoked Oak & Travertine',
    areaSqm: 215,
    yearCompleted: '2024',
    architect: 'Bühler & Partner Zurich',
    description:
      'Long-term executive residence suspended above Zurich, pairing warm European oak with quiet gallery-grade lighting and bespoke furnishings.',
    highlights: [
      'Panoramic glazing overlooking lake and alpine peaks',
      'Private study and acoustic soundproofing throughout',
      'Furnished with custom European oak and linen pieces',
      'Flexible 12 to 36 month diplomatic lease terms',
    ],
    imageUrl: penthouseZurichImg,
    imageAlt: 'Zurich penthouse living room with floor-to-ceiling windows and alpine lake view',
    featured: false,
    gridSpan: 'wide',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'lisbon',
    name: 'Lisbon',
    listingsCount: 14,
    countLabel: '14 Curated Listings',
    imageUrl: lisbonCourtyardImg,
    imageAlt: 'Lisbon limestone archway and courtyard in morning light',
    staggered: false,
  },
  {
    id: 'lake-como',
    name: 'Lake Como',
    listingsCount: 9,
    countLabel: '9 Curated Listings',
    imageUrl: villaComoImg,
    imageAlt: 'Lake Como shoreline with contemporary limestone villa',
    staggered: true,
  },
  {
    id: 'zurich',
    name: 'Zurich',
    listingsCount: 11,
    countLabel: '11 Curated Listings',
    imageUrl: penthouseZurichImg,
    imageAlt: 'Zurich lakefront penthouse architecture in crisp light',
    staggered: false,
  },
  {
    id: 'mallorca',
    name: 'Mallorca',
    listingsCount: 18,
    countLabel: '18 Curated Listings',
    imageUrl: mallorcaFincaImg,
    imageAlt: 'Mallorca limestone finca overlooking the Mediterranean at golden hour',
    staggered: true,
  },
];

export const SERVICES: ServiceDiscipline[] = [
  {
    id: 'residential-sales',
    indexLabel: '01',
    icon: 'villa',
    title: 'Residential Sales',
    description:
      'Discreet acquisition and sale of architectural residences, penthouses, and historic townhouses.',
    inquiryValue: 'buy',
  },
  {
    id: 'property-rentals',
    indexLabel: '02',
    icon: 'key_vertical',
    title: 'Property Rentals',
    description:
      'Curated long-term leases and seasonal residences for diplomatic, executive, and private stays.',
    inquiryValue: 'rent',
  },
  {
    id: 'luxury-real-estate',
    indexLabel: '03',
    icon: 'architecture',
    title: 'Luxury Real Estate',
    description:
      'Private access to trophy estates, coastal compounds, and architect-designed sanctuaries.',
    inquiryValue: 'buy',
  },
  {
    id: 'commercial-properties',
    indexLabel: '04',
    icon: 'corporate_fare',
    title: 'Commercial Properties',
    description:
      'Boutique headquarters, flagship retail townhouses, and cultural hospitality spaces.',
    inquiryValue: 'commercial',
  },
  {
    id: 'land-and-plots',
    indexLabel: '05',
    icon: 'landscape',
    title: 'Land & Plots',
    description:
      'Exceptional coastal, alpine, and vineyard parcels with feasibility and zoning guidance.',
    inquiryValue: 'buy',
  },
  {
    id: 'investment-consultancy',
    indexLabel: '06',
    icon: 'account_balance',
    title: 'Property Investment Consultancy',
    description:
      'Portfolio structuring, yield analysis, and cross-border acquisition strategy for family offices.',
    inquiryValue: 'investment',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'lindholm',
    quote:
      '“Atelier Estates understood the architectural light and quiet proportion we were searching for before we could articulate it ourselves. Every viewing felt considered.”',
    author: 'Henrik & Sofia Lindholm',
    context: 'Private Residence Acquisition, Zurich',
  },
  {
    id: 'vance',
    quote:
      '“Their cross-border due diligence and calm discretion turned a complex Lake Como estate transfer into an effortless, transparent process.”',
    author: 'Marcello Vance',
    context: 'Villa Acquisition, Lombardy',
  },
  {
    id: 'ferreira',
    quote:
      '“Rather than showing us volume, they showed us three remarkable spaces in Lisbon—one of which became our European studio headquarters.”',
    author: 'Claire & Tomas Ferreira',
    context: 'Commercial Acquisition, Lisbon',
  },
];

export const BENCHMARKS = [
  { value: '€2.4B+', label: 'Advisory Volume' },
  { value: '12', label: 'International Hubs' },
  { value: '94%', label: 'Discreet Off-Market' },
  { value: '18 Yrs', label: 'Architectural Heritage' },
];
