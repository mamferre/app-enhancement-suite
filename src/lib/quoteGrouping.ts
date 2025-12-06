import { LineItem } from './types';
import { getCSIDivision, getCSICodeFromCategory } from './csiDivisions';
import { QUOTE_TYPES } from './constants';

export type GroupingMode = 'flat' | 'room' | 'type' | 'csi' | 'phase';

export interface GroupedItems {
  key: string;
  label: string;
  sublabel?: string;
  items: LineItem[];
  total: number;
  order?: number;
}

// Construction phases in logical execution order
export const WORK_PHASES = [
  { id: 'demolition', label: 'Phase 1: Demolition & Strip-Out', order: 1, description: 'Removal of existing materials and structures' },
  { id: 'structural', label: 'Phase 2: Structural Works', order: 2, description: 'Foundation, framing, and load-bearing elements' },
  { id: 'roughin', label: 'Phase 3: Rough-In (MEP)', order: 3, description: 'Mechanical, electrical, and plumbing first fix' },
  { id: 'insulation', label: 'Phase 4: Insulation & Protection', order: 4, description: 'Thermal, moisture, and fire protection' },
  { id: 'finishes', label: 'Phase 5: Interior Finishes', order: 5, description: 'Walls, floors, ceilings, and painting' },
  { id: 'fixtures', label: 'Phase 6: Fixtures & Fittings', order: 6, description: 'Final fix MEP, cabinetry, and fixtures' },
  { id: 'external', label: 'Phase 7: External Works', order: 7, description: 'Landscaping, paving, and site works' },
  { id: 'completion', label: 'Phase 8: Completion & Snagging', order: 8, description: 'Final inspections, certification, and handover' },
];

// Map categories to construction phases
const CATEGORY_TO_PHASE: Record<string, string> = {
  demolition: 'demolition',
  structural: 'structural',
  masonry: 'structural',
  concrete: 'structural',
  carpentry: 'structural',
  roofing: 'structural',
  plumbing: 'roughin',
  electrical: 'roughin',
  lighting: 'roughin',
  hvac: 'roughin',
  insulation: 'insulation',
  waterproofing: 'insulation',
  flooring: 'finishes',
  tile: 'finishes',
  paint: 'finishes',
  painting: 'finishes',
  plastering: 'finishes',
  bathroom: 'fixtures',
  kitchen: 'fixtures',
  windows: 'fixtures',
  doors: 'fixtures',
  furniture: 'fixtures',
  equipment: 'fixtures',
  external: 'external',
  landscaping: 'external',
  groundwork: 'external',
  drainage: 'external',
  certification: 'completion',
  general: 'completion',
  preliminaries: 'completion',
  management: 'completion',
};

export const GROUPING_OPTIONS: { value: GroupingMode; label: string; description: string }[] = [
  { value: 'phase', label: 'By Phase', description: 'Construction sequence' },
  { value: 'room', label: 'By Room', description: 'Group by location' },
  { value: 'type', label: 'By Trade', description: 'Group by work type' },
  { value: 'csi', label: 'By CSI Division', description: 'Industry standard' },
  { value: 'flat', label: 'Flat List', description: 'No grouping' },
];

export function groupLineItems(items: LineItem[], mode: GroupingMode): GroupedItems[] {
  if (mode === 'flat' || items.length === 0) {
    return [{
      key: 'all',
      label: 'All Items',
      items,
      total: items.reduce((sum, item) => sum + item.total, 0)
    }];
  }

  const groups = new Map<string, GroupedItems>();

  items.forEach(item => {
    let key: string;
    let label: string;
    let sublabel: string | undefined;
    let order: number | undefined;

    switch (mode) {
      case 'room':
        key = item.roomName || 'Unassigned';
        label = item.roomName || 'Unassigned';
        break;

      case 'type':
        const category = item.category || 'general';
        const quoteType = QUOTE_TYPES.find(qt => qt.id === category);
        key = category;
        label = quoteType?.label || category.charAt(0).toUpperCase() + category.slice(1);
        sublabel = quoteType?.desc;
        break;

      case 'csi':
        const csiCode = item.csiCode || getCSICodeFromCategory(item.category || 'general');
        const divisionCode = csiCode.substring(0, 2);
        const division = getCSIDivision(divisionCode);
        key = divisionCode;
        label = `Division ${divisionCode}`;
        sublabel = division?.name || 'General Requirements';
        break;

      case 'phase':
        const itemCategory = item.category || 'general';
        const phaseId = CATEGORY_TO_PHASE[itemCategory] || 'completion';
        const phase = WORK_PHASES.find(p => p.id === phaseId) || WORK_PHASES[WORK_PHASES.length - 1];
        key = phaseId;
        label = phase.label;
        sublabel = phase.description;
        order = phase.order;
        break;

      default:
        key = 'all';
        label = 'All Items';
    }

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        label,
        sublabel,
        items: [],
        total: 0,
        order
      });
    }

    const group = groups.get(key)!;
    group.items.push(item);
    group.total += item.total;
  });

  // Sort groups appropriately
  const sortedGroups = [...groups.values()].sort((a, b) => {
    if (mode === 'phase') {
      return (a.order || 99) - (b.order || 99);
    }
    if (mode === 'csi') {
      return a.key.localeCompare(b.key);
    }
    if (mode === 'type') {
      return a.label.localeCompare(b.label);
    }
    return a.label.localeCompare(b.label);
  });

  return sortedGroups;
}

// Get a summary of costs by group
export function getGroupingSummary(items: LineItem[], mode: GroupingMode): { label: string; total: number; percentage: number }[] {
  const groups = groupLineItems(items, mode);
  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);

  return groups.map(group => ({
    label: group.sublabel ? `${group.label} - ${group.sublabel}` : group.label,
    total: group.total,
    percentage: grandTotal > 0 ? (group.total / grandTotal) * 100 : 0
  }));
}
