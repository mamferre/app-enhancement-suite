import { Package, Users, ClipboardList, Building2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuoteStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { MaterialsAdmin } from './MaterialsAdmin';
import { RolesAdmin } from './RolesAdmin';
import { TasksAdmin } from './TasksAdmin';
import { CompanyAdmin } from './CompanyAdmin';
import { CSIValidationAdmin } from './CSIValidationAdmin';

export function AdminPanel() {
  const { currentAdminTab, setCurrentAdminTab } = useQuoteStore();

  const tabs = [
    { id: 'materials' as const, label: 'Materials', icon: Package },
    { id: 'roles' as const, label: 'Labour Roles', icon: Users },
    { id: 'tasks' as const, label: 'Tasks', icon: ClipboardList },
    { id: 'company' as const, label: 'Company', icon: Building2 },
    { id: 'validation' as const, label: 'CSI Validation', icon: ShieldCheck },
  ];

  return (
    <div className="animate-fade-in">
      {/* Tabs */}
      <div className="flex gap-2 mb-6 pb-4 border-b-2 border-border flex-wrap">
        {tabs.map(tab => (
          <Button
            key={tab.id}
            variant={currentAdminTab === tab.id ? 'default' : 'ghost'}
            onClick={() => setCurrentAdminTab(tab.id)}
            className={cn(
              'font-semibold',
              currentAdminTab === tab.id 
                ? 'bg-foreground text-background' 
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      {currentAdminTab === 'materials' && <MaterialsAdmin />}
      {currentAdminTab === 'roles' && <RolesAdmin />}
      {currentAdminTab === 'tasks' && <TasksAdmin />}
      {currentAdminTab === 'company' && <CompanyAdmin />}
      {currentAdminTab === 'validation' && <CSIValidationAdmin />}
    </div>
  );
}
