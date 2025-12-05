import { Material, Role, Task, QuoteType, QuoteSettings, CompanySettings } from './types';

export const STORAGE_KEY = 'quoteBuilderDataV2';

export const QUOTE_TYPES: QuoteType[] = [
  { id: 'flooring', label: 'Flooring', desc: 'Laminate, LVT, tiles', icon: '🏠' },
  { id: 'painting', label: 'Painting', desc: 'Walls, ceilings, woodwork', icon: '🎨' },
  { id: 'lighting', label: 'Lighting & Electrical', desc: 'Downlights, sockets', icon: '💡' },
  { id: 'bathroom', label: 'Bathroom', desc: 'Full or partial renovation', icon: '🚿' },
  { id: 'external', label: 'External Works', desc: 'Paving, decking, grass', icon: '🌳' },
  { id: 'kitchen', label: 'Kitchen', desc: 'Cabinets, worktops, appliances', icon: '🍳' },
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
  termsAndConditions: [
    'This quotation is valid for 30 days',
    '30% deposit required to secure booking',
    'Balance due on completion',
    'All prices include VAT',
  ],
};

export const DEFAULT_MATERIALS: Material[] = [
  { id: 'm1', category: 'flooring', name: 'Laminate Flooring - Oak Effect', unit: 'm²', costPrice: 18, sellPrice: 24, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.2 },
  { id: 'm2', category: 'flooring', name: 'Laminate Underlay', unit: 'm²', costPrice: 3, sellPrice: 5, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 15 },
  { id: 'm3', category: 'flooring', name: 'LVT Click Flooring', unit: 'm²', costPrice: 28, sellPrice: 38, wasteFactor: 8, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.0 },
  { id: 'm4', category: 'flooring', name: 'Porcelain Floor Tile 600x600', unit: 'm²', costPrice: 32, sellPrice: 45, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.44 },
  { id: 'm5', category: 'flooring', name: 'Skirting Board MDF Primed', unit: 'linear m', costPrice: 4, sellPrice: 7, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.2 },
  { id: 'm6', category: 'paint', name: 'Dulux Trade Emulsion White', unit: 'litre', costPrice: 8, sellPrice: 12, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 50 },
  { id: 'm7', category: 'paint', name: 'Dulux Trade Satinwood', unit: 'litre', costPrice: 12, sellPrice: 18, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 30 },
  { id: 'm8', category: 'electrical', name: 'LED Downlight Dimmable', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm9', category: 'electrical', name: 'Double Socket White', unit: 'piece', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm10', category: 'electrical', name: 'Dimmer Switch', unit: 'piece', costPrice: 15, sellPrice: 25, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1 },
  { id: 'm11', category: 'tile', name: 'Wall Tile Ceramic White', unit: 'm²', costPrice: 18, sellPrice: 28, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.0 },
  { id: 'm12', category: 'tile', name: 'Tile Adhesive Flexible', unit: 'bag', costPrice: 12, sellPrice: 18, wasteFactor: 5, isActive: true, purchaseUnit: 'bag', coveragePerPack: 5 },
  { id: 'm13', category: 'external', name: 'Porcelain Paving 600x600', unit: 'm²', costPrice: 45, sellPrice: 65, wasteFactor: 8, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 18 },
  { id: 'm14', category: 'external', name: 'Composite Decking', unit: 'm²', costPrice: 55, sellPrice: 75, wasteFactor: 10, isActive: true, purchaseUnit: 'pack', coveragePerPack: 4.8 },
  { id: 'm15', category: 'external', name: 'Artificial Grass Premium', unit: 'm²', costPrice: 22, sellPrice: 35, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 20 },
];

export const DEFAULT_ROLES: Role[] = [
  { id: 'r1', name: 'Carpenter', hourlyRateSell: 45, hourlyRateCost: 28 },
  { id: 'r2', name: 'Tiler', hourlyRateSell: 50, hourlyRateCost: 32 },
  { id: 'r3', name: 'Electrician', hourlyRateSell: 55, hourlyRateCost: 35 },
  { id: 'r4', name: 'Painter', hourlyRateSell: 42, hourlyRateCost: 26 },
  { id: 'r5', name: 'Plumber', hourlyRateSell: 55, hourlyRateCost: 35 },
  { id: 'r6', name: 'General Labourer', hourlyRateSell: 35, hourlyRateCost: 22 },
  { id: 'r7', name: 'Kitchen Fitter', hourlyRateSell: 50, hourlyRateCost: 32 },
];

export const DEFAULT_TASKS: Task[] = [
  // Flooring
  { id: 't1', name: 'Install laminate flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r1', unitRate: 20, linkedMaterials: ['m1', 'm2'] },
  { id: 't2', name: 'Install LVT flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r1', unitRate: 25, linkedMaterials: ['m3'] },
  { id: 't3', name: 'Install porcelain floor tiles', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 45, linkedMaterials: ['m4'] },
  { id: 't4', name: 'Install flooring on stairs', category: 'flooring', unitType: 'step', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: [] },
  { id: 't5', name: 'Remove and reinstall skirting', category: 'flooring', unitType: 'room', pricingMode: 'productivity', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 90, linkedMaterials: [] },
  { id: 't6', name: 'Install new skirting boards', category: 'flooring', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 10, linkedMaterials: ['m5'] },
  { id: 't7', name: 'Remove old flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r6', unitRate: 8, linkedMaterials: [] },
  
  // Painting
  { id: 't10', name: 'Paint walls (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.10, crewSize: 1, roleId: 'r4', unitRate: 6, linkedMaterials: ['m6'] },
  { id: 't11', name: 'Paint ceiling (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r4', unitRate: 7, linkedMaterials: ['m6'] },
  { id: 't12', name: 'Paint doors and frames', category: 'painting', unitType: 'door', pricingMode: 'productivity', timePerUnit: 1.25, crewSize: 1, roleId: 'r4', unitRate: 65, linkedMaterials: ['m7'] },
  { id: 't13', name: 'Paint skirting and architrave', category: 'painting', unitType: 'room', pricingMode: 'productivity', timePerUnit: 1.5, crewSize: 1, roleId: 'r4', unitRate: 75, linkedMaterials: ['m7'] },
  { id: 't14', name: 'Prep walls - fill and sand', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 1, roleId: 'r4', unitRate: 4, linkedMaterials: [] },
  
  // Lighting
  { id: 't20', name: 'Install new downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.40, crewSize: 1, roleId: 'r3', unitRate: 115, linkedMaterials: ['m8'] },
  { id: 't21', name: 'Replace existing with downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r3', unitRate: 85, linkedMaterials: ['m8'] },
  { id: 't22', name: 'Install pendant light', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: [] },
  { id: 't23', name: 'Add new double socket', category: 'lighting', unitType: 'point', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 65, linkedMaterials: ['m9'] },
  { id: 't24', name: 'Replace socket covers', category: 'lighting', unitType: 'cover', pricingMode: 'unit_rate', timePerUnit: 0.10, crewSize: 1, roleId: 'r3', unitRate: 20, linkedMaterials: [] },
  { id: 't25', name: 'Install dimmer switch', category: 'lighting', unitType: 'switch', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 1, roleId: 'r3', unitRate: 60, linkedMaterials: ['m10'] },
  { id: 't26', name: 'Bedside wall lights (pair)', category: 'lighting', unitType: 'pair', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r3', unitRate: 190, linkedMaterials: [] },
  
  // Bathroom
  { id: 't30', name: 'Strip out bathroom', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 560, linkedMaterials: [] },
  { id: 't31', name: 'First fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 1, roleId: 'r5', unitRate: 440, linkedMaterials: [] },
  { id: 't32', name: 'First fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 4.0, crewSize: 1, roleId: 'r3', unitRate: 220, linkedMaterials: [] },
  { id: 't33', name: 'Tile bathroom walls', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.55, crewSize: 1, roleId: 'r2', unitRate: 55, linkedMaterials: ['m11', 'm12'] },
  { id: 't34', name: 'Tile bathroom floor', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 50, linkedMaterials: ['m4', 'm12'] },
  { id: 't35', name: 'Second fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 6.0, crewSize: 1, roleId: 'r5', unitRate: 330, linkedMaterials: [] },
  { id: 't36', name: 'Second fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 3.0, crewSize: 1, roleId: 'r3', unitRate: 165, linkedMaterials: [] },
  { id: 't39', name: 'Full bathroom renovation', category: 'bathroom', unitType: 'bathroom', pricingMode: 'unit_rate', timePerUnit: 40.0, crewSize: 2, roleId: 'r5', unitRate: 4000, linkedMaterials: [] },
  
  // External
  { id: 't40', name: 'Install porcelain paving', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.60, crewSize: 2, roleId: 'r6', unitRate: 180, linkedMaterials: ['m13'] },
  { id: 't41', name: 'Install composite decking', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 2, roleId: 'r1', unitRate: 120, linkedMaterials: ['m14'] },
  { id: 't42', name: 'Artificial grass (full rolls)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 2, roleId: 'r6', unitRate: 80, linkedMaterials: ['m15'] },
  { id: 't43', name: 'Artificial grass (offcuts)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 2, roleId: 'r6', unitRate: 40, linkedMaterials: [] },
  
  // Kitchen
  { id: 't50', name: 'Install wall cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 2, roleId: 'r7', unitRate: 120, linkedMaterials: [] },
  { id: 't51', name: 'Install base cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 2, roleId: 'r7', unitRate: 100, linkedMaterials: [] },
  { id: 't52', name: 'Install worktop', category: 'kitchen', unitType: 'linear m', pricingMode: 'unit_rate', timePerUnit: 0.5, crewSize: 2, roleId: 'r7', unitRate: 85, linkedMaterials: [] },
  { id: 't53', name: 'Full kitchen installation', category: 'kitchen', unitType: 'kitchen', pricingMode: 'unit_rate', timePerUnit: 24.0, crewSize: 2, roleId: 'r7', unitRate: 2500, linkedMaterials: [] },
];

export const PROPERTY_TYPES = [
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'duplex', label: 'Duplex' },
  { value: 'bungalow', label: 'Bungalow' },
  { value: 'commercial', label: 'Commercial' },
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
] as const;
