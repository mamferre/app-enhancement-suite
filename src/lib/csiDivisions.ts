// CSI Master Format 2020 - Standard divisions for construction specifications
// Used for organizing materials, tasks, and quote line items

export interface CSIDivision {
  code: string;        // Division code (e.g., "09" for Finishes)
  name: string;        // Division name
  description: string;
  subDivisions?: CSISubDivision[];
}

export interface CSISubDivision {
  code: string;        // Full code (e.g., "09 30 00" for Tiling)
  name: string;
  description: string;
}

// CSI Master Format Divisions relevant to residential construction
export const CSI_DIVISIONS: CSIDivision[] = [
  {
    code: "01",
    name: "General Requirements",
    description: "Administrative and procedural requirements",
    subDivisions: [
      { code: "01 10 00", name: "Summary", description: "Project summary, work restrictions" },
      { code: "01 20 00", name: "Price & Payment", description: "Allowances, unit prices, alternates" },
      { code: "01 30 00", name: "Administrative Requirements", description: "Project meetings, submittals" },
      { code: "01 40 00", name: "Quality Requirements", description: "Quality control, testing" },
      { code: "01 50 00", name: "Temporary Facilities", description: "Site utilities, controls, barriers" },
      { code: "01 70 00", name: "Execution & Closeout", description: "Examination, preparation, cleaning, closeout" },
      { code: "01 80 00", name: "Performance Requirements", description: "Sustainability, commissioning" },
    ]
  },
  {
    code: "02",
    name: "Existing Conditions",
    description: "Assessment and demolition of existing structures",
    subDivisions: [
      { code: "02 20 00", name: "Assessment", description: "Surveys, investigations, hazardous material assessment" },
      { code: "02 30 00", name: "Subsurface Investigation", description: "Geotechnical, environmental assessments" },
      { code: "02 40 00", name: "Demolition & Structure Moving", description: "Building demolition, deconstruction" },
      { code: "02 50 00", name: "Site Remediation", description: "Hazardous waste remediation" },
    ]
  },
  {
    code: "03",
    name: "Concrete",
    description: "Concrete forming, reinforcing, and casting",
    subDivisions: [
      { code: "03 10 00", name: "Concrete Forming", description: "Formwork for concrete" },
      { code: "03 20 00", name: "Concrete Reinforcing", description: "Rebar, mesh, fiber reinforcing" },
      { code: "03 30 00", name: "Cast-in-Place Concrete", description: "Structural concrete, slabs, foundations" },
      { code: "03 40 00", name: "Precast Concrete", description: "Precast structural and architectural elements" },
      { code: "03 50 00", name: "Cast Decks & Underlayment", description: "Concrete floor decks" },
    ]
  },
  {
    code: "04",
    name: "Masonry",
    description: "Unit masonry, stone assemblies, and reinforcement",
    subDivisions: [
      { code: "04 20 00", name: "Unit Masonry", description: "Brick, block, CMU, glass block" },
      { code: "04 40 00", name: "Stone Assemblies", description: "Stone veneer, stone masonry" },
      { code: "04 50 00", name: "Refractory Masonry", description: "Fireplace and chimney masonry" },
      { code: "04 70 00", name: "Manufactured Masonry", description: "Manufactured stone, cast stone" },
    ]
  },
  {
    code: "05",
    name: "Metals",
    description: "Structural and miscellaneous metals",
    subDivisions: [
      { code: "05 10 00", name: "Structural Metal Framing", description: "Steel beams, columns, joists" },
      { code: "05 20 00", name: "Metal Joists", description: "Steel joists, joist accessories" },
      { code: "05 30 00", name: "Metal Decking", description: "Steel floor and roof decking" },
      { code: "05 50 00", name: "Metal Fabrications", description: "Stairs, railings, handrails, ladders" },
      { code: "05 70 00", name: "Decorative Metal", description: "Ornamental metalwork" },
    ]
  },
  {
    code: "06",
    name: "Wood, Plastics, Composites",
    description: "Rough and finish carpentry, millwork",
    subDivisions: [
      { code: "06 10 00", name: "Rough Carpentry", description: "Wood framing, blocking, sheathing" },
      { code: "06 20 00", name: "Finish Carpentry", description: "Trim, moldings, casework" },
      { code: "06 40 00", name: "Architectural Woodwork", description: "Custom cabinets, built-ins, millwork" },
      { code: "06 50 00", name: "Structural Plastics", description: "FRP, structural composite lumber" },
      { code: "06 60 00", name: "Plastic Fabrications", description: "Solid surfacing, plastic trim" },
      { code: "06 70 00", name: "Structural Composites", description: "SIPs, composite panels" },
    ]
  },
  {
    code: "07",
    name: "Thermal & Moisture Protection",
    description: "Insulation, waterproofing, roofing, siding",
    subDivisions: [
      { code: "07 10 00", name: "Dampproofing & Waterproofing", description: "Foundation waterproofing, membranes" },
      { code: "07 20 00", name: "Thermal Protection", description: "Insulation, air barriers" },
      { code: "07 30 00", name: "Steep Slope Roofing", description: "Shingles, tiles, metal roofing" },
      { code: "07 40 00", name: "Roofing & Siding Panels", description: "Metal wall and roof panels" },
      { code: "07 50 00", name: "Membrane Roofing", description: "Flat roof systems, EPDM, TPO" },
      { code: "07 60 00", name: "Flashing & Sheet Metal", description: "Roof flashing, copings, gutters" },
      { code: "07 70 00", name: "Roof & Wall Specialties", description: "Skylights, vents, snow guards" },
      { code: "07 80 00", name: "Fire & Smoke Protection", description: "Firestopping, smoke seals" },
      { code: "07 90 00", name: "Joint Protection", description: "Sealants, expansion joints" },
    ]
  },
  {
    code: "08",
    name: "Openings",
    description: "Doors, windows, and related hardware",
    subDivisions: [
      { code: "08 10 00", name: "Doors & Frames", description: "Metal, wood, plastic doors and frames" },
      { code: "08 30 00", name: "Specialty Doors & Frames", description: "Overhead doors, sliding, folding" },
      { code: "08 40 00", name: "Entrances, Storefronts", description: "Entrance systems, storefronts" },
      { code: "08 50 00", name: "Windows", description: "Wood, metal, vinyl windows" },
      { code: "08 60 00", name: "Roof Windows & Skylights", description: "Skylights, roof windows" },
      { code: "08 70 00", name: "Hardware", description: "Door hardware, locks, closers" },
      { code: "08 80 00", name: "Glazing", description: "Glass, glazing accessories" },
    ]
  },
  {
    code: "09",
    name: "Finishes",
    description: "Interior and exterior finish materials",
    subDivisions: [
      { code: "09 20 00", name: "Plaster & Gypsum Board", description: "Drywall, plaster, veneer plaster" },
      { code: "09 30 00", name: "Tiling", description: "Ceramic, porcelain, stone tile" },
      { code: "09 50 00", name: "Ceilings", description: "Suspended ceilings, ceiling panels" },
      { code: "09 60 00", name: "Flooring", description: "Wood, resilient, carpet flooring" },
      { code: "09 70 00", name: "Wall Finishes", description: "Wallpaper, wall coverings" },
      { code: "09 80 00", name: "Acoustic Treatment", description: "Acoustic panels, sound barriers" },
      { code: "09 90 00", name: "Painting & Coating", description: "Paint, stains, sealers" },
    ]
  },
  {
    code: "10",
    name: "Specialties",
    description: "Specialty items and accessories",
    subDivisions: [
      { code: "10 10 00", name: "Information Specialties", description: "Signs, directories, visual displays" },
      { code: "10 20 00", name: "Interior Specialties", description: "Louvers, grilles, wall guards" },
      { code: "10 40 00", name: "Safety Specialties", description: "Fire extinguishers, first aid" },
      { code: "10 50 00", name: "Storage Specialties", description: "Shelving, storage systems" },
      { code: "10 70 00", name: "Exterior Specialties", description: "Exterior protection, flagpoles" },
      { code: "10 80 00", name: "Other Specialties", description: "Pest control, miscellaneous" },
    ]
  },
  {
    code: "11",
    name: "Equipment",
    description: "Built-in and specialty equipment",
    subDivisions: [
      { code: "11 30 00", name: "Residential Equipment", description: "Kitchen appliances, home equipment" },
      { code: "11 40 00", name: "Foodservice Equipment", description: "Commercial kitchen equipment" },
      { code: "11 70 00", name: "Healthcare Equipment", description: "Medical equipment" },
    ]
  },
  {
    code: "12",
    name: "Furnishings",
    description: "Furniture, window treatments, accessories",
    subDivisions: [
      { code: "12 20 00", name: "Window Treatments", description: "Blinds, shades, curtains" },
      { code: "12 30 00", name: "Casework", description: "Cabinetry, countertops" },
      { code: "12 40 00", name: "Furnishings & Accessories", description: "Furniture, rugs, accessories" },
      { code: "12 50 00", name: "Furniture", description: "Manufactured furniture" },
    ]
  },
  {
    code: "21",
    name: "Fire Suppression",
    description: "Fire protection systems",
    subDivisions: [
      { code: "21 10 00", name: "Water-Based Suppression", description: "Sprinkler systems" },
      { code: "21 20 00", name: "Fire-Extinguishing Systems", description: "Special suppression systems" },
    ]
  },
  {
    code: "22",
    name: "Plumbing",
    description: "Plumbing systems and fixtures",
    subDivisions: [
      { code: "22 10 00", name: "Plumbing Piping & Pumps", description: "Water supply, drainage piping" },
      { code: "22 30 00", name: "Plumbing Equipment", description: "Water heaters, pumps, tanks" },
      { code: "22 40 00", name: "Plumbing Fixtures", description: "Sinks, toilets, bathtubs, showers" },
      { code: "22 50 00", name: "Pool & Fountain Plumbing", description: "Swimming pool plumbing" },
    ]
  },
  {
    code: "23",
    name: "HVAC",
    description: "Heating, ventilating, and air conditioning",
    subDivisions: [
      { code: "23 20 00", name: "HVAC Piping & Pumps", description: "Hydronic piping, pumps" },
      { code: "23 30 00", name: "HVAC Air Distribution", description: "Ductwork, diffusers, grilles" },
      { code: "23 50 00", name: "Central Heating Equipment", description: "Boilers, furnaces, heat pumps" },
      { code: "23 60 00", name: "Central Cooling Equipment", description: "Chillers, cooling towers" },
      { code: "23 70 00", name: "Central HVAC Equipment", description: "Air handling units, package units" },
      { code: "23 80 00", name: "Decentralized HVAC", description: "Split systems, mini-splits, VRF" },
    ]
  },
  {
    code: "26",
    name: "Electrical",
    description: "Electrical systems and equipment",
    subDivisions: [
      { code: "26 10 00", name: "Medium-Voltage Distribution", description: "Medium voltage equipment" },
      { code: "26 20 00", name: "Low-Voltage Distribution", description: "Panelboards, transformers" },
      { code: "26 30 00", name: "Facility Electrical Power", description: "Generators, UPS systems" },
      { code: "26 40 00", name: "Electrical & Cathodic Protection", description: "Lightning protection" },
      { code: "26 50 00", name: "Lighting", description: "Interior and exterior lighting" },
    ]
  },
  {
    code: "27",
    name: "Communications",
    description: "Communications and data systems",
    subDivisions: [
      { code: "27 10 00", name: "Structured Cabling", description: "Data and voice cabling" },
      { code: "27 20 00", name: "Data Communications", description: "Network infrastructure" },
      { code: "27 40 00", name: "Audio-Video Communications", description: "AV systems, paging" },
      { code: "27 50 00", name: "Distributed Communications", description: "Distributed audio, video" },
    ]
  },
  {
    code: "28",
    name: "Electronic Safety & Security",
    description: "Security and fire alarm systems",
    subDivisions: [
      { code: "28 10 00", name: "Electronic Access Control", description: "Access control, keypads" },
      { code: "28 20 00", name: "Electronic Surveillance", description: "CCTV, video surveillance" },
      { code: "28 30 00", name: "Electronic Detection", description: "Intrusion detection, fire alarm" },
    ]
  },
  {
    code: "31",
    name: "Earthwork",
    description: "Site clearing, grading, excavation",
    subDivisions: [
      { code: "31 10 00", name: "Site Clearing", description: "Demolition, tree removal" },
      { code: "31 20 00", name: "Earth Moving", description: "Grading, excavation, backfill" },
      { code: "31 30 00", name: "Earthwork Methods", description: "Soil stabilization, dewatering" },
      { code: "31 40 00", name: "Shoring & Underpinning", description: "Temporary shoring, underpinning" },
      { code: "31 50 00", name: "Excavation Support", description: "Sheet piling, cofferdams" },
      { code: "31 60 00", name: "Special Foundations", description: "Driven piles, drilled piers" },
    ]
  },
  {
    code: "32",
    name: "Exterior Improvements",
    description: "Paving, landscaping, site amenities",
    subDivisions: [
      { code: "32 10 00", name: "Bases, Ballasts & Paving", description: "Asphalt, concrete paving" },
      { code: "32 30 00", name: "Site Improvements", description: "Fencing, signage, site furnishings" },
      { code: "32 80 00", name: "Irrigation", description: "Sprinkler systems, drip irrigation" },
      { code: "32 90 00", name: "Planting", description: "Lawns, plants, trees" },
    ]
  },
  {
    code: "33",
    name: "Utilities",
    description: "Underground utilities",
    subDivisions: [
      { code: "33 10 00", name: "Water Utilities", description: "Water supply, wells, pumps" },
      { code: "33 30 00", name: "Sanitary Sewerage", description: "Sewer lines, septic systems" },
      { code: "33 40 00", name: "Storm Drainage", description: "Storm drains, retention" },
      { code: "33 70 00", name: "Electrical Utilities", description: "Utility connections, transformers" },
    ]
  },
];

// Mapping from internal categories to CSI codes
// Aligned with BCIS (Building Cost Information Service) UK work sections
// CSI MasterFormat is US-based but widely used; mappings correspond to BCIS equivalents
export const CATEGORY_TO_CSI: Record<string, string> = {
  // ========== FINISHES (CSI Division 09) ==========
  flooring: "09 60 00",     // BCIS: 2M Floor finishes
  tile: "09 30 00",         // BCIS: 2M Wall finishes / Floor finishes
  paint: "09 90 00",        // BCIS: 2M Decoration
  plastering: "09 20 00",   // BCIS: 2K In situ finishes
  
  // ========== SERVICES - ELECTRICAL (CSI Division 26-27) ==========
  electrical: "26 20 00",   // BCIS: 5N Electrical installations
  lighting: "26 50 00",     // BCIS: 5N Electrical installations - Lighting
  
  // ========== SERVICES - MECHANICAL (CSI Division 22-23) ==========
  plumbing: "22 40 00",     // BCIS: 5L Sanitary installations
  bathroom: "22 40 00",     // BCIS: 5L Sanitary installations
  hvac: "23 50 00",         // BCIS: 5H Heating installations
  
  // ========== OPENINGS (CSI Division 08) ==========
  windows: "08 50 00",      // BCIS: 2H Windows
  doors: "08 10 00",        // BCIS: 2G Internal doors / 2L External doors
  
  // ========== THERMAL & MOISTURE PROTECTION (CSI Division 07) ==========
  insulation: "07 20 00",   // BCIS: 2F Insulation
  roofing: "07 30 00",      // BCIS: 2J Roof coverings
  waterproofing: "07 10 00", // BCIS: 2E Damp-proofing
  
  // ========== STRUCTURE (CSI Division 03-06) ==========
  general: "06 10 00",      // BCIS: 2C Frame - Carpentry
  carpentry: "06 20 00",    // BCIS: 2C Frame - Finish carpentry
  masonry: "04 20 00",      // BCIS: 2A Substructure / 2D Walls
  concrete: "03 30 00",     // BCIS: 2A Substructure
  structural: "05 10 00",   // BCIS: 2C Frame - Structural steel
  
  // ========== EXTERNAL WORKS (CSI Division 31-32) ==========
  external: "32 10 00",     // BCIS: 8A Site works - Paving
  groundwork: "31 20 00",   // BCIS: 8A Site works - Excavation
  landscaping: "32 90 00",  // BCIS: 8A Site works - Planting
  drainage: "33 30 00",     // BCIS: 8B Drainage
  
  // ========== FURNISHINGS (CSI Division 12) ==========
  kitchen: "12 30 00",      // BCIS: 4A Fittings - Kitchen
  furniture: "12 50 00",    // BCIS: 4A Fittings
  
  // ========== DEMOLITION & EXISTING CONDITIONS (CSI Division 02) ==========
  demolition: "02 40 00",   // BCIS: 0C Demolition / Alterations
  
  // ========== SPECIALTIES & EQUIPMENT (CSI Division 10-11) ==========
  equipment: "11 30 00",    // BCIS: 5 Services equipment
  
  // ========== SAFETY & SECURITY (CSI Division 28) ==========
  security: "28 30 00",     // BCIS: 5Q Alarm installations
  fire: "21 10 00",         // BCIS: 5G Fire suppression
  
  // ========== GENERAL REQUIREMENTS (CSI Division 01) ==========
  certification: "01 40 00", // BCIS: Preliminaries - Testing & Certification
  preliminaries: "01 10 00", // BCIS: 0A Preliminaries
  management: "01 30 00",   // BCIS: 0A Preliminaries - Management
};

// Get CSI division details from code
export function getCSIDivision(code: string): CSIDivision | undefined {
  const divisionCode = code.substring(0, 2);
  return CSI_DIVISIONS.find(d => d.code === divisionCode);
}

// Get CSI subdivision details from code
export function getCSISubDivision(code: string): CSISubDivision | undefined {
  const divisionCode = code.substring(0, 2);
  const division = CSI_DIVISIONS.find(d => d.code === divisionCode);
  return division?.subDivisions?.find(s => s.code === code);
}

// Get CSI code from category
export function getCSICodeFromCategory(category: string): string {
  return CATEGORY_TO_CSI[category.toLowerCase()] || "01 10 00";
}

// Get display label for CSI code
export function getCSIDisplayLabel(code: string): string {
  const division = getCSIDivision(code);
  const subDivision = getCSISubDivision(code);
  
  if (subDivision) {
    return `${code} - ${subDivision.name}`;
  }
  if (division) {
    return `${division.code} - ${division.name}`;
  }
  return code;
}

// Sort items by CSI code
export function sortByCSICode<T extends { csiCode?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const codeA = a.csiCode || "99 99 99";
    const codeB = b.csiCode || "99 99 99";
    return codeA.localeCompare(codeB);
  });
}

// Group items by CSI division
export function groupByCSIDivision<T extends { csiCode?: string }>(items: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  
  items.forEach(item => {
    const code = item.csiCode || "01";
    const divisionCode = code.substring(0, 2);
    const division = getCSIDivision(divisionCode);
    const key = division ? `${divisionCode} - ${division.name}` : "Other";
    
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(item);
  });
  
  // Sort by division code
  return new Map([...groups.entries()].sort((a, b) => a[0].localeCompare(b[0])));
}

// Get all CSI codes as options for select dropdowns
export function getCSICodeOptions(): { value: string; label: string; division: string }[] {
  const options: { value: string; label: string; division: string }[] = [];
  
  CSI_DIVISIONS.forEach(division => {
    // Add main division
    options.push({
      value: division.code + " 00 00",
      label: `${division.code} - ${division.name}`,
      division: division.name
    });
    
    // Add subdivisions
    division.subDivisions?.forEach(sub => {
      options.push({
        value: sub.code,
        label: `${sub.code} - ${sub.name}`,
        division: division.name
      });
    });
  });
  
  return options;
}
