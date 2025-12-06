import React, { useState, useRef, useMemo } from 'react';
import { ChevronLeft, Printer, Download, Copy, Edit2, Check, X, Image as ImageIcon, Home, Wrench, Layers, List, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useQuoteStore, calculateTotals, formatCurrency } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';
import { toast } from 'sonner';
import { GroupingMode, GROUPING_OPTIONS, groupLineItems } from '@/lib/quoteGrouping';
import { getTradeMethodology, getProjectInclusions, getProjectExclusions } from '@/lib/scopeMethodology';
import { CostBreakdownChart } from '../CostBreakdownChart';

export function PreviewStep() {
  const { 
    selectedClient, selectedProject, quoteLineItems, 
    selectedQuoteTypes, quoteSettings, companySettings,
    setCurrentStep, updateLineItem, updateCompanySettings
  } = useQuoteStore();

  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [customNotes, setCustomNotes] = useState('');
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [groupingMode, setGroupingMode] = useState<GroupingMode>('room');
  const printRef = useRef<HTMLDivElement>(null);

  const totals = calculateTotals(quoteLineItems);
  const [quoteNumber] = useState(() => `Q-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`);
  const today = new Date().toLocaleDateString('en-IE');
  const expiryDate = new Date(Date.now() + quoteSettings.quoteValidityDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-IE');

  // Group items based on selected mode
  const groupedItems = useMemo(() => {
    return groupLineItems(quoteLineItems, groupingMode);
  }, [quoteLineItems, groupingMode]);

  // Generate description
  const getItemDescription = (item: typeof quoteLineItems[0]) => {
    let desc = item.taskName;
    if (item.quantity > 1 && !item.isConsumables) {
      if (['m²', 'linear m'].includes(item.unit)) {
        desc += ` (approx. ${item.quantity.toFixed(0)} ${item.unit})`;
      } else if (!['room', 'bathroom', 'kitchen', 'allowance'].includes(item.unit)) {
        desc += ` (${item.quantity} ${item.unit}${item.quantity > 1 ? 's' : ''})`;
      }
    }
    return desc;
  };

  // Generate detailed methodology for scope of works
  const detailedScope = useMemo(() => {
    const methodologies = selectedQuoteTypes
      .map(cat => getTradeMethodology(cat))
      .filter(m => m !== undefined);
    
    if (methodologies.length === 0) {
      return 'Works to be carried out in accordance with current building regulations and industry best practices.';
    }

    return methodologies.map(m => 
      `${m.title}: ${m.methodology}`
    ).join('\n\n');
  }, [selectedQuoteTypes]);

  const inclusions = useMemo(() => getProjectInclusions(selectedQuoteTypes), [selectedQuoteTypes]);
  const exclusions = useMemo(() => getProjectExclusions(selectedQuoteTypes), [selectedQuoteTypes]);

  const scopeDescriptions: Record<string, string> = {
    flooring: 'supply and installation of new flooring',
    painting: 'professional painting and decorating',
    lighting: 'electrical installation and lighting',
    bathroom: 'bathroom renovation works',
    external: 'external landscaping and surfacing',
    kitchen: 'kitchen installation and fitting',
    plumbing: 'plumbing and heating works',
    roofing: 'roofing and guttering works',
    windows: 'windows and doors installation',
    insulation: 'insulation works',
    carpentry: 'carpentry and joinery',
    demolition: 'demolition and strip-out',
  };

  const workDescription = selectedQuoteTypes
    .map(t => scopeDescriptions[t] || t)
    .join(', ');

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    // Use print dialog for PDF export
    window.print();
    toast.success('Use "Save as PDF" in the print dialog');
  };

  const handleDuplicate = () => {
    toast.success('Quote duplicated! Modify and save as new.');
    setCurrentStep(6);
  };

  // Editable field handlers
  const startEdit = (fieldId: string, currentValue: string) => {
    setEditingField(fieldId);
    setEditValues({ ...editValues, [fieldId]: currentValue });
  };

  const saveEdit = (fieldId: string) => {
    setEditingField(null);
  };

  const cancelEdit = () => {
    setEditingField(null);
  };

  const handleItemEdit = (itemId: string, newTotal: number) => {
    const item = quoteLineItems.find(i => i.id === itemId);
    if (item) {
      const netAmount = newTotal / (1 + quoteSettings.vatRate / 100);
      const vat = newTotal - netAmount;
      updateLineItem(itemId, { 
        subtotal: netAmount,
        vat: vat,
        total: newTotal 
      });
    }
    setEditingItem(null);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateCompanySettings({ logo: reader.result as string });
        toast.success('Logo uploaded');
      };
      reader.readAsDataURL(file);
    }
  };

  const EditableText = ({ 
    fieldId, 
    value, 
    className = '',
    multiline = false 
  }: { 
    fieldId: string; 
    value: string; 
    className?: string;
    multiline?: boolean;
  }) => {
    const isEditing = editingField === fieldId;
    const displayValue = editValues[fieldId] ?? value;

    if (isEditing) {
      return (
        <div className="flex items-center gap-1">
          {multiline ? (
            <Textarea
              value={displayValue}
              onChange={(e) => setEditValues({ ...editValues, [fieldId]: e.target.value })}
              className="min-h-[60px] text-sm"
              autoFocus
            />
          ) : (
            <Input
              value={displayValue}
              onChange={(e) => setEditValues({ ...editValues, [fieldId]: e.target.value })}
              className="h-7 text-sm"
              autoFocus
            />
          )}
          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => saveEdit(fieldId)}>
            <Check className="h-3 w-3 text-green-600" />
          </Button>
          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={cancelEdit}>
            <X className="h-3 w-3 text-red-600" />
          </Button>
        </div>
      );
    }

    return (
      <span 
        className={`${className} group cursor-pointer hover:bg-accent/50 rounded px-1 -mx-1 inline-flex items-center gap-1`}
        onClick={() => startEdit(fieldId, value)}
      >
        {displayValue || value}
        <Edit2 className="h-3 w-3 opacity-0 group-hover:opacity-50 no-print" />
      </span>
    );
  };

  return (
    <div className="animate-fade-in">
      {/* Actions - Hidden on print */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6 no-print">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(6)}
          className="border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Review
        </Button>
        <div className="flex gap-2 flex-wrap">
          {/* Logo Upload Button */}
          <label className="cursor-pointer">
            <Button 
              variant="outline"
              asChild
            >
              <span>
                <ImageIcon className="w-4 h-4 mr-2" />
                {companySettings.logo ? 'Change Logo' : 'Add Logo'}
              </span>
            </Button>
            <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          </label>
          <Button 
            variant="outline"
            onClick={handleDuplicate}
          >
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </Button>
          <Button 
            variant="outline"
            onClick={handleExportPDF}
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button 
            onClick={handlePrint}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Editing hint */}
      <div className="bg-accent border border-border rounded-lg p-3 mb-4 no-print">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-sm text-accent-foreground">
            <Edit2 className="w-4 h-4 inline mr-1" />
            Click any text to edit. Use "Add Logo" to include your company logo.
          </p>
          <div className="flex flex-wrap gap-1 bg-background/50 p-1 rounded-lg">
            {GROUPING_OPTIONS.map((option) => {
              const icons: Record<GroupingMode, React.ReactNode> = {
                phase: <Clock className="w-3 h-3" />,
                room: <Home className="w-3 h-3" />,
                type: <Wrench className="w-3 h-3" />,
                csi: <Layers className="w-3 h-3" />,
                flat: <List className="w-3 h-3" />,
              };
              return (
                <Button
                  key={option.value}
                  variant={groupingMode === option.value ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGroupingMode(option.value)}
                  className="h-7 px-2 text-xs"
                  title={option.description}
                >
                  {icons[option.value]}
                  <span className="ml-1 hidden sm:inline">{option.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quote Document */}
      <div ref={printRef} className="bg-card rounded-xl p-6 md:p-10 shadow-xl print:shadow-none print:p-0">
        {/* Header */}
        <div className="flex justify-between items-start pb-6 border-b-4 border-foreground mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">QUOTATION</h1>
            <p className="text-muted-foreground mt-1">
              Quote #<EditableText fieldId="quoteNumber" value={quoteNumber} />
            </p>
            <p className="text-muted-foreground">Date: {today}</p>
            <p className="text-muted-foreground">Valid until: {expiryDate}</p>
          </div>
          <div className="text-right">
            {/* Logo display area */}
            {companySettings.logo && (
              <div className="mb-3">
                <img src={companySettings.logo} alt="Company logo" className="h-20 w-auto ml-auto object-contain" />
              </div>
            )}
            <p className="font-bold text-lg text-foreground">
              <EditableText fieldId="companyName" value={companySettings.name} />
            </p>
            <p className="text-muted-foreground text-sm">
              <EditableText fieldId="companyAddress" value={companySettings.address} />
            </p>
            <p className="text-muted-foreground text-sm">
              <EditableText fieldId="companyEmail" value={companySettings.email} />
            </p>
            {companySettings.phone && (
              <p className="text-muted-foreground text-sm">
                <EditableText fieldId="companyPhone" value={companySettings.phone} />
              </p>
            )}
            {companySettings.vatNumber && (
              <p className="text-muted-foreground text-sm">
                VAT: <EditableText fieldId="vatNumber" value={companySettings.vatNumber} />
              </p>
            )}
          </div>
        </div>

        {/* Parties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Prepared For</p>
            <p className="font-semibold text-foreground text-lg">
              <EditableText fieldId="clientName" value={selectedClient?.name || ''} />
            </p>
            {selectedClient?.email && (
              <p className="text-muted-foreground">
                <EditableText fieldId="clientEmail" value={selectedClient.email} />
              </p>
            )}
            {selectedClient?.phone && (
              <p className="text-muted-foreground">
                <EditableText fieldId="clientPhone" value={selectedClient.phone} />
              </p>
            )}
          </div>
          <div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Project Address</p>
            <p className="font-semibold text-foreground text-lg">
              <EditableText fieldId="projectAddress" value={selectedProject?.address || ''} />
            </p>
            <p className="text-muted-foreground capitalize">
              <EditableText fieldId="propertyType" value={selectedProject?.propertyType || ''} />
            </p>
          </div>
        </div>

        {/* Scope Description */}
        <div className="bg-accent/50 border-l-4 border-primary rounded-r-lg p-4 mb-6">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Scope of Works</p>
          <p className="text-foreground text-sm leading-relaxed whitespace-pre-line">
            <EditableText 
              fieldId="scopeDescription" 
              value={detailedScope}
              multiline
            />
          </p>
        </div>

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-success/10 border border-success/20 rounded-lg p-4">
            <p className="text-xs font-bold text-success uppercase tracking-wider mb-2">Inclusions</p>
            <ul className="text-sm text-foreground space-y-1">
              {inclusions.slice(0, 8).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
              {inclusions.length > 8 && (
                <li className="text-muted-foreground text-xs">+ {inclusions.length - 8} more items</li>
              )}
            </ul>
          </div>
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <p className="text-xs font-bold text-destructive uppercase tracking-wider mb-2">Exclusions</p>
            <ul className="text-sm text-foreground space-y-1">
              {exclusions.slice(0, 6).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-destructive mt-0.5">✗</span>
                  <span>{item}</span>
                </li>
              ))}
              {exclusions.length > 6 && (
                <li className="text-muted-foreground text-xs">+ {exclusions.length - 6} more items</li>
              )}
            </ul>
          </div>
        </div>

        {/* Cost Breakdown Chart */}
        <div className="mb-8">
          <CostBreakdownChart lineItems={quoteLineItems} quoteSettings={quoteSettings} />
        </div>

        {/* Items Table - Organized by Selected Grouping */}
        <div className="mb-8">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
            Schedule of Works {
              groupingMode === 'phase' ? '(By Construction Phase)' :
              groupingMode === 'csi' ? '(CSI Format)' : 
              groupingMode === 'room' ? '(By Location)' : 
              groupingMode === 'type' ? '(By Trade)' : ''
            }
          </p>
          
          {groupedItems.map((group) => (
            <div key={group.key} className="mb-6">
              {/* Group Header */}
              {groupingMode !== 'flat' && (
                <div className="bg-muted/70 border-l-4 border-primary px-4 py-2 mb-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      {groupingMode === 'csi' && (
                        <span className="font-mono text-sm font-bold text-primary">Division {group.key}</span>
                      )}
                      {groupingMode === 'phase' && (
                        <span className="font-mono text-sm font-bold text-primary">{group.label.split(':')[0]}</span>
                      )}
                      <span className="font-semibold text-foreground">
                        {groupingMode === 'phase' ? group.sublabel : (group.sublabel || group.label)}
                      </span>
                    </div>
                    <span className="font-semibold text-foreground">{formatCurrency(group.total)}</span>
                  </div>
                </div>
              )}
              
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    {groupingMode !== 'room' && (
                      <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase w-28">Location</th>
                    )}
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase">Description of Works</th>
                    <th className="text-right py-2 text-xs font-medium text-muted-foreground uppercase w-28">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map(item => (
                    <tr key={item.id} className="border-b border-border/30 group">
                      {groupingMode !== 'room' && (
                        <td className="py-2 text-sm text-muted-foreground">
                          {item.roomName}
                        </td>
                      )}
                      <td className="py-2 text-foreground">
                        <EditableText fieldId={`item-desc-${item.id}`} value={getItemDescription(item)} />
                      </td>
                      <td className="py-2 text-right text-foreground">
                        {editingItem === item.id ? (
                          <div className="flex items-center justify-end gap-1">
                            <Input
                              type="number"
                              defaultValue={item.total.toFixed(2)}
                              className="w-24 h-7 text-sm text-right"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleItemEdit(item.id, parseFloat((e.target as HTMLInputElement).value));
                                }
                                if (e.key === 'Escape') setEditingItem(null);
                              }}
                              autoFocus
                            />
                            <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setEditingItem(null)}>
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <span 
                            className="cursor-pointer hover:bg-accent/50 rounded px-2 py-1 inline-flex items-center gap-1 no-print-hover"
                            onClick={() => setEditingItem(item.id)}
                          >
                            {formatCurrency(item.total)}
                            <Edit2 className="h-3 w-3 opacity-0 group-hover:opacity-50 no-print" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* Custom Notes */}
        <div className="mb-6 no-print">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Additional Notes (optional)</p>
          <Textarea
            value={customNotes}
            onChange={(e) => setCustomNotes(e.target.value)}
            placeholder="Add any additional notes for this quote..."
            className="min-h-[80px]"
          />
        </div>
        {customNotes && (
          <div className="mb-6 print-only hidden print:block">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Additional Notes</p>
            <p className="text-foreground whitespace-pre-wrap">{customNotes}</p>
          </div>
        )}

        {/* Totals */}
        <div className="flex justify-end border-t-2 border-border pt-6">
          <div className="w-72">
            <div className="flex justify-between py-2 text-foreground">
              <span className="text-muted-foreground">Subtotal (excl. VAT)</span>
              <span>{formatCurrency(totals.net)}</span>
            </div>
            <div className="flex justify-between py-2 text-foreground">
              <span className="text-muted-foreground">VAT @ {quoteSettings.vatRate}%</span>
              <span>{formatCurrency(totals.vat)}</span>
            </div>
            <div className="flex justify-between py-3 border-t-4 border-foreground mt-2 text-xl font-extrabold text-foreground">
              <span>Total</span>
              <span>{formatCurrency(totals.gross)}</span>
            </div>
            {quoteSettings.depositPercent > 0 && (
              <div className="flex justify-between py-2 text-muted-foreground text-sm border-t border-border mt-2">
                <span>Deposit ({quoteSettings.depositPercent}%)</span>
                <span>{formatCurrency(totals.gross * quoteSettings.depositPercent / 100)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Terms */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Terms & Conditions</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            {companySettings.termsAndConditions.map((term, i) => (
              <li key={i}>
                • <EditableText 
                    fieldId={`term-${i}`} 
                    value={term
                      .replace('{validity}', String(quoteSettings.quoteValidityDays))
                      .replace('{deposit}', String(quoteSettings.depositPercent))
                      .replace('{vat}', String(quoteSettings.vatRate))} 
                  />
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Thank you for the opportunity to quote. We look forward to working with you.
          </p>
          {companySettings.website && (
            <p className="text-sm text-primary mt-1">{companySettings.website}</p>
          )}
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
        }
      `}</style>
    </div>
  );
}
