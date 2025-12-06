import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  Client, Project, Room, Material, Role, Task, 
  QuoteSettings, CompanySettings, QuoteTypeId, QuoteAnswer, LineItem, QuoteTotals, SavedQuote
} from './types';
import { 
  STORAGE_KEY, DEFAULT_MATERIALS, DEFAULT_ROLES, DEFAULT_TASKS,
  DEFAULT_QUOTE_SETTINGS, DEFAULT_COMPANY_SETTINGS 
} from './constants';

const generateId = () => Math.random().toString(36).substr(2, 9);

interface QuoteStore {
  // Data
  materials: Material[];
  roles: Role[];
  tasks: Task[];
  clients: Client[];
  projects: Project[];
  quoteSettings: QuoteSettings;
  companySettings: CompanySettings;

  // UI State
  currentStep: number;
  currentView: 'estimator' | 'admin' | 'dashboard' | 'analytics';
  currentAdminTab: 'materials' | 'roles' | 'tasks' | 'company' | 'validation';
  
  // Quote State
  selectedClient: Client | null;
  selectedProject: Project | null;
  projectRooms: Room[];
  selectedQuoteTypes: QuoteTypeId[];
  quoteAnswers: Record<string, QuoteAnswer>;
  quoteLineItems: LineItem[];

  // Actions
  setCurrentStep: (step: number) => void;
  setCurrentView: (view: 'estimator' | 'admin' | 'dashboard' | 'analytics') => void;
  setCurrentAdminTab: (tab: 'materials' | 'roles' | 'tasks' | 'company' | 'validation') => void;
  
  // Client actions
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => Client;
  selectClient: (clientId: string) => void;
  updateClient: (id: string, updates: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  
  // Project actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'rooms' | 'savedQuotes'>) => Project;
  selectProject: (projectId: string) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Room actions
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, updates: Partial<Room>) => void;
  removeRoom: (id: string) => void;
  saveRooms: () => void;
  
  // Quote type actions
  toggleQuoteType: (typeId: QuoteTypeId) => void;
  setQuoteTypes: (types: QuoteTypeId[]) => void;
  
  // Quote answer actions
  updateAnswer: (key: string, field: string, value: unknown) => void;
  setAnswers: (answers: Record<string, QuoteAnswer>) => void;
  
  // Line item actions
  setLineItems: (items: LineItem[]) => void;
  addLineItem: (item: LineItem) => void;
  removeLineItem: (id: string) => void;
  updateLineItem: (id: string, updates: Partial<LineItem>) => void;
  
  // Quote actions
  saveQuote: () => string;
  loadSavedQuote: (quoteId: string) => void;
  deleteSavedQuote: (quoteId: string) => void;
  
  // Admin actions
  addMaterial: (material: Omit<Material, 'id'>) => void;
  updateMaterial: (id: string, field: keyof Material, value: unknown) => void;
  deleteMaterial: (id: string) => void;
  
  addRole: (role: Omit<Role, 'id'>) => void;
  updateRole: (id: string, field: keyof Role, value: unknown) => void;
  deleteRole: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, field: keyof Task, value: unknown) => void;
  deleteTask: (id: string) => void;
  
  updateQuoteSettings: (settings: Partial<QuoteSettings>) => void;
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;
  
  // Reset
  resetQuoteState: () => void;
  resetAllData: () => void;
}

export const useQuoteStore = create<QuoteStore>()(
  persist(
    (set, get) => ({
      // Initial data
      materials: DEFAULT_MATERIALS,
      roles: DEFAULT_ROLES,
      tasks: DEFAULT_TASKS,
      clients: [],
      projects: [],
      quoteSettings: DEFAULT_QUOTE_SETTINGS,
      companySettings: DEFAULT_COMPANY_SETTINGS,

      // Initial UI state
      currentStep: 1,
      currentView: 'estimator',
      currentAdminTab: 'materials',
      
      // Initial quote state
      selectedClient: null,
      selectedProject: null,
      projectRooms: [],
      selectedQuoteTypes: [],
      quoteAnswers: {},
      quoteLineItems: [],

      // UI Actions
      setCurrentStep: (step) => set({ currentStep: step }),
      setCurrentView: (view) => set({ currentView: view }),
      setCurrentAdminTab: (tab) => set({ currentAdminTab: tab }),

      // Client actions
      addClient: (clientData) => {
        const client: Client = {
          ...clientData,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ 
          clients: [...state.clients, client],
          selectedClient: client,
          selectedProject: null,
          projectRooms: [],
        }));
        return client;
      },

      selectClient: (clientId) => {
        const client = get().clients.find((c) => c.id === clientId) || null;
        set({ 
          selectedClient: client, 
          selectedProject: null,
          projectRooms: [],
        });
      },

      updateClient: (id, updates) => {
        set((state) => ({
          clients: state.clients.map((c) => c.id === id ? { ...c, ...updates } : c),
          selectedClient: state.selectedClient?.id === id 
            ? { ...state.selectedClient, ...updates } 
            : state.selectedClient,
        }));
      },

      deleteClient: (id) => {
        set((state) => ({
          clients: state.clients.filter((c) => c.id !== id),
          projects: state.projects.filter((p) => p.clientId !== id),
          selectedClient: state.selectedClient?.id === id ? null : state.selectedClient,
          selectedProject: state.selectedProject?.clientId === id ? null : state.selectedProject,
        }));
      },

      // Project actions
      addProject: (projectData) => {
        const project: Project = {
          ...projectData,
          id: generateId(),
          rooms: [],
          savedQuotes: [],
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ 
          projects: [...state.projects, project],
          selectedProject: project,
          projectRooms: [],
        }));
        return project;
      },

      selectProject: (projectId) => {
        const project = get().projects.find((p) => p.id === projectId) || null;
        set({ 
          selectedProject: project,
          projectRooms: project?.rooms || [],
        });
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) => p.id === id ? { ...p, ...updates } : p),
          selectedProject: state.selectedProject?.id === id 
            ? { ...state.selectedProject, ...updates } 
            : state.selectedProject,
        }));
      },

      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          selectedProject: state.selectedProject?.id === id ? null : state.selectedProject,
        }));
      },

      // Room actions
      addRoom: (roomData) => {
        const room: Room = { ...roomData, id: generateId() };
        set((state) => ({ projectRooms: [...state.projectRooms, room] }));
      },

      updateRoom: (id, updates) => {
        set((state) => ({
          projectRooms: state.projectRooms.map((r) => r.id === id ? { ...r, ...updates } : r),
        }));
      },

      removeRoom: (id) => {
        set((state) => ({
          projectRooms: state.projectRooms.filter((r) => r.id !== id),
        }));
      },

      saveRooms: () => {
        const { selectedProject, projectRooms, projects } = get();
        if (!selectedProject) return;
        
        const updatedProject = { ...selectedProject, rooms: projectRooms };
        set({
          projects: projects.map((p) => p.id === selectedProject.id ? updatedProject : p),
          selectedProject: updatedProject,
        });
      },

      // Quote type actions
      toggleQuoteType: (typeId) => {
        set((state) => {
          const types = state.selectedQuoteTypes.includes(typeId)
            ? state.selectedQuoteTypes.filter((t) => t !== typeId)
            : [...state.selectedQuoteTypes, typeId];
          return { selectedQuoteTypes: types };
        });
      },

      setQuoteTypes: (types) => set({ selectedQuoteTypes: types }),

  // Quote answer actions
  updateAnswer: (key, field, value) => {
    set((state) => ({
      quoteAnswers: {
        ...state.quoteAnswers,
        [key]: {
          ...state.quoteAnswers[key],
          [field]: value,
        } as QuoteAnswer,
      },
    }));
  },

      setAnswers: (answers) => set({ quoteAnswers: answers }),

      // Line item actions
      setLineItems: (items) => set({ quoteLineItems: items }),

      addLineItem: (item) => {
        set((state) => ({ quoteLineItems: [...state.quoteLineItems, item] }));
      },

      removeLineItem: (id) => {
        set((state) => ({
          quoteLineItems: state.quoteLineItems.filter((i) => i.id !== id),
        }));
      },

      updateLineItem: (id, updates) => {
        set((state) => ({
          quoteLineItems: state.quoteLineItems.map((i) => 
            i.id === id ? { ...i, ...updates } : i
          ),
        }));
      },

      // Quote save/load actions
      saveQuote: () => {
        const { selectedProject, selectedQuoteTypes, quoteAnswers, quoteLineItems, projects } = get();
        if (!selectedProject) return '';

        const totals = calculateTotals(quoteLineItems);
        const savedQuote: SavedQuote = {
          id: generateId(),
          createdAt: new Date().toISOString(),
          quoteTypes: [...selectedQuoteTypes],
          quoteAnswers: JSON.parse(JSON.stringify(quoteAnswers)),
          quoteLineItems: JSON.parse(JSON.stringify(quoteLineItems)),
          totals,
          status: 'draft',
        };

        const updatedProject = {
          ...selectedProject,
          savedQuotes: [...(selectedProject.savedQuotes || []), savedQuote],
        };

        set({
          projects: projects.map((p) => p.id === selectedProject.id ? updatedProject : p),
          selectedProject: updatedProject,
        });

        return savedQuote.id;
      },

      loadSavedQuote: (quoteId) => {
        const { selectedProject } = get();
        const quote = selectedProject?.savedQuotes?.find((q) => q.id === quoteId);
        if (!quote) return;

        set({
          selectedQuoteTypes: quote.quoteTypes || [],
          quoteAnswers: quote.quoteAnswers || {},
          quoteLineItems: quote.quoteLineItems || [],
          projectRooms: selectedProject?.rooms || [],
          currentStep: 6,
        });
      },

      deleteSavedQuote: (quoteId) => {
        const { selectedProject, projects } = get();
        if (!selectedProject) return;

        const updatedProject = {
          ...selectedProject,
          savedQuotes: selectedProject.savedQuotes.filter((q) => q.id !== quoteId),
        };

        set({
          projects: projects.map((p) => p.id === selectedProject.id ? updatedProject : p),
          selectedProject: updatedProject,
        });
      },

      // Admin actions
      addMaterial: (material) => {
        set((state) => ({
          materials: [...state.materials, { ...material, id: generateId() }],
        }));
      },

      updateMaterial: (id, field, value) => {
        set((state) => ({
          materials: state.materials.map((m) => 
            m.id === id ? { ...m, [field]: value } : m
          ),
        }));
      },

      deleteMaterial: (id) => {
        set((state) => ({
          materials: state.materials.filter((m) => m.id !== id),
        }));
      },

      addRole: (role) => {
        set((state) => ({
          roles: [...state.roles, { ...role, id: generateId() }],
        }));
      },

      updateRole: (id, field, value) => {
        set((state) => ({
          roles: state.roles.map((r) => r.id === id ? { ...r, [field]: value } : r),
        }));
      },

      deleteRole: (id) => {
        set((state) => ({
          roles: state.roles.filter((r) => r.id !== id),
        }));
      },

      addTask: (task) => {
        set((state) => ({
          tasks: [...state.tasks, { ...task, id: generateId() }],
        }));
      },

      updateTask: (id, field, value) => {
        set((state) => ({
          tasks: state.tasks.map((t) => t.id === id ? { ...t, [field]: value } : t),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
      },

      updateQuoteSettings: (settings) => {
        set((state) => ({
          quoteSettings: { ...state.quoteSettings, ...settings },
        }));
      },

      updateCompanySettings: (settings) => {
        set((state) => ({
          companySettings: { ...state.companySettings, ...settings },
        }));
      },

      // Reset actions
      resetQuoteState: () => {
        set({
          selectedClient: null,
          selectedProject: null,
          projectRooms: [],
          selectedQuoteTypes: [],
          quoteAnswers: {},
          quoteLineItems: [],
          currentStep: 1,
        });
      },

      resetAllData: () => {
        set({
          materials: DEFAULT_MATERIALS,
          roles: DEFAULT_ROLES,
          tasks: DEFAULT_TASKS,
          clients: [],
          projects: [],
          quoteSettings: DEFAULT_QUOTE_SETTINGS,
          companySettings: DEFAULT_COMPANY_SETTINGS,
          currentStep: 1,
          currentView: 'estimator',
          currentAdminTab: 'materials',
          selectedClient: null,
          selectedProject: null,
          projectRooms: [],
          selectedQuoteTypes: [],
          quoteAnswers: {},
          quoteLineItems: [],
        });
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({
        materials: state.materials,
        roles: state.roles,
        tasks: state.tasks,
        clients: state.clients,
        projects: state.projects,
        quoteSettings: state.quoteSettings,
        companySettings: state.companySettings,
      }),
    }
  )
);

// Helper functions
export const calculateTotals = (items: LineItem[]): QuoteTotals => ({
  hours: items.reduce((s, i) => s + i.labourHours, 0),
  labour: items.reduce((s, i) => s + i.labourCost, 0),
  materials: items.reduce((s, i) => s + i.materialCost, 0),
  net: items.reduce((s, i) => s + i.subtotal, 0),
  vat: items.reduce((s, i) => s + i.vat, 0),
  gross: items.reduce((s, i) => s + i.total, 0),
});

export const calcArea = (l: number, w: number) => (l || 0) * (w || 0);
export const calcPerimeter = (l: number, w: number) => 2 * ((l || 0) + (w || 0));
export const calcWallArea = (perimeter: number, height: number) => perimeter * (height || 2.4);
export const formatCurrency = (amount: number, currency = '€') => 
  `${currency}${(amount || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
export const formatDate = (d: string) => 
  new Date(d).toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' });
