
import React from 'react';

export const COLORS = {
  PRIMARY: '#59f20d', // Lime Green
  ACCENT: '#ffbf00',  // Amber/Gold
  DANGER: '#f20d0d',  // Klingon Red
  BG_DARK: '#0a0c08',
  METAL_BORDER: '#2f4922'
};

export const INITIAL_STATS = {
  honor: 450,
  level: 12,
  rank: 'Initiate',
  streak: 5,
  xp: 2450,
  nextLevelXp: 3000
};

export const LESSON_PATH = [
  { id: '1', title: 'PRONUNCIATION', sector: 'Sector 1', description: 'Master the guttural sounds', status: 'conquered', type: 'pronunciation' },
  { id: '2', title: 'BATTLE CRIES', sector: 'Sector 2', description: 'Victory through volume', status: 'conquered', type: 'combat' },
  { id: '3', title: 'BASIC PHRASING', sector: 'Sector 3', description: 'Identify friend or foe', status: 'active', type: 'vocabulary' },
  { id: '4', title: 'DIPLOMACY', sector: 'Sector 4', description: 'Terms of surrender', status: 'locked', type: 'vocabulary' }
];
