import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, Link as LinkIcon, Twitter, Mail, Calendar, Users, GitBranch, ExternalLink, Heart, Copy, Check } from 'lucide-react';
import { Card, CardContent } from '../common/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../common/Avatar';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { MagneticButton } from '../common/MagneticButton';
import { ThreeDCard } from '../common/ThreeDCard';
import { GitHubProfile } from '../../types';
import { formatDate, copyToClipboard, formatNumber } from '../../utils/format';
import { toast } from 'sonner';

interface ProfileCardProps {
  profile: GitHubProfile;
  isFavorited?: boolean;
  onToggleFavorite?: () => void;
}

function ProfileCard({ profile, isFavorited = false, onToggleFavorite }: ProfileCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyUsername = () => {
    copyToClipboard(profile.login);
    setCopied(true);
    toast.success('Username copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <ThreeDCard className="overflow-visible" spotlightColor="rgba(59, 130, 246, 0.1)">
        {/* Banner */}
        <div className="h-36 relative overflow-hidden rounded-t-2xl">
          <div className="absolute inset-0 animated-gradient-bg" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          {/* Decorative elements */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-4 right-8 h-16 w-16 rounded-full bg-white/10 blur-lg"
          />
        </div>

        <CardContent className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="flex items-end justify-between -mt-14 mb-4">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
              <Avatar className="h-24 w-24 border-4 border-background shadow-2xl">
                <AvatarImage src={profile.avatar_url} alt={profile.login} />
                <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {profile.login.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="flex items-center gap-2 pb-1">
              <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl" onClick={handleCopyUsername}>
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
              {onToggleFavorite && (
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button variant={isFavorited ? 'default' : 'outline'} size="icon" className="h-9 w-9 rounded-xl" onClick={onToggleFavorite}>
                    <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
                  </Button>
                </motion.div>
              )}
              <MagneticButton variant="outline" className="h-9 w-9 rounded-xl px-0" glow={false} onClick={() => window.open(profile.html_url, '_blank')}>
                <ExternalLink className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{profile.name || profile.login}</h2>
              <p className="text-muted-foreground flex items-center gap-2 mt-0.5">
                <span className="font-mono text-sm">@{profile.login}</span>
                {profile.hireable && <Badge variant="success" className="text-xs">Hireable</Badge>}
              </p>
            </div>

            {profile.bio && (
              <p className="text-sm text-muted-foreground leading-relaxed">{profile.bio}</p>
            )}

            {/* Stats */}
            <div className="flex gap-6 py-3">
              {[
                { label: 'Repos', value: profile.public_repos },
                { label: 'Followers', value: profile.followers },
                { label: 'Following', value: profile.following },
              ].map(({ label, value }) => (
                <motion.div key={label} whileHover={{ y: -2 }} className="text-center cursor-default">
                  <p className="text-xl font-bold">{formatNumber(value)}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Details */}
            <div className="space-y-2.5 text-sm text-muted-foreground">
              {profile.company && (
                <div className="flex items-center gap-2.5"><Building2 className="h-4 w-4 text-muted-foreground/70" /> {profile.company}</div>
              )}
              {profile.location && (
                <div className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-muted-foreground/70" /> {profile.location}</div>
              )}
              {profile.blog && (
                <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-foreground transition-colors">
                  <LinkIcon className="h-4 w-4 text-muted-foreground/70" /> {profile.blog}
                </a>
              )}
              {profile.twitter_username && (
                <a href={`https://twitter.com/${profile.twitter_username}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-foreground transition-colors">
                  <Twitter className="h-4 w-4 text-muted-foreground/70" /> @{profile.twitter_username}
                </a>
              )}
              {profile.email && (
                <div className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-muted-foreground/70" /> {profile.email}</div>
              )}
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-muted-foreground/70" /> Joined {formatDate(profile.created_at)}
              </div>
            </div>
          </div>
        </CardContent>
      </ThreeDCard>
    </motion.div>
  );
}

export { ProfileCard };
