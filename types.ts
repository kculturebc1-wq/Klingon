
export enum Rank {
  INITIATE = 'Initiate',
  BEKK = 'Bekk',
  WARRIOR = 'Warrior',
  LIEUTENANT = 'Lieutenant',
  COMMANDER = 'Commander',
  CAPTAIN = 'Captain',
  GENERAL = 'General'
}

export interface UserStats {
  honor: number;
  level: number;
  rank: Rank;
  streak: number;
  xp: number;
  nextLevelXp: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  sector: string;
  status: 'locked' | 'conquered' | 'active';
  type: 'pronunciation' | 'vocabulary' | 'combat';
}

export interface Question {
  id: string;
  prompt: string;
  translation: string;
  options: string[];
  correct: string;
}
