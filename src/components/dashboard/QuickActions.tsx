import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, BarChart3, Download, Zap } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';

const actions = [
  { icon: Search, label: 'Search Profile', description: 'Find any GitHub user', path: '/search', color: 'text-blue-500', bg: 'from-blue-500/20 to-blue-600/5', glow: 'shadow-blue-500/20' },
  { icon: Star, label: 'Favorites', description: 'View saved profiles', path: '/favorites', color: 'text-amber-500', bg: 'from-amber-500/20 to-amber-600/5', glow: 'shadow-amber-500/20' },
  { icon: BarChart3, label: 'Analytics', description: 'View insights', path: '/dashboard', color: 'text-purple-500', bg: 'from-purple-500/20 to-purple-600/5', glow: 'shadow-purple-500/20' },
  { icon: Download, label: 'Export Data', description: 'Download reports', path: '/dashboard', color: 'text-emerald-500', bg: 'from-emerald-500/20 to-emerald-600/5', glow: 'shadow-emerald-500/20' },
];

function QuickActions() {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border/50 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="rounded-lg bg-primary/10 p-1.5">
            <Zap className="h-4 w-4 text-primary" />
          </div>
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid grid-cols-2 gap-3">
          {actions.map(({ icon: Icon, label, description, path, color, bg, glow }, index) => (
            <motion.button
              key={label}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(path)}
              className={`flex flex-col items-start gap-3 rounded-xl border border-border/50 p-4 text-left hover:shadow-lg ${glow} transition-all duration-300 group bg-gradient-to-br ${bg}`}
            >
              <div className="rounded-xl bg-background/50 backdrop-blur-sm p-2.5 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div>
                <p className="text-sm font-semibold">{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export { QuickActions };
