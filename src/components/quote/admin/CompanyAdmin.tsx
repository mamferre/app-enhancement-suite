import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuoteStore } from '@/lib/store';

export function CompanyAdmin() {
  const { companySettings, quoteSettings, updateCompanySettings, updateQuoteSettings } = useQuoteStore();

  const handleAddTerm = () => {
    updateCompanySettings({
      termsAndConditions: [...companySettings.termsAndConditions, 'New term'],
    });
  };

  const handleUpdateTerm = (index: number, value: string) => {
    const newTerms = [...companySettings.termsAndConditions];
    newTerms[index] = value;
    updateCompanySettings({ termsAndConditions: newTerms });
  };

  const handleDeleteTerm = (index: number) => {
    const newTerms = companySettings.termsAndConditions.filter((_, i) => i !== index);
    updateCompanySettings({ termsAndConditions: newTerms });
  };

  return (
    <div className="space-y-6">
      {/* Company Details */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg">Company Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input
                value={companySettings.name}
                onChange={(e) => updateCompanySettings({ name: e.target.value })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={companySettings.email}
                onChange={(e) => updateCompanySettings({ email: e.target.value })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                value={companySettings.address}
                onChange={(e) => updateCompanySettings({ address: e.target.value })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                type="tel"
                value={companySettings.phone}
                onChange={(e) => updateCompanySettings({ phone: e.target.value })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Website</Label>
              <Input
                value={companySettings.website || ''}
                onChange={(e) => updateCompanySettings({ website: e.target.value })}
                className="border-2"
                placeholder="www.example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>VAT Number</Label>
              <Input
                value={companySettings.vatNumber || ''}
                onChange={(e) => updateCompanySettings({ vatNumber: e.target.value })}
                className="border-2"
                placeholder="IE1234567X"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quote Settings */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg">Default Quote Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>VAT Rate (%)</Label>
              <Input
                type="number"
                value={quoteSettings.vatRate}
                onChange={(e) => updateQuoteSettings({ vatRate: parseFloat(e.target.value) || 0 })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Default Markup (%)</Label>
              <Input
                type="number"
                value={quoteSettings.globalMarkup}
                onChange={(e) => updateQuoteSettings({ globalMarkup: parseFloat(e.target.value) || 0 })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Quote Validity (days)</Label>
              <Input
                type="number"
                value={quoteSettings.quoteValidityDays}
                onChange={(e) => updateQuoteSettings({ quoteValidityDays: parseInt(e.target.value) || 30 })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Deposit (%)</Label>
              <Input
                type="number"
                value={quoteSettings.depositPercent}
                onChange={(e) => updateQuoteSettings({ depositPercent: parseFloat(e.target.value) || 0 })}
                className="border-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Consumables (%)</Label>
              <Input
                type="number"
                value={quoteSettings.consumablesPercent}
                onChange={(e) => updateQuoteSettings({ consumablesPercent: parseFloat(e.target.value) || 0 })}
                className="border-2"
              />
            </div>
            <div className="space-y-2">
              <Label>Currency Symbol</Label>
              <Input
                value={quoteSettings.currency}
                onChange={(e) => updateQuoteSettings({ currency: e.target.value })}
                className="border-2"
                maxLength={3}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terms & Conditions */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Terms & Conditions</CardTitle>
          <Button onClick={handleAddTerm} size="sm" className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-1" />
            Add Term
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {companySettings.termsAndConditions.map((term, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={term}
                onChange={(e) => handleUpdateTerm(index, e.target.value)}
                className="border-2 flex-1"
                placeholder="Enter term..."
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteTerm(index)}
                className="h-10 w-10 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <p className="text-xs text-muted-foreground mt-2">
            Use {'{validity}'} for quote validity days, {'{deposit}'} for deposit %, {'{vat}'} for VAT %
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
