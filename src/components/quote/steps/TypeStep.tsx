import { Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuoteStore } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function TypeStep() {
  const { selectedQuoteTypes, toggleQuoteType, setCurrentStep, setAnswers } = useQuoteStore();

  const handleContinue = () => {
    if (selectedQuoteTypes.length === 0) {
      toast.error('Please select at least one work type');
      return;
    }
    setAnswers({});
    setCurrentStep(5);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">What type of work?</h2>
        <p className="text-muted-foreground">Select one or more scopes of work</p>
      </div>

      {/* Quote Types Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {QUOTE_TYPES.map((type) => {
          const isSelected = selectedQuoteTypes.includes(type.id);
          
          return (
            <button
              key={type.id}
              onClick={() => toggleQuoteType(type.id)}
              className={cn(
                'relative p-5 rounded-xl border-2 text-left transition-all duration-200 hover:border-primary group',
                isSelected 
                  ? 'border-primary bg-accent shadow-md' 
                  : 'border-border bg-card hover:bg-accent/50'
              )}
            >
              {/* Check indicator */}
              <div className={cn(
                'absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                isSelected 
                  ? 'bg-primary border-primary' 
                  : 'border-muted-foreground/30 group-hover:border-primary/50'
              )}>
                {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
              </div>
              
              {/* Icon */}
              <div className="text-4xl mb-3">{type.icon}</div>
              
              {/* Content */}
              <h3 className="font-bold text-foreground text-lg mb-1">{type.label}</h3>
              <p className="text-sm text-muted-foreground">{type.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Summary */}
      {selectedQuoteTypes.length > 0 && (
        <div className="p-4 bg-accent rounded-xl mb-6">
          <p className="text-sm font-medium text-accent-foreground">
            Selected: {selectedQuoteTypes.map(id => 
              QUOTE_TYPES.find(t => t.id === id)?.label
            ).join(', ')}
          </p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-4">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(3)}
          className="flex-1 border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleContinue}
          disabled={selectedQuoteTypes.length === 0}
          className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
