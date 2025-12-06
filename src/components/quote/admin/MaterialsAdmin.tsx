import { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useQuoteStore } from '@/lib/store';
import { MATERIAL_CATEGORIES, PURCHASE_UNITS } from '@/lib/constants';
import { SortableHeader, SortDirection, useSorting } from './SortableHeader';
import { getCSICodeOptions, getCSICodeFromCategory } from '@/lib/csiDivisions';

export function MaterialsAdmin() {
  const { materials, addMaterial, updateMaterial, deleteMaterial } = useQuoteStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const { sortItems } = useSorting(materials);

  const csiOptions = getCSICodeOptions();

  const handleAddMaterial = () => {
    addMaterial({
      category: 'flooring',
      name: 'New Material',
      unit: 'm²',
      costPrice: 0,
      sellPrice: 0,
      wasteFactor: 5,
      isActive: true,
      purchaseUnit: 'unit',
      coveragePerPack: 1,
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

  const filteredMaterials = materials.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedMaterials = sortItems(sortKey, sortDirection, {
    csiCode: (m) => m.csiCode || getCSICodeFromCategory(m.category),
    category: (m) => m.category,
    name: (m) => m.name,
    unit: (m) => m.unit,
    costPrice: (m) => m.costPrice,
    sellPrice: (m) => m.sellPrice,
    wasteFactor: (m) => m.wasteFactor,
    purchaseUnit: (m) => m.purchaseUnit,
    coveragePerPack: (m) => m.coveragePerPack,
    isActive: (m) => m.isActive,
  }).filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.csiCode || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-foreground">Materials Database</h3>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 w-64"
            />
          </div>
          <Button onClick={handleAddMaterial} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Material
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-xl border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted">
              <SortableHeader label="CSI Code" sortKey="csiCode" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Category" sortKey="category" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Name" sortKey="name" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Unit" sortKey="unit" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Cost €" sortKey="costPrice" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <SortableHeader label="Sell €" sortKey="sellPrice" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <SortableHeader label="Waste %" sortKey="wasteFactor" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="right" />
              <SortableHeader label="Pack" sortKey="purchaseUnit" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
              <SortableHeader label="Active" sortKey="isActive" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} align="center" />
              <th className="p-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="bg-card">
            {sortedMaterials.map((m) => (
              <tr key={m.id} className="border-t border-border">
                <td className="p-2">
                  <Select
                    value={m.csiCode || getCSICodeFromCategory(m.category)}
                    onValueChange={(v) => updateMaterial(m.id, 'csiCode', v)}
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
                  <Select
                    value={m.category}
                    onValueChange={(v) => updateMaterial(m.id, 'category', v)}
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MATERIAL_CATEGORIES.map(c => (
                        <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Input
                    value={m.name}
                    onChange={(e) => updateMaterial(m.id, 'name', e.target.value)}
                    className="h-8 text-xs min-w-[150px]"
                  />
                </td>
                <td className="p-2">
                  <Select
                    value={m.unit}
                    onValueChange={(v) => updateMaterial(m.id, 'unit', v)}
                  >
                    <SelectTrigger className="h-8 text-xs w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {['m²', 'linear m', 'piece', 'litre', 'bag'].map(u => (
                        <SelectItem key={u} value={u}>{u}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2">
                  <Input
                    type="number"
                    value={m.costPrice}
                    onChange={(e) => updateMaterial(m.id, 'costPrice', parseFloat(e.target.value))}
                    className="h-8 text-xs w-20 text-right"
                  />
                </td>
                <td className="p-2">
                  <Input
                    type="number"
                    value={m.sellPrice}
                    onChange={(e) => updateMaterial(m.id, 'sellPrice', parseFloat(e.target.value))}
                    className="h-8 text-xs w-20 text-right"
                  />
                </td>
                <td className="p-2">
                  <Input
                    type="number"
                    value={m.wasteFactor}
                    onChange={(e) => updateMaterial(m.id, 'wasteFactor', parseFloat(e.target.value))}
                    className="h-8 text-xs w-16 text-right"
                  />
                </td>
                <td className="p-2">
                  <Select
                    value={m.purchaseUnit}
                    onValueChange={(v) => updateMaterial(m.id, 'purchaseUnit', v)}
                  >
                    <SelectTrigger className="h-8 text-xs w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PURCHASE_UNITS.map(u => (
                        <SelectItem key={u} value={u}>{u}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-2 text-center">
                  <Checkbox
                    checked={m.isActive}
                    onCheckedChange={(checked) => updateMaterial(m.id, 'isActive', checked)}
                  />
                </td>
                <td className="p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteMaterial(m.id)}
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
