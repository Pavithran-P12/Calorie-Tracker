
import { ActivityLevel, Goal } from './types';

export const ACTIVITY_LEVELS: { value: ActivityLevel; label: string; multiplier: number }[] = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)', multiplier: 1.2 },
  { value: 'lightly_active', label: 'Lightly Active (light exercise/sports 1-3 days/week)', multiplier: 1.375 },
  { value: 'moderately_active', label: 'Moderately Active (moderate exercise/sports 3-5 days/week)', multiplier: 1.55 },
  { value: 'very_active', label: 'Very Active (hard exercise/sports 6-7 days a week)', multiplier: 1.725 },
  { value: 'extra_active', label: 'Extra Active (very hard exercise/sports & physical job)', multiplier: 1.9 },
];

export const GOALS: { value: Goal; label: string }[] = [
    { value: 'lose', label: 'Lose Weight' },
    { value: 'maintain', label: 'Maintain Weight' },
    { value: 'gain', label: 'Gain Muscle' },
];
