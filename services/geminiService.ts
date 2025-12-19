import { UserProfile, WeeklyDietPlan } from "../types";


export const generateDietPlan = async (user: UserProfile): Promise<WeeklyDietPlan> => {
  try {
    // Em desenvolvimento, usa localhost:3001 via proxy do Vite
    // Em produção, usa a serverless function da Vercel
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result as WeeklyDietPlan;
  } catch (error) {
    console.error("Erro ao gerar dieta:", error);
    throw error;
  }
};