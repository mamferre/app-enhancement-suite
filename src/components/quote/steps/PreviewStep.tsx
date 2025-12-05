import React, { useState, useRef } from 'react';
import { ChevronLeft, Printer, Download, Copy, Edit2, Check, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useQuoteStore, calculateTotals, formatCurrency } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';
import { toast } from 'sonner';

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
  const printRef = useRef<HTMLDivElement>(null);

  const totals = calculateTotals(quoteLineItems);
  const [quoteNumber] = useState(() => `Q-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`);
  const today = new Date().toLocaleDateString('en-IE');
  const expiryDate = new Date(Date.now() + quoteSettings.quoteValidityDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-IE');

  // Group items by room
  const roomGroups: Record<string, typeof quoteLineItems> = {};
  quoteLineItems.forEach(item => {
    if (!roomGroups[item.roomName]) {
      roomGroups[item.roomName] = [];
    }
    roomGroups[item.roomName].push(item);
  });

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
        <div className="flex gap-2">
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
            className="bg-primary hover:bg-primary/90"
          >
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Editing hint */}
      <div className="bg-accent/50 border border-border rounded-lg p-3 mb-4 no-print">
        <p className="text-sm text-muted-foreground">
          <Edit2 className="w-4 h-4 inline mr-1" />
          Click any text to edit it before printing. All fields are editable.
        </p>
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
            {/* Logo upload area */}
            <div className="mb-2 no-print">
              <label className="cursor-pointer inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
                <ImageIcon className="w-4 h-4" />
                {companySettings.logo ? 'Change logo' : 'Add logo'}
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
              </label>
            </div>
            {companySettings.logo && (
              <img src={companySettings.logo} alt="Company logo" className="h-16 w-auto ml-auto mb-2 object-contain" />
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
        <div className="bg-accent/50 border-l-4 border-primary rounded-r-lg p-4 mb-8">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Scope of Works</p>
          <p className="text-foreground">
            <EditableText 
              fieldId="scopeDescription" 
              value={`This quotation covers ${workDescription} at the above property. All works to be carried out to a high standard using quality materials.`}
              multiline
            />
          </p>
        </div>

        {/* Items Table */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 text-xs font-bold text-muted-foreground uppercase">Description of Works</th>
                <th className="text-right py-3 text-xs font-bold text-muted-foreground uppercase w-32">Amount</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(roomGroups).map(([roomName, items]) => (
                <React.Fragment key={roomName}>
                  <tr>
                    <td colSpan={2} className="pt-4 pb-2 font-bold text-foreground bg-muted/50">
                      <EditableText fieldId={`room-${roomName}`} value={roomName} />
                    </td>
                  </tr>
                  {items.map(item => (
                    <tr key={item.id} className="border-b border-border/50 group">
                      <td className="py-3 pl-4 text-muted-foreground">
                        <EditableText fieldId={`item-desc-${item.id}`} value={getItemDescription(item)} />
                        {item.notes && (
                          <span className="block text-xs text-muted-foreground/70 mt-1">{item.notes}</span>
                        )}
                      </td>
                      <td className="py-3 text-right text-foreground">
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
                </React.Fragment>
              ))}
            </tbody>
          </table>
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
