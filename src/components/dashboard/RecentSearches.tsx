import React from 'react';
import { motion } from 'framer-motion';
import { Clock, GitBranch, Trash2, ArrowRight, Search } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { formatRelativeTime } from '../../utils/format';
import { SearchHistoryItem } from '../../types';

interface RecentSearchesProps {
  searches: SearchHistoryItem[];
  onSelect: (username: string) => void;
  onDelete?: (id: string) => void;
  onClearAll?: () => void;
}

function RecentSearches({ searches, onSelect, onDelete, onClearAll }: RecentSearchesProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="rounded-lg bg-primary/10 p-1.5">
            <Search className="h-4 w-4 text-primary" />
          </div>
          Recent Searches
        </CardTitle>
        {searches.length > 0 && onClearAll && (
          <Button variant="ghost" size="sm" onClick={onClearAll} className="text-muted-foreground hover:text-destructive">
            Clear All
          </Button>
        )}
      </CardHeader>
      <CardContent className="pt-4">
        {searches.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted/50 p-4 mb-3">
              <Clock className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No recent searches</p>
          </div>
        ) : (
          <div className="space-y-2">
            {searches.slice(0, 6).map((search, index) => (
              <motion.div
                key={search.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ x: 4, backgroundColor: 'hsl(var(--accent) / 0.5)' }}
                className="flex items-center justify-between rounded-xl border border-border/50 p-3.5 cursor-pointer group transition-colors"
                onClick={() => onSelect(search.username)}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-muted/80 p-2">
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold font-mono">{search.username}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(search.searchedAt)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {search.success ? (
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
                  )}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {onDelete && (
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={(e) => { e.stopPropagation(); onDelete(search.id); }}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export { RecentSearches };
