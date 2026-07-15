export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile/:username',
  SEARCH: '/search',
  FAVORITES: '/favorites',
  SETTINGS: '/settings',
} as const;

export const GITHUB_URLS = {
  PROFILE: (username: string) => `https://github.com/${username}`,
  REPO: (url: string) => url,
} as const;

export const LANGUAGES = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C', 'Go',
  'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Dart', 'HTML', 'CSS',
  'Shell', 'Vue', 'SCSS', 'Lua', 'Haskell',
] as const;

export const CHART_COLORS = [
  '#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#14b8a6', '#6366f1',
  '#84cc16', '#e11d48', '#0ea5e9', '#a855f7', '#10b981',
] as const;

export const DEBOUNCE_DELAY = 500;
export const PAGE_SIZE = 20;
