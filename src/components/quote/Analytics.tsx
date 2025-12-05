import React, { useMemo } from 'react';
import { 
  TrendingUp, DollarSign, Target, PieChart as PieChartIcon, 
  BarChart3, Calendar, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, Area, AreaChart
} from 'recharts';
import { useQuoteStore, formatCurrency } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';

const CHART_COLORS = [
  'hsl(38, 92%, 50%)',   // primary amber
  'hsl(160, 84%, 39%)',  // success green
  'hsl(217, 91%, 60%)',  // blue
  'hsl(280, 68%, 60%)',  // purple
  'hsl(0, 84%, 60%)',    // destructive red
  'hsl(190, 90%, 50%)',  // cyan
  'hsl(45, 93%, 47%)',   // yellow
  'hsl(340, 82%, 52%)',  // pink
];

export function Analytics() {
  const { clients, projects } = useQuoteStore();

  // Calculate all analytics data
  const analytics = useMemo(() => {
    const allQuotes = projects.flatMap(p => 
      (p.savedQuotes || []).map(q => ({ 
        ...q, 
        project: p, 
        client: clients.find(c => c.id === p.clientId)
      }))
    );

    // Monthly revenue data (last 6 months)
    const monthlyData: Record<string, { month: string; quoted: number; accepted: number; rejected: number }> = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      monthlyData[key] = { month: label, quoted: 0, accepted: 0, rejected: 0 };
    }

    allQuotes.forEach(q => {
      const monthKey = q.createdAt.slice(0, 7);
      if (monthlyData[monthKey]) {
        monthlyData[monthKey].quoted += q.totals?.gross || 0;
        if (q.status === 'accepted') monthlyData[monthKey].accepted += q.totals?.gross || 0;
        if (q.status === 'rejected') monthlyData[monthKey].rejected += q.totals?.gross || 0;
      }
    });

    // Quote status distribution
    const statusCounts = { draft: 0, sent: 0, accepted: 0, rejected: 0 };
    allQuotes.forEach(q => {
      if (statusCounts[q.status as keyof typeof statusCounts] !== undefined) {
        statusCounts[q.status as keyof typeof statusCounts]++;
      }
    });

    // Quote types distribution
    const typeDistribution: Record<string, number> = {};
    allQuotes.forEach(q => {
      (q.quoteTypes || []).forEach(t => {
        typeDistribution[t] = (typeDistribution[t] || 0) + 1;
      });
    });

    // Profit margins by quote type
    const profitByType: Record<string, { revenue: number; cost: number; margin: number; count: number }> = {};
    allQuotes.forEach(q => {
      (q.quoteTypes || []).forEach(t => {
        if (!profitByType[t]) {
          profitByType[t] = { revenue: 0, cost: 0, margin: 0, count: 0 };
        }
        const revenue = q.totals?.net || 0;
        const cost = (q.totals?.labour || 0) + (q.totals?.materials || 0);
        profitByType[t].revenue += revenue;
        profitByType[t].cost += cost;
        profitByType[t].count++;
      });
    });
    
    // Calculate margins
    Object.keys(profitByType).forEach(k => {
      const data = profitByType[k];
      data.margin = data.revenue > 0 ? ((data.revenue - data.cost) / data.revenue) * 100 : 0;
    });

    // Overall stats
    const totalQuoted = allQuotes.reduce((s, q) => s + (q.totals?.gross || 0), 0);
    const acceptedQuotes = allQuotes.filter(q => q.status === 'accepted');
    const totalAccepted = acceptedQuotes.reduce((s, q) => s + (q.totals?.gross || 0), 0);
    const avgQuoteValue = allQuotes.length > 0 ? totalQuoted / allQuotes.length : 0;
    const conversionRate = allQuotes.length > 0 ? (acceptedQuotes.length / allQuotes.length) * 100 : 0;
    
    // Avg profit margin across all quotes
    const totalNet = allQuotes.reduce((s, q) => s + (q.totals?.net || 0), 0);
    const totalCost = allQuotes.reduce((s, q) => s + (q.totals?.labour || 0) + (q.totals?.materials || 0), 0);
    const avgProfitMargin = totalNet > 0 ? ((totalNet - totalCost) / totalNet) * 100 : 0;

    return {
      allQuotes,
      monthlyData: Object.values(monthlyData),
      statusCounts,
      typeDistribution,
      profitByType,
      totalQuoted,
      totalAccepted,
      avgQuoteValue,
      conversionRate,
      avgProfitMargin,
    };
  }, [clients, projects]);

  const statusData = [
    { name: 'Draft', value: analytics.statusCounts.draft, color: 'hsl(215, 16%, 47%)' },
    { name: 'Sent', value: analytics.statusCounts.sent, color: 'hsl(217, 91%, 60%)' },
    { name: 'Accepted', value: analytics.statusCounts.accepted, color: 'hsl(160, 84%, 39%)' },
    { name: 'Rejected', value: analytics.statusCounts.rejected, color: 'hsl(0, 84%, 60%)' },
  ].filter(d => d.value > 0);

  const typeData = Object.entries(analytics.typeDistribution)
    .map(([id, count], i) => ({
      name: QUOTE_TYPES.find(t => t.id === id)?.label || id,
      value: count,
      fill: CHART_COLORS[i % CHART_COLORS.length],
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  const profitData = Object.entries(analytics.profitByType)
    .map(([id, data]) => ({
      name: QUOTE_TYPES.find(t => t.id === id)?.label || id,
      margin: Math.round(data.margin),
      revenue: data.revenue,
    }))
    .sort((a, b) => b.margin - a.margin)
    .slice(0, 6);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-popover border border-border p-3 rounded-lg shadow-lg">
        <p className="font-medium text-foreground mb-1">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.name.includes('margin') ? `${entry.value}%` : formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Quoted</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(analytics.totalQuoted)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">{analytics.allQuotes.length} quotes</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Won</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(analytics.totalAccepted)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">
                    {analytics.statusCounts.accepted} accepted
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversion Rate</p>
                <p className="text-2xl font-bold text-foreground">{analytics.conversionRate.toFixed(1)}%</p>
                <div className="flex items-center gap-1 mt-1">
                  {analytics.conversionRate >= 50 ? (
                    <ArrowUpRight className="w-3 h-3 text-success" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-destructive" />
                  )}
                  <span className="text-xs text-muted-foreground">
                    target: 50%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Profit Margin</p>
                <p className="text-2xl font-bold text-foreground">{analytics.avgProfitMargin.toFixed(1)}%</p>
                <div className="flex items-center gap-1 mt-1">
                  {analytics.avgProfitMargin >= 20 ? (
                    <ArrowUpRight className="w-3 h-3 text-success" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-destructive" />
                  )}
                  <span className="text-xs text-muted-foreground">
                    target: 20%+
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Over Time */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Revenue Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.monthlyData}>
                  <defs>
                    <linearGradient id="colorQuoted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorAccepted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                  <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} tickFormatter={(v) => `€${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="quoted" 
                    name="Quoted" 
                    stroke="hsl(38, 92%, 50%)" 
                    fillOpacity={1} 
                    fill="url(#colorQuoted)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="accepted" 
                    name="Accepted" 
                    stroke="hsl(160, 84%, 39%)" 
                    fillOpacity={1} 
                    fill="url(#colorAccepted)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quote Status Distribution */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-primary" />
              Quote Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              {statusData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  No quote data yet
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quote Types Distribution */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Popular Quote Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              {typeData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={typeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                    <XAxis type="number" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                    <YAxis dataKey="name" type="category" width={100} stroke="hsl(215, 16%, 47%)" fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="value" name="Quotes" radius={[0, 4, 4, 0]}>
                      {typeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  No quote data yet
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Profit Margins by Type */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Profit Margins by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              {profitData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={profitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                    <XAxis dataKey="name" stroke="hsl(215, 16%, 47%)" fontSize={10} angle={-20} textAnchor="end" height={60} />
                    <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} tickFormatter={(v) => `${v}%`} />
                    <Tooltip 
                      formatter={(value: number, name: string) => [
                        name === 'margin' ? `${value}%` : formatCurrency(value),
                        name === 'margin' ? 'Profit Margin' : 'Revenue'
                      ]}
                    />
                    <Bar dataKey="margin" name="Profit margin" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  No quote data yet
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Avg Quote Value Card */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-foreground">{formatCurrency(analytics.avgQuoteValue)}</p>
              <p className="text-sm text-muted-foreground">Avg Quote Value</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-foreground">{clients.length}</p>
              <p className="text-sm text-muted-foreground">Total Clients</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-foreground">{projects.length}</p>
              <p className="text-sm text-muted-foreground">Total Projects</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-foreground">{analytics.allQuotes.length}</p>
              <p className="text-sm text-muted-foreground">Total Quotes</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
