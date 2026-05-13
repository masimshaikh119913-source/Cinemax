import { GoogleGenAI, Type } from "@google/genai";
import { Movie } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getMovieRecommendations(userHistory: string[], availableMovies: Movie[]) {
  const movieContext = availableMovies.map(m => ({ id: m.id, title: m.title, genre: m.genre, description: m.description }));
  
  const prompt = `Based on the following user watch history (IDs): ${JSON.stringify(userHistory)},
  recommend the top 5 movies from this available list: ${JSON.stringify(movieContext)}.
  Return ONLY a JSON array of movie IDs.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const recommendedIds = JSON.parse(response.text || "[]") as string[];
    return recommendedIds;
  } catch (error) {
    console.error("Gemini failed to recommend:", error);
    return [];
  }
}
