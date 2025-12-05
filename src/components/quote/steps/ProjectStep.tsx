import { useState } from 'react';
import { MapPin, Building, Plus, ChevronRight, ChevronLeft, FileText, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuoteStore, formatCurrency, formatDate } from '@/lib/store';
import { PROPERTY_TYPES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { Project } from '@/lib/types';

export function ProjectStep() {
  const { 
    projects, selectedClient, selectedProject, 
    addProject, selectProject, setCurrentStep, loadSavedQuote
  } = useQuoteStore();
  
  const [address, setAddress] = useState('');
  const [propertyType, setPropertyType] = useState<Project['propertyType']>('house');

  const clientProjects = projects.filter((p) => p.clientId === selectedClient?.id);

  const handleAddProject = () => {
    if (!selectedClient) {
      toast.error('Please select a client first');
      return;
    }
    if (!address.trim()) {
      toast.error('Please enter an address');
      return;
    }
    
    addProject({
      clientId: selectedClient.id,
      address: address.trim(),
      propertyType,
    });
    
    setAddress('');
    setCurrentStep(3);
    toast.success('Project created successfully!');
  };

  const handleSelectProject = (projectId: string) => {
    selectProject(projectId);
  };

  const handleLoadQuote = (quoteId: string) => {
    loadSavedQuote(quoteId);
    toast.success('Quote loaded!');
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Where is the project?</h2>
        <p className="text-muted-foreground">For {selectedClient?.name}</p>
      </div>

      {clientProjects.length > 0 && (
        <div className="mb-6">
          <Label className="text-sm font-semibold text-foreground mb-3 block">Existing Projects</Label>
          <div className="space-y-2">
            {clientProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => handleSelectProject(project.id)}
                className={cn(
                  'w-full p-4 rounded-xl border-2 text-left transition-all duration-200 hover:border-primary hover:bg-accent',
                  selectedProject?.id === project.id 
                    ? 'border-primary bg-accent' 
                    : 'border-border bg-card'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{project.address}</p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {project.propertyType} • {project.rooms.length} rooms • {project.savedQuotes?.length || 0} quotes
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

      {selectedProject && selectedProject.savedQuotes?.length > 0 && (
        <Card className="mb-6 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Saved Quotes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {selectedProject.savedQuotes.map((quote) => (
              <button
                key={quote.id}
                onClick={() => handleLoadQuote(quote.id)}
                className="w-full p-3 rounded-lg border border-border bg-card hover:border-primary hover:bg-accent transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">#{quote.id.toUpperCase().slice(0, 6)}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(quote.createdAt)} • {quote.quoteTypes?.join(' + ')}
                    </p>
                  </div>
                </div>
                <span className="font-bold text-success">
                  {formatCurrency(quote.totals?.gross || 0)}
                </span>
              </button>
            ))}
          </CardContent>
        </Card>
      )}

      <Card className="border-2 border-dashed border-border bg-secondary/30">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Create New Project
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project-address" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Project Address *
            </Label>
            <Input
              id="project-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Oak Avenue, Dublin 4"
              className="border-2 focus:border-primary"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              Property Type
            </Label>
            <Select value={propertyType} onValueChange={(v) => setPropertyType(v as Project['propertyType'])}>
              <SelectTrigger className="border-2 focus:border-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROPERTY_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleAddProject}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            size="lg"
          >
            Create Project
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      <div className="flex gap-4 mt-6">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(1)}
          className="flex-1 border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        {selectedProject && (
          <Button 
            onClick={() => setCurrentStep(3)}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Continue
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
