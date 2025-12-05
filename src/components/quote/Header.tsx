import { Save, RotateCcw, FileText, Settings, LayoutDashboard, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuoteStore } from '@/lib/store';
import { toast } from 'sonner';

export function Header() {
  const { currentView, setCurrentView, resetAllData, resetQuoteState, saveQuote, selectedClient, selectedProject, quoteLineItems } = useQuoteStore();

  const handleSave = () => {
    if (currentView === 'estimator') {
      if (!selectedClient || !selectedProject) {
        toast.error('Please select a client and project first');
        return;
      }
      if (quoteLineItems.length === 0) {
        toast.error('No items to save');
        return;
      }
      const quoteId = saveQuote();
      if (quoteId) {
        toast.success('Quote saved successfully!');
      }
    } else {
      toast.success('Settings saved!');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset current quote? This will clear all selections.')) {
      resetQuoteState();
      toast.success('Quote reset.');
    }
  };

  const handleFullReset = () => {
    if (window.confirm('Reset ALL data? This will delete all clients, projects, and quotes.')) {
      resetAllData();
      toast.success('All data reset.');
    }
  };

  return (
    <header className="bg-sidebar-background text-sidebar-foreground px-4 py-3 md:px-6 md:py-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-11 md:h-11 bg-primary rounded-xl flex items-center justify-center font-bold text-lg text-primary-foreground shadow-glow">
            Q
          </div>
        <div>
            <h1 className="text-lg md:text-xl font-bold text-foreground">QuoteBuilder Pro</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Professional Construction Estimator</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {currentView === 'estimator' && (
            <>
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
            </>
          )}

          {/* Navigation */}
          <div className="flex gap-1 ml-2 bg-sidebar-accent/50 rounded-lg p-1">
            <Button
              variant={currentView === 'dashboard' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView('dashboard')}
              className={currentView === 'dashboard' 
                ? 'bg-primary text-foreground' 
                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
              }
            >
              <LayoutDashboard className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Dashboard</span>
            </Button>
            <Button
              variant={currentView === 'analytics' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView('analytics')}
              className={currentView === 'analytics' 
                ? 'bg-primary text-foreground' 
                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
              }
            >
              <BarChart3 className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Analytics</span>
            </Button>
            <Button
              variant={currentView === 'estimator' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView('estimator')}
              className={currentView === 'estimator' 
                ? 'bg-primary text-foreground' 
                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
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
                ? 'bg-primary text-foreground' 
                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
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
