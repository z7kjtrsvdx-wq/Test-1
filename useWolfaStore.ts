'use client';

import { create } from 'zustand';
import type { UserProfile } from '@/types';
import { USER_PROFILES } from '@/data/content';

interface WolfaStore {
  // Active profile
  activeProfile: UserProfile;
  setActiveProfile: (p: UserProfile) => void;
  profiles: UserProfile[];

  // Kids mode
  isKidsMode: boolean;
  setKidsMode: (v: boolean) => void;

  // Watchlist
  watchlist: string[];
  toggleWatchlist: (id: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  recentSearches: string[];
  addRecentSearch: (q: string) => void;

  // Player
  currentlyPlaying: string | null;
  setCurrentlyPlaying: (id: string | null) => void;

  // UI
  showProfilePicker: boolean;
  setShowProfilePicker: (v: boolean) => void;

  // Muted (hero)
  heroMuted: boolean;
  setHeroMuted: (v: boolean) => void;
}

export const useWolfaStore = create<WolfaStore>((set, get) => ({
  activeProfile: USER_PROFILES[0],
  setActiveProfile: (p) => set({ activeProfile: p, isKidsMode: p.isKids }),
  profiles: USER_PROFILES,

  isKidsMode: false,
  setKidsMode: (v) => set({ isKidsMode: v }),

  watchlist: USER_PROFILES[0].watchlist,
  toggleWatchlist: (id) => set((s) => ({
    watchlist: s.watchlist.includes(id)
      ? s.watchlist.filter((x) => x !== id)
      : [...s.watchlist, id],
  })),

  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
  recentSearches: ['وثائقي', 'رياضة', 'أطفال'],
  addRecentSearch: (q) => set((s) => ({
    recentSearches: [q, ...s.recentSearches.filter((x) => x !== q)].slice(0, 8),
  })),

  currentlyPlaying: null,
  setCurrentlyPlaying: (id) => set({ currentlyPlaying: id }),

  showProfilePicker: false,
  setShowProfilePicker: (v) => set({ showProfilePicker: v }),

  heroMuted: true,
  setHeroMuted: (v) => set({ heroMuted: v }),
}));
