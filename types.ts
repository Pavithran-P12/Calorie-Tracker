export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
export type Goal = 'lose' | 'maintain' | 'gain';

export interface UserData {
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface UserDataForGemini {
    age: number;
    gender: Gender;
    height: number;
    weight: number;
    activityLevel: string;
    goal: string;
}

export interface CalculationResults {
  bmi: number;
  bmr: number;
  tdee: number;
}

// New types for structured plan
export interface MacroNutrients {
    protein: string;
    carbs: string;
    fat: string;
}

export interface Meal {
    name: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack 1' | 'Snack 2';
    items: string[];
    macros: MacroNutrients;
}

export interface Exercise {
    name: string;
    sets: string;
    reps: string;
}

export interface FitnessPlan {
    warmup: string[];
    workout: Exercise[];
    cooldown: string[];
}

export interface PersonalizedPlan {
    caloricTarget: {
        target: number;
        explanation: string;
    };
    mealPlan: Meal[];
    fitnessPlan: FitnessPlan;
    tips: string[];
}