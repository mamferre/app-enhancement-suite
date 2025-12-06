import { useMemo, useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Search, RefreshCw, FileCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { validateCsiAssignments, ValidationIssue, ValidationReport } from '@/lib/csiValidation';

export function CSIValidationAdmin() {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  
  const report: ValidationReport = useMemo(() => {
    return validateCsiAssignments();
  }, [refreshKey]);
  
  const filteredIssues = useMemo(() => {
    if (!searchQuery) return report.issues;
    const query = searchQuery.toLowerCase();
    return report.issues.filter(issue => 
      issue.name.toLowerCase().includes(query) ||
      issue.id.toLowerCase().includes(query) ||
      issue.category.toLowerCase().includes(query) ||
      (issue.csiCode && issue.csiCode.toLowerCase().includes(query))
    );
  }, [report.issues, searchQuery]);
  
  const missingIssues = filteredIssues.filter(i => i.type === 'missing');
  const invalidIssues = filteredIssues.filter(i => i.type === 'invalid');
  const mismatchIssues = filteredIssues.filter(i => i.type === 'mismatch');
  
  const materialCoverage = (report.materialsWithCsi / report.totalMaterials) * 100;
  const taskCoverage = (report.tasksWithCsi / report.totalTasks) * 100;
  
  const getIssueIcon = (type: ValidationIssue['type']) => {
    switch (type) {
      case 'missing':
        return <XCircle className="w-4 h-4 text-destructive" />;
      case 'invalid':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'mismatch':
        return <AlertTriangle className="w-4 h-4 text-info" />;
    }
  };
  
  const getIssueBadge = (type: ValidationIssue['type']) => {
    switch (type) {
      case 'missing':
        return <Badge variant="destructive">Missing</Badge>;
      case 'invalid':
        return <Badge className="bg-warning text-warning-foreground">Invalid</Badge>;
      case 'mismatch':
        return <Badge variant="secondary">Review</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">CSI Code Validation</h2>
          <p className="text-muted-foreground">Verify BCIS/CSI alignment for materials and tasks</p>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setRefreshKey(k => k + 1)}
          className="gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </Button>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {report.isValid ? (
                <>
                  <CheckCircle className="w-8 h-8 text-success" />
                  <span className="text-2xl font-bold text-success">Valid</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-8 h-8 text-warning" />
                  <span className="text-2xl font-bold">{report.issues.length} Issues</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Materials Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{report.materialsWithCsi}/{report.totalMaterials}</span>
                <span className="text-sm text-muted-foreground">{materialCoverage.toFixed(0)}%</span>
              </div>
              <Progress value={materialCoverage} className="h-2" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tasks Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{report.tasksWithCsi}/{report.totalTasks}</span>
                <span className="text-sm text-muted-foreground">{taskCoverage.toFixed(0)}%</span>
              </div>
              <Progress value={taskCoverage} className="h-2" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Issue Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <XCircle className="w-4 h-4 text-destructive" />
                <span>{missingIssues.length}</span>
              </div>
              <div className="flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-warning" />
                <span>{invalidIssues.length}</span>
              </div>
              <div className="flex items-center gap-1">
                <FileCheck className="w-4 h-4 text-info" />
                <span>{mismatchIssues.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Issues Table */}
      {report.issues.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <CardTitle>Validation Issues</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search issues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">
                  All ({filteredIssues.length})
                </TabsTrigger>
                <TabsTrigger value="missing" className="text-destructive">
                  Missing ({missingIssues.length})
                </TabsTrigger>
                <TabsTrigger value="invalid" className="text-warning">
                  Invalid ({invalidIssues.length})
                </TabsTrigger>
                <TabsTrigger value="mismatch">
                  Review ({mismatchIssues.length})
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="all">
                <IssuesList issues={filteredIssues} getIssueIcon={getIssueIcon} getIssueBadge={getIssueBadge} />
              </TabsContent>
              <TabsContent value="missing">
                <IssuesList issues={missingIssues} getIssueIcon={getIssueIcon} getIssueBadge={getIssueBadge} />
              </TabsContent>
              <TabsContent value="invalid">
                <IssuesList issues={invalidIssues} getIssueIcon={getIssueIcon} getIssueBadge={getIssueBadge} />
              </TabsContent>
              <TabsContent value="mismatch">
                <IssuesList issues={mismatchIssues} getIssueIcon={getIssueIcon} getIssueBadge={getIssueBadge} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
      
      {/* Success State */}
      {report.isValid && (
        <Card className="border-success/50 bg-success/5">
          <CardContent className="flex items-center justify-center gap-4 py-12">
            <CheckCircle className="w-12 h-12 text-success" />
            <div>
              <h3 className="text-xl font-bold text-success">All Validations Passed</h3>
              <p className="text-muted-foreground">
                {report.totalMaterials} materials and {report.totalTasks} tasks have valid CSI codes
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

interface IssuesListProps {
  issues: ValidationIssue[];
  getIssueIcon: (type: ValidationIssue['type']) => React.ReactNode;
  getIssueBadge: (type: ValidationIssue['type']) => React.ReactNode;
}

function IssuesList({ issues, getIssueIcon, getIssueBadge }: IssuesListProps) {
  if (issues.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No issues found
      </div>
    );
  }
  
  return (
    <ScrollArea className="h-[400px] mt-4">
      <div className="space-y-2">
        {issues.map((issue, idx) => (
          <div 
            key={`${issue.id}-${idx}`}
            className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="mt-0.5">{getIssueIcon(issue.type)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium truncate">{issue.name}</span>
                {getIssueBadge(issue.type)}
                <Badge variant="outline" className="text-xs">
                  {issue.entity}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                <span className="font-mono text-xs bg-muted px-1 py-0.5 rounded">{issue.id}</span>
                <span className="mx-2">•</span>
                <span>Category: {issue.category}</span>
                {issue.csiCode && (
                  <>
                    <span className="mx-2">•</span>
                    <span>CSI: {issue.csiCode}</span>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-1">{issue.message}</p>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
