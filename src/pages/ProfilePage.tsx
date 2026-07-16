import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ProfileCard } from '../components/profile/ProfileCard';
import { RepositoryList } from '../components/profile/RepositoryList';
import { LanguageDistributionChart } from '../components/charts/LanguageDistributionChart';
import { StarsBarChart } from '../components/charts/StarsBarChart';
import { ForkComparisonChart } from '../components/charts/ForkComparisonChart';
import { RepositoryTimeline } from '../components/charts/RepositoryTimeline';
import { TopLanguagesChart } from '../components/charts/TopLanguagesChart';
import { ContributionSummary } from '../components/charts/ContributionSummary';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorScreen } from '../components/common/ErrorScreen';
import { Skeleton } from '../components/common/Skeleton';
import { githubService } from '../services/github.service';
import { favoritesService } from '../services/favorites.service';
import { searchService } from '../services/search.service';

function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const queryClient = useQueryClient();

  const { data: profile, isLoading: profileLoading, error: profileError, refetch: refetchProfile } = useQuery({
    queryKey: ['profile', username],
    queryFn: () => githubService.getProfile(username!),
    enabled: !!username,
  });

  useEffect(() => {
    if (profile && username) {
      searchService.saveSearch(username, true).catch(() => {});
      queryClient.invalidateQueries({ queryKey: ['search-history'] });
    }
  }, [profile, username]);

  const { data: repositories = [], isLoading: reposLoading } = useQuery({
    queryKey: ['repositories', username],
    queryFn: () => githubService.getRepositories(username!),
    enabled: !!username,
  });

  const { data: languages = {} } = useQuery({
    queryKey: ['languages', username],
    queryFn: () => githubService.getLanguages(username!),
    enabled: !!username,
  });

  const { data: isFavorited = false } = useQuery({
    queryKey: ['favorite-check', username],
    queryFn: () => favoritesService.checkFavorite(username!),
    enabled: !!username,
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorited) {
        await favoritesService.removeFavorite(username!);
      } else {
        await favoritesService.addFavorite({
          githubUsername: profile!.login,
          githubAvatarUrl: profile!.avatar_url,
        });
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['favorite-check', username] }),
  });

  if (profileLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-64 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96 lg:col-span-2" />
        </div>
      </div>
    );
  }

  if (profileError || !profile) {
    return <ErrorScreen title="Profile not found" message={`Could not find GitHub user "${username}". Please check the username and try again.`} onRetry={() => refetchProfile()} />;
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ProfileCard profile={profile} isFavorited={isFavorited} onToggleFavorite={() => toggleFavoriteMutation.mutate()} />
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LanguageDistributionChart data={languages} />
        <TopLanguagesChart data={languages} />
        <StarsBarChart repositories={repositories} />
        <ForkComparisonChart repositories={repositories} />
        <RepositoryTimeline repositories={repositories} />
        <ContributionSummary repositories={repositories} />
      </div>

      {/* Repositories */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Repositories ({repositories.length})</h2>
        {reposLoading ? (
          <LoadingSpinner size="lg" className="py-12" />
        ) : (
          <RepositoryList repositories={repositories} />
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
