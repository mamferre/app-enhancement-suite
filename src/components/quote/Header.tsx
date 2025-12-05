import { Save, RotateCcw, FileText, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuoteStore } from '@/lib/store';
import { toast } from 'sonner';

export function Header() {
  const { currentView, setCurrentView, resetAllData, resetQuoteState } = useQuoteStore();

  const handleSave = () => {
    toast.success('Data saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL data? This will delete all clients, projects, and quotes.')) {
      resetAllData();
      toast.success('All data reset.');
    }
  };

  return (
    <header className="bg-gradient-dark text-primary-foreground px-4 py-3 md:px-6 md:py-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-11 md:h-11 bg-gradient-primary rounded-xl flex items-center justify-center font-bold text-lg shadow-glow">
            Q
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold">QuoteBuilder Pro</h1>
            <p className="text-xs text-muted-foreground/70 hidden sm:block">Construction Quote Generator</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleSave}
            className="text-success-foreground bg-success/90 hover:bg-success"
          >
            <Save className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleReset}
            className="text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Reset</span>
          </Button>

          {/* Navigation */}
          <div className="flex gap-1 ml-2">
            <Button
              variant={currentView === 'estimator' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView('estimator')}
              className={currentView === 'estimator' 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
              }
            >
              <FileText className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">New Quote</span>
            </Button>
            <Button
              variant={currentView === 'admin' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView('admin')}
              className={currentView === 'admin' 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
              }
            >
              <Settings className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Admin</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
