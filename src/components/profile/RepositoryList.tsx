import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown, Filter } from 'lucide-react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { RepositoryCard } from './RepositoryCard';
import { EmptyState } from '../common/EmptyState';
import { GitHubRepo } from '../../types';
import { useDebounce } from '../../hooks';

interface RepositoryListProps {
  repositories: GitHubRepo[];
}

type SortKey = 'name' | 'stars' | 'forks' | 'updated' | 'issues';

function RepositoryList({ repositories }: RepositoryListProps) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('updated');
  const [sortAsc, setSortAsc] = useState(false);
  const [langFilter, setLangFilter] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  const languages = useMemo(() => {
    const langs = new Set(repositories.map((r) => r.language).filter(Boolean));
    return Array.from(langs);
  }, [repositories]);

  const filtered = useMemo(() => {
    let result = repositories;
    if (debouncedSearch) result = result.filter((r) => r.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || r.description?.toLowerCase().includes(debouncedSearch.toLowerCase()));
    if (langFilter) result = result.filter((r) => r.language === langFilter);
    result = [...result].sort((a, b) => {
      const mult = sortAsc ? 1 : -1;
      switch (sortKey) {
        case 'name': return mult * a.name.localeCompare(b.name);
        case 'stars': return mult * (a.stargazers_count - b.stargazers_count);
        case 'forks': return mult * (a.forks_count - b.forks_count);
        case 'issues': return mult * (a.open_issues_count - b.open_issues_count);
        case 'updated': return mult * (new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime());
        default: return 0;
      }
    });
    return result;
  }, [repositories, debouncedSearch, sortKey, sortAsc, langFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search repositories..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => { setSortAsc(!sortAsc); }}>
            <ArrowUpDown className="h-4 w-4 mr-1" />
            {sortKey}
          </Button>
          {languages.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              <Button variant={langFilter === null ? 'default' : 'outline'} size="sm" onClick={() => setLangFilter(null)}>All</Button>
              {languages.slice(0, 5).map((lang) => (
                <Button key={lang} variant={langFilter === lang ? 'default' : 'outline'} size="sm" onClick={() => setLangFilter(lang === langFilter ? null : lang)}>
                  {lang}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState type="search" title="No repositories found" description="Try adjusting your search or filters" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((repo, index) => (
            <RepositoryCard key={repo.id} repo={repo} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export { RepositoryList };
