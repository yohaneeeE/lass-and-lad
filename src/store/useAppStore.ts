import { create } from 'zustand';
import type { TabType } from '../types';

interface AppState {
  activeTab: TabType;
  searchQuery: string;
  statusFilter: string;
  autoRefresh: boolean;
  setActiveTab: (tab: TabType) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  toggleAutoRefresh: () => void;
  resetFilters: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'overview',
  searchQuery: '',
  statusFilter: 'All',
  autoRefresh: true,
  setActiveTab: (activeTab) => set({ activeTab, searchQuery: '', statusFilter: 'All' }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  toggleAutoRefresh: () => set((state) => ({ autoRefresh: !state.autoRefresh })),
  resetFilters: () => set({ searchQuery: '', statusFilter: 'All' }),
}));
