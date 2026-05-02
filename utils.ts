import type { ContentItem } from '@/types';

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}م`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}ك`;
  return n.toString();
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}س ${m}د`;
  return `${m} دقيقة`;
}

export function formatSeconds(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function getRatingColor(rating: ContentItem['rating']): string {
  switch (rating) {
    case 'G':     return 'text-jade-400 bg-jade-900/40 border-jade-700';
    case 'PG':    return 'text-gold-300 bg-gold-900/40 border-gold-700';
    case 'PG-13': return 'text-amber-400 bg-amber-900/40 border-amber-700';
    case '16+':   return 'text-orange-400 bg-orange-900/40 border-orange-700';
    case '18+':   return 'text-crimson-400 bg-crimson-900/40 border-red-900';
    default:      return 'text-pearl-300 bg-white/5 border-white/10';
  }
}

export function getBadgeStyle(badge?: string): string {
  if (!badge) return '';
  if (badge === 'ولفه أصلي') return 'bg-gold-400 text-obsidian-900';
  if (badge === 'حصري')       return 'bg-jade-500 text-white';
  if (badge === 'جديد')       return 'bg-crimson-500 text-white';
  return 'bg-white/20 text-white';
}

export function slugify(title: string): string {
  return title.replace(/\s+/g, '-');
}
