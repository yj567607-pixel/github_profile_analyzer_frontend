import React from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, Trash2, Heart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../common/Avatar';
import { Button } from '../common/Button';
import { Favorite } from '../../types';
import { formatRelativeTime } from '../../utils/format';

interface FavoriteProfilesProps {
  favorites: Favorite[];
  onSelect: (username: string) => void;
  onRemove?: (id: string) => void;
}

function FavoriteProfiles({ favorites, onSelect, onRemove }: FavoriteProfilesProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="rounded-lg bg-amber-500/10 p-1.5">
            <Heart className="h-4 w-4 text-amber-500" />
          </div>
          Favorites
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted/50 p-4 mb-3">
              <Star className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No favorites yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {favorites.slice(0, 5).map((fav, index) => (
              <motion.div
                key={fav.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ x: 4 }}
                className="flex items-center justify-between rounded-xl border border-border/50 p-3.5 group cursor-pointer hover:bg-accent/30 transition-colors"
                onClick={() => onSelect(fav.githubUsername)}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 ring-2 ring-background shadow-md">
                    <AvatarImage src={fav.githubAvatarUrl} alt={fav.githubUsername} />
                    <AvatarFallback className="text-xs font-bold">{fav.githubUsername.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{fav.githubUsername}</p>
                    <p className="text-xs text-muted-foreground">{formatRelativeTime(fav.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); window.open(`https://github.com/${fav.githubUsername}`, '_blank'); }}>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                  {onRemove && (
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); onRemove(fav.id); }}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export { FavoriteProfiles };
