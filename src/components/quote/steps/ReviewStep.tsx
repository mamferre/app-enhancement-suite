import { useMemo, useState } from 'react';
import { ChevronRight, ChevronLeft, Save, X, RefreshCw, Home, Wrench, Layers, List, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { useQuoteStore, calculateTotals, formatCurrency } from '@/lib/store';
import { SEAIGrantCalculator } from '@/components/quote/SEAIGrantCalculator';
import { toast } from 'sonner';
import { GroupingMode, GROUPING_OPTIONS, groupLineItems } from '@/lib/quoteGrouping';

export function ReviewStep() {
  const { 
    selectedClient, selectedProject, quoteLineItems, quoteSettings,
    removeLineItem, setCurrentStep, saveQuote, updateQuoteSettings
  } = useQuoteStore();

  const [groupingMode, setGroupingMode] = useState<GroupingMode>('room');

  const totals = calculateTotals(quoteLineItems);
  
  // Extract unique task IDs from line items for grant calculation
  const selectedTaskIds = useMemo(() => {
    return [...new Set(quoteLineItems.map(item => item.taskId))];
  }, [quoteLineItems]);

  // Group line items based on selected mode
  const groupedItems = useMemo(() => {
    return groupLineItems(quoteLineItems, groupingMode);
  }, [quoteLineItems, groupingMode]);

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
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h3 className="text-lg font-semibold text-foreground">Line Items</h3>
        <div className="flex flex-wrap gap-1 bg-muted p-1 rounded-lg">
          {GROUPING_OPTIONS.map((option) => {
            const icons: Record<GroupingMode, React.ReactNode> = {
              phase: <Clock className="w-3.5 h-3.5" />,
              room: <Home className="w-3.5 h-3.5" />,
              type: <Wrench className="w-3.5 h-3.5" />,
              csi: <Layers className="w-3.5 h-3.5" />,
              flat: <List className="w-3.5 h-3.5" />,
            };
            return (
              <Button
                key={option.value}
                variant={groupingMode === option.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setGroupingMode(option.value)}
                className="h-8 px-3 text-xs"
                title={option.description}
              >
                {icons[option.value]}
                <span className="ml-1.5 hidden sm:inline">{option.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Grouped View */}
      <div className="space-y-4 mb-6">
        {groupedItems.map((group) => (
          <div key={group.key} className="border rounded-xl border-border overflow-hidden">
            {groupingMode !== 'flat' && (
              <div className="bg-muted px-4 py-2 font-semibold text-foreground flex items-center gap-2">
                {groupingMode === 'csi' && (
                  <span className="text-primary font-mono text-sm">{group.key}</span>
                )}
                <span>{group.sublabel || group.label}</span>
                <span className="ml-auto text-muted-foreground text-sm">
                  {formatCurrency(group.total)}
                </span>
              </div>
            )}
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  {groupingMode !== 'room' && (
                    <th className="text-left p-3 font-medium text-muted-foreground">Room</th>
                  )}
                  {groupingMode !== 'type' && groupingMode !== 'csi' && (
                    <th className="text-left p-3 font-medium text-muted-foreground">Type</th>
                  )}
                  <th className="text-left p-3 font-medium text-muted-foreground">Description</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Qty</th>
                  <th className="text-right p-3 font-medium text-muted-foreground hidden md:table-cell">Hours</th>
                  <th className="text-right p-3 font-medium text-muted-foreground hidden lg:table-cell">Labour</th>
                  <th className="text-right p-3 font-medium text-muted-foreground hidden lg:table-cell">Materials</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Total</th>
                  <th className="p-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="bg-card">
                {group.items.map((item) => (
                  <tr key={item.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                    {groupingMode !== 'room' && (
                      <td className="p-3 text-foreground">{item.roomName}</td>
                    )}
                    {groupingMode !== 'type' && groupingMode !== 'csi' && (
                      <td className="p-3 text-muted-foreground text-xs capitalize">{item.category}</td>
                    )}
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
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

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
