import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search as SearchIcon, Clock, ArrowRight, User } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useDebounce } from '../hooks';
import { searchService } from '../services/search.service';
import { toast } from 'sonner';

function SearchPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: searches = [] } = useQuery({
    queryKey: ['search-history'],
    queryFn: searchService.getHistory,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const username = query.trim();
    if (!username) {
      toast.error('Please enter a username');
      return;
    }
    searchService.saveSearch(username, true).catch(() => {});
    queryClient.invalidateQueries({ queryKey: ['search-history'] });
    navigate(`/profile/${username}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h1 className="text-4xl font-bold mb-3">
          Search <span className="gradient-text">GitHub Profiles</span>
        </h1>
        <p className="text-muted-foreground">Enter a GitHub username to view their profile and analytics</p>
      </motion.div>

      <motion.form onSubmit={handleSearch} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter GitHub username (e.g. torvalds, google, octocat)..."
          className="pl-12 pr-32 h-14 text-lg rounded-2xl border-2 focus:border-primary"
        />
        <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl h-11" size="lg">
          Search
        </Button>
      </motion.form>

      {/* Quick search suggestions */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground">Try these popular profiles</h3>
        <div className="flex flex-wrap gap-2">
          {['torvalds', 'google', 'octocat', 'gvanrossum', 'fabpot', 'tj'].map((name) => (
              <button
              key={name}
              onClick={() => { searchService.saveSearch(name, true).catch(() => {}); queryClient.invalidateQueries({ queryKey: ['search-history'] }); navigate(`/profile/${name}`); }}
              className="flex items-center gap-2 rounded-full border border-border/50 px-4 py-2 text-sm hover:bg-accent hover:border-primary/30 transition-all duration-200 group"
            >
              <User className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-mono">{name}</span>
              <ArrowRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </motion.div>

      {/* Recent searches */}
      {searches.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Clock className="h-4 w-4" /> Recent Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {searches.slice(0, 8).map((search) => (
              <button
                key={search.id}
                onClick={() => navigate(`/profile/${search.username}`)}
                className="flex items-center gap-2 rounded-full border border-border/50 px-4 py-2 text-sm hover:bg-accent transition-all duration-200 group"
              >
                <span className="font-mono">{search.username}</span>
                {search.success ? (
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                )}
                <ArrowRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default SearchPage;
