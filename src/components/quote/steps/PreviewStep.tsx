import { ChevronLeft, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuoteStore, calculateTotals, formatCurrency } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';

export function PreviewStep() {
  const { 
    selectedClient, selectedProject, quoteLineItems, 
    selectedQuoteTypes, quoteSettings, companySettings,
    setCurrentStep 
  } = useQuoteStore();

  const totals = calculateTotals(quoteLineItems);
  const quoteNumber = Math.random().toString(36).substr(2, 6).toUpperCase();
  const today = new Date().toLocaleDateString('en-IE');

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
  };

  const workDescription = selectedQuoteTypes
    .map(t => scopeDescriptions[t] || t)
    .join(', ');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in">
      {/* Actions - Hidden on print */}
      <div className="flex justify-between items-center mb-6 no-print">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(6)}
          className="border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Review
        </Button>
        <Button 
          onClick={handlePrint}
          className="bg-primary hover:bg-primary/90"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print / Save PDF
        </Button>
      </div>

      {/* Quote Document */}
      <div className="bg-card rounded-xl p-6 md:p-10 shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-start pb-6 border-b-4 border-foreground mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">QUOTATION</h1>
            <p className="text-muted-foreground mt-1">Quote #{quoteNumber}</p>
            <p className="text-muted-foreground">Date: {today}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-lg text-foreground">{companySettings.name}</p>
            <p className="text-muted-foreground text-sm">{companySettings.address}</p>
            <p className="text-muted-foreground text-sm">{companySettings.email}</p>
            {companySettings.phone && (
              <p className="text-muted-foreground text-sm">{companySettings.phone}</p>
            )}
          </div>
        </div>

        {/* Parties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Prepared For</p>
            <p className="font-semibold text-foreground text-lg">{selectedClient?.name}</p>
            {selectedClient?.email && (
              <p className="text-muted-foreground">{selectedClient.email}</p>
            )}
            {selectedClient?.phone && (
              <p className="text-muted-foreground">{selectedClient.phone}</p>
            )}
          </div>
          <div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Project Address</p>
            <p className="font-semibold text-foreground text-lg">{selectedProject?.address}</p>
            <p className="text-muted-foreground capitalize">{selectedProject?.propertyType}</p>
          </div>
        </div>

        {/* Scope Description */}
        <div className="bg-accent/50 border-l-4 border-primary rounded-r-lg p-4 mb-8">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Scope of Works</p>
          <p className="text-foreground">
            This quotation covers {workDescription} at the above property. 
            All works to be carried out to a high standard using quality materials.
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
                      {roomName}
                    </td>
                  </tr>
                  {items.map(item => (
                    <tr key={item.id} className="border-b border-border/50">
                      <td className="py-3 pl-4 text-muted-foreground">{getItemDescription(item)}</td>
                      <td className="py-3 text-right text-foreground">{formatCurrency(item.total)}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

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
          </div>
        </div>

        {/* Terms */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Terms & Conditions</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            {companySettings.termsAndConditions.map((term, i) => (
              <li key={i}>• {term.replace('{validity}', String(quoteSettings.quoteValidityDays)).replace('{deposit}', String(quoteSettings.depositPercent)).replace('{vat}', String(quoteSettings.vatRate))}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
