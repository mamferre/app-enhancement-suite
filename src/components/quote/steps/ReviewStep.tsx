import { useMemo, useState } from 'react';
import { ChevronRight, ChevronLeft, Save, X, RefreshCw, List, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { useQuoteStore, calculateTotals, formatCurrency } from '@/lib/store';
import { SEAIGrantCalculator } from '@/components/quote/SEAIGrantCalculator';
import { toast } from 'sonner';
import { getCSIDivision, getCSICodeFromCategory } from '@/lib/csiDivisions';

export function ReviewStep() {
  const { 
    selectedClient, selectedProject, quoteLineItems, quoteSettings,
    removeLineItem, setCurrentStep, saveQuote, updateQuoteSettings
  } = useQuoteStore();

  const [viewMode, setViewMode] = useState<'flat' | 'csi'>('csi');

  const totals = calculateTotals(quoteLineItems);
  
  // Extract unique task IDs from line items for grant calculation
  const selectedTaskIds = useMemo(() => {
    return [...new Set(quoteLineItems.map(item => item.taskId))];
  }, [quoteLineItems]);

  // Group line items by CSI division
  const groupedByCSI = useMemo(() => {
    const groups = new Map<string, typeof quoteLineItems>();
    
    quoteLineItems.forEach(item => {
      const csiCode = item.csiCode || getCSICodeFromCategory(item.category || 'general');
      const divisionCode = csiCode.substring(0, 2);
      const division = getCSIDivision(divisionCode);
      const key = division ? `${divisionCode} - ${division.name}` : '01 - General Requirements';
      
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(item);
    });
    
    // Sort by division code
    return new Map([...groups.entries()].sort((a, b) => a[0].localeCompare(b[0])));
  }, [quoteLineItems]);

  const handleSave = () => {
    const id = saveQuote();
    if (id) {
      toast.success('Quote saved successfully!');
    }
  };

  const handleRecalculate = () => {
    setCurrentStep(5);
    toast.info('Return to details to regenerate quote');
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Review Your Quote</h2>
        <p className="text-muted-foreground">{selectedClient?.name} • {selectedProject?.address}</p>
      </div>

      {/* Settings */}
      <Card className="mb-6 border-border bg-secondary/30">
        <CardContent className="py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="markup" className="text-sm whitespace-nowrap">Markup %</Label>
              <Input
                id="markup"
                type="number"
                value={quoteSettings.globalMarkup}
                onChange={(e) => updateQuoteSettings({ globalMarkup: parseFloat(e.target.value) || 0 })}
                className="w-20 border-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="vat" className="text-sm whitespace-nowrap">VAT %</Label>
              <Input
                id="vat"
                type="number"
                value={quoteSettings.vatRate}
                onChange={(e) => updateQuoteSettings({ vatRate: parseFloat(e.target.value) || 0 })}
                className="w-20 border-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="consumables"
                checked={quoteSettings.consumablesEnabled}
                onCheckedChange={(checked) => updateQuoteSettings({ consumablesEnabled: !!checked })}
              />
              <Label htmlFor="consumables" className="text-sm">Consumables</Label>
              <Input
                type="number"
                value={quoteSettings.consumablesPercent}
                onChange={(e) => updateQuoteSettings({ consumablesPercent: parseFloat(e.target.value) || 0 })}
                className="w-16 border-2"
                disabled={!quoteSettings.consumablesEnabled}
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleRecalculate}>
              <RefreshCw className="w-4 h-4 mr-1" />
              Recalculate
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Line Items Table */}
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-foreground">Line Items</h3>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'flat' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('flat')}
          >
            <List className="w-4 h-4 mr-1" />
            Flat View
          </Button>
          <Button
            variant={viewMode === 'csi' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('csi')}
          >
            <Layers className="w-4 h-4 mr-1" />
            CSI Groups
          </Button>
        </div>
      </div>

      {viewMode === 'csi' ? (
        // CSI Grouped View
        <div className="space-y-4 mb-6">
          {Array.from(groupedByCSI.entries()).map(([divisionName, items]) => (
            <div key={divisionName} className="border rounded-xl border-border overflow-hidden">
              <div className="bg-muted px-4 py-2 font-semibold text-foreground flex items-center gap-2">
                <span className="text-primary font-mono text-sm">{divisionName.substring(0, 2)}</span>
                <span>{divisionName.substring(5)}</span>
                <span className="ml-auto text-muted-foreground text-sm">
                  {formatCurrency(items.reduce((sum, item) => sum + item.total, 0))}
                </span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left p-3 font-medium text-muted-foreground">Room</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Description</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">Qty</th>
                    <th className="text-right p-3 font-medium text-muted-foreground hidden md:table-cell">Hours</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">Total</th>
                    <th className="p-3 w-10"></th>
                  </tr>
                </thead>
                <tbody className="bg-card">
                  {items.map((item) => (
                    <tr key={item.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="p-3 text-foreground">{item.roomName}</td>
                      <td className="p-3 text-foreground">{item.taskName}</td>
                      <td className="p-3 text-right text-foreground">
                        {item.quantity} <span className="text-muted-foreground text-xs">{item.unit}</span>
                      </td>
                      <td className="p-3 text-right text-foreground hidden md:table-cell">{item.labourHours.toFixed(1)}</td>
                      <td className="p-3 text-right font-semibold text-foreground">{formatCurrency(item.total)}</td>
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLineItem(item.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ) : (
        // Flat View
        <div className="overflow-x-auto border rounded-xl border-border mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-3 font-semibold text-muted-foreground">CSI</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Room</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Description</th>
                <th className="text-right p-3 font-semibold text-muted-foreground">Qty</th>
                <th className="text-right p-3 font-semibold text-muted-foreground hidden md:table-cell">Hours</th>
                <th className="text-right p-3 font-semibold text-muted-foreground hidden lg:table-cell">Labour</th>
                <th className="text-right p-3 font-semibold text-muted-foreground hidden lg:table-cell">Materials</th>
                <th className="text-right p-3 font-semibold text-muted-foreground">Total</th>
                <th className="p-3 w-10"></th>
              </tr>
            </thead>
            <tbody className="bg-card">
              {quoteLineItems.map((item) => {
                const csiCode = item.csiCode || getCSICodeFromCategory(item.category || 'general');
                return (
                  <tr key={item.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="p-3 text-muted-foreground font-mono text-xs">{csiCode.substring(0, 5)}</td>
                    <td className="p-3 text-foreground">{item.roomName}</td>
                    <td className="p-3 text-foreground">{item.taskName}</td>
                    <td className="p-3 text-right text-foreground">
                      {item.quantity} <span className="text-muted-foreground text-xs">{item.unit}</span>
                    </td>
                    <td className="p-3 text-right text-foreground hidden md:table-cell">{item.labourHours.toFixed(1)}</td>
                    <td className="p-3 text-right text-foreground hidden lg:table-cell">{formatCurrency(item.labourCost)}</td>
                    <td className="p-3 text-right text-foreground hidden lg:table-cell">{formatCurrency(item.materialCost)}</td>
                    <td className="p-3 text-right font-semibold text-foreground">{formatCurrency(item.total)}</td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeLineItem(item.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Totals */}
      <div className="bg-gradient-dark rounded-xl p-6 text-primary-foreground mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-muted-foreground/70 mb-1">Total Hours</p>
            <p className="text-2xl font-bold">{totals.hours.toFixed(1)} hrs</p>
            <p className="text-xs text-muted-foreground/70">~{(totals.hours / 8).toFixed(1)} days</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground/70 mb-1">Net (excl. VAT)</p>
            <p className="text-2xl font-bold">{formatCurrency(totals.net)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground/70 mb-1">VAT</p>
            <p className="text-2xl font-bold">{formatCurrency(totals.vat)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground/70 mb-1">Total (incl. VAT)</p>
            <p className="text-3xl font-bold text-primary">{formatCurrency(totals.gross)}</p>
          </div>
        </div>
      </div>
      
      {/* SEAI Grant Calculator */}
      <div className="mb-6">
        <SEAIGrantCalculator selectedTaskIds={selectedTaskIds} />
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap gap-4">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(5)}
          className="flex-1 border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Edit Details
        </Button>
        <Button 
          onClick={handleSave}
          variant="secondary"
          className="flex-1 bg-success hover:bg-success/90 text-success-foreground"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Quote
        </Button>
        <Button 
          onClick={() => setCurrentStep(7)}
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          Preview for Client
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
