import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { GitHubRepo } from '../../types';
import { formatNumber } from '../../utils/format';

interface StarsBarChartProps {
  repositories: GitHubRepo[];
}

function StarsBarChart({ repositories }: StarsBarChartProps) {
  const chartData = repositories
    .filter((r) => r.stargazers_count > 0)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10)
    .map((r) => ({ name: r.name.length > 15 ? r.name.slice(0, 15) + '...' : r.name, stars: r.stargazers_count }));

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle className="text-lg">Top Repositories by Stars</CardTitle></CardHeader>
        <CardContent><p className="text-sm text-muted-foreground text-center py-8">No starred repositories</p></CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Top Repositories by Stars</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={120} />
            <Tooltip formatter={(value: number) => formatNumber(value)} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--popover))' }} />
            <Bar dataKey="stars" fill="#f59e0b" radius={[0, 4, 4, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export { StarsBarChart };
