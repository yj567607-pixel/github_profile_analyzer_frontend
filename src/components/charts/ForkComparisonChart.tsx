import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { GitHubRepo } from '../../types';
import { formatNumber } from '../../utils/format';

interface ForkComparisonChartProps {
  repositories: GitHubRepo[];
}

function ForkComparisonChart({ repositories }: ForkComparisonChartProps) {
  const chartData = repositories
    .sort((a, b) => b.forks_count - a.forks_count)
    .slice(0, 10)
    .map((r) => ({ name: r.name.length > 12 ? r.name.slice(0, 12) + '...' : r.name, stars: r.stargazers_count, forks: r.forks_count }));

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Stars vs Forks Comparison</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--popover))' }} formatter={(value: number) => formatNumber(value)} />
            <Legend />
            <Bar dataKey="stars" fill="#f59e0b" radius={[4, 4, 0, 0]} animationDuration={1000} />
            <Bar dataKey="forks" fill="#6366f1" radius={[4, 4, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export { ForkComparisonChart };
