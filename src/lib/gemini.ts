import { projectId, publicAnonKey } from "../utils/supabase/info";

export const callGemini = async (prompt: string) => {
  const url = `https://${projectId}.supabase.co/functions/v1/make-server-b149152e/ai/generate`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({ prompt })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API Error: ${response.status}`);
    }
    
    const data = await response.json(); 
    return data.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, AI services are currently unavailable. Please check your connection.";
  }
};
