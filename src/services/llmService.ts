import { BMOMood } from '../state/bmoStore';

interface LLMResponse {
  reply: string;
  emotion: BMOMood;
}

// The model's FastAPI server runs on port 8000 by default.
const MODEL_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

export const sendToLLM = async (userMessage: string): Promise<LLMResponse> => {
  try {
    const res = await fetch(`${MODEL_BACKEND_URL}/predict/direct`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: userMessage }),
    });

    if (!res.ok) {
      throw new Error(`Model server responded with ${res.status}`);
    }

    const data = await res.json();
    
    // Map model's emotion ('angry', 'neutral', 'happy') to BMO's mood
    let mappedEmotion: BMOMood = 'idle';
    if (data.emotion === 'happy') {
      mappedEmotion = 'happy';
    } else if (data.emotion === 'angry') {
      mappedEmotion = 'angry';
    } else if (data.emotion === 'neutral') {
      mappedEmotion = 'idle';
    }

    return { 
      reply: data.bimo_reaction, 
      emotion: mappedEmotion 
    };
  } catch (error) {
    console.error("Failed to reach sentiment analysis model API:", error);
    // Fallback if the model server is not running
    return {
      reply: "Beep boop... BMO cannot connect to the emotion core (API is offline). [sad]",
      emotion: 'sad'
    };
  }
};
