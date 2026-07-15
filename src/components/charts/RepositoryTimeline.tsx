import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { GitHubRepo } from '../../types';
import { format } from 'date-fns';

interface RepositoryTimelineProps {
  repositories: GitHubRepo[];
}

function RepositoryTimeline({ repositories }: RepositoryTimelineProps) {
  const chartData = useMemo(() => {
    const sorted = [...repositories].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
    let cumulative = 0;
    return sorted.map((r) => ({
      date: format(new Date(r.created_at), 'MMM yyyy'),
      count: ++cumulative,
      name: r.name,
    }));
  }, [repositories]);

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Repository Creation Timeline</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--popover))' }} />
            <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} animationDuration={1000} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export { RepositoryTimeline };
