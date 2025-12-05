import { useState } from 'react';
import { User, Mail, Phone, Plus, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuoteStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function ClientStep() {
  const { clients, selectedClient, addClient, selectClient, setCurrentStep } = useQuoteStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleAddClient = () => {
    if (!name.trim()) {
      toast.error('Please enter a client name');
      return;
    }
    
    addClient({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
    
    setName('');
    setEmail('');
    setPhone('');
    setCurrentStep(2);
    toast.success('Client added successfully!');
  };

  const handleSelectClient = (clientId: string) => {
    selectClient(clientId);
    setCurrentStep(2);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Who is this quote for?</h2>
        <p className="text-muted-foreground">Select an existing client or add a new one</p>
      </div>

      {/* Existing Clients */}
      {clients.length > 0 && (
        <div className="mb-6">
          <Label className="text-sm font-semibold text-foreground mb-3 block">Existing Clients</Label>
          <div className="space-y-2">
            {clients.map((client) => (
              <button
                key={client.id}
                onClick={() => handleSelectClient(client.id)}
                className={cn(
                  'w-full p-4 rounded-xl border-2 text-left transition-all duration-200 hover:border-primary hover:bg-accent',
                  selectedClient?.id === client.id 
                    ? 'border-primary bg-accent' 
                    : 'border-border bg-card'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{client.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {client.email || 'No email'} {client.phone && `• ${client.phone}`}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add New Client */}
      <Card className="border-2 border-dashed border-border bg-secondary/30">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add New Client
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client-name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Name *
              </Label>
              <Input
                id="client-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Smith"
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client-email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                id="client-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client-phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </Label>
              <Input
                id="client-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="086 123 4567"
                className="border-2 focus:border-primary"
              />
            </div>
          </div>
          
          <Button 
            onClick={handleAddClient}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            size="lg"
          >
            Add Client & Continue
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
