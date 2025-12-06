// Professional scope methodology statements per trade
// Provides detailed work descriptions for client-facing quotes

export interface TradeMethodology {
  category: string;
  title: string;
  methodology: string;
  inclusions: string[];
  exclusions: string[];
  qualityStandards: string;
}

export const TRADE_METHODOLOGIES: TradeMethodology[] = [
  {
    category: 'flooring',
    title: 'Floor Finishes Installation',
    methodology: 'All flooring works to be carried out in accordance with BS 8203 and manufacturer specifications. Subfloor preparation includes levelling compound application where variance exceeds 3mm over 2m. Acclimatisation period of minimum 48 hours prior to installation. Expansion gaps maintained at perimeters per manufacturer requirements.',
    inclusions: [
      'Subfloor preparation and levelling',
      'Underlay installation where specified',
      'Flooring material supply and installation',
      'Skirting board fitting or refitting',
      'Threshold strips at doorways',
      'Waste removal and site clearance'
    ],
    exclusions: [
      'Structural floor repairs',
      'Underfloor heating installation',
      'Furniture removal/replacement'
    ],
    qualityStandards: 'BS 8203:2017 - Installation of resilient floor coverings'
  },
  {
    category: 'painting',
    title: 'Painting & Decorating Works',
    methodology: 'All surfaces to be prepared to achieve suitable key and adhesion. Filling, sanding, and priming of all surfaces prior to finish coats. Minimum two coats of finish paint unless otherwise specified. Protection of adjacent surfaces and fixtures throughout works.',
    inclusions: [
      'Surface preparation (filling, sanding, cleaning)',
      'Primer/undercoat application',
      'Two coats of finish paint',
      'Woodwork preparation and painting',
      'Protection of floors and fixtures',
      'Dust sheets and masking materials'
    ],
    exclusions: [
      'Wallpaper stripping (unless specified)',
      'Structural repairs',
      'Specialist decorative finishes'
    ],
    qualityStandards: 'BS 6150:2019 - Painting of buildings'
  },
  {
    category: 'lighting',
    title: 'Electrical & Lighting Installation',
    methodology: 'All electrical works to be carried out by qualified electricians in accordance with BS 7671 (18th Edition Wiring Regulations). Installation includes first and second fix wiring, circuit protection, and testing. RECI certification provided upon completion.',
    inclusions: [
      'Lighting points supply and installation',
      'Switch and socket installation',
      'Circuit wiring and protection',
      'Testing and certification',
      'Consumer unit upgrades where required',
      'Waste removal'
    ],
    exclusions: [
      'Supply authority connections',
      'Smart home system programming',
      'Structural alterations for cable routes'
    ],
    qualityStandards: 'BS 7671:2018+A2:2022 - IET Wiring Regulations (18th Edition)'
  },
  {
    category: 'bathroom',
    title: 'Bathroom Renovation Works',
    methodology: 'Complete bathroom renovation including removal of existing fixtures, installation of new sanitaryware, tiling, and finishes. All plumbing to be carried out by RGI registered plumbers. Waterproofing membrane applied to wet areas. Ventilation assessed and upgraded where necessary.',
    inclusions: [
      'Removal of existing fixtures',
      'Plumbing alterations and connections',
      'Sanitaryware supply and installation',
      'Wall and floor tiling',
      'Tanking/waterproofing to wet areas',
      'Electrical work (lighting, extraction)',
      'Waste disposal and site clearance'
    ],
    exclusions: [
      'Structural alterations',
      'External drainage modifications',
      'Underfloor heating (unless specified)'
    ],
    qualityStandards: 'BS 6465-1:2006+A1:2009 - Sanitary installations'
  },
  {
    category: 'kitchen',
    title: 'Kitchen Installation Works',
    methodology: 'Kitchen installation includes removal of existing units, installation of new cabinetry, worktops, and appliances. All electrical and plumbing connections by qualified tradespeople. Units levelled and scribed to walls. Worktops templated and fitted with appropriate edge treatments.',
    inclusions: [
      'Removal of existing kitchen',
      'Supply and installation of units',
      'Worktop templating and installation',
      'Plumbing and electrical connections',
      'Appliance installation',
      'Tiling splash areas',
      'Waste disposal'
    ],
    exclusions: [
      'Appliance supply (unless specified)',
      'Structural wall alterations',
      'Gas works (separate quotation)'
    ],
    qualityStandards: 'BS 6222-1:2009 - Domestic kitchen equipment'
  },
  {
    category: 'plumbing',
    title: 'Plumbing & Heating Works',
    methodology: 'All plumbing works carried out by RGI registered plumbers. Pipework installed to current regulations with appropriate insulation. System testing and commissioning included. Boiler installations include warranty registration and handover documentation.',
    inclusions: [
      'Pipework installation and alterations',
      'Fixture connections',
      'System testing and commissioning',
      'Insulation of exposed pipework',
      'Certification and documentation',
      'Waste disposal'
    ],
    exclusions: [
      'External drainage works',
      'Water main upgrades',
      'Fixture supply (unless specified)'
    ],
    qualityStandards: 'IS 813:2014 - Domestic plumbing installations'
  },
  {
    category: 'roofing',
    title: 'Roofing & Guttering Works',
    methodology: 'Roofing works carried out in accordance with BS 5534 and manufacturer specifications. All works to be weathertight upon completion. Felt, battens, and tiles/slates installed to prevent water ingress. Flashings sealed and dressed appropriately.',
    inclusions: [
      'Removal of existing materials',
      'Felt and batten installation',
      'Tile/slate supply and installation',
      'Ridge and hip finishing',
      'Flashing installation',
      'Gutter and downpipe fitting',
      'Waste disposal'
    ],
    exclusions: [
      'Structural timber repairs',
      'Scaffolding (quoted separately)',
      'Solar panel installation'
    ],
    qualityStandards: 'BS 5534:2014+A2:2018 - Slating and tiling'
  },
  {
    category: 'insulation',
    title: 'Insulation Works',
    methodology: 'Insulation installed to achieve specified U-values in compliance with Building Regulations Part L. All works completed with appropriate vapour control and air sealing. BER assessment recommendations followed where applicable.',
    inclusions: [
      'Insulation material supply',
      'Installation to specified areas',
      'Vapour barrier installation',
      'Air sealing at junctions',
      'Pre and post installation inspection',
      'Waste disposal'
    ],
    exclusions: [
      'Structural alterations',
      'Re-roofing works',
      'BER certification (unless specified)'
    ],
    qualityStandards: 'TGD L 2021 - Conservation of Fuel and Energy'
  },
  {
    category: 'windows',
    title: 'Windows & Doors Installation',
    methodology: 'Window and door installation to include removal of existing units, preparation of openings, and installation of new frames. All units fitted with appropriate sealants and trims. Hardware adjusted and operational upon handover.',
    inclusions: [
      'Removal of existing windows/doors',
      'Supply and installation of new units',
      'Sealing and weatherproofing',
      'Internal and external trim finishing',
      'Hardware installation and adjustment',
      'Waste disposal'
    ],
    exclusions: [
      'Structural alterations to openings',
      'External rendering/plastering',
      'Alarm sensor reinstallation'
    ],
    qualityStandards: 'BS 8213-4:2007 - Windows and doors installation'
  },
  {
    category: 'external',
    title: 'External & Landscaping Works',
    methodology: 'External works to include ground preparation, sub-base installation, and finished surface laying. Drainage falls maintained at minimum 1:80. All materials bedded and jointed per manufacturer specifications.',
    inclusions: [
      'Site clearance and excavation',
      'Sub-base preparation and compaction',
      'Surface material supply and installation',
      'Edging and restraints',
      'Drainage provision',
      'Waste disposal'
    ],
    exclusions: [
      'Major drainage works',
      'Retaining wall construction',
      'Planting and soft landscaping (unless specified)'
    ],
    qualityStandards: 'BS 7533:2001 - Pavements constructed with clay, concrete or natural stone'
  },
  {
    category: 'demolition',
    title: 'Demolition & Strip-Out Works',
    methodology: 'Controlled demolition carried out with appropriate safety measures. Asbestos survey to be completed prior to works where building pre-dates 2000. Waste segregated for recycling where possible. Site left clean and ready for following trades.',
    inclusions: [
      'Removal of specified elements',
      'Safe disconnection of services',
      'Waste segregation and disposal',
      'Site clearance and cleaning',
      'Protection of retained elements'
    ],
    exclusions: [
      'Asbestos removal (specialist required)',
      'Structural demolition',
      'Skip hire (unless specified)'
    ],
    qualityStandards: 'BS 6187:2011 - Code of practice for demolition'
  },
  {
    category: 'carpentry',
    title: 'Carpentry & Joinery Works',
    methodology: 'All timber works to be carried out using seasoned, treated materials. Fixings appropriate to substrate and loading. Finishes sanded to 120 grit minimum prior to decoration. Built-in units scribed to walls.',
    inclusions: [
      'Material supply and preparation',
      'Installation and fixing',
      'Sanding and preparation for finish',
      'Hardware installation',
      'Waste disposal'
    ],
    exclusions: [
      'Specialist finishes (lacquer, veneer)',
      'Structural timber works',
      'Painting/staining (unless specified)'
    ],
    qualityStandards: 'BS 1186:1991 - Timber workmanship'
  }
];

// Get methodology for a specific category
export function getTradeMethodology(category: string): TradeMethodology | undefined {
  return TRADE_METHODOLOGIES.find(m => m.category === category);
}

// Generate professional scope of works from selected categories
export function generateDetailedScope(selectedCategories: string[]): string {
  const methodologies = selectedCategories
    .map(cat => getTradeMethodology(cat))
    .filter((m): m is TradeMethodology => m !== undefined);

  if (methodologies.length === 0) {
    return 'Works to be carried out in accordance with current building regulations and industry best practices.';
  }

  const introText = 'This quotation covers the following works to be carried out at the above property. All works completed to industry standards with quality materials.\n\n';
  
  const scopeSections = methodologies.map(m => 
    `**${m.title}**\n${m.methodology}`
  ).join('\n\n');

  return introText + scopeSections;
}

// Generate inclusions list from selected categories
export function getProjectInclusions(selectedCategories: string[]): string[] {
  const allInclusions: string[] = [];
  
  selectedCategories.forEach(cat => {
    const methodology = getTradeMethodology(cat);
    if (methodology) {
      allInclusions.push(...methodology.inclusions);
    }
  });

  // Deduplicate
  return [...new Set(allInclusions)];
}

// Generate exclusions list from selected categories
export function getProjectExclusions(selectedCategories: string[]): string[] {
  const allExclusions: string[] = [];
  
  selectedCategories.forEach(cat => {
    const methodology = getTradeMethodology(cat);
    if (methodology) {
      allExclusions.push(...methodology.exclusions);
    }
  });

  // Deduplicate
  return [...new Set(allExclusions)];
}

// Get quality standards referenced
export function getQualityStandards(selectedCategories: string[]): string[] {
  const standards = selectedCategories
    .map(cat => getTradeMethodology(cat))
    .filter((m): m is TradeMethodology => m !== undefined)
    .map(m => m.qualityStandards);

  return [...new Set(standards)];
}