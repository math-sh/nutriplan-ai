export enum Gender {
  MALE = 'Masculino',
  FEMALE = 'Feminino',
  OTHER = 'Outro'
}

export enum ActivityLevel {
  SEDENTARY = 'Sedentário (Pouco ou nenhum exercício)',
  LIGHTLY_ACTIVE = 'Levemente Ativo (Exercício leve 1-3 dias/semana)',
  MODERATELY_ACTIVE = 'Moderadamente Ativo (Exercício moderado 3-5 dias/semana)',
  VERY_ACTIVE = 'Muito Ativo (Exercício pesado 6-7 dias/semana)',
  EXTRA_ACTIVE = 'Extra Ativo (Exercício muito pesado + trabalho físico)'
}

export interface UserProfile {
  age: number;
  height: number; // in cm
  weight: number; // in kg
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: string; // e.g., "Perder peso", "Manter", "Ganhar massa"
}

export interface Meal {
  name: string;
  description: string;
  calories: number;
  time?: string; // Suggested time e.g., "08:00"
}

export interface DailyPlan {
  dayOfWeek: string;
  meals: Meal[];
  totalCalories: number;
  macros: {
    protein: string;
    carbs: string;
    fats: string;
  };
}

export interface WeeklyDietPlan {
  introduction: string;
  weeklyPlan: DailyPlan[];
  tips: string[];
}