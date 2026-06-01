import { BMOMood } from '../state/bmoStore';

interface LLMResponse {
  reply: string;
  emotion: BMOMood;
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

export const sendToLLM = async (userMessage: string): Promise<LLMResponse> => {
  try {
    const res = await fetch(`${BACKEND_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userMessage }),
    });

    if (!res.ok) {
      throw new Error(`Server responded with ${res.status}`);
    }

    return await res.json();
  } catch {
    return {
      reply: 'Beep boop! My brain circuits are having a nap. Try again later! [sad]',
      emotion: 'sad',
    };
  }
};
