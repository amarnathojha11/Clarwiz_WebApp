import type { G2BadgeItem } from '../types/g2Badge.types';

// Stepped fan of 5 G2 ribbon badges (left → right), center badge raised & largest.
export const G2_BADGES: G2BadgeItem[] = [
  {
    season: 'SUMMER 2026',
    title: 'Best Support',
    accentColor: '#06B6D4', // Cyan
    offsetY: 'translate-y-2 sm:translate-y-3',
    zIndex: 'z-10',
  },
  {
    season: 'SPRING 2026',
    title: 'Easiest To Use',
    accentColor: '#EAB308', // Gold / Yellow
    offsetY: 'translate-y-1 sm:translate-y-1.5',
    zIndex: 'z-20',
  },
  {
    season: 'SUMMER 2026',
    title: 'Leader',
    accentColor: '#EA580C', // Deep Orange / Red
    isCenter: true,
    offsetY: '-translate-y-1 sm:-translate-y-1.5',
    zIndex: 'z-30',
  },
  {
    season: 'SUMMER 2026',
    title: 'Best Meets Requirements',
    accentColor: '#F97316', // Orange
    offsetY: 'translate-y-1 sm:translate-y-1.5',
    zIndex: 'z-20',
  },
  {
    season: 'SUMMER 2026',
    title: 'Users Most Likely To Recommend',
    accentColor: '#8B5CF6', // Purple
    offsetY: 'translate-y-2 sm:translate-y-3',
    zIndex: 'z-10',
  },
];
