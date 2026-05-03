import { GoogleGenAI } from '@google/genai';

const MODELS = [
  'gemini-3-flash-preview',
  'gemini-3-pro-preview',
  'gemini-2.5-flash'
];

export async function callGeminiAI(prompt: string, apiKey: string, currentModel: string = 'gemini-3-pro-preview'): Promise<string | null> {
  if (!apiKey) {
    throw new Error('Vui lòng nhập API Key trong phần Cài đặt!');
  }

  // Find the index of the current model in our fallback list
  let modelIndex = MODELS.indexOf(currentModel);
  if (modelIndex === -1) modelIndex = 0; // fallback to first if not found

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: MODELS[modelIndex],
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || '';
  } catch (error: any) {
    // If rate limited or error, fallback to next model
    if (modelIndex < MODELS.length - 1) {
      console.warn(`Model ${MODELS[modelIndex]} failed (${error.status || error.message}), trying ${MODELS[modelIndex + 1]}...`);
      return callGeminiAI(prompt, apiKey, MODELS[modelIndex + 1]);
    }
    
    // If all models fail, throw the original error for UI to catch
    throw error;
  }
}
