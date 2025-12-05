// SEAI (Sustainable Energy Authority of Ireland) Grant Rates 2024/2025
// https://www.seai.ie/grants/home-energy-grants/

export interface SEAIGrant {
  id: string;
  name: string;
  category: 'insulation' | 'heating' | 'solar' | 'windows' | 'other';
  grantAmount: number;
  maxGrant?: number;
  perUnit?: 'm²' | 'piece' | 'system';
  description: string;
  eligibleTaskIds: string[];
  requirements?: string[];
  bonusEligible?: boolean; // For homes built before 2006
}

// Current SEAI grant amounts (as of 2024)
export const SEAI_GRANTS: SEAIGrant[] = [
  // ========== INSULATION GRANTS ==========
  {
    id: 'seai-attic',
    name: 'Attic Insulation',
    category: 'insulation',
    grantAmount: 1500,
    description: 'Grant for attic/loft insulation to 300mm depth',
    eligibleTaskIds: ['t90'],
    requirements: ['Minimum 300mm insulation depth', 'NSAI registered installer'],
    bonusEligible: true,
  },
  {
    id: 'seai-cavity',
    name: 'Cavity Wall Insulation',
    category: 'insulation',
    grantAmount: 1700,
    description: 'Grant for cavity wall insulation',
    eligibleTaskIds: ['t97'],
    requirements: ['Full cavity fill required', 'NSAI registered installer'],
    bonusEligible: true,
  },
  {
    id: 'seai-internal-wall',
    name: 'Internal Wall Insulation',
    category: 'insulation',
    grantAmount: 4500,
    description: 'Grant for internal dry-lining insulation',
    eligibleTaskIds: ['t91'],
    requirements: ['U-value of 0.35 W/m²K or better', 'Covers all external walls'],
    bonusEligible: true,
  },
  {
    id: 'seai-external-wall',
    name: 'External Wall Insulation',
    category: 'insulation',
    grantAmount: 8000,
    description: 'Grant for external wall insulation (EWI)',
    eligibleTaskIds: ['t95'],
    requirements: ['U-value of 0.35 W/m²K or better', 'Includes render finish'],
    bonusEligible: true,
  },
  {
    id: 'seai-floor',
    name: 'Floor Insulation',
    category: 'insulation',
    grantAmount: 3500,
    description: 'Grant for floor insulation',
    eligibleTaskIds: ['t92'],
    requirements: ['U-value of 0.35 W/m²K or better'],
    bonusEligible: true,
  },
  
  // ========== HEATING SYSTEM GRANTS ==========
  {
    id: 'seai-heat-pump-air',
    name: 'Air Source Heat Pump',
    category: 'heating',
    grantAmount: 6500,
    description: 'Grant for air-to-water heat pump installation',
    eligibleTaskIds: ['t140'],
    requirements: ['MCS certified installer', 'Home must have BER of C3 or better after works', 'Minimum 4kW output'],
    bonusEligible: false,
  },
  {
    id: 'seai-heat-pump-ground',
    name: 'Ground Source Heat Pump',
    category: 'heating',
    grantAmount: 6500,
    description: 'Grant for ground source heat pump installation',
    eligibleTaskIds: [],
    requirements: ['MCS certified installer', 'Home must have BER of C3 or better after works'],
    bonusEligible: false,
  },
  {
    id: 'seai-heating-controls',
    name: 'Heating Controls Upgrade',
    category: 'heating',
    grantAmount: 700,
    description: 'Grant for heating controls and smart thermostat',
    eligibleTaskIds: ['t144', 't146'],
    requirements: ['Must include time and temperature control', 'Zone control for larger homes'],
    bonusEligible: true,
  },
  
  // ========== SOLAR GRANTS ==========
  {
    id: 'seai-solar-pv',
    name: 'Solar PV Panels',
    category: 'solar',
    grantAmount: 2400,
    description: 'Grant for solar PV installation (up to 4kWp)',
    eligibleTaskIds: ['t147'],
    requirements: ['Maximum 4kWp system', 'SEAI registered installer', 'Grid-connected with export meter'],
    bonusEligible: false,
  },
  {
    id: 'seai-solar-thermal',
    name: 'Solar Water Heating',
    category: 'solar',
    grantAmount: 1200,
    description: 'Grant for solar thermal water heating',
    eligibleTaskIds: [],
    requirements: ['Minimum 3m² collector area', 'SEAI registered installer'],
    bonusEligible: true,
  },
  
  // ========== WINDOW & DOOR GRANTS ==========
  {
    id: 'seai-windows',
    name: 'Window Upgrade',
    category: 'windows',
    grantAmount: 4000,
    description: 'Grant for upgrading to A-rated windows',
    eligibleTaskIds: ['t80', 't171', 't172', 't173'],
    requirements: ['A-rated or better', 'All external windows must be upgraded'],
    bonusEligible: true,
  },
  {
    id: 'seai-doors',
    name: 'External Door Upgrade',
    category: 'windows',
    grantAmount: 800,
    description: 'Grant for upgrading external doors',
    eligibleTaskIds: ['t82'],
    requirements: ['A-rated or better', 'Maximum 2 doors'],
    bonusEligible: true,
  },
  
  // ========== OTHER GRANTS ==========
  {
    id: 'seai-ber',
    name: 'BER Assessment',
    category: 'other',
    grantAmount: 50,
    description: 'Contribution towards BER assessment',
    eligibleTaskIds: ['t150'],
    requirements: ['Required before and after works'],
    bonusEligible: false,
  },
  {
    id: 'seai-airtightness',
    name: 'Airtightness Test',
    category: 'other',
    grantAmount: 200,
    description: 'Grant for post-works airtightness testing',
    eligibleTaskIds: ['t155'],
    requirements: ['Required for deep retrofit projects'],
    bonusEligible: false,
  },
  {
    id: 'seai-ev-charger',
    name: 'EV Home Charger',
    category: 'other',
    grantAmount: 300,
    description: 'Grant for domestic EV charger installation',
    eligibleTaskIds: ['t148'],
    requirements: ['Must own an eligible EV', 'One grant per household'],
    bonusEligible: false,
  },
];

// One Stop Shop bonus for pre-2006 homes
export const ONE_STOP_SHOP_BONUS = 0.20; // 20% bonus for homes built before 2006

export interface GrantCalculation {
  grant: SEAIGrant;
  quantity: number;
  baseAmount: number;
  bonusAmount: number;
  totalAmount: number;
}

export interface SEAIGrantSummary {
  eligibleGrants: GrantCalculation[];
  totalBaseGrant: number;
  totalBonusAmount: number;
  totalGrantAmount: number;
  isPreBonusEligible: boolean;
}

export function calculateSEAIGrants(
  selectedTaskIds: string[],
  isPreBonusHome: boolean = false
): SEAIGrantSummary {
  const eligibleGrants: GrantCalculation[] = [];
  
  SEAI_GRANTS.forEach(grant => {
    const matchingTasks = grant.eligibleTaskIds.filter(taskId => 
      selectedTaskIds.includes(taskId)
    );
    
    if (matchingTasks.length > 0) {
      const quantity = 1; // Most grants are per-home, not per-unit
      const baseAmount = grant.grantAmount * quantity;
      const bonusAmount = (isPreBonusHome && grant.bonusEligible) 
        ? baseAmount * ONE_STOP_SHOP_BONUS 
        : 0;
      
      eligibleGrants.push({
        grant,
        quantity,
        baseAmount,
        bonusAmount,
        totalAmount: baseAmount + bonusAmount,
      });
    }
  });
  
  const totalBaseGrant = eligibleGrants.reduce((sum, g) => sum + g.baseAmount, 0);
  const totalBonusAmount = eligibleGrants.reduce((sum, g) => sum + g.bonusAmount, 0);
  
  return {
    eligibleGrants,
    totalBaseGrant,
    totalBonusAmount,
    totalGrantAmount: totalBaseGrant + totalBonusAmount,
    isPreBonusEligible: isPreBonusHome,
  };
}

export function getGrantCategories() {
  return ['insulation', 'heating', 'solar', 'windows', 'other'] as const;
}

export function formatCurrency(amount: number): string {
  return `€${amount.toLocaleString('en-IE')}`;
}
