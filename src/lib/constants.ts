import { Material, Role, Task, QuoteType, QuoteSettings, CompanySettings } from './types';

export const STORAGE_KEY = 'quoteBuilderDataV2';

export const QUOTE_TYPES: QuoteType[] = [
  { id: 'flooring', label: 'Flooring', desc: 'Laminate, LVT, tiles', icon: '🏠' },
  { id: 'painting', label: 'Painting', desc: 'Walls, ceilings, woodwork', icon: '🎨' },
  { id: 'lighting', label: 'Lighting & Electrical', desc: 'Downlights, sockets', icon: '💡' },
  { id: 'bathroom', label: 'Bathroom', desc: 'Full or partial renovation', icon: '🚿' },
  { id: 'external', label: 'External Works', desc: 'Paving, decking, grass', icon: '🌳' },
  { id: 'kitchen', label: 'Kitchen', desc: 'Cabinets, worktops, appliances', icon: '🍳' },
  { id: 'plumbing', label: 'Plumbing', desc: 'Pipes, fixtures, heating', icon: '🔧' },
  { id: 'roofing', label: 'Roofing', desc: 'Repairs, replacement, gutters', icon: '🏗️' },
  { id: 'windows', label: 'Windows & Doors', desc: 'Installation, repairs', icon: '🚪' },
  { id: 'insulation', label: 'Insulation', desc: 'Walls, attic, floors', icon: '🧱' },
  { id: 'carpentry', label: 'Carpentry', desc: 'Built-ins, shelving, stairs', icon: '🪚' },
  { id: 'demolition', label: 'Demolition', desc: 'Strip out, removal', icon: '🔨' },
];

export const STEPS = [
  { num: 1, label: 'Client' },
  { num: 2, label: 'Project' },
  { num: 3, label: 'Rooms' },
  { num: 4, label: 'Type' },
  { num: 5, label: 'Details' },
  { num: 6, label: 'Review' },
  { num: 7, label: 'Preview' },
];

export const DEFAULT_QUOTE_SETTINGS: QuoteSettings = {
  vatRate: 13.5,
  globalMarkup: 20,
  consumablesPercent: 5,
  consumablesEnabled: true,
  quoteValidityDays: 30,
  depositPercent: 30,
  currency: '€',
};

export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  name: 'Your Company Name',
  address: '123 Business Street, Dublin',
  email: 'info@yourcompany.ie',
  phone: '+353 1 234 5678',
  website: 'www.yourcompany.ie',
  vatNumber: '',
  logo: '',
  termsAndConditions: [
    'This quotation is valid for 30 days',
    '30% deposit required to secure booking',
    'Balance due on completion',
    'All prices include VAT',
  ],
};

export const DEFAULT_MATERIALS: Material[] = [
  // Flooring
  { id: 'm1', category: 'flooring', name: 'Laminate Flooring - Oak Effect', unit: 'm²', costPrice: 18, sellPrice: 24, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.2 },
  { id: 'm2', category: 'flooring', name: 'Laminate Underlay', unit: 'm²', costPrice: 3, sellPrice: 5, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 15 },
  { id: 'm3', category: 'flooring', name: 'LVT Click Flooring', unit: 'm²', costPrice: 28, sellPrice: 38, wasteFactor: 8, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.0 },
  { id: 'm4', category: 'flooring', name: 'Porcelain Floor Tile 600x600', unit: 'm²', costPrice: 32, sellPrice: 45, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.44 },
  { id: 'm5', category: 'flooring', name: 'Skirting Board MDF Primed', unit: 'linear m', costPrice: 4, sellPrice: 7, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.2 },
  { id: 'm5a', category: 'flooring', name: 'Hardwood Flooring - Engineered Oak', unit: 'm²', costPrice: 45, sellPrice: 65, wasteFactor: 8, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.1 },
  { id: 'm5b', category: 'flooring', name: 'Carpet Premium', unit: 'm²', costPrice: 22, sellPrice: 35, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 25 },
  { id: 'm5c', category: 'flooring', name: 'Floor Levelling Compound', unit: 'bag', costPrice: 18, sellPrice: 28, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 3 },
  
  // Paint
  { id: 'm6', category: 'paint', name: 'Dulux Trade Emulsion White', unit: 'litre', costPrice: 8, sellPrice: 12, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 50 },
  { id: 'm7', category: 'paint', name: 'Dulux Trade Satinwood', unit: 'litre', costPrice: 12, sellPrice: 18, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 30 },
  { id: 'm7a', category: 'paint', name: 'Primer/Undercoat', unit: 'litre', costPrice: 10, sellPrice: 15, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 40 },
  { id: 'm7b', category: 'paint', name: 'Exterior Masonry Paint', unit: 'litre', costPrice: 14, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 30 },
  { id: 'm7c', category: 'paint', name: 'Wood Stain/Varnish', unit: 'litre', costPrice: 16, sellPrice: 24, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 25 },
  { id: 'm7d', category: 'paint', name: 'Anti-Mould Paint', unit: 'litre', costPrice: 18, sellPrice: 28, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 30 },
  
  // Electrical
  { id: 'm8', category: 'electrical', name: 'LED Downlight Dimmable', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm9', category: 'electrical', name: 'Double Socket White', unit: 'piece', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10', category: 'electrical', name: 'Dimmer Switch', unit: 'piece', costPrice: 15, sellPrice: 25, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10a', category: 'electrical', name: 'USB Socket', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10b', category: 'electrical', name: 'Smart Light Switch', unit: 'piece', costPrice: 35, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10c', category: 'electrical', name: 'Consumer Unit (10-way)', unit: 'piece', costPrice: 85, sellPrice: 140, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10d', category: 'electrical', name: 'Smoke Detector Wired', unit: 'piece', costPrice: 18, sellPrice: 32, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10e', category: 'electrical', name: 'Extractor Fan', unit: 'piece', costPrice: 35, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  
  // Tile
  { id: 'm11', category: 'tile', name: 'Wall Tile Ceramic White', unit: 'm²', costPrice: 18, sellPrice: 28, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.0 },
  { id: 'm12', category: 'tile', name: 'Tile Adhesive Flexible', unit: 'bag', costPrice: 12, sellPrice: 18, wasteFactor: 5, isActive: true, purchaseUnit: 'bag', coveragePerPack: 5 },
  { id: 'm12a', category: 'tile', name: 'Tile Grout', unit: 'bag', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 8 },
  { id: 'm12b', category: 'tile', name: 'Mosaic Tiles', unit: 'm²', costPrice: 35, sellPrice: 55, wasteFactor: 10, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 0.09 },
  { id: 'm12c', category: 'tile', name: 'Tile Backer Board', unit: 'm²', costPrice: 12, sellPrice: 20, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88 },
  
  // External
  { id: 'm13', category: 'external', name: 'Porcelain Paving 600x600', unit: 'm²', costPrice: 45, sellPrice: 65, wasteFactor: 8, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 18 },
  { id: 'm14', category: 'external', name: 'Composite Decking', unit: 'm²', costPrice: 55, sellPrice: 75, wasteFactor: 10, isActive: true, purchaseUnit: 'pack', coveragePerPack: 4.8 },
  { id: 'm15', category: 'external', name: 'Artificial Grass Premium', unit: 'm²', costPrice: 22, sellPrice: 35, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 20 },
  { id: 'm15a', category: 'external', name: 'Block Paving', unit: 'm²', costPrice: 25, sellPrice: 40, wasteFactor: 8, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 10 },
  { id: 'm15b', category: 'external', name: 'Gravel/Aggregate', unit: 'tonne', costPrice: 45, sellPrice: 70, wasteFactor: 5, isActive: true, purchaseUnit: 'bag', coveragePerPack: 1 },
  { id: 'm15c', category: 'external', name: 'Fencing Panel 6x6', unit: 'panel', costPrice: 35, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm15d', category: 'external', name: 'Fence Post Concrete', unit: 'post', costPrice: 18, sellPrice: 30, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  
  // Plumbing
  { id: 'm16', category: 'plumbing', name: 'Copper Pipe 15mm', unit: 'linear m', costPrice: 4, sellPrice: 8, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3 },
  { id: 'm17', category: 'plumbing', name: 'Plastic Waste Pipe 40mm', unit: 'linear m', costPrice: 3, sellPrice: 6, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3 },
  { id: 'm18', category: 'plumbing', name: 'Toilet Pan & Cistern', unit: 'piece', costPrice: 120, sellPrice: 200, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm19', category: 'plumbing', name: 'Basin & Pedestal', unit: 'piece', costPrice: 80, sellPrice: 140, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm20', category: 'plumbing', name: 'Bath Steel', unit: 'piece', costPrice: 150, sellPrice: 250, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm21', category: 'plumbing', name: 'Shower Tray 800x800', unit: 'piece', costPrice: 90, sellPrice: 150, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm22', category: 'plumbing', name: 'Thermostatic Shower Valve', unit: 'piece', costPrice: 85, sellPrice: 145, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm23', category: 'plumbing', name: 'Radiator 600x1000', unit: 'piece', costPrice: 65, sellPrice: 110, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm24', category: 'plumbing', name: 'TRV Valve Pair', unit: 'piece', costPrice: 18, sellPrice: 32, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  
  // Insulation
  { id: 'm25', category: 'insulation', name: 'Cavity Wall Insulation', unit: 'm²', costPrice: 8, sellPrice: 15, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 10 },
  { id: 'm26', category: 'insulation', name: 'Loft Insulation 200mm', unit: 'm²', costPrice: 5, sellPrice: 10, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 6 },
  { id: 'm27', category: 'insulation', name: 'Kingspan Board 50mm', unit: 'm²', costPrice: 18, sellPrice: 30, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88 },
  { id: 'm28', category: 'insulation', name: 'Acoustic Insulation', unit: 'm²', costPrice: 12, sellPrice: 22, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 8 },
  
  // Kitchen
  { id: 'm29', category: 'kitchen', name: 'Base Unit 600mm', unit: 'piece', costPrice: 85, sellPrice: 140, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm30', category: 'kitchen', name: 'Wall Unit 600mm', unit: 'piece', costPrice: 65, sellPrice: 110, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm31', category: 'kitchen', name: 'Worktop Laminate per metre', unit: 'linear m', costPrice: 45, sellPrice: 75, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 3 },
  { id: 'm32', category: 'kitchen', name: 'Sink & Mixer Tap', unit: 'piece', costPrice: 95, sellPrice: 160, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  
  // Windows & Doors
  { id: 'm33', category: 'windows', name: 'uPVC Window Standard', unit: 'piece', costPrice: 180, sellPrice: 300, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm34', category: 'windows', name: 'Internal Door Hollow', unit: 'piece', costPrice: 35, sellPrice: 60, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm35', category: 'windows', name: 'External Door Composite', unit: 'piece', costPrice: 350, sellPrice: 550, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm36', category: 'windows', name: 'Door Handle Set', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm37', category: 'windows', name: 'Door Frame Set', unit: 'piece', costPrice: 28, sellPrice: 48, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  
  // Roofing
  { id: 'm38', category: 'roofing', name: 'Roof Tile Concrete', unit: 'm²', costPrice: 15, sellPrice: 28, wasteFactor: 10, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 20 },
  { id: 'm39', category: 'roofing', name: 'Roof Felt', unit: 'm²', costPrice: 4, sellPrice: 8, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 20 },
  { id: 'm40', category: 'roofing', name: 'Gutter uPVC', unit: 'linear m', costPrice: 5, sellPrice: 10, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 4 },
  { id: 'm41', category: 'roofing', name: 'Downpipe uPVC', unit: 'linear m', costPrice: 6, sellPrice: 12, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 2.5 },
  { id: 'm42', category: 'roofing', name: 'Lead Flashing', unit: 'linear m', costPrice: 18, sellPrice: 32, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 3 },
  
  // General
  { id: 'm43', category: 'general', name: 'Plasterboard Standard', unit: 'm²', costPrice: 4, sellPrice: 8, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88 },
  { id: 'm44', category: 'general', name: 'Plasterboard Moisture Resistant', unit: 'm²', costPrice: 6, sellPrice: 11, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88 },
  { id: 'm45', category: 'general', name: 'Skim Coat Plaster', unit: 'bag', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 10 },
  { id: 'm46', category: 'general', name: 'Metal Stud 50mm', unit: 'linear m', costPrice: 2, sellPrice: 4, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3 },
  { id: 'm47', category: 'general', name: 'Timber Stud 50x100', unit: 'linear m', costPrice: 3, sellPrice: 6, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.8 },
];

export const DEFAULT_ROLES: Role[] = [
  { id: 'r1', name: 'Carpenter', hourlyRateSell: 45, hourlyRateCost: 28 },
  { id: 'r2', name: 'Tiler', hourlyRateSell: 50, hourlyRateCost: 32 },
  { id: 'r3', name: 'Electrician', hourlyRateSell: 55, hourlyRateCost: 35 },
  { id: 'r4', name: 'Painter', hourlyRateSell: 42, hourlyRateCost: 26 },
  { id: 'r5', name: 'Plumber', hourlyRateSell: 55, hourlyRateCost: 35 },
  { id: 'r6', name: 'General Labourer', hourlyRateSell: 35, hourlyRateCost: 22 },
  { id: 'r7', name: 'Kitchen Fitter', hourlyRateSell: 50, hourlyRateCost: 32 },
  { id: 'r8', name: 'Roofer', hourlyRateSell: 52, hourlyRateCost: 34 },
  { id: 'r9', name: 'Window Fitter', hourlyRateSell: 48, hourlyRateCost: 30 },
  { id: 'r10', name: 'Plasterer', hourlyRateSell: 48, hourlyRateCost: 30 },
  { id: 'r11', name: 'Landscaper', hourlyRateSell: 40, hourlyRateCost: 25 },
  { id: 'r12', name: 'HVAC Technician', hourlyRateSell: 58, hourlyRateCost: 38 },
];

export const DEFAULT_TASKS: Task[] = [
  // ========== FLOORING ==========
  { id: 't1', name: 'Install laminate flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r1', unitRate: 20, linkedMaterials: ['m1', 'm2'] },
  { id: 't2', name: 'Install LVT flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r1', unitRate: 25, linkedMaterials: ['m3'] },
  { id: 't3', name: 'Install porcelain floor tiles', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 45, linkedMaterials: ['m4'] },
  { id: 't4', name: 'Install flooring on stairs', category: 'flooring', unitType: 'step', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: [] },
  { id: 't5', name: 'Remove and reinstall skirting', category: 'flooring', unitType: 'room', pricingMode: 'productivity', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 90, linkedMaterials: [] },
  { id: 't6', name: 'Install new skirting boards', category: 'flooring', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 10, linkedMaterials: ['m5'] },
  { id: 't7', name: 'Remove old flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r6', unitRate: 8, linkedMaterials: [] },
  { id: 't7a', name: 'Install engineered hardwood flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r1', unitRate: 35, linkedMaterials: ['m5a'] },
  { id: 't7b', name: 'Install carpet', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r1', unitRate: 12, linkedMaterials: ['m5b'] },
  { id: 't7c', name: 'Floor levelling/screeding', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r6', unitRate: 15, linkedMaterials: ['m5c'] },
  { id: 't7d', name: 'Install door threshold strips', category: 'flooring', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r1', unitRate: 25, linkedMaterials: [] },
  
  // ========== PAINTING ==========
  { id: 't10', name: 'Paint walls (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.10, crewSize: 1, roleId: 'r4', unitRate: 6, linkedMaterials: ['m6'] },
  { id: 't11', name: 'Paint ceiling (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r4', unitRate: 7, linkedMaterials: ['m6'] },
  { id: 't12', name: 'Paint doors and frames', category: 'painting', unitType: 'door', pricingMode: 'productivity', timePerUnit: 1.25, crewSize: 1, roleId: 'r4', unitRate: 65, linkedMaterials: ['m7'] },
  { id: 't13', name: 'Paint skirting and architrave', category: 'painting', unitType: 'room', pricingMode: 'productivity', timePerUnit: 1.5, crewSize: 1, roleId: 'r4', unitRate: 75, linkedMaterials: ['m7'] },
  { id: 't14', name: 'Prep walls - fill and sand', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 1, roleId: 'r4', unitRate: 4, linkedMaterials: [] },
  { id: 't14a', name: 'Paint exterior walls', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r4', unitRate: 10, linkedMaterials: ['m7b'] },
  { id: 't14b', name: 'Paint windows (exterior)', category: 'painting', unitType: 'window', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r4', unitRate: 85, linkedMaterials: ['m7'] },
  { id: 't14c', name: 'Stain/varnish woodwork', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r4', unitRate: 12, linkedMaterials: ['m7c'] },
  { id: 't14d', name: 'Wallpaper removal', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r4', unitRate: 6, linkedMaterials: [] },
  { id: 't14e', name: 'Apply mould treatment', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.10, crewSize: 1, roleId: 'r4', unitRate: 8, linkedMaterials: ['m7d'] },
  { id: 't14f', name: 'Paint radiators', category: 'painting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r4', unitRate: 45, linkedMaterials: [] },
  
  // ========== LIGHTING & ELECTRICAL ==========
  { id: 't20', name: 'Install new downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.40, crewSize: 1, roleId: 'r3', unitRate: 115, linkedMaterials: ['m8'] },
  { id: 't21', name: 'Replace existing with downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r3', unitRate: 85, linkedMaterials: ['m8'] },
  { id: 't22', name: 'Install pendant light', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: [] },
  { id: 't23', name: 'Add new double socket', category: 'lighting', unitType: 'point', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 65, linkedMaterials: ['m9'] },
  { id: 't24', name: 'Replace socket covers', category: 'lighting', unitType: 'cover', pricingMode: 'unit_rate', timePerUnit: 0.10, crewSize: 1, roleId: 'r3', unitRate: 20, linkedMaterials: [] },
  { id: 't25', name: 'Install dimmer switch', category: 'lighting', unitType: 'switch', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 1, roleId: 'r3', unitRate: 60, linkedMaterials: ['m10'] },
  { id: 't26', name: 'Bedside wall lights (pair)', category: 'lighting', unitType: 'pair', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r3', unitRate: 190, linkedMaterials: [] },
  { id: 't26a', name: 'Install USB socket', category: 'lighting', unitType: 'point', pricingMode: 'unit_rate', timePerUnit: 0.40, crewSize: 1, roleId: 'r3', unitRate: 55, linkedMaterials: ['m10a'] },
  { id: 't26b', name: 'Install smart switch', category: 'lighting', unitType: 'switch', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: ['m10b'] },
  { id: 't26c', name: 'Install/upgrade consumer unit', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 1, roleId: 'r3', unitRate: 650, linkedMaterials: ['m10c'] },
  { id: 't26d', name: 'Install smoke/CO detector', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 75, linkedMaterials: ['m10d'] },
  { id: 't26e', name: 'Install extractor fan', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r3', unitRate: 145, linkedMaterials: ['m10e'] },
  { id: 't26f', name: 'Electrical testing/certification', category: 'lighting', unitType: 'certificate', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r3', unitRate: 180, linkedMaterials: [] },
  { id: 't26g', name: 'Install outdoor lighting', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r3', unitRate: 125, linkedMaterials: [] },
  
  // ========== BATHROOM ==========
  { id: 't30', name: 'Strip out bathroom', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 560, linkedMaterials: [] },
  { id: 't31', name: 'First fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 1, roleId: 'r5', unitRate: 440, linkedMaterials: [] },
  { id: 't32', name: 'First fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 4.0, crewSize: 1, roleId: 'r3', unitRate: 220, linkedMaterials: [] },
  { id: 't33', name: 'Tile bathroom walls', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.55, crewSize: 1, roleId: 'r2', unitRate: 55, linkedMaterials: ['m11', 'm12'] },
  { id: 't34', name: 'Tile bathroom floor', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 50, linkedMaterials: ['m4', 'm12'] },
  { id: 't35', name: 'Second fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 6.0, crewSize: 1, roleId: 'r5', unitRate: 330, linkedMaterials: [] },
  { id: 't36', name: 'Second fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 3.0, crewSize: 1, roleId: 'r3', unitRate: 165, linkedMaterials: [] },
  { id: 't39', name: 'Full bathroom renovation', category: 'bathroom', unitType: 'bathroom', pricingMode: 'unit_rate', timePerUnit: 40.0, crewSize: 2, roleId: 'r5', unitRate: 4000, linkedMaterials: [] },
  { id: 't39a', name: 'Install toilet', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 180, linkedMaterials: ['m18'] },
  { id: 't39b', name: 'Install basin/pedestal', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r5', unitRate: 145, linkedMaterials: ['m19'] },
  { id: 't39c', name: 'Install bath', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 2, roleId: 'r5', unitRate: 280, linkedMaterials: ['m20'] },
  { id: 't39d', name: 'Install shower tray & screen', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.5, crewSize: 1, roleId: 'r5', unitRate: 320, linkedMaterials: ['m21'] },
  { id: 't39e', name: 'Install shower valve', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 185, linkedMaterials: ['m22'] },
  { id: 't39f', name: 'Install vanity unit', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r5', unitRate: 220, linkedMaterials: [] },
  { id: 't39g', name: 'Install bathroom mirror/cabinet', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: [] },
  { id: 't39h', name: 'Install heated towel rail', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: [] },
  
  // ========== EXTERNAL ==========
  { id: 't40', name: 'Install porcelain paving', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.60, crewSize: 2, roleId: 'r6', unitRate: 180, linkedMaterials: ['m13'] },
  { id: 't41', name: 'Install composite decking', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 2, roleId: 'r1', unitRate: 120, linkedMaterials: ['m14'] },
  { id: 't42', name: 'Artificial grass (full rolls)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 2, roleId: 'r6', unitRate: 80, linkedMaterials: ['m15'] },
  { id: 't43', name: 'Artificial grass (offcuts)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 2, roleId: 'r6', unitRate: 40, linkedMaterials: [] },
  { id: 't43a', name: 'Install block paving', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.45, crewSize: 2, roleId: 'r11', unitRate: 95, linkedMaterials: ['m15a'] },
  { id: 't43b', name: 'Lay gravel/aggregate', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.15, crewSize: 2, roleId: 'r11', unitRate: 35, linkedMaterials: ['m15b'] },
  { id: 't43c', name: 'Install fence panels', category: 'external', unitType: 'panel', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 2, roleId: 'r1', unitRate: 85, linkedMaterials: ['m15c', 'm15d'] },
  { id: 't43d', name: 'Install garden gate', category: 'external', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 2, roleId: 'r1', unitRate: 180, linkedMaterials: [] },
  { id: 't43e', name: 'Pressure wash patio/driveway', category: 'external', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.05, crewSize: 1, roleId: 'r6', unitRate: 4, linkedMaterials: [] },
  { id: 't43f', name: 'Build raised planter', category: 'external', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 2, roleId: 'r11', unitRate: 350, linkedMaterials: [] },
  
  // ========== KITCHEN ==========
  { id: 't50', name: 'Install wall cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 2, roleId: 'r7', unitRate: 120, linkedMaterials: [] },
  { id: 't51', name: 'Install base cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 2, roleId: 'r7', unitRate: 100, linkedMaterials: [] },
  { id: 't52', name: 'Install worktop', category: 'kitchen', unitType: 'linear m', pricingMode: 'unit_rate', timePerUnit: 0.5, crewSize: 2, roleId: 'r7', unitRate: 85, linkedMaterials: [] },
  { id: 't53', name: 'Full kitchen installation', category: 'kitchen', unitType: 'kitchen', pricingMode: 'unit_rate', timePerUnit: 24.0, crewSize: 2, roleId: 'r7', unitRate: 2500, linkedMaterials: [] },
  { id: 't53a', name: 'Install kitchen sink & taps', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: ['m32'] },
  { id: 't53b', name: 'Install splashback tiles', category: 'kitchen', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.60, crewSize: 1, roleId: 'r2', unitRate: 65, linkedMaterials: ['m11'] },
  { id: 't53c', name: 'Connect appliance (gas)', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r5', unitRate: 95, linkedMaterials: [] },
  { id: 't53d', name: 'Connect appliance (electric)', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 75, linkedMaterials: [] },
  { id: 't53e', name: 'Strip out old kitchen', category: 'kitchen', unitType: 'kitchen', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 450, linkedMaterials: [] },
  
  // ========== PLUMBING ==========
  { id: 't60', name: 'Install radiator', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 175, linkedMaterials: ['m23', 'm24'] },
  { id: 't61', name: 'Move radiator position', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r5', unitRate: 245, linkedMaterials: [] },
  { id: 't62', name: 'Install TRV valves', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r5', unitRate: 55, linkedMaterials: ['m24'] },
  { id: 't63', name: 'Powerflush heating system', category: 'plumbing', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 1, roleId: 'r5', unitRate: 450, linkedMaterials: [] },
  { id: 't64', name: 'Install outside tap', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: [] },
  { id: 't65', name: 'Re-route pipework', category: 'plumbing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 1, roleId: 'r5', unitRate: 35, linkedMaterials: ['m16'] },
  { id: 't66', name: 'Install stopcock', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r5', unitRate: 125, linkedMaterials: [] },
  { id: 't67', name: 'Unblock drain', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r5', unitRate: 85, linkedMaterials: [] },
  { id: 't68', name: 'Install water softener', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r5', unitRate: 285, linkedMaterials: [] },
  
  // ========== ROOFING ==========
  { id: 't70', name: 'Replace roof tiles (patch)', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r8', unitRate: 55, linkedMaterials: ['m38'] },
  { id: 't71', name: 'Full roof re-tile', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 3, roleId: 'r8', unitRate: 75, linkedMaterials: ['m38', 'm39'] },
  { id: 't72', name: 'Replace guttering', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r8', unitRate: 28, linkedMaterials: ['m40'] },
  { id: 't73', name: 'Replace downpipes', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r8', unitRate: 32, linkedMaterials: ['m41'] },
  { id: 't74', name: 'Lead flashing repair', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 1, roleId: 'r8', unitRate: 65, linkedMaterials: ['m42'] },
  { id: 't75', name: 'Ridge tile repair', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r8', unitRate: 48, linkedMaterials: [] },
  { id: 't76', name: 'Flat roof repair (felt)', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r8', unitRate: 45, linkedMaterials: ['m39'] },
  { id: 't77', name: 'Install roof vent', category: 'roofing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r8', unitRate: 185, linkedMaterials: [] },
  { id: 't78', name: 'Soffit and fascia replacement', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r8', unitRate: 42, linkedMaterials: [] },
  
  // ========== WINDOWS & DOORS ==========
  { id: 't80', name: 'Install uPVC window', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 2, roleId: 'r9', unitRate: 280, linkedMaterials: ['m33'] },
  { id: 't81', name: 'Install internal door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 125, linkedMaterials: ['m34', 'm36'] },
  { id: 't82', name: 'Install external door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 2, roleId: 'r1', unitRate: 350, linkedMaterials: ['m35'] },
  { id: 't83', name: 'Replace door frame', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 165, linkedMaterials: ['m37'] },
  { id: 't84', name: 'Replace door handles', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r1', unitRate: 35, linkedMaterials: ['m36'] },
  { id: 't85', name: 'Install window sill', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 85, linkedMaterials: [] },
  { id: 't86', name: 'Draught proofing', category: 'windows', unitType: 'door', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [] },
  { id: 't87', name: 'Install cat/dog flap', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 125, linkedMaterials: [] },
  { id: 't88', name: 'Install door closer', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 65, linkedMaterials: [] },
  
  // ========== INSULATION ==========
  { id: 't90', name: 'Install loft insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 2, roleId: 'r6', unitRate: 12, linkedMaterials: ['m26'] },
  { id: 't91', name: 'Install wall insulation (internal)', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r1', unitRate: 35, linkedMaterials: ['m27'] },
  { id: 't92', name: 'Install floor insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r1', unitRate: 28, linkedMaterials: ['m27'] },
  { id: 't93', name: 'Install acoustic insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r1', unitRate: 25, linkedMaterials: ['m28'] },
  { id: 't94', name: 'Pipe insulation', category: 'insulation', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.05, crewSize: 1, roleId: 'r5', unitRate: 8, linkedMaterials: [] },
  
  // ========== CARPENTRY ==========
  { id: 't100', name: 'Build stud wall', category: 'carpentry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r1', unitRate: 55, linkedMaterials: ['m46', 'm43'] },
  { id: 't101', name: 'Install shelving', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [] },
  { id: 't102', name: 'Build fitted wardrobe', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 2, roleId: 'r1', unitRate: 1200, linkedMaterials: [] },
  { id: 't103', name: 'Install loft hatch & ladder', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 2, roleId: 'r1', unitRate: 350, linkedMaterials: [] },
  { id: 't104', name: 'Repair/replace floorboards', category: 'carpentry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 1, roleId: 'r1', unitRate: 38, linkedMaterials: [] },
  { id: 't105', name: 'Install picture rail', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 18, linkedMaterials: [] },
  { id: 't106', name: 'Install dado rail', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 18, linkedMaterials: [] },
  { id: 't107', name: 'Build storage under stairs', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 12.0, crewSize: 2, roleId: 'r1', unitRate: 950, linkedMaterials: [] },
  { id: 't108', name: 'Repair staircase spindles', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [] },
  
  // ========== DEMOLITION ==========
  { id: 't110', name: 'Remove stud wall', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r6', unitRate: 25, linkedMaterials: [] },
  { id: 't111', name: 'Strip room (full)', category: 'demolition', unitType: 'room', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 450, linkedMaterials: [] },
  { id: 't112', name: 'Remove ceiling', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r6', unitRate: 18, linkedMaterials: [] },
  { id: 't113', name: 'Remove wall tiles', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 1, roleId: 'r6', unitRate: 15, linkedMaterials: [] },
  { id: 't114', name: 'Skip hire & waste removal', category: 'demolition', unitType: 'skip', pricingMode: 'unit_rate', timePerUnit: 0, crewSize: 0, roleId: 'r6', unitRate: 350, linkedMaterials: [] },
  { id: 't115', name: 'Asbestos survey', category: 'demolition', unitType: 'survey', pricingMode: 'unit_rate', timePerUnit: 0, crewSize: 0, roleId: 'r6', unitRate: 250, linkedMaterials: [] },
  
  // ========== PLASTERING ==========
  { id: 't120', name: 'Skim coat walls', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r10', unitRate: 15, linkedMaterials: ['m45'] },
  { id: 't121', name: 'Skim coat ceiling', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r10', unitRate: 18, linkedMaterials: ['m45'] },
  { id: 't122', name: 'Install plasterboard walls', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r10', unitRate: 22, linkedMaterials: ['m43'] },
  { id: 't123', name: 'Install plasterboard ceiling', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r10', unitRate: 28, linkedMaterials: ['m43'] },
  { id: 't124', name: 'Patch plaster repair', category: 'plastering', unitType: 'patch', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r10', unitRate: 65, linkedMaterials: [] },
  { id: 't125', name: 'Install coving/cornice', category: 'plastering', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 1, roleId: 'r10', unitRate: 22, linkedMaterials: [] },
];

export const PROPERTY_TYPES = [
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'duplex', label: 'Duplex' },
  { value: 'bungalow', label: 'Bungalow' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'new_build', label: 'New Build' },
  { value: 'listed', label: 'Listed Building' },
] as const;

export const MATERIAL_CATEGORIES = [
  'flooring',
  'tile',
  'paint',
  'electrical',
  'plumbing',
  'external',
  'kitchen',
  'general',
  'insulation',
  'windows',
  'roofing',
] as const;

export const UNIT_TYPES = [
  'm²',
  'linear m',
  'fitting',
  'point',
  'piece',
  'door',
  'room',
  'step',
  'bathroom',
  'kitchen',
  'cabinet',
  'switch',
  'cover',
  'pair',
  'window',
  'panel',
  'certificate',
  'system',
  'skip',
  'survey',
  'patch',
  'tonne',
  'post',
] as const;

export const PURCHASE_UNITS = [
  'unit',
  'box',
  'tin',
  'roll',
  'bag',
  'pack',
  'pallet',
  'length',
  'sheet',
] as const;

export const QUOTE_STATUSES = [
  { value: 'draft', label: 'Draft', color: 'bg-muted-foreground' },
  { value: 'sent', label: 'Sent', color: 'bg-info' },
  { value: 'accepted', label: 'Accepted', color: 'bg-success' },
  { value: 'rejected', label: 'Rejected', color: 'bg-destructive' },
  { value: 'expired', label: 'Expired', color: 'bg-warning' },
] as const;
