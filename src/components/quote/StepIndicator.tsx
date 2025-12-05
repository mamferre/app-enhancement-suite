import { Check } from 'lucide-react';
import { STEPS } from '@/lib/constants';
import { useQuoteStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function StepIndicator() {
  const { currentStep, setCurrentStep } = useQuoteStore();

  return (
    <div className="flex justify-center gap-1 md:gap-2 flex-wrap mb-6 md:mb-8">
      {STEPS.map((step, index) => {
        const isActive = step.num === currentStep;
        const isComplete = step.num < currentStep;
        const isClickable = step.num < currentStep;

        return (
          <div key={step.num} className="flex items-center">
            <button
              onClick={() => isClickable && setCurrentStep(step.num)}
              disabled={!isClickable}
              className={cn(
                'flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-200',
                isActive && 'bg-primary text-primary-foreground shadow-glow',
                isComplete && 'bg-accent text-accent-foreground border-2 border-success cursor-pointer hover:bg-accent/80',
                !isActive && !isComplete && 'bg-muted text-muted-foreground cursor-not-allowed'
              )}
            >
              <span className={cn(
                'w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold',
                isActive && 'bg-primary-foreground/20',
                isComplete && 'bg-success text-success-foreground',
                !isActive && !isComplete && 'bg-border'
              )}>
                {isComplete ? <Check className="w-3 h-3" /> : step.num}
              </span>
              <span className="hidden sm:inline">{step.label}</span>
            </button>
            
            {index < STEPS.length - 1 && (
              <div className="w-3 md:w-6 h-0.5 bg-border mx-1 hidden sm:block" />
            )}
          </div>
        );
      })}
    </div>
  );
}
