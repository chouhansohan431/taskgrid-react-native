import type { Priority } from '../types';

export interface AppColors {
  background: string;
  surface: string;
  card: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  success: string;
  danger: string;
  shadow: string;
}

export const lightColors: AppColors = {
  background: '#F4F6FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#DEE3ED',
  text: '#111827',
  textMuted: '#6B7280',
  accent: '#0F766E',
  success: '#047857',
  danger: '#B91C1C',
  shadow: '#0B122033',
};

export const darkColors: AppColors = {
  background: '#0B1220',
  surface: '#141D2E',
  card: '#182339',
  border: '#2A3448',
  text: '#E5E7EB',
  textMuted: '#9CA3AF',
  accent: '#34D399',
  success: '#10B981',
  danger: '#F87171',
  shadow: '#00000070',
};

export const priorityColors: Record<Priority, string> = {
  low: '#22C55E',
  medium: '#F59E0B',
  high: '#EF4444',
};

export const columnColors: Record<string, string> = {
  Todo: '#3B82F6',
  'In Progress': '#F59E0B',
  Review: '#8B5CF6',
  Done: '#10B981',
};
