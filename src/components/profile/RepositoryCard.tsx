import React from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, AlertCircle, ExternalLink, Clock } from 'lucide-react';
import { Card, CardContent } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { GitHubRepo } from '../../types';
import { formatNumber, formatRelativeTime, getLanguageColor, truncateText } from '../../utils/format';

interface RepositoryCardProps {
  repo: GitHubRepo;
  index?: number;
}

function RepositoryCard({ repo, index = 0 }: RepositoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <Card className="h-full hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-5 flex flex-col h-full">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <GitFork className="h-4 w-4 text-muted-foreground shrink-0" />
              <h3 className="font-semibold text-sm truncate">{repo.name}</h3>
              {repo.private && <Badge variant="secondary" className="text-xs">Private</Badge>}
            </div>
          </div>

          {repo.description && (
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2 flex-grow">
              {truncateText(repo.description, 120)}
            </p>
          )}

          <div className="mt-auto space-y-3">
            {/* Language & Topics */}
            <div className="flex items-center gap-2 flex-wrap">
              {repo.language && (
                <div className="flex items-center gap-1 text-xs">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: getLanguageColor(repo.language) }} />
                  {repo.language}
                </div>
              )}
              {repo.topics?.slice(0, 3).map((topic) => (
                <Badge key={topic} variant="secondary" className="text-xs">{topic}</Badge>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-amber-500" />
                {formatNumber(repo.stargazers_count)}
              </div>
              <div className="flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" />
                {formatNumber(repo.forks_count)}
              </div>
              <div className="flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5" />
                {repo.open_issues_count}
              </div>
              <div className="flex items-center gap-1 ml-auto">
                <Clock className="h-3 w-3" />
                {formatRelativeTime(repo.updated_at)}
              </div>
            </div>

            {/* License & Action */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              {repo.license ? (
                <span className="text-xs text-muted-foreground">{repo.license.spdx_id}</span>
              ) : (
                <span />
              )}
              <Button variant="ghost" size="sm" onClick={() => window.open(repo.html_url, '_blank')}>
                <ExternalLink className="h-3 w-3 mr-1" />
                Open
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export { RepositoryCard };
