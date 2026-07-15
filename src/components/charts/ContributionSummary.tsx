import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { GitHubRepo } from '../../types';
import { Star, GitFork, AlertCircle, BookOpen } from 'lucide-react';

interface ContributionSummaryProps {
  repositories: GitHubRepo[];
}

function ContributionSummary({ repositories }: ContributionSummaryProps) {
  const totalStars = repositories.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repositories.reduce((sum, r) => sum + r.forks_count, 0);
  const totalIssues = repositories.reduce((sum, r) => sum + r.open_issues_count, 0);
  const totalSize = repositories.reduce((sum, r) => sum + r.size, 0);

  const stats = [
    { icon: Star, label: 'Total Stars', value: totalStars, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: GitFork, label: 'Total Forks', value: totalForks, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { icon: AlertCircle, label: 'Open Issues', value: totalIssues, color: 'text-red-500', bg: 'bg-red-500/10' },
    { icon: BookOpen, label: 'Total Size (KB)', value: totalSize, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  ];

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Contribution Summary</CardTitle></CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="flex items-center gap-3 rounded-lg border p-3">
              <div className={`rounded-lg p-2 ${bg}`}><Icon className={`h-4 w-4 ${color}`} /></div>
              <div>
                <AnimatedCounter value={value} className="text-xl font-bold" />
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export { ContributionSummary };
