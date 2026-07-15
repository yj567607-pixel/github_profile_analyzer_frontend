import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Bell, LogOut, User, ChevronDown, Keyboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';
import { Avatar, AvatarFallback, AvatarImage } from '../common/Avatar';
import { useNavigate } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

function TopNavbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border/50 bg-background/60 backdrop-blur-xl">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left spacer */}
        <div />

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          {/* Keyboard shortcuts hint */}
          <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-border/50 bg-muted/30 px-2.5 py-1.5 text-xs text-muted-foreground mr-2">
            <Keyboard className="h-3.5 w-3.5" />
            <span>⌘K</span>
          </div>

          {/* Theme toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-xl h-9 w-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.div>
            </AnimatePresence>
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="rounded-xl h-9 w-9 relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary shadow-lg shadow-primary/50" />
          </Button>

          {/* User menu */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <Button variant="ghost" className="gap-2 rounded-xl pl-2 h-9">
                <Avatar className="h-7 w-7 ring-2 ring-background">
                  <AvatarImage src={user?.avatar} alt={user?.username} />
                  <AvatarFallback className="text-xs font-bold">{user?.username?.charAt(0)?.toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden md:inline">{user?.username}</span>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" className="w-56 rounded-2xl border border-border/50 bg-popover/95 backdrop-blur-xl p-1.5 shadow-2xl z-50">
                <DropdownMenu.Label className="px-3 py-2">
                  <p className="text-sm font-semibold">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </DropdownMenu.Label>
                <DropdownMenu.Separator className="my-1.5 h-px bg-border/50" />
                <DropdownMenu.Item className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm cursor-pointer outline-none hover:bg-accent transition-colors" onClick={() => navigate('/settings')}>
                  <User className="h-4 w-4 text-muted-foreground" /> Profile
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1.5 h-px bg-border/50" />
                <DropdownMenu.Item className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm cursor-pointer outline-none hover:bg-destructive/10 text-destructive transition-colors" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" /> Logout
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  );
}

export { TopNavbar };
