import { Header } from '@/components/quote/Header';
import { StepIndicator } from '@/components/quote/StepIndicator';
import { AdminPanel } from '@/components/quote/admin/AdminPanel';
import { Dashboard } from '@/components/quote/Dashboard';
import { Analytics } from '@/components/quote/Analytics';
import { ClientStep } from '@/components/quote/steps/ClientStep';
import { ProjectStep } from '@/components/quote/steps/ProjectStep';
import { RoomsStep } from '@/components/quote/steps/RoomsStep';
import { TypeStep } from '@/components/quote/steps/TypeStep';
import { DetailsStep } from '@/components/quote/steps/DetailsStep';
import { ReviewStep } from '@/components/quote/steps/ReviewStep';
import { PreviewStep } from '@/components/quote/steps/PreviewStep';
import { useQuoteStore } from '@/lib/store';
import { Card, CardContent } from '@/components/ui/card';

const Index = () => {
  const { currentView, currentStep } = useQuoteStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <ClientStep />;
      case 2: return <ProjectStep />;
      case 3: return <RoomsStep />;
      case 4: return <TypeStep />;
      case 5: return <DetailsStep />;
      case 6: return <ReviewStep />;
      case 7: return <PreviewStep />;
      default: return <ClientStep />;
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'admin':
        return (
          <Card className="shadow-xl border-border bg-card">
            <CardContent className="p-4 md:p-8">
              <AdminPanel />
            </CardContent>
          </Card>
        );
      case 'estimator':
      default:
        return (
          <Card className="shadow-xl border-border bg-card">
            <CardContent className="p-4 md:p-8">
              <StepIndicator />
              {renderStep()}
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-6 md:py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
