
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateKlingonExercise = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a Klingon translation exercise for a learner on the topic: ${topic}. 
    Include one core phrase, its translation, and 4 single-word options for a multiple choice question.
    Format as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prompt: { type: Type.STRING, description: 'The English sentence to translate.' },
          correctPhrase: { type: Type.STRING, description: 'The full correct Klingon translation.' },
          options: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: '4 Klingon words, one of which must be part of the correct phrase.'
          },
          correctWord: { type: Type.STRING, description: 'The specific word from options that fits.' }
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const getKlingonFeedback = async (isCorrect: boolean, input: string) => {
  const prompt = isCorrect 
    ? `The student translated "${input}" correctly. Give a brief, aggressive Klingon praise (e.g., Qapla'!) and translate it.`
    : `The student failed to translate "${input}". Give a brief, harsh Klingon motivator (e.g., It is a good day to die!) and translate it.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
        systemInstruction: "You are a drill sergeant in the Klingon Imperial Academy. You are harsh but respect honor. Keep it short."
    }
  });

  return response.text;
};
