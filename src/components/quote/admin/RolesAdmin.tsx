import { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useQuoteStore } from '@/lib/store';
import { SortableHeader, SortDirection, useSorting } from './SortableHeader';

export function RolesAdmin() {
  const { roles, addRole, updateRole, deleteRole } = useQuoteStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const { sortItems } = useSorting(roles);

  const handleAddRole = () => {
    addRole({
      name: 'New Role',
      hourlyRateSell: 45,
      hourlyRateCost: 28,
    });
  };

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const getMargin = (r: typeof roles[0]) => {
    return r.hourlyRateSell > 0 
      ? ((r.hourlyRateSell - r.hourlyRateCost) / r.hourlyRateSell * 100)
      : 0;
  };

  const sortedRoles = sortItems(sortKey, sortDirection, {
    name: (r) => r.name,
    hourlyRateSell: (r) => r.hourlyRateSell,
    hourlyRateCost: (r) => r.hourlyRateCost,
    margin: (r) => getMargin(r),
  }).filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-foreground">Labour Roles & Rates</h3>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 w-64"
            />
          </div>
          <Button onClick={handleAddRole} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Role
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-xl border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted">
              <SortableHeader label="Role Name" sortKey="name" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Sell Rate (€/hr)" sortKey="hourlyRateSell" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <SortableHeader label="Cost Rate (€/hr)" sortKey="hourlyRateCost" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <SortableHeader label="Margin" sortKey="margin" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <th className="p-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="bg-card">
            {sortedRoles.map((r) => {
              const margin = getMargin(r).toFixed(0);
              
              return (
                <tr key={r.id} className="border-t border-border">
                  <td className="p-2">
                    <Input
                      value={r.name}
                      onChange={(e) => updateRole(r.id, 'name', e.target.value)}
                      className="h-8 text-sm min-w-[150px]"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={r.hourlyRateSell}
                      onChange={(e) => updateRole(r.id, 'hourlyRateSell', parseFloat(e.target.value))}
                      className="h-8 text-sm w-24 text-right"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={r.hourlyRateCost}
                      onChange={(e) => updateRole(r.id, 'hourlyRateCost', parseFloat(e.target.value))}
                      className="h-8 text-sm w-24 text-right"
                    />
                  </td>
                  <td className="p-2 text-right">
                    <span className={`font-semibold ${parseInt(margin) > 30 ? 'text-success' : parseInt(margin) > 15 ? 'text-primary' : 'text-destructive'}`}>
                      {margin}%
                    </span>
                  </td>
                  <td className="p-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteRole(r.id)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
