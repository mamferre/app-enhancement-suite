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
  // ========== FLOORING (CSI 09 60 00 - BCIS 2M Floor Finishes) ==========
  { id: 'm1', category: 'flooring', name: 'Laminate Flooring - Oak Effect', unit: 'm²', costPrice: 18, sellPrice: 24, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.2, csiCode: '09 60 00' },
  { id: 'm2', category: 'flooring', name: 'Laminate Underlay 5mm', unit: 'm²', costPrice: 3, sellPrice: 5, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 15, csiCode: '09 60 00' },
  { id: 'm3', category: 'flooring', name: 'LVT Click Flooring', unit: 'm²', costPrice: 28, sellPrice: 38, wasteFactor: 8, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.0, csiCode: '09 60 00' },
  { id: 'm4', category: 'flooring', name: 'Porcelain Floor Tile 600x600', unit: 'm²', costPrice: 32, sellPrice: 45, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.44, csiCode: '09 30 00' },
  { id: 'm5', category: 'flooring', name: 'Skirting Board MDF Primed', unit: 'linear m', costPrice: 4, sellPrice: 7, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.2, csiCode: '06 20 00' },
  { id: 'm5a', category: 'flooring', name: 'Engineered Oak Flooring', unit: 'm²', costPrice: 45, sellPrice: 65, wasteFactor: 8, isActive: true, purchaseUnit: 'box', coveragePerPack: 2.1, csiCode: '09 60 00' },
  { id: 'm5b', category: 'flooring', name: 'Carpet Premium', unit: 'm²', costPrice: 22, sellPrice: 35, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 25, csiCode: '09 60 00' },
  { id: 'm5c', category: 'flooring', name: 'Floor Levelling Compound 25kg', unit: 'bag', costPrice: 18, sellPrice: 28, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 3, csiCode: '03 50 00' },
  { id: 'm5d', category: 'flooring', name: 'Solid Oak Flooring', unit: 'm²', costPrice: 65, sellPrice: 90, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.8, csiCode: '09 60 00' },
  { id: 'm5e', category: 'flooring', name: 'Herringbone Parquet', unit: 'm²', costPrice: 55, sellPrice: 78, wasteFactor: 12, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.5, csiCode: '09 60 00' },
  { id: 'm5f', category: 'flooring', name: 'Vinyl Sheet Flooring', unit: 'm²', costPrice: 12, sellPrice: 20, wasteFactor: 8, isActive: true, purchaseUnit: 'roll', coveragePerPack: 30, csiCode: '09 60 00' },
  { id: 'm5g', category: 'flooring', name: 'Threshold Strip Aluminium', unit: 'piece', costPrice: 8, sellPrice: 15, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '09 60 00' },
  { id: 'm5h', category: 'flooring', name: 'Floor Adhesive 15kg', unit: 'tub', costPrice: 25, sellPrice: 40, wasteFactor: 0, isActive: true, purchaseUnit: 'tub', coveragePerPack: 1, csiCode: '09 60 00' },
  
  // ========== PAINT (CSI 09 90 00 - BCIS 2M Decoration) ==========
  { id: 'm6', category: 'paint', name: 'Dulux Trade Emulsion White 10L', unit: 'tin', costPrice: 45, sellPrice: 65, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 100, csiCode: '09 90 00' },
  { id: 'm7', category: 'paint', name: 'Dulux Trade Satinwood 5L', unit: 'tin', costPrice: 48, sellPrice: 70, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 60, csiCode: '09 90 00' },
  { id: 'm7a', category: 'paint', name: 'Primer/Undercoat 5L', unit: 'tin', costPrice: 35, sellPrice: 52, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 65, csiCode: '09 90 00' },
  { id: 'm7b', category: 'paint', name: 'Exterior Masonry Paint 10L', unit: 'tin', costPrice: 55, sellPrice: 80, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 50, csiCode: '09 90 00' },
  { id: 'm7c', category: 'paint', name: 'Wood Stain/Varnish 2.5L', unit: 'tin', costPrice: 28, sellPrice: 42, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 30, csiCode: '09 90 00' },
  { id: 'm7d', category: 'paint', name: 'Anti-Mould Paint 5L', unit: 'tin', costPrice: 38, sellPrice: 58, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 40, csiCode: '09 90 00' },
  { id: 'm7e', category: 'paint', name: 'Fleetwood Weatherclad 10L', unit: 'tin', costPrice: 75, sellPrice: 105, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 45, csiCode: '09 90 00' },
  { id: 'm7f', category: 'paint', name: 'Zinsser BIN Primer 5L', unit: 'tin', costPrice: 65, sellPrice: 95, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 50, csiCode: '09 90 00' },
  { id: 'm7g', category: 'paint', name: 'Farrow & Ball Estate Emulsion 5L', unit: 'tin', costPrice: 95, sellPrice: 130, wasteFactor: 0, isActive: true, purchaseUnit: 'tin', coveragePerPack: 60, csiCode: '09 90 00' },
  { id: 'm7h', category: 'paint', name: 'Polyfilla Ready Mixed 1kg', unit: 'tub', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'tub', coveragePerPack: 1, csiCode: '09 90 00' },
  { id: 'm7i', category: 'paint', name: 'Decorators Caulk 310ml', unit: 'tube', costPrice: 3, sellPrice: 6, wasteFactor: 0, isActive: true, purchaseUnit: 'tube', coveragePerPack: 1, csiCode: '09 90 00' },
  { id: 'm7j', category: 'paint', name: 'Sandpaper Assorted Pack', unit: 'pack', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'pack', coveragePerPack: 1, csiCode: '09 90 00' },
  
  // ========== ELECTRICAL (CSI 26 20 00 - BCIS 5N Electrical Installations) ==========
  { id: 'm8', category: 'electrical', name: 'LED Downlight Dimmable 6W', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 50 00' },
  { id: 'm9', category: 'electrical', name: 'Double Socket White', unit: 'piece', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 20 00' },
  { id: 'm10', category: 'electrical', name: 'Dimmer Switch LED Compatible', unit: 'piece', costPrice: 18, sellPrice: 32, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 50 00' },
  { id: 'm10a', category: 'electrical', name: 'USB Socket Double', unit: 'piece', costPrice: 14, sellPrice: 26, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 20 00' },
  { id: 'm10b', category: 'electrical', name: 'Smart Light Switch WiFi', unit: 'piece', costPrice: 35, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '27 40 00' },
  { id: 'm10c', category: 'electrical', name: 'Consumer Unit 12-way', unit: 'piece', costPrice: 95, sellPrice: 155, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 20 00' },
  { id: 'm10d', category: 'electrical', name: 'Smoke Detector Mains Wired', unit: 'piece', costPrice: 22, sellPrice: 38, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '28 30 00' },
  { id: 'm10e', category: 'electrical', name: 'Extractor Fan 100mm', unit: 'piece', costPrice: 38, sellPrice: 62, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 30 00' },
  { id: 'm10f', category: 'electrical', name: 'Twin & Earth Cable 2.5mm 50m', unit: 'roll', costPrice: 55, sellPrice: 85, wasteFactor: 0, isActive: true, purchaseUnit: 'roll', coveragePerPack: 50, csiCode: '26 20 00' },
  { id: 'm10g', category: 'electrical', name: 'Outdoor Security Light PIR', unit: 'piece', costPrice: 28, sellPrice: 48, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 50 00' },
  { id: 'm10h', category: 'electrical', name: 'EV Charger 7kW', unit: 'piece', costPrice: 450, sellPrice: 680, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 30 00' },
  { id: 'm10i', category: 'electrical', name: 'Carbon Monoxide Detector', unit: 'piece', costPrice: 25, sellPrice: 42, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '28 30 00' },
  { id: 'm10j', category: 'electrical', name: 'Fused Spur Connection Unit', unit: 'piece', costPrice: 6, sellPrice: 12, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '26 20 00' },
  
  // ========== TILE (CSI 09 30 00 - BCIS 2M Wall/Floor Finishes) ==========
  { id: 'm11', category: 'tile', name: 'Ceramic Wall Tile White 200x250', unit: 'm²', costPrice: 18, sellPrice: 28, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.0, csiCode: '09 30 00' },
  { id: 'm12', category: 'tile', name: 'Tile Adhesive Flexible 20kg', unit: 'bag', costPrice: 14, sellPrice: 22, wasteFactor: 5, isActive: true, purchaseUnit: 'bag', coveragePerPack: 5, csiCode: '09 30 00' },
  { id: 'm12a', category: 'tile', name: 'Tile Grout 5kg', unit: 'bag', costPrice: 10, sellPrice: 18, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 8, csiCode: '09 30 00' },
  { id: 'm12b', category: 'tile', name: 'Glass Mosaic Tiles', unit: 'm²', costPrice: 45, sellPrice: 68, wasteFactor: 10, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 0.09, csiCode: '09 30 00' },
  { id: 'm12c', category: 'tile', name: 'Tile Backer Board 1200x800', unit: 'm²', costPrice: 14, sellPrice: 24, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 0.96, csiCode: '09 30 00' },
  { id: 'm12d', category: 'tile', name: 'Metro Tile White 100x200', unit: 'm²', costPrice: 22, sellPrice: 35, wasteFactor: 10, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.0, csiCode: '09 30 00' },
  { id: 'm12e', category: 'tile', name: 'Large Format Porcelain 1200x600', unit: 'm²', costPrice: 48, sellPrice: 72, wasteFactor: 12, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.44, csiCode: '09 30 00' },
  { id: 'm12f', category: 'tile', name: 'Natural Stone Tile', unit: 'm²', costPrice: 65, sellPrice: 95, wasteFactor: 15, isActive: true, purchaseUnit: 'box', coveragePerPack: 1.0, csiCode: '09 30 00' },
  { id: 'm12g', category: 'tile', name: 'Tile Trim Chrome 2.5m', unit: 'length', costPrice: 8, sellPrice: 15, wasteFactor: 0, isActive: true, purchaseUnit: 'length', coveragePerPack: 2.5, csiCode: '09 30 00' },
  { id: 'm12h', category: 'tile', name: 'Silicone Sealant 310ml', unit: 'tube', costPrice: 6, sellPrice: 12, wasteFactor: 0, isActive: true, purchaseUnit: 'tube', coveragePerPack: 1, csiCode: '07 90 00' },
  { id: 'm12i', category: 'tile', name: 'Tanking Membrane 5L', unit: 'tub', costPrice: 45, sellPrice: 72, wasteFactor: 0, isActive: true, purchaseUnit: 'tub', coveragePerPack: 1, csiCode: '07 10 00' },
  
  // ========== EXTERNAL (CSI 32 10 00 - BCIS 8A Site Works) ==========
  { id: 'm13', category: 'external', name: 'Porcelain Paving 600x600', unit: 'm²', costPrice: 48, sellPrice: 72, wasteFactor: 8, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 18, csiCode: '32 10 00' },
  { id: 'm14', category: 'external', name: 'Composite Decking Board', unit: 'm²', costPrice: 58, sellPrice: 85, wasteFactor: 10, isActive: true, purchaseUnit: 'pack', coveragePerPack: 4.8, csiCode: '06 70 00' },
  { id: 'm15', category: 'external', name: 'Artificial Grass Premium 35mm', unit: 'm²', costPrice: 24, sellPrice: 38, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 20, csiCode: '32 90 00' },
  { id: 'm15a', category: 'external', name: 'Block Paving Standard', unit: 'm²', costPrice: 28, sellPrice: 45, wasteFactor: 8, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 10, csiCode: '32 10 00' },
  { id: 'm15b', category: 'external', name: 'Decorative Gravel 25kg', unit: 'bag', costPrice: 6, sellPrice: 12, wasteFactor: 5, isActive: true, purchaseUnit: 'bag', coveragePerPack: 0.5, csiCode: '32 10 00' },
  { id: 'm15c', category: 'external', name: 'Fencing Panel 1.8x1.8m', unit: 'panel', costPrice: 38, sellPrice: 62, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '32 30 00' },
  { id: 'm15d', category: 'external', name: 'Fence Post Concrete 2.4m', unit: 'post', costPrice: 22, sellPrice: 38, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '32 30 00' },
  { id: 'm15e', category: 'external', name: 'Indian Sandstone Paving', unit: 'm²', costPrice: 35, sellPrice: 55, wasteFactor: 10, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 15, csiCode: '32 10 00' },
  { id: 'm15f', category: 'external', name: 'Concrete Kerb Stone', unit: 'linear m', costPrice: 8, sellPrice: 15, wasteFactor: 5, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '32 10 00' },
  { id: 'm15g', category: 'external', name: 'Weed Membrane Heavy Duty', unit: 'm²', costPrice: 2, sellPrice: 4, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 50, csiCode: '32 90 00' },
  { id: 'm15h', category: 'external', name: 'Sharp Sand 25kg', unit: 'bag', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 1, csiCode: '31 20 00' },
  { id: 'm15i', category: 'external', name: 'Postfix Rapid Set Concrete', unit: 'bag', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 1, csiCode: '03 30 00' },
  { id: 'm15j', category: 'external', name: 'Drainage Channel 1m', unit: 'piece', costPrice: 25, sellPrice: 42, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '33 40 00' },
  
  // ========== PLUMBING (CSI 22 - BCIS 5L Sanitary / 5H Heating) ==========
  { id: 'm16', category: 'plumbing', name: 'Copper Pipe 15mm 3m', unit: 'length', costPrice: 12, sellPrice: 22, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '22 10 00' },
  { id: 'm17', category: 'plumbing', name: 'Plastic Waste Pipe 40mm 3m', unit: 'length', costPrice: 8, sellPrice: 15, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '22 10 00' },
  { id: 'm18', category: 'plumbing', name: 'Close Coupled Toilet', unit: 'piece', costPrice: 135, sellPrice: 220, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm19', category: 'plumbing', name: 'Pedestal Basin Standard', unit: 'piece', costPrice: 95, sellPrice: 160, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm20', category: 'plumbing', name: 'Steel Bath 1700mm', unit: 'piece', costPrice: 165, sellPrice: 280, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm21', category: 'plumbing', name: 'Shower Tray 900x900', unit: 'piece', costPrice: 105, sellPrice: 175, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm22', category: 'plumbing', name: 'Thermostatic Bar Mixer Shower', unit: 'piece', costPrice: 95, sellPrice: 165, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm23', category: 'plumbing', name: 'Panel Radiator 600x1000', unit: 'piece', costPrice: 75, sellPrice: 125, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
  { id: 'm24', category: 'plumbing', name: 'TRV Valve Pair 15mm', unit: 'piece', costPrice: 22, sellPrice: 38, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
  { id: 'm24a', category: 'plumbing', name: 'Wall Hung Toilet Frame', unit: 'piece', costPrice: 185, sellPrice: 295, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm24b', category: 'plumbing', name: 'Boiler Combination 30kW', unit: 'piece', costPrice: 850, sellPrice: 1350, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
  { id: 'm24c', category: 'plumbing', name: 'Immersion Heater 3kW', unit: 'piece', costPrice: 45, sellPrice: 78, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 30 00' },
  { id: 'm24d', category: 'plumbing', name: 'Water Tank 227L', unit: 'piece', costPrice: 145, sellPrice: 240, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 30 00' },
  { id: 'm24e', category: 'plumbing', name: 'Expansion Vessel 24L', unit: 'piece', costPrice: 55, sellPrice: 92, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
  { id: 'm24f', category: 'plumbing', name: 'Underfloor Heating Kit 10m²', unit: 'kit', costPrice: 185, sellPrice: 295, wasteFactor: 0, isActive: true, purchaseUnit: 'kit', coveragePerPack: 10, csiCode: '23 80 00' },
  { id: 'm24g', category: 'plumbing', name: 'Basin Mixer Tap Chrome', unit: 'piece', costPrice: 48, sellPrice: 82, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm24h', category: 'plumbing', name: 'Shower Enclosure 900x900', unit: 'piece', costPrice: 195, sellPrice: 320, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  
  // ========== INSULATION (CSI 07 20 00 - BCIS 2F Insulation) ==========
  { id: 'm25', category: 'insulation', name: 'Cavity Wall Insulation Roll', unit: 'm²', costPrice: 9, sellPrice: 16, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 10, csiCode: '07 20 00' },
  { id: 'm26', category: 'insulation', name: 'Loft Insulation 200mm Roll', unit: 'm²', costPrice: 6, sellPrice: 11, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 6, csiCode: '07 20 00' },
  { id: 'm27', category: 'insulation', name: 'Kingspan Kooltherm K8 50mm', unit: 'm²', costPrice: 22, sellPrice: 36, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '07 20 00' },
  { id: 'm28', category: 'insulation', name: 'Acoustic Insulation 50mm', unit: 'm²', costPrice: 14, sellPrice: 25, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 8, csiCode: '09 80 00' },
  { id: 'm28a', category: 'insulation', name: 'Kingspan Thermafloor TF70 50mm', unit: 'm²', costPrice: 18, sellPrice: 30, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '07 20 00' },
  { id: 'm28b', category: 'insulation', name: 'External Wall Insulation EPS', unit: 'm²', costPrice: 28, sellPrice: 45, wasteFactor: 8, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 1.44, csiCode: '07 20 00' },
  { id: 'm28c', category: 'insulation', name: 'Pipe Insulation Lagging 22mm', unit: 'linear m', costPrice: 2, sellPrice: 4, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 2, csiCode: '07 20 00' },
  { id: 'm28d', category: 'insulation', name: 'Airtightness Membrane', unit: 'm²', costPrice: 3, sellPrice: 6, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 50, csiCode: '07 20 00' },
  { id: 'm28e', category: 'insulation', name: 'DPM 1200 Gauge', unit: 'm²', costPrice: 1.5, sellPrice: 3, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 50, csiCode: '07 10 00' },
  
  // ========== KITCHEN (CSI 12 30 00 - BCIS 4A Fittings) ==========
  { id: 'm29', category: 'kitchen', name: 'Base Unit 600mm White Gloss', unit: 'piece', costPrice: 95, sellPrice: 155, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '12 30 00' },
  { id: 'm30', category: 'kitchen', name: 'Wall Unit 600mm White Gloss', unit: 'piece', costPrice: 72, sellPrice: 120, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '12 30 00' },
  { id: 'm31', category: 'kitchen', name: 'Laminate Worktop 3m', unit: 'length', costPrice: 125, sellPrice: 195, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '12 30 00' },
  { id: 'm32', category: 'kitchen', name: 'Stainless Steel Sink & Mixer', unit: 'piece', costPrice: 115, sellPrice: 185, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '22 40 00' },
  { id: 'm32a', category: 'kitchen', name: 'Granite Worktop 3m', unit: 'length', costPrice: 450, sellPrice: 720, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '12 30 00' },
  { id: 'm32b', category: 'kitchen', name: 'Quartz Worktop 3m', unit: 'length', costPrice: 520, sellPrice: 850, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '12 30 00' },
  { id: 'm32c', category: 'kitchen', name: 'Tall Larder Unit 600mm', unit: 'piece', costPrice: 185, sellPrice: 295, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '12 30 00' },
  { id: 'm32d', category: 'kitchen', name: 'Corner Base Unit 1000mm', unit: 'piece', costPrice: 165, sellPrice: 265, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '12 30 00' },
  { id: 'm32e', category: 'kitchen', name: 'Soft Close Hinges (pair)', unit: 'pair', costPrice: 6, sellPrice: 12, wasteFactor: 0, isActive: true, purchaseUnit: 'pair', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm32f', category: 'kitchen', name: 'Extractor Hood 600mm', unit: 'piece', costPrice: 145, sellPrice: 235, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '11 30 00' },
  
  // ========== WINDOWS & DOORS (CSI 08 - BCIS 2G/2H/2L Doors & Windows) ==========
  { id: 'm33', category: 'windows', name: 'uPVC Window 1200x1200', unit: 'piece', costPrice: 195, sellPrice: 325, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 50 00' },
  { id: 'm34', category: 'windows', name: 'Internal Door Hollow Core', unit: 'piece', costPrice: 42, sellPrice: 72, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 10 00' },
  { id: 'm35', category: 'windows', name: 'Composite Front Door', unit: 'piece', costPrice: 420, sellPrice: 680, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 10 00' },
  { id: 'm36', category: 'windows', name: 'Door Handle Set Chrome', unit: 'piece', costPrice: 15, sellPrice: 28, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37', category: 'windows', name: 'Door Lining Set Softwood', unit: 'piece', costPrice: 32, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '06 20 00' },
  { id: 'm37a', category: 'windows', name: 'Aluclad Window 1200x1200', unit: 'piece', costPrice: 385, sellPrice: 620, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 50 00' },
  { id: 'm37b', category: 'windows', name: 'Velux Roof Window 780x980', unit: 'piece', costPrice: 395, sellPrice: 640, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 60 00' },
  { id: 'm37c', category: 'windows', name: 'Sliding Patio Door 2.4m', unit: 'piece', costPrice: 850, sellPrice: 1350, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37d', category: 'windows', name: 'Bifold Door 3m (3 panel)', unit: 'piece', costPrice: 1850, sellPrice: 2950, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37e', category: 'windows', name: 'Fire Door FD30', unit: 'piece', costPrice: 125, sellPrice: 205, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 10 00' },
  { id: 'm37f', category: 'windows', name: 'Architrave MDF Primed 2.1m', unit: 'length', costPrice: 6, sellPrice: 12, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 2.1, csiCode: '06 20 00' },
  
  // ========== POCKET DOORS (CSI 08 30 00 - BCIS 2G Internal Doors) ==========
  { id: 'm37g', category: 'windows', name: 'Pocket Door Kit Single (726mm)', unit: 'piece', costPrice: 185, sellPrice: 295, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37h', category: 'windows', name: 'Pocket Door Kit Single (826mm)', unit: 'piece', costPrice: 195, sellPrice: 315, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37i', category: 'windows', name: 'Pocket Door Kit Double (2x726mm)', unit: 'piece', costPrice: 345, sellPrice: 550, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37j', category: 'windows', name: 'Pocket Door Kit Double (2x826mm)', unit: 'piece', costPrice: 375, sellPrice: 595, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37k', category: 'windows', name: 'Pocket Door Flush Pull Handle Set', unit: 'piece', costPrice: 22, sellPrice: 38, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37l', category: 'windows', name: 'Pocket Door Privacy Lock', unit: 'piece', costPrice: 35, sellPrice: 58, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37m', category: 'windows', name: 'Pocket Door Soft Close Mechanism', unit: 'piece', costPrice: 48, sellPrice: 78, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37n', category: 'windows', name: 'Primed Internal Door (for Pocket)', unit: 'piece', costPrice: 55, sellPrice: 88, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 10 00' },
  { id: 'm37o', category: 'windows', name: 'Oak Veneer Door (for Pocket)', unit: 'piece', costPrice: 125, sellPrice: 195, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 10 00' },
  { id: 'm37p', category: 'windows', name: 'Glass Panel Pocket Door', unit: 'piece', costPrice: 195, sellPrice: 315, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 80 00' },
  { id: 'm37q', category: 'windows', name: 'Pocket Door Frame Timber 100mm Wall', unit: 'piece', costPrice: 145, sellPrice: 235, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '06 10 00' },
  { id: 'm37r', category: 'windows', name: 'Pocket Door Frame Metal 100mm Wall', unit: 'piece', costPrice: 185, sellPrice: 295, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '05 50 00' },
  
  // ========== BI-FOLD INTERNAL DOORS (CSI 08 30 00 - BCIS 2G Internal Doors) ==========
  { id: 'm37s', category: 'windows', name: 'Bi-Fold Door 2 Panel (610mm opening)', unit: 'piece', costPrice: 85, sellPrice: 145, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37t', category: 'windows', name: 'Bi-Fold Door 2 Panel (762mm opening)', unit: 'piece', costPrice: 95, sellPrice: 158, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37u', category: 'windows', name: 'Bi-Fold Door 3 Panel (915mm opening)', unit: 'piece', costPrice: 125, sellPrice: 205, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37v', category: 'windows', name: 'Bi-Fold Door 4 Panel (1220mm opening)', unit: 'piece', costPrice: 155, sellPrice: 255, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37w', category: 'windows', name: 'Bi-Fold Door 6 Panel (1830mm opening)', unit: 'piece', costPrice: 195, sellPrice: 320, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37x', category: 'windows', name: 'Bi-Fold Door Louvered Pine', unit: 'piece', costPrice: 75, sellPrice: 125, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37y', category: 'windows', name: 'Bi-Fold Door Primed White', unit: 'piece', costPrice: 95, sellPrice: 158, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37z', category: 'windows', name: 'Bi-Fold Door Oak Veneer', unit: 'piece', costPrice: 135, sellPrice: 218, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 30 00' },
  { id: 'm37aa', category: 'windows', name: 'Bi-Fold Door Frosted Glass Panel', unit: 'piece', costPrice: 165, sellPrice: 268, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 80 00' },
  { id: 'm37ab', category: 'windows', name: 'Bi-Fold Track Kit Top Hung', unit: 'piece', costPrice: 28, sellPrice: 48, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37ac', category: 'windows', name: 'Bi-Fold Track Kit Bottom Rolling', unit: 'piece', costPrice: 32, sellPrice: 55, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37ad', category: 'windows', name: 'Bi-Fold Hardware Set (Hinges/Pivots)', unit: 'piece', costPrice: 18, sellPrice: 32, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37ae', category: 'windows', name: 'Bi-Fold Door Knob/Pull Handle', unit: 'piece', costPrice: 8, sellPrice: 15, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37af', category: 'windows', name: 'Bi-Fold Magnetic Door Catch', unit: 'piece', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '08 70 00' },
  { id: 'm37ag', category: 'windows', name: 'Bi-Fold Door Frame Kit', unit: 'piece', costPrice: 45, sellPrice: 78, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '06 20 00' },
  
  // ========== ROOFING (CSI 07 30 00 - BCIS 2J Roof Coverings) ==========
  { id: 'm38', category: 'roofing', name: 'Concrete Roof Tile Marley', unit: 'm²', costPrice: 18, sellPrice: 32, wasteFactor: 10, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 20, csiCode: '07 30 00' },
  { id: 'm39', category: 'roofing', name: 'Roofing Felt 1F Type', unit: 'm²', costPrice: 5, sellPrice: 10, wasteFactor: 5, isActive: true, purchaseUnit: 'roll', coveragePerPack: 20, csiCode: '07 50 00' },
  { id: 'm40', category: 'roofing', name: 'Gutter Half Round uPVC', unit: 'linear m', costPrice: 6, sellPrice: 12, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 4, csiCode: '07 60 00' },
  { id: 'm41', category: 'roofing', name: 'Downpipe Round uPVC 68mm', unit: 'linear m', costPrice: 7, sellPrice: 14, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 2.5, csiCode: '07 60 00' },
  { id: 'm42', category: 'roofing', name: 'Lead Flashing Code 4', unit: 'linear m', costPrice: 22, sellPrice: 38, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 3, csiCode: '07 60 00' },
  { id: 'm42a', category: 'roofing', name: 'Natural Slate 500x250', unit: 'm²', costPrice: 55, sellPrice: 88, wasteFactor: 12, isActive: true, purchaseUnit: 'pallet', coveragePerPack: 20, csiCode: '07 30 00' },
  { id: 'm42b', category: 'roofing', name: 'Breathable Roofing Membrane', unit: 'm²', costPrice: 2, sellPrice: 4, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 50, csiCode: '07 20 00' },
  { id: 'm42c', category: 'roofing', name: 'Ridge Tile Concrete', unit: 'piece', costPrice: 8, sellPrice: 15, wasteFactor: 5, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '07 30 00' },
  { id: 'm42d', category: 'roofing', name: 'Soffit Board uPVC 200mm', unit: 'linear m', costPrice: 8, sellPrice: 15, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 5, csiCode: '07 40 00' },
  { id: 'm42e', category: 'roofing', name: 'Fascia Board uPVC 200mm', unit: 'linear m', costPrice: 10, sellPrice: 18, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 5, csiCode: '07 40 00' },
  { id: 'm42f', category: 'roofing', name: 'EPDM Rubber Membrane', unit: 'm²', costPrice: 18, sellPrice: 32, wasteFactor: 10, isActive: true, purchaseUnit: 'roll', coveragePerPack: 15, csiCode: '07 50 00' },
  { id: 'm42g', category: 'roofing', name: 'GRP Fibreglass Kit', unit: 'kit', costPrice: 145, sellPrice: 235, wasteFactor: 0, isActive: true, purchaseUnit: 'kit', coveragePerPack: 10, csiCode: '07 50 00' },
  
  // ========== GENERAL / STRUCTURAL (CSI 03-06 - BCIS 2A-2D Structure) ==========
  { id: 'm43', category: 'general', name: 'Plasterboard Standard 12.5mm', unit: 'm²', costPrice: 5, sellPrice: 9, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '09 20 00' },
  { id: 'm44', category: 'general', name: 'Plasterboard Moisture Resistant', unit: 'm²', costPrice: 7, sellPrice: 13, wasteFactor: 5, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '09 20 00' },
  { id: 'm45', category: 'general', name: 'Multi-Finish Plaster 25kg', unit: 'bag', costPrice: 9, sellPrice: 16, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 10, csiCode: '09 20 00' },
  { id: 'm46', category: 'general', name: 'Metal Stud C50', unit: 'linear m', costPrice: 2.5, sellPrice: 5, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 3, csiCode: '05 50 00' },
  { id: 'm47', category: 'general', name: 'Timber Stud CLS 50x100', unit: 'linear m', costPrice: 4, sellPrice: 8, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.8, csiCode: '06 10 00' },
  { id: 'm47a', category: 'general', name: 'Concrete Block 440x215x100', unit: 'piece', costPrice: 1.8, sellPrice: 3.5, wasteFactor: 5, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '04 20 00' },
  { id: 'm47b', category: 'general', name: 'Cement 25kg', unit: 'bag', costPrice: 6, sellPrice: 11, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 1, csiCode: '03 30 00' },
  { id: 'm47c', category: 'general', name: 'Ready Mix Concrete (per m³)', unit: 'm³', costPrice: 95, sellPrice: 155, wasteFactor: 5, isActive: true, purchaseUnit: 'delivery', coveragePerPack: 1, csiCode: '03 30 00' },
  { id: 'm47d', category: 'general', name: 'Steel RSJ 152x89mm', unit: 'linear m', costPrice: 85, sellPrice: 140, wasteFactor: 5, isActive: true, purchaseUnit: 'length', coveragePerPack: 1, csiCode: '05 10 00' },
  { id: 'm47e', category: 'general', name: 'Catnic Lintel 1200mm', unit: 'piece', costPrice: 55, sellPrice: 92, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '05 10 00' },
  { id: 'm47f', category: 'general', name: 'OSB3 Board 18mm', unit: 'm²', costPrice: 12, sellPrice: 22, wasteFactor: 8, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '06 10 00' },
  { id: 'm47g', category: 'general', name: 'Marine Plywood 18mm', unit: 'm²', costPrice: 35, sellPrice: 58, wasteFactor: 8, isActive: true, purchaseUnit: 'sheet', coveragePerPack: 2.88, csiCode: '06 10 00' },
  { id: 'm47h', category: 'general', name: 'Timber Joist 50x200', unit: 'linear m', costPrice: 8, sellPrice: 15, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 4.8, csiCode: '06 10 00' },
  { id: 'm47i', category: 'general', name: 'Bonding Coat Plaster 25kg', unit: 'bag', costPrice: 8, sellPrice: 14, wasteFactor: 0, isActive: true, purchaseUnit: 'bag', coveragePerPack: 6, csiCode: '09 20 00' },
  { id: 'm47j', category: 'general', name: 'Scrim Tape 50mm x 90m', unit: 'roll', costPrice: 4, sellPrice: 8, wasteFactor: 0, isActive: true, purchaseUnit: 'roll', coveragePerPack: 90, csiCode: '09 20 00' },
  { id: 'm47k', category: 'general', name: 'Acro Prop 1.8-3.4m', unit: 'piece', costPrice: 45, sellPrice: 75, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '01 50 00' },
  
  // ========== HVAC (CSI 23 - BCIS 5H/5K Heating & Ventilation) ==========
  { id: 'm48', category: 'hvac', name: 'Heat Pump Air Source 12kW', unit: 'piece', costPrice: 4500, sellPrice: 7200, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 80 00' },
  { id: 'm48a', category: 'hvac', name: 'MVHR Unit (Whole House)', unit: 'piece', costPrice: 1850, sellPrice: 2950, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 70 00' },
  { id: 'm48b', category: 'hvac', name: 'Ducting Insulated 150mm', unit: 'linear m', costPrice: 18, sellPrice: 32, wasteFactor: 10, isActive: true, purchaseUnit: 'length', coveragePerPack: 1, csiCode: '23 30 00' },
  { id: 'm48c', category: 'hvac', name: 'Air Vent Grille 150mm', unit: 'piece', costPrice: 12, sellPrice: 22, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 30 00' },
  { id: 'm48d', category: 'hvac', name: 'Thermostat Smart WiFi', unit: 'piece', costPrice: 145, sellPrice: 235, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
  { id: 'm48e', category: 'hvac', name: 'Zone Valve 22mm', unit: 'piece', costPrice: 42, sellPrice: 72, wasteFactor: 0, isActive: true, purchaseUnit: 'unit', coveragePerPack: 1, csiCode: '23 50 00' },
];

// Labour roles based on Irish SEO (Sectoral Employment Order) rates 2024/2025
// Cost rates reflect employer costs including PRSI, pension contributions
// Sell rates include overhead and profit margins typical in Irish market
export const DEFAULT_ROLES: Role[] = [
  // ========== CONSTRUCTION TRADES (SEO Category A - Craft Workers) ==========
  { id: 'r1', name: 'Carpenter/Joiner', hourlyRateSell: 52, hourlyRateCost: 32 },
  { id: 'r2', name: 'Tiler', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r3', name: 'Electrician (RECI Registered)', hourlyRateSell: 62, hourlyRateCost: 38 },
  { id: 'r4', name: 'Painter & Decorator', hourlyRateSell: 48, hourlyRateCost: 30 },
  { id: 'r5', name: 'Plumber (RGI Registered)', hourlyRateSell: 60, hourlyRateCost: 37 },
  { id: 'r6', name: 'General Operative', hourlyRateSell: 38, hourlyRateCost: 24 },
  { id: 'r7', name: 'Kitchen/Furniture Fitter', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r8', name: 'Roofer/Slater', hourlyRateSell: 58, hourlyRateCost: 36 },
  { id: 'r9', name: 'Window/Door Installer', hourlyRateSell: 52, hourlyRateCost: 32 },
  { id: 'r10', name: 'Plasterer', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r11', name: 'Landscaper/Groundworker', hourlyRateSell: 45, hourlyRateCost: 28 },
  { id: 'r12', name: 'HVAC/Refrigeration Technician', hourlyRateSell: 65, hourlyRateCost: 40 },
  
  // ========== ADDITIONAL IRISH CONSTRUCTION TRADES ==========
  { id: 'r13', name: 'Bricklayer/Blocklayer', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r14', name: 'Steel Fixer', hourlyRateSell: 52, hourlyRateCost: 32 },
  { id: 'r15', name: 'Scaffolder (CSCS Card)', hourlyRateSell: 50, hourlyRateCost: 31 },
  { id: 'r16', name: 'Dry Liner', hourlyRateSell: 52, hourlyRateCost: 32 },
  { id: 'r17', name: 'Floor Layer', hourlyRateSell: 50, hourlyRateCost: 31 },
  { id: 'r18', name: 'Stone Mason', hourlyRateSell: 58, hourlyRateCost: 36 },
  { id: 'r19', name: 'Glazier', hourlyRateSell: 52, hourlyRateCost: 32 },
  { id: 'r20', name: 'Bathroom Fitter', hourlyRateSell: 55, hourlyRateCost: 34 },
  
  // ========== SPECIALIST TRADES ==========
  { id: 'r21', name: 'Gas Installer (RGI)', hourlyRateSell: 65, hourlyRateCost: 40 },
  { id: 'r22', name: 'BER Assessor', hourlyRateSell: 70, hourlyRateCost: 42 },
  { id: 'r23', name: 'Heat Pump Installer', hourlyRateSell: 68, hourlyRateCost: 42 },
  { id: 'r24', name: 'Solar PV Installer', hourlyRateSell: 62, hourlyRateCost: 38 },
  { id: 'r25', name: 'EV Charger Installer', hourlyRateSell: 60, hourlyRateCost: 37 },
  { id: 'r26', name: 'Fire Alarm Technician', hourlyRateSell: 58, hourlyRateCost: 36 },
  { id: 'r27', name: 'CCTV/Security Installer', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r28', name: 'Insulation Installer', hourlyRateSell: 48, hourlyRateCost: 30 },
  
  // ========== SUPERVISION & MANAGEMENT ==========
  { id: 'r29', name: 'Site Foreman', hourlyRateSell: 58, hourlyRateCost: 36 },
  { id: 'r30', name: 'Project Manager', hourlyRateSell: 75, hourlyRateCost: 48 },
  { id: 'r31', name: 'Quantity Surveyor', hourlyRateSell: 80, hourlyRateCost: 52 },
  
  // ========== APPRENTICE/TRAINEE RATES ==========
  { id: 'r32', name: 'Apprentice 1st Year', hourlyRateSell: 28, hourlyRateCost: 18 },
  { id: 'r33', name: 'Apprentice 2nd Year', hourlyRateSell: 32, hourlyRateCost: 20 },
  { id: 'r34', name: 'Apprentice 3rd Year', hourlyRateSell: 38, hourlyRateCost: 24 },
  { id: 'r35', name: 'Apprentice 4th Year', hourlyRateSell: 45, hourlyRateCost: 28 },
  
  // ========== MACHINE OPERATORS ==========
  { id: 'r36', name: 'Mini Digger Operator', hourlyRateSell: 55, hourlyRateCost: 34 },
  { id: 'r37', name: 'Forklift Operator', hourlyRateSell: 48, hourlyRateCost: 30 },
  { id: 'r38', name: 'Crane Operator', hourlyRateSell: 65, hourlyRateCost: 40 },
];

export const DEFAULT_TASKS: Task[] = [
  // ========== FLOORING (CSI 09 60 00 - BCIS 2M Floor Finishes) ==========
  { id: 't1', name: 'Install laminate flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r1', unitRate: 20, linkedMaterials: ['m1', 'm2'], csiCode: '09 60 00' },
  { id: 't2', name: 'Install LVT flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r1', unitRate: 25, linkedMaterials: ['m3'], csiCode: '09 60 00' },
  { id: 't3', name: 'Install porcelain floor tiles', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 45, linkedMaterials: ['m4'], csiCode: '09 30 00' },
  { id: 't4', name: 'Install flooring on stairs', category: 'flooring', unitType: 'step', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: [], csiCode: '09 60 00' },
  { id: 't5', name: 'Remove and reinstall skirting', category: 'flooring', unitType: 'room', pricingMode: 'productivity', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 90, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't6', name: 'Install new skirting boards', category: 'flooring', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 10, linkedMaterials: ['m5'], csiCode: '06 20 00' },
  { id: 't7', name: 'Remove old flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r6', unitRate: 8, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't7a', name: 'Install engineered hardwood flooring', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r1', unitRate: 35, linkedMaterials: ['m5a'], csiCode: '09 60 00' },
  { id: 't7b', name: 'Install carpet', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r1', unitRate: 12, linkedMaterials: ['m5b'], csiCode: '09 60 00' },
  { id: 't7c', name: 'Floor levelling/screeding', category: 'flooring', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r6', unitRate: 15, linkedMaterials: ['m5c'], csiCode: '03 50 00' },
  { id: 't7d', name: 'Install door threshold strips', category: 'flooring', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r1', unitRate: 25, linkedMaterials: [], csiCode: '09 60 00' },
  
  // ========== PAINTING (CSI 09 90 00 - BCIS 2M Decoration) ==========
  { id: 't10', name: 'Paint walls (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.10, crewSize: 1, roleId: 'r4', unitRate: 6, linkedMaterials: ['m6'], csiCode: '09 90 00' },
  { id: 't11', name: 'Paint ceiling (2 coats)', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r4', unitRate: 7, linkedMaterials: ['m6'], csiCode: '09 90 00' },
  { id: 't12', name: 'Paint doors and frames', category: 'painting', unitType: 'door', pricingMode: 'productivity', timePerUnit: 1.25, crewSize: 1, roleId: 'r4', unitRate: 65, linkedMaterials: ['m7'], csiCode: '09 90 00' },
  { id: 't13', name: 'Paint skirting and architrave', category: 'painting', unitType: 'room', pricingMode: 'productivity', timePerUnit: 1.5, crewSize: 1, roleId: 'r4', unitRate: 75, linkedMaterials: ['m7'], csiCode: '09 90 00' },
  { id: 't14', name: 'Prep walls - fill and sand', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 1, roleId: 'r4', unitRate: 4, linkedMaterials: [], csiCode: '09 90 00' },
  { id: 't14a', name: 'Paint exterior walls', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r4', unitRate: 10, linkedMaterials: ['m7b'], csiCode: '09 90 00' },
  { id: 't14b', name: 'Paint windows (exterior)', category: 'painting', unitType: 'window', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r4', unitRate: 85, linkedMaterials: ['m7'], csiCode: '09 90 00' },
  { id: 't14c', name: 'Stain/varnish woodwork', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r4', unitRate: 12, linkedMaterials: ['m7c'], csiCode: '09 90 00' },
  { id: 't14d', name: 'Wallpaper removal', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r4', unitRate: 6, linkedMaterials: [], csiCode: '09 70 00' },
  { id: 't14e', name: 'Apply mould treatment', category: 'painting', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.10, crewSize: 1, roleId: 'r4', unitRate: 8, linkedMaterials: ['m7d'], csiCode: '09 90 00' },
  { id: 't14f', name: 'Paint radiators', category: 'painting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r4', unitRate: 45, linkedMaterials: [], csiCode: '09 90 00' },
  
  // ========== LIGHTING & ELECTRICAL (CSI 26 - BCIS 5N Electrical Installations) ==========
  { id: 't20', name: 'Install new downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.40, crewSize: 1, roleId: 'r3', unitRate: 115, linkedMaterials: ['m8'], csiCode: '26 50 00' },
  { id: 't21', name: 'Replace existing with downlight', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r3', unitRate: 85, linkedMaterials: ['m8'], csiCode: '26 50 00' },
  { id: 't22', name: 'Install pendant light', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: [], csiCode: '26 50 00' },
  { id: 't23', name: 'Add new double socket', category: 'lighting', unitType: 'point', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 65, linkedMaterials: ['m9'], csiCode: '26 20 00' },
  { id: 't24', name: 'Replace socket covers', category: 'lighting', unitType: 'cover', pricingMode: 'unit_rate', timePerUnit: 0.10, crewSize: 1, roleId: 'r3', unitRate: 20, linkedMaterials: [], csiCode: '26 20 00' },
  { id: 't25', name: 'Install dimmer switch', category: 'lighting', unitType: 'switch', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 1, roleId: 'r3', unitRate: 60, linkedMaterials: ['m10'], csiCode: '26 50 00' },
  { id: 't26', name: 'Bedside wall lights (pair)', category: 'lighting', unitType: 'pair', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r3', unitRate: 190, linkedMaterials: [], csiCode: '26 50 00' },
  { id: 't26a', name: 'Install USB socket', category: 'lighting', unitType: 'point', pricingMode: 'unit_rate', timePerUnit: 0.40, crewSize: 1, roleId: 'r3', unitRate: 55, linkedMaterials: ['m10a'], csiCode: '26 20 00' },
  { id: 't26b', name: 'Install smart switch', category: 'lighting', unitType: 'switch', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: ['m10b'], csiCode: '27 40 00' },
  { id: 't26c', name: 'Install/upgrade consumer unit', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 1, roleId: 'r3', unitRate: 650, linkedMaterials: ['m10c'], csiCode: '26 20 00' },
  { id: 't26d', name: 'Install smoke/CO detector', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r3', unitRate: 75, linkedMaterials: ['m10d'], csiCode: '28 30 00' },
  { id: 't26e', name: 'Install extractor fan', category: 'lighting', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r3', unitRate: 145, linkedMaterials: ['m10e'], csiCode: '23 30 00' },
  { id: 't26f', name: 'Electrical testing/certification', category: 'lighting', unitType: 'certificate', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r3', unitRate: 180, linkedMaterials: [], csiCode: '01 40 00' },
  { id: 't26g', name: 'Install outdoor lighting', category: 'lighting', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r3', unitRate: 125, linkedMaterials: [], csiCode: '26 50 00' },
  
  // ========== BATHROOM (CSI 22 40 00 - BCIS 5L Sanitary Installations) ==========
  { id: 't30', name: 'Strip out bathroom', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 560, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't31', name: 'First fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 8.0, crewSize: 1, roleId: 'r5', unitRate: 440, linkedMaterials: [], csiCode: '22 10 00' },
  { id: 't32', name: 'First fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 4.0, crewSize: 1, roleId: 'r3', unitRate: 220, linkedMaterials: [], csiCode: '26 20 00' },
  { id: 't33', name: 'Tile bathroom walls', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.55, crewSize: 1, roleId: 'r2', unitRate: 55, linkedMaterials: ['m11', 'm12'], csiCode: '09 30 00' },
  { id: 't34', name: 'Tile bathroom floor', category: 'bathroom', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.50, crewSize: 1, roleId: 'r2', unitRate: 50, linkedMaterials: ['m4', 'm12'], csiCode: '09 30 00' },
  { id: 't35', name: 'Second fix plumbing', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 6.0, crewSize: 1, roleId: 'r5', unitRate: 330, linkedMaterials: [], csiCode: '22 40 00' },
  { id: 't36', name: 'Second fix electrical', category: 'bathroom', unitType: 'bathroom', pricingMode: 'productivity', timePerUnit: 3.0, crewSize: 1, roleId: 'r3', unitRate: 165, linkedMaterials: [], csiCode: '26 20 00' },
  { id: 't39', name: 'Full bathroom renovation', category: 'bathroom', unitType: 'bathroom', pricingMode: 'unit_rate', timePerUnit: 40.0, crewSize: 2, roleId: 'r5', unitRate: 4000, linkedMaterials: [], csiCode: '22 40 00' },
  { id: 't39a', name: 'Install toilet', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 180, linkedMaterials: ['m18'], csiCode: '22 40 00' },
  { id: 't39b', name: 'Install basin/pedestal', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r5', unitRate: 145, linkedMaterials: ['m19'], csiCode: '22 40 00' },
  { id: 't39c', name: 'Install bath', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 2, roleId: 'r5', unitRate: 280, linkedMaterials: ['m20'], csiCode: '22 40 00' },
  { id: 't39d', name: 'Install shower tray & screen', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.5, crewSize: 1, roleId: 'r5', unitRate: 320, linkedMaterials: ['m21'], csiCode: '22 40 00' },
  { id: 't39e', name: 'Install shower valve', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 185, linkedMaterials: ['m22'], csiCode: '22 40 00' },
  { id: 't39f', name: 'Install vanity unit', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r5', unitRate: 220, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't39g', name: 'Install bathroom mirror/cabinet', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't39h', name: 'Install heated towel rail', category: 'bathroom', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: [], csiCode: '23 50 00' },
  
  // ========== EXTERNAL (CSI 32 - BCIS 8A Site Works) ==========
  { id: 't40', name: 'Install porcelain paving', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.60, crewSize: 2, roleId: 'r6', unitRate: 180, linkedMaterials: ['m13'], csiCode: '32 10 00' },
  { id: 't41', name: 'Install composite decking', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 2, roleId: 'r1', unitRate: 120, linkedMaterials: ['m14'], csiCode: '06 70 00' },
  { id: 't42', name: 'Artificial grass (full rolls)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 2, roleId: 'r6', unitRate: 80, linkedMaterials: ['m15'], csiCode: '32 90 00' },
  { id: 't43', name: 'Artificial grass (offcuts)', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.30, crewSize: 2, roleId: 'r6', unitRate: 40, linkedMaterials: [], csiCode: '32 90 00' },
  { id: 't43a', name: 'Install block paving', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.45, crewSize: 2, roleId: 'r11', unitRate: 95, linkedMaterials: ['m15a'], csiCode: '32 10 00' },
  { id: 't43b', name: 'Lay gravel/aggregate', category: 'external', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.15, crewSize: 2, roleId: 'r11', unitRate: 35, linkedMaterials: ['m15b'], csiCode: '32 10 00' },
  { id: 't43c', name: 'Install fence panels', category: 'external', unitType: 'panel', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 2, roleId: 'r1', unitRate: 85, linkedMaterials: ['m15c', 'm15d'], csiCode: '32 30 00' },
  { id: 't43d', name: 'Install garden gate', category: 'external', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 2, roleId: 'r1', unitRate: 180, linkedMaterials: [], csiCode: '32 30 00' },
  { id: 't43e', name: 'Pressure wash patio/driveway', category: 'external', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.05, crewSize: 1, roleId: 'r6', unitRate: 4, linkedMaterials: [], csiCode: '32 10 00' },
  { id: 't43f', name: 'Build raised planter', category: 'external', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 2, roleId: 'r11', unitRate: 350, linkedMaterials: [], csiCode: '32 90 00' },
  
  // ========== KITCHEN (CSI 12 30 00 - BCIS 4A Fittings) ==========
  { id: 't50', name: 'Install wall cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 2, roleId: 'r7', unitRate: 120, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't51', name: 'Install base cabinets', category: 'kitchen', unitType: 'cabinet', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 2, roleId: 'r7', unitRate: 100, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't52', name: 'Install worktop', category: 'kitchen', unitType: 'linear m', pricingMode: 'unit_rate', timePerUnit: 0.5, crewSize: 2, roleId: 'r7', unitRate: 85, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't53', name: 'Full kitchen installation', category: 'kitchen', unitType: 'kitchen', pricingMode: 'unit_rate', timePerUnit: 24.0, crewSize: 2, roleId: 'r7', unitRate: 2500, linkedMaterials: [], csiCode: '12 30 00' },
  { id: 't53a', name: 'Install kitchen sink & taps', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: ['m32'], csiCode: '22 40 00' },
  { id: 't53b', name: 'Install splashback tiles', category: 'kitchen', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.60, crewSize: 1, roleId: 'r2', unitRate: 65, linkedMaterials: ['m11'], csiCode: '09 30 00' },
  { id: 't53c', name: 'Connect appliance (gas)', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r5', unitRate: 95, linkedMaterials: [], csiCode: '23 20 00' },
  { id: 't53d', name: 'Connect appliance (electric)', category: 'kitchen', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 75, linkedMaterials: [], csiCode: '26 20 00' },
  { id: 't53e', name: 'Strip out old kitchen', category: 'kitchen', unitType: 'kitchen', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 450, linkedMaterials: [], csiCode: '02 40 00' },
  
  // ========== PLUMBING (CSI 22 - BCIS 5H/5L Heating & Sanitary) ==========
  { id: 't60', name: 'Install radiator', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 175, linkedMaterials: ['m23', 'm24'], csiCode: '23 50 00' },
  { id: 't61', name: 'Move radiator position', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r5', unitRate: 245, linkedMaterials: [], csiCode: '23 50 00' },
  { id: 't62', name: 'Install TRV valves', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r5', unitRate: 55, linkedMaterials: ['m24'], csiCode: '23 50 00' },
  { id: 't63', name: 'Powerflush heating system', category: 'plumbing', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 1, roleId: 'r5', unitRate: 450, linkedMaterials: [], csiCode: '23 50 00' },
  { id: 't64', name: 'Install outside tap', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r5', unitRate: 165, linkedMaterials: [], csiCode: '22 10 00' },
  { id: 't65', name: 'Re-route pipework', category: 'plumbing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 1, roleId: 'r5', unitRate: 35, linkedMaterials: ['m16'], csiCode: '22 10 00' },
  { id: 't66', name: 'Install stopcock', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r5', unitRate: 125, linkedMaterials: [], csiCode: '22 10 00' },
  { id: 't67', name: 'Unblock drain', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r5', unitRate: 85, linkedMaterials: [], csiCode: '22 10 00' },
  { id: 't68', name: 'Install water softener', category: 'plumbing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r5', unitRate: 285, linkedMaterials: [], csiCode: '22 30 00' },
  
  // ========== ROOFING (CSI 07 30 00 - BCIS 2J Roof Coverings) ==========
  { id: 't70', name: 'Replace roof tiles (patch)', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r8', unitRate: 55, linkedMaterials: ['m38'], csiCode: '07 30 00' },
  { id: 't71', name: 'Full roof re-tile', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 3, roleId: 'r8', unitRate: 75, linkedMaterials: ['m38', 'm39'], csiCode: '07 30 00' },
  { id: 't72', name: 'Replace guttering', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r8', unitRate: 28, linkedMaterials: ['m40'], csiCode: '07 60 00' },
  { id: 't73', name: 'Replace downpipes', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r8', unitRate: 32, linkedMaterials: ['m41'], csiCode: '07 60 00' },
  { id: 't74', name: 'Lead flashing repair', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 1, roleId: 'r8', unitRate: 65, linkedMaterials: ['m42'], csiCode: '07 60 00' },
  { id: 't75', name: 'Ridge tile repair', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r8', unitRate: 48, linkedMaterials: [], csiCode: '07 30 00' },
  { id: 't76', name: 'Flat roof repair (felt)', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r8', unitRate: 45, linkedMaterials: ['m39'], csiCode: '07 50 00' },
  { id: 't77', name: 'Install roof vent', category: 'roofing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r8', unitRate: 185, linkedMaterials: [], csiCode: '07 70 00' },
  { id: 't78', name: 'Soffit and fascia replacement', category: 'roofing', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r8', unitRate: 42, linkedMaterials: [], csiCode: '07 40 00' },
  
  // ========== WINDOWS & DOORS (CSI 08 - BCIS 2G/2H/2L Doors & Windows) ==========
  { id: 't80', name: 'Install uPVC window', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 2, roleId: 'r9', unitRate: 280, linkedMaterials: ['m33'], csiCode: '08 50 00' },
  { id: 't81', name: 'Install internal door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 125, linkedMaterials: ['m34', 'm36'], csiCode: '08 10 00' },
  { id: 't82', name: 'Install external door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 2, roleId: 'r1', unitRate: 350, linkedMaterials: ['m35'], csiCode: '08 10 00' },
  { id: 't83', name: 'Replace door frame', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 165, linkedMaterials: ['m37'], csiCode: '06 20 00' },
  { id: 't84', name: 'Replace door handles', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.25, crewSize: 1, roleId: 'r1', unitRate: 35, linkedMaterials: ['m36'], csiCode: '08 70 00' },
  { id: 't85', name: 'Install window sill', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 85, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't86', name: 'Draught proofing', category: 'windows', unitType: 'door', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [], csiCode: '07 90 00' },
  { id: 't87', name: 'Install cat/dog flap', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 125, linkedMaterials: [], csiCode: '08 10 00' },
  { id: 't88', name: 'Install door closer', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 65, linkedMaterials: [], csiCode: '08 70 00' },
  
  // ========== INSULATION (CSI 07 20 00 - BCIS 2F Insulation) ==========
  { id: 't90', name: 'Install loft insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 2, roleId: 'r28', unitRate: 12, linkedMaterials: ['m26'], csiCode: '07 20 00' },
  { id: 't91', name: 'Install wall insulation (internal)', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r28', unitRate: 35, linkedMaterials: ['m27'], csiCode: '07 20 00' },
  { id: 't92', name: 'Install floor insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r28', unitRate: 28, linkedMaterials: ['m27'], csiCode: '07 20 00' },
  { id: 't93', name: 'Install acoustic insulation', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r28', unitRate: 25, linkedMaterials: ['m28'], csiCode: '09 80 00' },
  { id: 't94', name: 'Pipe insulation', category: 'insulation', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.05, crewSize: 1, roleId: 'r5', unitRate: 8, linkedMaterials: ['m28c'], csiCode: '07 20 00' },
  { id: 't95', name: 'External wall insulation (EWI)', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.45, crewSize: 2, roleId: 'r28', unitRate: 85, linkedMaterials: ['m28b'], csiCode: '07 20 00' },
  { id: 't96', name: 'Install airtightness membrane', category: 'insulation', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.08, crewSize: 2, roleId: 'r28', unitRate: 12, linkedMaterials: ['m28d'], csiCode: '07 20 00' },
  { id: 't97', name: 'Cavity wall insulation (blown)', category: 'insulation', unitType: 'm²', pricingMode: 'unit_rate', timePerUnit: 0.05, crewSize: 2, roleId: 'r28', unitRate: 18, linkedMaterials: ['m25'], csiCode: '07 20 00' },
  
  // ========== CARPENTRY (CSI 06 - BCIS 2C Frame/Carpentry) ==========
  { id: 't100', name: 'Build stud wall', category: 'carpentry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r1', unitRate: 55, linkedMaterials: ['m46', 'm43'], csiCode: '06 10 00' },
  { id: 't101', name: 'Install shelving', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [], csiCode: '06 40 00' },
  { id: 't102', name: 'Build fitted wardrobe', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 2, roleId: 'r1', unitRate: 1200, linkedMaterials: [], csiCode: '06 40 00' },
  { id: 't103', name: 'Install loft hatch & ladder', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 2, roleId: 'r1', unitRate: 350, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't104', name: 'Repair/replace floorboards', category: 'carpentry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 1, roleId: 'r1', unitRate: 38, linkedMaterials: [], csiCode: '06 10 00' },
  { id: 't105', name: 'Install picture rail', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 18, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't106', name: 'Install dado rail', category: 'carpentry', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r1', unitRate: 18, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't107', name: 'Build storage under stairs', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 12.0, crewSize: 2, roleId: 'r1', unitRate: 950, linkedMaterials: [], csiCode: '06 40 00' },
  { id: 't108', name: 'Repair staircase spindles', category: 'carpentry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r1', unitRate: 45, linkedMaterials: [], csiCode: '06 20 00' },
  { id: 't109', name: 'Install timber floor joists', category: 'carpentry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r1', unitRate: 48, linkedMaterials: ['m47h'], csiCode: '06 10 00' },
  
  // ========== DEMOLITION (CSI 02 40 00 - BCIS 0C Demolition) ==========
  { id: 't110', name: 'Remove stud wall', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r6', unitRate: 25, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't111', name: 'Strip room (full)', category: 'demolition', unitType: 'room', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r6', unitRate: 450, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't112', name: 'Remove ceiling', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 2, roleId: 'r6', unitRate: 18, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't113', name: 'Remove wall tiles', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 1, roleId: 'r6', unitRate: 15, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't114', name: 'Skip hire & waste removal', category: 'demolition', unitType: 'skip', pricingMode: 'unit_rate', timePerUnit: 0, crewSize: 0, roleId: 'r6', unitRate: 350, linkedMaterials: [], csiCode: '01 70 00' },
  { id: 't115', name: 'Asbestos survey', category: 'demolition', unitType: 'survey', pricingMode: 'unit_rate', timePerUnit: 0, crewSize: 0, roleId: 'r6', unitRate: 250, linkedMaterials: [], csiCode: '02 20 00' },
  { id: 't116', name: 'Break out concrete floor', category: 'demolition', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r6', unitRate: 45, linkedMaterials: [], csiCode: '02 40 00' },
  { id: 't117', name: 'Remove chimney breast', category: 'demolition', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 2, roleId: 'r6', unitRate: 850, linkedMaterials: [], csiCode: '02 40 00' },
  
  // ========== PLASTERING (CSI 09 20 00 - BCIS 2K In-situ Finishes) ==========
  { id: 't120', name: 'Skim coat walls', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.12, crewSize: 1, roleId: 'r10', unitRate: 15, linkedMaterials: ['m45'], csiCode: '09 20 00' },
  { id: 't121', name: 'Skim coat ceiling', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.15, crewSize: 1, roleId: 'r10', unitRate: 18, linkedMaterials: ['m45'], csiCode: '09 20 00' },
  { id: 't122', name: 'Install plasterboard walls', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 2, roleId: 'r16', unitRate: 22, linkedMaterials: ['m43'], csiCode: '09 20 00' },
  { id: 't123', name: 'Install plasterboard ceiling', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r16', unitRate: 28, linkedMaterials: ['m43'], csiCode: '09 20 00' },
  { id: 't124', name: 'Patch plaster repair', category: 'plastering', unitType: 'patch', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r10', unitRate: 65, linkedMaterials: [], csiCode: '09 20 00' },
  { id: 't125', name: 'Install coving/cornice', category: 'plastering', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.20, crewSize: 1, roleId: 'r10', unitRate: 22, linkedMaterials: [], csiCode: '09 20 00' },
  { id: 't126', name: 'Sand & cement render', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 1, roleId: 'r10', unitRate: 32, linkedMaterials: [], csiCode: '09 20 00' },
  { id: 't127', name: 'Install suspended ceiling', category: 'plastering', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r16', unitRate: 38, linkedMaterials: [], csiCode: '09 50 00' },
  
  // ========== MASONRY (CSI 04 - BCIS 2D Walls) ==========
  { id: 't130', name: 'Build block wall (100mm)', category: 'masonry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.45, crewSize: 2, roleId: 'r13', unitRate: 65, linkedMaterials: ['m47a'], csiCode: '04 20 00' },
  { id: 't131', name: 'Build block wall (215mm)', category: 'masonry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.55, crewSize: 2, roleId: 'r13', unitRate: 85, linkedMaterials: ['m47a'], csiCode: '04 20 00' },
  { id: 't132', name: 'Install concrete lintel', category: 'masonry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 2, roleId: 'r13', unitRate: 145, linkedMaterials: ['m47e'], csiCode: '05 10 00' },
  { id: 't133', name: 'Install steel beam (RSJ)', category: 'masonry', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 3, roleId: 'r14', unitRate: 650, linkedMaterials: ['m47d'], csiCode: '05 10 00' },
  { id: 't134', name: 'Pour concrete slab', category: 'masonry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 3, roleId: 'r6', unitRate: 55, linkedMaterials: ['m47c'], csiCode: '03 30 00' },
  { id: 't135', name: 'Repoint brickwork', category: 'masonry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 1, roleId: 'r13', unitRate: 48, linkedMaterials: [], csiCode: '04 20 00' },
  { id: 't136', name: 'Stone wall repair', category: 'masonry', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.65, crewSize: 1, roleId: 'r18', unitRate: 95, linkedMaterials: [], csiCode: '04 40 00' },
  
  // ========== HVAC (CSI 23 - BCIS 5H/5K Heating & Ventilation) ==========
  { id: 't140', name: 'Install heat pump (air source)', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 2, roleId: 'r23', unitRate: 3500, linkedMaterials: ['m48'], csiCode: '23 80 00' },
  { id: 't141', name: 'Install MVHR system', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 24.0, crewSize: 2, roleId: 'r12', unitRate: 2800, linkedMaterials: ['m48a'], csiCode: '23 70 00' },
  { id: 't142', name: 'Install ducting (insulated)', category: 'hvac', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 1, roleId: 'r12', unitRate: 45, linkedMaterials: ['m48b'], csiCode: '23 30 00' },
  { id: 't143', name: 'Install air vent grille', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.50, crewSize: 1, roleId: 'r12', unitRate: 55, linkedMaterials: ['m48c'], csiCode: '23 30 00' },
  { id: 't144', name: 'Install smart thermostat', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r12', unitRate: 145, linkedMaterials: ['m48d'], csiCode: '23 50 00' },
  { id: 't145', name: 'Install underfloor heating', category: 'hvac', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r5', unitRate: 55, linkedMaterials: ['m24f'], csiCode: '23 80 00' },
  { id: 't146', name: 'Install zone valve', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r5', unitRate: 95, linkedMaterials: ['m48e'], csiCode: '23 50 00' },
  { id: 't147', name: 'Install solar PV system', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 2, roleId: 'r24', unitRate: 2500, linkedMaterials: [], csiCode: '26 30 00' },
  { id: 't148', name: 'Install EV charger', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 1, roleId: 'r25', unitRate: 450, linkedMaterials: ['m10h'], csiCode: '26 30 00' },
  { id: 't149', name: 'Combi boiler replacement', category: 'hvac', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 1, roleId: 'r21', unitRate: 1200, linkedMaterials: ['m24b'], csiCode: '23 50 00' },
  
  // ========== CERTIFICATION (CSI 01 40 00 - BCIS Preliminaries) ==========
  { id: 't150', name: 'BER assessment', category: 'certification', unitType: 'certificate', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r22', unitRate: 175, linkedMaterials: [], csiCode: '01 40 00' },
  { id: 't151', name: 'Pre-purchase survey', category: 'certification', unitType: 'survey', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 1, roleId: 'r31', unitRate: 450, linkedMaterials: [], csiCode: '01 40 00' },
  { id: 't152', name: 'Snag list inspection', category: 'certification', unitType: 'survey', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r31', unitRate: 350, linkedMaterials: [], csiCode: '01 40 00' },
  { id: 't153', name: 'SEAI grant application support', category: 'certification', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r22', unitRate: 150, linkedMaterials: [], csiCode: '01 30 00' },
  { id: 't154', name: 'Fire safety certificate application', category: 'certification', unitType: 'certificate', pricingMode: 'unit_rate', timePerUnit: 4.0, crewSize: 1, roleId: 'r30', unitRate: 450, linkedMaterials: [], csiCode: '01 40 00' },
  { id: 't155', name: 'Airtightness test', category: 'certification', unitType: 'certificate', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r22', unitRate: 350, linkedMaterials: [], csiCode: '01 40 00' },
  
  // ========== SECURITY & FIRE ==========
  // ========== SECURITY (CSI 28 - Electronic Safety & Security) ==========
  { id: 't160', name: 'Install fire alarm system', category: 'security', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 1, roleId: 'r26', unitRate: 850, linkedMaterials: [], csiCode: '28 31 00' },
  { id: 't161', name: 'Install CCTV system', category: 'security', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 1, roleId: 'r27', unitRate: 950, linkedMaterials: [], csiCode: '28 23 00' },
  { id: 't162', name: 'Install intruder alarm', category: 'security', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 1, roleId: 'r27', unitRate: 750, linkedMaterials: [], csiCode: '28 13 00' },
  { id: 't163', name: 'Install fire door', category: 'security', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r1', unitRate: 285, linkedMaterials: ['m37e'], csiCode: '08 14 00' },
  { id: 't164', name: 'Install emergency lighting', category: 'security', unitType: 'fitting', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r3', unitRate: 95, linkedMaterials: [], csiCode: '26 56 00' },
  
  // ========== ADDITIONAL ELECTRICAL (CSI 26 - Electrical) ==========
  { id: 't170', name: 'Full house rewire', category: 'lighting', unitType: 'system', pricingMode: 'unit_rate', timePerUnit: 40.0, crewSize: 2, roleId: 'r3', unitRate: 4500, linkedMaterials: [], csiCode: '26 05 00' },
  { id: 't171', name: 'Install Velux window', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 2, roleId: 'r8', unitRate: 650, linkedMaterials: ['m37b'], csiCode: '08 62 00' },
  { id: 't172', name: 'Install bifold doors', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r9', unitRate: 1200, linkedMaterials: ['m37d'], csiCode: '08 33 00' },
  { id: 't173', name: 'Install sliding patio doors', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 2, roleId: 'r9', unitRate: 850, linkedMaterials: ['m37c'], csiCode: '08 32 00' },
  
  // ========== POCKET DOORS (CSI 08 - Openings / Doors) ==========
  { id: 't200', name: 'Install single pocket door (new opening)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r1', unitRate: 650, linkedMaterials: ['m37g', 'm37n', 'm37k'], csiCode: '08 14 33' },
  { id: 't201', name: 'Install single pocket door (existing opening)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 6.0, crewSize: 2, roleId: 'r1', unitRate: 480, linkedMaterials: ['m37g', 'm37n', 'm37k'], csiCode: '08 14 33' },
  { id: 't202', name: 'Install double pocket door (new opening)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 12.0, crewSize: 2, roleId: 'r1', unitRate: 1150, linkedMaterials: ['m37i', 'm37n', 'm37k'], csiCode: '08 14 33' },
  { id: 't203', name: 'Install double pocket door (existing opening)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 10.0, crewSize: 2, roleId: 'r1', unitRate: 950, linkedMaterials: ['m37i', 'm37n', 'm37k'], csiCode: '08 14 33' },
  { id: 't204', name: 'Convert hinged door to pocket door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 10.0, crewSize: 2, roleId: 'r1', unitRate: 850, linkedMaterials: ['m37g', 'm37k'], csiCode: '08 14 33' },
  { id: 't205', name: 'Install pocket door soft close mechanism', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 95, linkedMaterials: ['m37m'], csiCode: '08 71 00' },
  { id: 't206', name: 'Install pocket door privacy lock', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 75, linkedMaterials: ['m37l'], csiCode: '08 71 00' },
  { id: 't207', name: 'Replace pocket door panel', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r1', unitRate: 185, linkedMaterials: ['m37n'], csiCode: '08 14 33' },
  { id: 't208', name: 'Install glass pocket door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 7.0, crewSize: 2, roleId: 'r1', unitRate: 720, linkedMaterials: ['m37g', 'm37p', 'm37k'], csiCode: '08 14 33' },
  { id: 't209', name: 'Pocket door frame repair', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r1', unitRate: 225, linkedMaterials: [], csiCode: '08 14 33' },
  { id: 't210', name: 'Pocket door track/runner replacement', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 145, linkedMaterials: [], csiCode: '08 71 00' },
  { id: 't211', name: 'Pocket door handle/pull replacement', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.5, crewSize: 1, roleId: 'r1', unitRate: 55, linkedMaterials: ['m37k'], csiCode: '08 71 00' },
  
  // ========== BI-FOLD INTERNAL DOORS (CSI 08 - Openings / Folding Doors) ==========
  { id: 't220', name: 'Install bi-fold door 2 panel (closet)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 145, linkedMaterials: ['m37s', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't221', name: 'Install bi-fold door 3 panel', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.0, crewSize: 1, roleId: 'r1', unitRate: 185, linkedMaterials: ['m37u', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't222', name: 'Install bi-fold door 4 panel', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r1', unitRate: 225, linkedMaterials: ['m37v', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't223', name: 'Install bi-fold door 6 panel (wide opening)', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.5, crewSize: 2, roleId: 'r1', unitRate: 320, linkedMaterials: ['m37w', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't224', name: 'Install bi-fold louvered closet doors', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 135, linkedMaterials: ['m37x', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't225', name: 'Install bi-fold glass panel door', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r1', unitRate: 245, linkedMaterials: ['m37aa', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  { id: 't226', name: 'Replace bi-fold door panels', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 95, linkedMaterials: ['m37y'], csiCode: '08 33 23' },
  { id: 't227', name: 'Replace bi-fold track system', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r1', unitRate: 125, linkedMaterials: ['m37ab'], csiCode: '08 71 00' },
  { id: 't228', name: 'Install bi-fold door frame kit', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.0, crewSize: 1, roleId: 'r1', unitRate: 95, linkedMaterials: ['m37ag'], csiCode: '08 33 23' },
  { id: 't229', name: 'Repair/adjust bi-fold door hardware', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 0.75, crewSize: 1, roleId: 'r1', unitRate: 65, linkedMaterials: ['m37ad'], csiCode: '08 71 00' },
  { id: 't230', name: 'Convert hinged door to bi-fold', category: 'windows', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 3.0, crewSize: 1, roleId: 'r1', unitRate: 275, linkedMaterials: ['m37t', 'm37ab', 'm37ad', 'm37ag'], csiCode: '08 33 23' },
  { id: 't231', name: 'Install bi-fold wardrobe doors (pair)', category: 'windows', unitType: 'pair', pricingMode: 'unit_rate', timePerUnit: 2.5, crewSize: 1, roleId: 'r1', unitRate: 195, linkedMaterials: ['m37t', 'm37ab', 'm37ad'], csiCode: '08 33 23' },
  
  // ========== ADDITIONAL ROOFING (CSI 07 - Thermal & Moisture Protection) ==========
  { id: 't180', name: 'Install natural slate roof', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.40, crewSize: 2, roleId: 'r8', unitRate: 95, linkedMaterials: ['m42a'], csiCode: '07 31 26' },
  { id: 't181', name: 'EPDM flat roof installation', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r8', unitRate: 65, linkedMaterials: ['m42f'], csiCode: '07 53 23' },
  { id: 't182', name: 'GRP fibreglass flat roof', category: 'roofing', unitType: 'm²', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r8', unitRate: 85, linkedMaterials: ['m42g'], csiCode: '07 54 00' },
  { id: 't183', name: 'Install roof window flashing', category: 'roofing', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 1.5, crewSize: 1, roleId: 'r8', unitRate: 145, linkedMaterials: [], csiCode: '07 62 00' },
  
  // ========== GROUNDWORKS (CSI 31 - Earthwork / CSI 33 - Utilities) ==========
  { id: 't190', name: 'Excavate foundations', category: 'groundwork', unitType: 'm³', pricingMode: 'productivity', timePerUnit: 0.25, crewSize: 2, roleId: 'r36', unitRate: 45, linkedMaterials: [], csiCode: '31 23 00' },
  { id: 't191', name: 'Install drainage (100mm)', category: 'groundwork', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.30, crewSize: 2, roleId: 'r11', unitRate: 55, linkedMaterials: [], csiCode: '33 41 00' },
  { id: 't192', name: 'Install soakaway', category: 'groundwork', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 8.0, crewSize: 2, roleId: 'r11', unitRate: 850, linkedMaterials: [], csiCode: '33 46 00' },
  { id: 't193', name: 'Install septic tank', category: 'groundwork', unitType: 'piece', pricingMode: 'unit_rate', timePerUnit: 16.0, crewSize: 3, roleId: 'r11', unitRate: 2500, linkedMaterials: [], csiCode: '33 36 00' },
  { id: 't194', name: 'Install driveway drainage channel', category: 'groundwork', unitType: 'linear m', pricingMode: 'productivity', timePerUnit: 0.35, crewSize: 2, roleId: 'r11', unitRate: 65, linkedMaterials: ['m15j'], csiCode: '33 41 00' },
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
  'hvac',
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
