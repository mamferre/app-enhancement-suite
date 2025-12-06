import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { LineItem, QuoteSettings } from '@/lib/types';
import { formatCurrency } from '@/lib/store';

interface CostBreakdownChartProps {
  lineItems: LineItem[];
  quoteSettings: QuoteSettings;
}

export function CostBreakdownChart({ lineItems, quoteSettings }: CostBreakdownChartProps) {
  const breakdown = useMemo(() => {
    const totalLabour = lineItems.reduce((sum, item) => sum + item.labourCost, 0);
    const totalMaterials = lineItems.reduce((sum, item) => sum + item.materialCost, 0);
    const subtotal = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
    
    // Calculate markup as the difference between subtotal and (labour + materials)
    const costBase = totalLabour + totalMaterials;
    const markup = subtotal - costBase;
    
    const total = totalLabour + totalMaterials + markup;
    
    return {
      labour: totalLabour,
      materials: totalMaterials,
      markup: markup > 0 ? markup : 0,
      total,
      labourPercent: total > 0 ? (totalLabour / total * 100).toFixed(1) : '0',
      materialsPercent: total > 0 ? (totalMaterials / total * 100).toFixed(1) : '0',
      markupPercent: total > 0 && markup > 0 ? (markup / total * 100).toFixed(1) : '0',
    };
  }, [lineItems]);

  const chartData = [
    { name: 'Labour', value: breakdown.labour, color: 'hsl(var(--chart-1))' },
    { name: 'Materials', value: breakdown.materials, color: 'hsl(var(--chart-2))' },
    { name: 'Markup', value: breakdown.markup, color: 'hsl(var(--chart-3))' },
  ].filter(item => item.value > 0);

  if (chartData.length === 0) {
    return null;
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-foreground">{data.name}</p>
          <p className="text-muted-foreground">{formatCurrency(data.value)}</p>
        </div>
      );
    }
    return null;
  };

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    if (percent < 0.05) return null; // Don't show label for slices less than 5%
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-xs font-semibold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-muted/30 border border-border rounded-lg p-4">
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Cost Breakdown</p>
      
      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Pie Chart */}
        <div className="w-full md:w-1/2 h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend with values */}
        <div className="w-full md:w-1/2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-1))' }} />
              <span className="text-sm text-foreground">Labour</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-foreground">{formatCurrency(breakdown.labour)}</span>
              <span className="text-xs text-muted-foreground ml-2">({breakdown.labourPercent}%)</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-2))' }} />
              <span className="text-sm text-foreground">Materials</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-foreground">{formatCurrency(breakdown.materials)}</span>
              <span className="text-xs text-muted-foreground ml-2">({breakdown.materialsPercent}%)</span>
            </div>
          </div>
          
          {breakdown.markup > 0 && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-3))' }} />
                <span className="text-sm text-foreground">Markup</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-foreground">{formatCurrency(breakdown.markup)}</span>
                <span className="text-xs text-muted-foreground ml-2">({breakdown.markupPercent}%)</span>
              </div>
            </div>
          )}
          
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">Net Total</span>
              <span className="text-sm font-bold text-foreground">{formatCurrency(breakdown.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
