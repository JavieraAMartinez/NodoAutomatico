
import { GoogleGenAI } from "@google/genai";

/**
 * Generates automation advice for a business description using Gemini.
 * Follows strict SDK guidelines: direct use of process.env.API_KEY and correct model reference.
 */
export const getAutomationAdvice = async (businessDescription: string) => {
  // Creating a new instance right before making an API call to ensure it always uses the most up-to-date API key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analiza esta descripción de negocio y sugiere 3 formas específicas de automatizarlo usando herramientas como WhatsApp, CRM o Zapier. 
      Negocio: ${businessDescription}. 
      Responde en español, sé profesional y enfocado en el ahorro de tiempo para PyMEs mexicanas.`,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    // response.text is a direct property, not a function.
    return response.text || "No se pudo generar una respuesta.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocurrió un error al procesar tu solicitud.";
  }
};
