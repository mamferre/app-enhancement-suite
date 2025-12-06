import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SortDirection = 'asc' | 'desc' | null;

interface SortableHeaderProps {
  label: string;
  sortKey: string;
  currentSortKey: string | null;
  currentDirection: SortDirection;
  onSort: (key: string) => void;
  align?: 'left' | 'right' | 'center';
}

export function SortableHeader({
  label,
  sortKey,
  currentSortKey,
  currentDirection,
  onSort,
  align = 'left',
}: SortableHeaderProps) {
  const isActive = currentSortKey === sortKey;

  return (
    <th
      className={cn(
        'p-3 font-semibold text-muted-foreground cursor-pointer hover:bg-muted/80 transition-colors select-none',
        align === 'left' && 'text-left',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center'
      )}
      onClick={() => onSort(sortKey)}
    >
      <div className={cn(
        'flex items-center gap-1',
        align === 'right' && 'justify-end',
        align === 'center' && 'justify-center'
      )}>
        <span>{label}</span>
        {isActive ? (
          currentDirection === 'asc' ? (
            <ArrowUp className="w-3.5 h-3.5" />
          ) : (
            <ArrowDown className="w-3.5 h-3.5" />
          )
        ) : (
          <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />
        )}
      </div>
    </th>
  );
}

export function useSorting<T>(
  items: T[],
  defaultKey: string | null = null,
  defaultDirection: SortDirection = null
) {
  return {
    sortItems: (
      sortKey: string | null,
      sortDirection: SortDirection,
      getters: Record<string, (item: T) => string | number | boolean>
    ) => {
      if (!sortKey || !sortDirection) return items;

      const getter = getters[sortKey];
      if (!getter) return items;

      return [...items].sort((a, b) => {
        const aVal = getter(a);
        const bVal = getter(b);

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortDirection === 'asc'
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
        }

        if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
          return sortDirection === 'asc'
            ? (aVal ? 1 : 0) - (bVal ? 1 : 0)
            : (bVal ? 1 : 0) - (aVal ? 1 : 0);
        }

        return 0;
      });
    },
  };
}
