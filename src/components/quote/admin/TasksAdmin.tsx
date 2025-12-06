import { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useQuoteStore } from '@/lib/store';
import { QUOTE_TYPES, UNIT_TYPES } from '@/lib/constants';
import { QuoteTypeId } from '@/lib/types';
import { SortableHeader, SortDirection, useSorting } from './SortableHeader';
import { getCSICodeOptions, getCSICodeFromCategory } from '@/lib/csiDivisions';

export function TasksAdmin() {
  const { tasks, addTask, updateTask, deleteTask } = useQuoteStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const { sortItems } = useSorting(tasks);

  const csiOptions = getCSICodeOptions();

  const handleAddTask = () => {
    addTask({
      name: 'New Task',
      category: 'flooring',
      unitType: 'm²',
      pricingMode: 'productivity',
      timePerUnit: 0.25,
      crewSize: 1,
      roleId: 'r1',
      unitRate: 50,
      linkedMaterials: [],
      csiCode: '09 60 00',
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

  const sortedTasks = sortItems(sortKey, sortDirection, {
    csiCode: (t) => t.csiCode || getCSICodeFromCategory(t.category),
    name: (t) => t.name,
    category: (t) => t.category,
    unitType: (t) => t.unitType,
    pricingMode: (t) => t.pricingMode,
    rate: (t) => t.pricingMode === 'unit_rate' ? t.unitRate : t.timePerUnit,
  }).filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.csiCode || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-foreground">Tasks & Productivity</h3>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 w-64"
            />
          </div>
          <Button onClick={handleAddTask} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-xl border-border max-h-[600px] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-muted z-10">
            <tr>
              <SortableHeader label="CSI Code" sortKey="csiCode" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Task Name" sortKey="name" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Category" sortKey="category" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Unit" sortKey="unitType" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Mode" sortKey="pricingMode" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Rate/Time" sortKey="rate" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <th className="p-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="bg-card">
            {sortedTasks.map((t) => (
              <tr key={t.id} className="border-t border-border">
                <td className="p-2">
                  <Select
                    value={t.csiCode || getCSICodeFromCategory(t.category)}
                    onValueChange={(v) => updateTask(t.id, 'csiCode', v)}
                  >
                    <SelectTrigger className="h-8 text-xs w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-80">
                      {csiOptions.map(opt => (
                        <SelectItem key={opt.value} value={opt.value} className="text-xs">
                          {opt.value.substring(0, 5)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Input
                    value={t.name}
                    onChange={(e) => updateTask(t.id, 'name', e.target.value)}
                    className="h-8 text-xs min-w-[180px]"
                  />
                </td>
                <td className="p-2">
                  <Select
                    value={t.category}
                    onValueChange={(v) => updateTask(t.id, 'category', v as QuoteTypeId)}
                  >
                    <SelectTrigger className="h-8 text-xs w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {QUOTE_TYPES.map(qt => (
                        <SelectItem key={qt.id} value={qt.id}>{qt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Select
                    value={t.unitType}
                    onValueChange={(v) => updateTask(t.id, 'unitType', v)}
                  >
                    <SelectTrigger className="h-8 text-xs w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UNIT_TYPES.map(u => (
                        <SelectItem key={u} value={u}>{u}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Select
                    value={t.pricingMode}
                    onValueChange={(v) => updateTask(t.id, 'pricingMode', v as 'productivity' | 'unit_rate')}
                  >
                    <SelectTrigger className="h-8 text-xs w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="productivity">Productivity</SelectItem>
                      <SelectItem value="unit_rate">Unit Rate</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Input
                    type="number"
                    step="0.01"
                    value={t.pricingMode === 'unit_rate' ? t.unitRate : t.timePerUnit}
                    onChange={(e) => updateTask(
                      t.id, 
                      t.pricingMode === 'unit_rate' ? 'unitRate' : 'timePerUnit', 
                      parseFloat(e.target.value)
                    )}
                    className="h-8 text-xs w-20 text-right"
                  />
                </td>
                <td className="p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteTask(t.id)}
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
