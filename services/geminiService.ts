import { GoogleGenAI, Type } from "@google/genai";
import { UserDataForGemini, CalculationResults, PersonalizedPlan } from '../types';

// Fix: Adhere to Gemini API guidelines for initialization by removing unnecessary type casting.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: Improved schema definition by adding required properties for better validation.
const planSchema = {
    type: Type.OBJECT,
    properties: {
        caloricTarget: {
            type: Type.OBJECT,
            properties: {
                target: { type: Type.NUMBER },
                explanation: { type: Type.STRING },
            },
            required: ['target', 'explanation'],
        },
        mealPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    macros: {
                        type: Type.OBJECT,
                        properties: {
                            protein: { type: Type.STRING },
                            carbs: { type: Type.STRING },
                            fat: { type: Type.STRING },
                        },
                        required: ['protein', 'carbs', 'fat'],
                    },
                },
                required: ['name', 'items', 'macros'],
            },
        },
        fitnessPlan: {
            type: Type.OBJECT,
            properties: {
                warmup: { type: Type.ARRAY, items: { type: Type.STRING } },
                workout: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            sets: { type: Type.STRING },
                            reps: { type: Type.STRING },
                        },
                        required: ['name', 'sets', 'reps'],
                    },
                },
                cooldown: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['warmup', 'workout', 'cooldown'],
        },
        tips: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['caloricTarget', 'mealPlan', 'fitnessPlan', 'tips'],
};


export const generatePlan = async (userData: UserDataForGemini, results: CalculationResults): Promise<PersonalizedPlan> => {
  const prompt = `
    You are a world-class certified nutritionist and personal trainer. Based on the provided user data, create a personalized, actionable, and encouraging one-day meal and fitness plan. Return the response in JSON format according to the provided schema.

    User Data:
    - Age: ${userData.age} years
    - Gender: ${userData.gender}
    - Height: ${userData.height} cm
    - Weight: ${userData.weight} kg
    - Activity Level: ${userData.activityLevel}
    - Calculated BMI: ${results.bmi}
    - Calculated Maintenance Calories (TDEE): ${results.tdee} calories/day
    - User's Goal: ${userData.goal}

    Instructions for JSON generation:
    1.  **caloricTarget**: Based on the user's goal ("${userData.goal}"), calculate a daily caloric target. For "Lose Weight", suggest a 300-500 calorie deficit. For "Gain Muscle", suggest a 300-500 calorie surplus. For "Maintain Weight", use the TDEE. Populate the 'target' with the calculated number and 'explanation' with a brief sentence about this target.
    2.  **mealPlan**: Create a sample one-day meal plan with Breakfast, Lunch, Dinner, and two Snacks.
        - For each meal, list 2-4 food items with approximate portion sizes in the 'items' array.
        - Provide estimated macronutrients (protein, carbs, fat) as strings (e.g., "30g") in the 'macros' object.
    3.  **fitnessPlan**: Create a suitable one-day workout.
        - 'warmup': List 2-3 warm-up activities in the array.
        - 'workout': List 4-6 exercises with 'name', 'sets' (e.g., "3 sets"), and 'reps' (e.g., "10-12 reps").
        - 'cooldown': List 2-3 cool-down stretches in the array.
    4.  **tips**: Provide 2-3 actionable tips for success in the array.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: planSchema,
        }
    });
    
    // Fix: Use trim() to remove potential leading/trailing whitespace from the JSON response string.
    const planObject = JSON.parse(response.text.trim());
    return planObject as PersonalizedPlan;

  } catch (error) {
    console.error("Error generating plan from Gemini:", error);
    throw new Error("Failed to communicate with Gemini API.");
  }
};