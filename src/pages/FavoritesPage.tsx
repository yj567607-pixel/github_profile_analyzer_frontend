import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Trash2, ExternalLink, GitBranch } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from '../components/common/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { favoritesService } from '../services/favorites.service';
import { Favorite } from '../types';
import { formatRelativeTime } from '../utils/format';
import { toast } from 'sonner';

function FavoritesPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: favoritesService.getFavorites,
  });

  const removeMutation = useMutation({
    mutationFn: favoritesService.removeFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      toast.success('Removed from favorites');
    },
  });

  if (isLoading) return <LoadingSpinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Star className="h-8 w-8 text-amber-500" />
          Favorite Profiles
        </h1>
        <p className="text-muted-foreground mt-1">Your saved GitHub profiles for quick access</p>
      </motion.div>

      {favorites.length === 0 ? (
        <EmptyState
          type="data"
          title="No favorites yet"
          description="Search for GitHub profiles and add them to your favorites for quick access."
          action={{ label: 'Search Profiles', onClick: () => navigate('/search') }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((fav: Favorite, index: number) => (
            <motion.div
              key={fav.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-5">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={fav.githubAvatarUrl} alt={fav.githubUsername} />
                      <AvatarFallback>{fav.githubUsername.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{fav.githubUsername}</h3>
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(fav.createdAt)}</p>
                      {fav.note && <p className="text-xs text-muted-foreground mt-1 truncate">{fav.note}</p>}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/profile/${fav.githubUsername}`)}>
                      <GitBranch className="h-4 w-4 mr-1" /> View Profile
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => window.open(`https://github.com/${fav.githubUsername}`, '_blank')}>
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeMutation.mutate(fav.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
