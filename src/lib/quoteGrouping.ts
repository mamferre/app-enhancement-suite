import { LineItem } from './types';
import { getCSIDivision, getCSICodeFromCategory } from './csiDivisions';
import { QUOTE_TYPES } from './constants';

export type GroupingMode = 'flat' | 'room' | 'type' | 'csi';

export interface GroupedItems {
  key: string;
  label: string;
  sublabel?: string;
  items: LineItem[];
  total: number;
}

export const GROUPING_OPTIONS: { value: GroupingMode; label: string; description: string }[] = [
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
        total: 0
      });
    }

    const group = groups.get(key)!;
    group.items.push(item);
    group.total += item.total;
  });

  // Sort groups appropriately
  const sortedGroups = [...groups.values()].sort((a, b) => {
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
