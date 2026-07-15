import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { LanguageStats } from '../../types';
import { getLanguageColor, formatNumber } from '../../utils/format';
import { motion } from 'framer-motion';

interface TopLanguagesChartProps {
  data: LanguageStats;
}

function TopLanguagesChart({ data }: TopLanguagesChartProps) {
  const entries = Object.entries(data)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);
  const total = entries.reduce((sum, [, v]) => sum + v, 0);

  if (entries.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle className="text-lg">Top Languages</CardTitle></CardHeader>
        <CardContent><p className="text-sm text-muted-foreground text-center py-8">No language data</p></CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Top Languages</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        {entries.map(([lang, bytes], index) => {
          const percentage = (bytes / total) * 100;
          return (
            <div key={lang} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: getLanguageColor(lang) }} />
                  <span>{lang}</span>
                </div>
                <span className="text-muted-foreground">{percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: getLanguageColor(lang) }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export { TopLanguagesChart };
