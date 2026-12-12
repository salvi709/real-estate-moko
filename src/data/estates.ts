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
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDpyAXF_3UIdNiDWU-R3uM0ZC6jAsNbx6HkfdxZweibFGWpVdkAs3Cu5PFGQHBw3_z-2_o6TWq_jmglK4Qo13SIqztztnl8yIdp9XBZfiRyiA11HWL8BRiAq5pZMRnxgLx7yafuuijSKqUm6ZCY0jZrHsJvv7EirpEsNssMKSKF6V2-hRyW8ox0GUe9Wd-RmCbZWFqP7UqV2SzkLM08z008jD7n6_gxMzntjo8AwzjA8r6hVA',
    alt: 'Contemporary luxury villa crafted from warm limestone and dark timber with infinity pool at dusk',
  },
  editorialIntro: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCdR960sFAQ0kN1izPDoTzjhw66E4uR6uRzN_XRK3j8rqCx7vPq0Chg5lWfVh6zNhLRjk7ZKUP9kV2RdT_Vm_XCFtE6HzIX1Uux1mcMjkCF01oqgprc1NxuqtPywgH-GsvVj8sS_qRwEmTkYiINpnc78GkJtEhS6tNPkn_FWHs4HlN2MPc8N7MkXLVuUOuOPE3SLdYSbbT3tYdCYd9qyTWar2_HmxyGkLo06eZngDDBNKFyvZXbYZk6uQ',
    alt: 'Sunlit minimalist living room with sculpted travertine fireplace and tall oak-framed windows',
  },
  editorialCourtyard: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrA4QpUD3qicwVdgb0Mo0xs8lW3PdoYTTUrQlIbsoAsbTxDd-mxXezihOH942DK6QqB4auSf_WUj5QAuujzSfizLMrhFnxRsbA6I3vDkgvuJCRijpq433vNlV9HJMBJ6p072Z_IM7q2jwxl3Ha-FRQqWgCun2hcVks6y92lXlAl64YGBoOe_ejAsaZAVBKhcN-haVZbvlHxyohekwl_i2O5uGnbuRD0NzuxYvvgG-_t1qcGMctlTfbkqhMlG450',
    alt: 'Sunlit Mediterranean limestone courtyard with soft architectural archway',
  },
  aboutArchitecture: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAaPyqm59vSSBQT3rONk7ZY82-jPQQMDbrb0WfxjJVmfqnJbSF90gNhhAOUPQSX07auVMwhDziK4PedVRmP0mqdirCHbrjLS3EbSHwfZJBdIcc8YbVgJm29S-PgfTH3A3-o2TiEsOJabGMkZU4IuGLm9z0ZFTOv0KQDc1kB7OMKjPfNUd8kzjB0_TnUxD7zF_Mf2zFE-VBqkzYIPrCPaiML_e5mNI8Qt0fqiBKCHLnsuYgdcHY7--wvMBUKBw',
    alt: 'Sculptural travertine staircase with slender antique brass handrail in soft afternoon light',
  },
  aboutStudioDetail: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAXUg0D6meCgIsQEXC0QornXcqYx-eYKTHHOQqz6h6L2c-K_OmbAhS53S33D7j1kXDGcC9yQec_uDdP_LdpkT2bJrl68_Gf-FdCHfQ1zrqnOEbVt9ekP6JQntN9Dn2wyNCZdiTQn6w4mbbcJM3M45g8e7nYzdjXJjm4Z9rZcEmq3H91KQC8gyHfrsuSZgPKfl2bRuvemm2sY1MXUijPtGTSPBzqNEPghAvn0NQdDSYhwiEIi_KsF9DKRxY_7EU',
    alt: 'Walnut and travertine studio table with sculpted brass lamp and architectural monographs',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBAS39M-vxqDDdabGtqELgn4N5Xt1PGQBJdt0bHGCw2bN1MV1UoSrYA9M6K4SXozcGdIQUieVCOadPI7vn2_BerieIE6wHNxYJ2mU9rdSpgrESy0hlIDqkF27Ydtn0Qrl5NzxbmcpEnSDoSBkA8sguA_417gCoSg6DbsoDlPL4_dhF5A6rMdFsCaUspVvM3PUQ40_uVQKOYG94z91-OPeDmahE2CFpl31JWUktwRUo6jCxnBGrdjhio',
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
      'Bespoke Poggenpohl kitchen in honed Pietra Grey',
      'Two underground EV-equipped garage bays and wine vault',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-R9VYHwi0buH90hBgWlC5Kr-Ao0WD828z15mTwwRoa23LnMFEXQKArKpkU5M-zzP0lhPb7-SMRzSKrEVLTKs_9AI-Cj1KSs3RC-lPqIWRlxD9bZJGmpAXRM82XiVyFJK0H79dsdon0mXP3hGFMsFbDgW8oF8665XIDE_5X7tWe4jdL6dQesSwjyDkxHbWSkIHpnJbrWglpHIlX64fShtHApVnw6BhPIkp3GsrxcZaklWoYAWJbJU_wgaZ4gad',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi53gxIf75ncoWRkNEWgqfbiNLUqcIKE_aMMmjWh905Bn_d7beY8ZSlpltGE1sHYr2ezP2iedNnJ0GacXVT84ne9mMwUHyqgkmygLb4AYDEVDm_RBYv4wHYfQC3m1I4mWU0ub-FsWtReiH_H_IxjSRcXB-v8uZIiCkt_IviVhvIhBqq6ld71xgoFvdTqZ1stHN7TW8EdBKryslEm2v4OwVtHmVyCu0tAOmpZOsmQX_V5A4uarGaG4guBxty8h9BQ0',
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
      'Dry-stone restored agricultural terraces and citrus grove',
      '20-meter saltwater lap pool clad in local Santanyí stone',
      'Shaded summer dining pergola and outdoor stone hearth',
      'Off-grid solar array paired with cistern water recovery',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCnr0lQr4rdDEd26BANqAHKB5Z65HL7MsFw5hJ89EBToNLojxp9-ZMbBfCNk8GxiW68RJdUnR8YUitlTzm04DlR_3TFrA6wqju5xhVgIU6H9U6XkGEk2JSAJww1No6FEqD5q9UvrDYyVz1P1y0yIxD_l5hlp_ukRsAbfwmrIed0hOoaYo7_X3vYD-1OyEJsftxoXtVNJbitowwEXWbZPlq6pZxOZkTFtyHVKlmkohwjkKlQi1JnTZx7todLBUM',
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
      'A restored Pombaline noble floor featuring tall French shutters, original hand-carved Lioz stonework, and a private winter garden overlooking the Tagus.',
    highlights: [
      'Restored 18th-century frescoed reception salon',
      'South-facing limestone terrace with river horizon',
      'Acoustic triple-glazed cedar window restorations',
      'Private staff apartment and subterranean storage',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDOAEE47bmvZsCyH08Js1-H2IKHayOpsRvtTR3euWUvLWVvZAT_d0VK9__MiZ7YUgJmYINaxAzP95RbmL16CXbW2FWieZ_EAhg9hOmYQgUBhA9tFfltuA3NuUShvY33ohBieIZfGArbIrvO7fALv1-TBMWO0fjuXjzbyMr8sa_tXk1T_CybCRlXlZjuvzhzdWRAEJFB-teU2mqv4BA5uNmlBtSCnvS3g_31aa7cuJW_Y1HVMk0',
    imageAlt: 'Lisbon limestone facades in morning light',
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
    materialSummary: '410 m² · Stucco & Chestnut',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBt6dOJwdM9ZH7jMpynn95JbdXESIy3UoM8shdhEWdPkmeUEq5ZsdETKAfmQKq_7npDDbYwNQG39PheQoyCRK7xwLcYpSV1Tkm610HYo7i-OMrMw-cQMBed2AcL5gzjREblXuDGjnoUPV_ucYAsrZy3XfKvCACxLn3KYA2KRfG5G0qW75p7NGr9lxL572DkqmC4ofPdJ1cyv3yo0NfyrXZEnwRxOAajgUE6nf3HvzD_g0DMknknsI5x',
    imageAlt: 'Lake Como shoreline with historic stone villas',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrALPWhUvQtWxPaKf9uxjFyshTsQpDtkiCypz7pBk7sUZWlpdsZDENeEpvbLD5UAaQUvefGS02TOfC2tub4PvCID9w_zjku42tF0BPNxKN3ZW21UNiUmXw1e9pd5nULxUgXLt95B2wyYB_cQNFh7nnt-o8xSuqn9JN9bUzJxqazbLwTJieQ6owGAxKaVpvg4anaZBObVOr0g2qr7Cd-cG89MwvcF15jx7ElMZt1Tc77_jUYj-5DukQ',
    imageAlt: 'Mallorca limestone coastline at golden hour',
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
    materialSummary: '215 m² · Exposed Timber & Limestone',
    areaSqm: 215,
    yearCompleted: '2024',
    architect: 'Bühler & Partner Zurich',
    description:
      'Long-term executive residence suspended above the Limmat river, pairing historic roof beams with quiet gallery-grade lighting and bespoke furnishings.',
    highlights: [
      'Riverfront loggia overlooking Grossmünster',
      'Private study and acoustic soundproofing throughout',
      'Furnished with custom European oak and linen pieces',
      'Flexible 12 to 36 month diplomatic lease terms',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvN8_iVqUuReaOPc6mbM7QKhnHnU1_dEkQ3vtZqbjvZ9ct2tlCfRh5uLSGawuiuJv6clNz_Uu0wpKjeClY4_epamO00XUKd8IgL5lrqPWS7uPTWilKlDQgJvj7XxUo3kxatHJsXEQjjmUFG_QWTnDXsMlAbQ04IVW006oK7v5YCS6il3-IwmHpMTQOKgxXeXXSzze2_UqvmD__uetuoyiOXbGGEsdVWNQVPk-oppzBO0s857o',
    imageAlt: 'Zurich riverfront architecture in crisp morning light',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDOAEE47bmvZsCyH08Js1-H2IKHayOpsRvtTR3euWUvLWVvZAT_d0VK9__MiZ7YUgJmYINaxAzP95RbmL16CXbW2FWieZ_EAhg9hOmYQgUBhA9tFfltuA3NuUShvY33ohBieIZfGArbIrvO7fALv1-TBMWO0fjuXjzbyMr8sa_tXk1T_CybCRlXlZjuvzhzdWRAEJFB-teU2mqv4BA5uNmlBtSCnvS3g_31aa7cuJW_Y1HVMk0',
    imageAlt: 'Lisbon limestone facades in morning light',
    staggered: false,
  },
  {
    id: 'lake-como',
    name: 'Lake Como',
    listingsCount: 9,
    countLabel: '9 Curated Listings',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBt6dOJwdM9ZH7jMpynn95JbdXESIy3UoM8shdhEWdPkmeUEq5ZsdETKAfmQKq_7npDDbYwNQG39PheQoyCRK7xwLcYpSV1Tkm610HYo7i-OMrMw-cQMBed2AcL5gzjREblXuDGjnoUPV_ucYAsrZy3XfKvCACxLn3KYA2KRfG5G0qW75p7NGr9lxL572DkqmC4ofPdJ1cyv3yo0NfyrXZEnwRxOAajgUE6nf3HvzD_g0DMknknsI5x',
    imageAlt: 'Lake Como shoreline with historic stone villas',
    staggered: true,
  },
  {
    id: 'zurich',
    name: 'Zurich',
    listingsCount: 11,
    countLabel: '11 Curated Listings',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvN8_iVqUuReaOPc6mbM7QKhnHnU1_dEkQ3vtZqbjvZ9ct2tlCfRh5uLSGawuiuJv6clNz_Uu0wpKjeClY4_epamO00XUKd8IgL5lrqPWS7uPTWilKlDQgJvj7XxUo3kxatHJsXEQjjmUFG_QWTnDXsMlAbQ04IVW006oK7v5YCS6il3-IwmHpMTQOKgxXeXXSzze2_UqvmD__uetuoyiOXbGGEsdVWNQVPk-oppzBO0s857o',
    imageAlt: 'Zurich riverfront architecture in crisp morning light',
    staggered: false,
  },
  {
    id: 'mallorca',
    name: 'Mallorca',
    listingsCount: 18,
    countLabel: '18 Curated Listings',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrALPWhUvQtWxPaKf9uxjFyshTsQpDtkiCypz7pBk7sUZWlpdsZDENeEpvbLD5UAaQUvefGS02TOfC2tub4PvCID9w_zjku42tF0BPNxKN3ZW21UNiUmXw1e9pd5nULxUgXLt95B2wyYB_cQNFh7nnt-o8xSuqn9JN9bUzJxqazbLwTJieQ6owGAxKaVpvg4anaZBObVOr0g2qr7Cd-cG89MwvcF15jx7ElMZt1Tc77_jUYj-5DukQ',
    imageAlt: 'Mallorca limestone coastline at golden hour',
    staggered: true,
  },
];

export const SERVICES: ServiceDiscipline[] = [
  {
    id: 'residential-sales',
    icon: 'villa',
    title: 'Residential Sales',
    description:
      'Discreet acquisition and sale of architectural residences, penthouses, and historic townhouses.',
    inquiryValue: 'buy',
  },
  {
    id: 'property-rentals',
    icon: 'key_vertical',
    title: 'Property Rentals',
    description:
      'Curated long-term leases and seasonal residences for diplomatic, executive, and private stays.',
    inquiryValue: 'rent',
  },
  {
    id: 'luxury-real-estate',
    icon: 'architecture',
    title: 'Luxury Real Estate',
    description:
      'Private access to trophy estates, coastal compounds, and architect-designed sanctuaries.',
    inquiryValue: 'buy',
  },
  {
    id: 'commercial-properties',
    icon: 'corporate_fare',
    title: 'Commercial Properties',
    description:
      'Boutique headquarters, flagship retail townhouses, and cultural hospitality spaces.',
    inquiryValue: 'commercial',
  },
  {
    id: 'land-and-plots',
    icon: 'landscape',
    title: 'Land & Plots',
    description:
      'Exceptional coastal, alpine, and vineyard parcels with feasibility and zoning guidance.',
    inquiryValue: 'buy',
  },
  {
    id: 'investment-consultancy',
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
