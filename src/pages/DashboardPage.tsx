import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, Activity, Users, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { StatsCard } from '../components/dashboard/StatsCard';
import { RecentSearches } from '../components/dashboard/RecentSearches';
import { QuickActions } from '../components/dashboard/QuickActions';
import { FavoriteProfiles } from '../components/dashboard/FavoriteProfiles';
import { searchService } from '../services/search.service';
import { favoritesService } from '../services/favorites.service';

function DashboardPage() {
  const navigate = useNavigate();

  const { data: searches = [] } = useQuery({
    queryKey: ['search-history'],
    queryFn: searchService.getHistory,
  });

  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: favoritesService.getFavorites,
  });

  const successCount = searches.filter(s => s.success).length;
  const successRate = searches.length > 0 ? Math.round((successCount / searches.length) * 100) : 0;

  return (
    <div className="space-y-8 relative">
      {/* Background mesh gradient */}
      <div className="fixed inset-0 gradient-mesh pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles className="h-8 w-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Welcome back! Here's your GitHub analysis overview.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Searches" value={searches.length} icon={Search} color="text-blue-500" gradient="from-blue-500/20 to-blue-600/5" delay={0} />
        <StatsCard title="Favorites" value={favorites.length} icon={Star} color="text-amber-500" gradient="from-amber-500/20 to-amber-600/5" delay={0.1} />
        <StatsCard title="Profiles Analyzed" value={successCount} icon={Users} color="text-purple-500" gradient="from-purple-500/20 to-purple-600/5" delay={0.2} />
        <StatsCard title="Success Rate" value={successRate} icon={Activity} color="text-emerald-500" gradient="from-emerald-500/20 to-emerald-600/5" delay={0.3} suffix="%" />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <RecentSearches
            searches={searches}
            onSelect={(username) => navigate(`/profile/${username}`)}
          />
        </motion.div>
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <QuickActions />
          <FavoriteProfiles
            favorites={favorites}
            onSelect={(username) => navigate(`/profile/${username}`)}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default DashboardPage;
