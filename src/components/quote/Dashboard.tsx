import React, { useState } from 'react';
import { 
  FileText, Users, FolderOpen, TrendingUp, Clock, CheckCircle, 
  XCircle, AlertCircle, ChevronRight, Search, Filter, Copy, Trash2, Eye
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { useQuoteStore, formatCurrency, formatDate } from '@/lib/store';
import { QUOTE_STATUSES } from '@/lib/constants';
import { toast } from 'sonner';

export function Dashboard() {
  const { 
    clients, projects, setCurrentView, setCurrentStep,
    selectClient, selectProject, loadSavedQuote, deleteSavedQuote,
    setQuoteTypes, setAnswers, setLineItems
  } = useQuoteStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'value'>('date');

  // Calculate stats
  const allQuotes = projects.flatMap(p => 
    (p.savedQuotes || []).map(q => ({ 
      ...q, 
      project: p, 
      client: clients.find(c => c.id === p.clientId),
      projectName: p.name || p.address
    }))
  );

  const totalQuoteValue = allQuotes.reduce((sum, q) => sum + (q.totals?.gross || 0), 0);
  const acceptedQuotes = allQuotes.filter(q => q.status === 'accepted');
  const acceptedValue = acceptedQuotes.reduce((sum, q) => sum + (q.totals?.gross || 0), 0);
  const pendingQuotes = allQuotes.filter(q => q.status === 'sent' || q.status === 'draft');

  // Filter and sort quotes
  const filteredQuotes = allQuotes
    .filter(q => {
      if (statusFilter !== 'all' && q.status !== statusFilter) return false;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        return (
          q.client?.name?.toLowerCase().includes(term) ||
          q.projectName?.toLowerCase().includes(term) ||
          q.project?.address?.toLowerCase().includes(term) ||
          q.id?.toLowerCase().includes(term)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'value') return (b.totals?.gross || 0) - (a.totals?.gross || 0);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleViewQuote = (quote: typeof allQuotes[0]) => {
    if (quote.client) selectClient(quote.client.id);
    selectProject(quote.project.id);
    loadSavedQuote(quote.id);
    setCurrentStep(7);
    setCurrentView('estimator');
  };

  const handleDuplicateQuote = (quote: typeof allQuotes[0]) => {
    if (quote.client) selectClient(quote.client.id);
    selectProject(quote.project.id);
    setQuoteTypes(quote.quoteTypes || []);
    setAnswers(quote.quoteAnswers || {});
    setLineItems(quote.quoteLineItems || []);
    setCurrentStep(6);
    setCurrentView('estimator');
    toast.success('Quote duplicated - modify and save as new');
  };

  const handleDeleteQuote = (projectId: string, quoteId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      deleteSavedQuote(quoteId);
      toast.success('Quote deleted');
    }
  };

  const handleNewQuote = () => {
    setCurrentStep(1);
    setCurrentView('estimator');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = QUOTE_STATUSES.find(s => s.value === status);
    const colorClass = statusConfig?.color || 'bg-muted-foreground';
    return (
      <Badge variant="secondary" className={`${colorClass} text-white border-0`}>
        {statusConfig?.label || status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Quotes</p>
                <p className="text-3xl font-bold text-foreground">{allQuotes.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatCurrency(totalQuoteValue)} total value
                </p>
              </div>
              <FileText className="w-10 h-10 text-primary/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Accepted</p>
                <p className="text-3xl font-bold text-foreground">{acceptedQuotes.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatCurrency(acceptedValue)} won
                </p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-amber-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold text-foreground">{pendingQuotes.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Awaiting response
                </p>
              </div>
              <Clock className="w-10 h-10 text-amber-500/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clients</p>
                <p className="text-3xl font-bold text-foreground">{clients.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {projects.length} projects
                </p>
              </div>
              <Users className="w-10 h-10 text-blue-500/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={handleNewQuote} className="bg-primary hover:bg-primary/90">
          <FileText className="w-4 h-4 mr-2" />
          New Quote
        </Button>
        <Button variant="outline" onClick={() => setCurrentView('admin')}>
          <FolderOpen className="w-4 h-4 mr-2" />
          Manage Settings
        </Button>
      </div>

      {/* Recent Quotes */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-xl">Recent Quotes</CardTitle>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search quotes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-48"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {QUOTE_STATUSES.map(s => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as 'date' | 'value')}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="value">Value</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredQuotes.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No quotes found</p>
              <Button variant="link" onClick={handleNewQuote}>Create your first quote</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredQuotes.slice(0, 10).map((quote) => (
                <div 
                  key={quote.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <p className="font-semibold text-foreground truncate">
                        {quote.client?.name || 'Unknown Client'}
                      </p>
                      {getStatusBadge(quote.status)}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {quote.project?.address || quote.projectName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDate(quote.createdAt)} • {quote.quoteTypes?.length || 0} scope(s)
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-foreground">{formatCurrency(quote.totals?.gross || 0)}</p>
                      <p className="text-xs text-muted-foreground">inc. VAT</p>
                    </div>
                    <div className="flex gap-1">
                      <Button 
                        size="icon" 
                        variant="ghost"
                        onClick={() => handleViewQuote(quote)}
                        title="View quote"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost"
                        onClick={() => handleDuplicateQuote(quote)}
                        title="Duplicate quote"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="icon" variant="ghost" title="Delete quote">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Quote?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete this quote. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleDeleteQuote(quote.project.id, quote.id)}
                              className="bg-destructive hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Client History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Client History</CardTitle>
        </CardHeader>
        <CardContent>
          {clients.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p>No clients yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clients.slice(0, 6).map((client) => {
                const clientProjects = projects.filter(p => p.clientId === client.id);
                const clientQuotes = clientProjects.flatMap(p => p.savedQuotes || []);
                const clientTotal = clientQuotes.reduce((sum, q) => sum + (q.totals?.gross || 0), 0);

                return (
                  <div 
                    key={client.id}
                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => {
                      selectClient(client.id);
                      setCurrentStep(2);
                      setCurrentView('estimator');
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{client.name}</p>
                        <p className="text-sm text-muted-foreground">{client.email}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="mt-3 pt-3 border-t border-border flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {clientProjects.length} project{clientProjects.length !== 1 ? 's' : ''}
                      </span>
                      <span className="text-muted-foreground">
                        {clientQuotes.length} quote{clientQuotes.length !== 1 ? 's' : ''}
                      </span>
                      <span className="font-medium text-foreground">
                        {formatCurrency(clientTotal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
