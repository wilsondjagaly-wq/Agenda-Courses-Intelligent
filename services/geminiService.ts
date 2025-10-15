
import { GoogleGenAI } from "@google/genai";
import type { ShoppingItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getShoppingSuggestions = async (
  items: ShoppingItem[],
  budget: number,
  totalCost: number
): Promise<string> => {
  const itemList = items
    .map(item => `- ${item.quantity} x ${item.name} (${item.price.toFixed(2)}€ chacun)`)
    .join('\n');

  const prompt = `
    Tu es un assistant d'achats intelligent et amical. Ton but est d'aider l'utilisateur à optimiser sa liste de courses.

    Voici la situation actuelle de l'utilisateur :
    - Budget total : ${budget.toFixed(2)}€
    - Coût total actuel de la liste : ${totalCost.toFixed(2)}€
    - Liste de courses :
    ${itemList.length > 0 ? itemList : "La liste est vide."}

    Analyse ces informations et fournis des conseils clairs et utiles sous forme de liste à puces (utilise '*' pour chaque point). Tes suggestions doivent porter sur :
    1.  **Priorisation :** Quels articles sont les plus importants à acheter si le budget est dépassé ou serré ?
    2.  **Optimisation :** Y a-t-il des articles qui pourraient être achetés en moins grande quantité, ou des alternatives moins chères ?
    3.  **Suggestions d'oublis :** Suggère 1 ou 2 articles de base que l'utilisateur aurait pu oublier (ex: sel, huile, papier toilette, etc.), s'il reste du budget.
    4.  **Conclusion :** Termine par une phrase d'encouragement.

    Le ton doit être positif et encourageant. Si la liste est vide, encourage l'utilisateur à commencer. Si tout est parfait, félicite-le.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("La communication avec l'assistant IA a échoué.");
  }
};
