import { GoogleGenAI, Type } from "@google/genai";

// Serverless Function para Vercel
// Protege a chave da API do Gemini no backend
export default async function handler(req: any, res: any) {
  // Apenas aceita POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validação da API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const { user } = req.body;

    // Validação dos dados recebidos
    if (!user) {
      return res.status(400).json({ error: 'Missing required field: user' });
    }

    const ai = new GoogleGenAI({ apiKey });

   const prompt = `
    Atue como um nutricionista esportivo profissional. Crie um plano de dieta semanal (7 dias) personalizado com base nos seguintes dados do usuário:
    
    - Idade: ${user.age} anos
    - Altura: ${user.height} cm
    - Peso: ${user.weight} kg
    - Sexo: ${user.gender}
    - Nível de Atividade: ${user.activityLevel}
    - Objetivo Principal: ${user.goal}
    
    REGRAS ESTRITAS:
    1. O plano deve ter no mínimo 4 refeições por dia.
    2. Calcule as calorias e macros apropriados para o objetivo do usuário.
    3. As refeições devem ser variadas mas práticas.
    4. Responda APENAS com o JSON estruturado conforme o schema.
    5. O idioma deve ser Português do Brasil.
  `;

    const dietSchema = {
      type: Type.OBJECT,
      properties: {
        introduction: {
          type: Type.STRING,
          description: "A brief, encouraging introduction and summary of the diet strategy.",
        },
        tips: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of 3-5 general health tips relevant to the user.",
        },
        weeklyPlan: {
          type: Type.ARRAY,
          description: "A list of daily diet plans for 7 days (Monday to Sunday).",
          items: {
            type: Type.OBJECT,
            properties: {
              dayOfWeek: { type: Type.STRING, description: "e.g., Segunda-feira" },
              totalCalories: { type: Type.NUMBER, description: "Total calories for the day" },
              macros: {
                type: Type.OBJECT,
                properties: {
                  protein: { type: Type.STRING, description: "e.g., 150g" },
                  carbs: { type: Type.STRING, description: "e.g., 200g" },
                  fats: { type: Type.STRING, description: "e.g., 60g" },
                },
                required: ["protein", "carbs", "fats"],
              },
              meals: {
                type: Type.ARRAY,
                description: "At least 4 meals per day.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Name of the meal, e.g., Café da Manhã" },
                    description: { type: Type.STRING, description: "Detailed food items and quantities." },
                    calories: { type: Type.NUMBER, description: "Approximate calories for this meal." },
                    time: { type: Type.STRING, description: "Suggested time format HH:MM" }
                  },
                  required: ["name", "description", "calories", "time"],
                },
              },
            },
            required: ["dayOfWeek", "meals", "totalCalories", "macros"],
          },
        },
      },
      required: ["introduction", "weeklyPlan", "tips"],
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: dietSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const result = JSON.parse(text);
    
    // Retorna o resultado com CORS headers para desenvolvimento local
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    return res.status(200).json(result);

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    return res.status(500).json({
      error: "Failed to analyze data",
      message: error.message || "Unknown error occurred"
    });
  }
}
