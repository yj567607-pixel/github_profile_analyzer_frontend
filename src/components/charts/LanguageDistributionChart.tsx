import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { LanguageStats } from '../../types';
import { CHART_COLORS } from '../../constants';
import { getLanguageColor } from '../../utils/format';
import { formatNumber } from '../../utils/format';

interface LanguageDistributionChartProps {
  data: LanguageStats;
}

function LanguageDistributionChart({ data }: LanguageDistributionChartProps) {
  const chartData = Object.entries(data)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle className="text-lg">Language Distribution</CardTitle></CardHeader>
        <CardContent><p className="text-sm text-muted-foreground text-center py-8">No language data available</p></CardContent>
      </Card>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-popover p-3 shadow-xl">
          <p className="text-sm font-medium">{payload[0].name}</p>
          <p className="text-xs text-muted-foreground">{formatNumber(payload[0].value)} bytes</p>
          <p className="text-xs text-muted-foreground">{((payload[0].value / chartData.reduce((s, d) => s + d.value, 0)) * 100).toFixed(1)}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Language Distribution</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value" animationDuration={1000}>
              {chartData.map((entry, index) => (
                <Cell key={entry.name} fill={getLanguageColor(entry.name)} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend formatter={(value) => <span className="text-xs">{value}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export { LanguageDistributionChart };
