export interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  createdAt: string;
}

export interface Room {
  id: string;
  name: string;
  length: number;
  width: number;
  ceilingHeight: number;
}

export interface SavedQuote {
  id: string;
  createdAt: string;
  quoteTypes: QuoteTypeId[];
  quoteAnswers: Record<string, QuoteAnswer>;
  quoteLineItems: LineItem[];
  totals: QuoteTotals;
  status?: 'draft' | 'sent' | 'accepted' | 'rejected';
  notes?: string;
}

export interface Project {
  id: string;
  clientId: string;
  address: string;
  propertyType: 'house' | 'apartment' | 'duplex' | 'bungalow' | 'commercial';
  rooms: Room[];
  savedQuotes: SavedQuote[];
  createdAt: string;
  notes?: string;
}

export interface Material {
  id: string;
  category: MaterialCategory;
  name: string;
  unit: string;
  costPrice: number;
  sellPrice: number;
  wasteFactor: number;
  isActive: boolean;
  purchaseUnit: string;
  coveragePerPack: number;
}

export type MaterialCategory = 'flooring' | 'tile' | 'paint' | 'electrical' | 'plumbing' | 'external' | 'kitchen' | 'general';

export interface Role {
  id: string;
  name: string;
  hourlyRateSell: number;
  hourlyRateCost: number;
}

export interface Task {
  id: string;
  name: string;
  category: QuoteTypeId;
  unitType: string;
  pricingMode: 'productivity' | 'unit_rate';
  timePerUnit: number;
  crewSize: number;
  roleId: string;
  unitRate: number;
  linkedMaterials: string[];
}

export type QuoteTypeId = 'flooring' | 'painting' | 'lighting' | 'bathroom' | 'external' | 'kitchen';

export interface QuoteType {
  id: QuoteTypeId;
  label: string;
  desc: string;
  icon: string;
}

export interface QuoteAnswer {
  include?: boolean;
  [key: string]: string | number | boolean | undefined;
}

export interface LineItem {
  id: string;
  taskId: string;
  taskName: string;
  roomName: string;
  roomId: string;
  quantity: number;
  unit: string;
  labourHours: number;
  labourCost: number;
  materialCost: number;
  subtotal: number;
  vat: number;
  total: number;
  isConsumables?: boolean;
  isCustom?: boolean;
  customDescription?: string;
}

export interface QuoteTotals {
  hours: number;
  labour: number;
  materials: number;
  net: number;
  vat: number;
  gross: number;
}

export interface QuoteSettings {
  vatRate: number;
  globalMarkup: number;
  consumablesPercent: number;
  consumablesEnabled: boolean;
  quoteValidityDays: number;
  depositPercent: number;
  currency: string;
}

export interface CompanySettings {
  name: string;
  address: string;
  email: string;
  phone: string;
  website?: string;
  vatNumber?: string;
  logo?: string;
  termsAndConditions: string[];
}

export interface AppState {
  // Data
  materials: Material[];
  roles: Role[];
  tasks: Task[];
  clients: Client[];
  projects: Project[];
  quoteSettings: QuoteSettings;
  companySettings: CompanySettings;
  
  // Current wizard state
  currentStep: number;
  currentView: 'estimator' | 'admin';
  currentAdminTab: 'materials' | 'roles' | 'tasks' | 'company';
  
  selectedClient: Client | null;
  selectedProject: Project | null;
  projectRooms: Room[];
  selectedQuoteTypes: QuoteTypeId[];
  quoteAnswers: Record<string, QuoteAnswer>;
  quoteLineItems: LineItem[];
}
