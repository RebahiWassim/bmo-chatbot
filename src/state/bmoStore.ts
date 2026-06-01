import { create } from 'zustand';

export type BMOMood = 'idle' | 'bored' | 'happy' | 'sad' | 'excited' | 'angry';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bmo';
  timestamp: number;
}

interface BMOState {
  mood: BMOMood;
  isSpeaking: boolean;
  isListening: boolean;
  hologramActive: boolean;
  messages: Message[];
  setMood: (mood: BMOMood) => void;
  setIsSpeaking: (speaking: boolean) => void;
  setIsListening: (listening: boolean) => void;
  triggerHologram: (show: boolean) => void;
  addMessage: (text: string, sender: 'user' | 'bmo') => void;
}

export const useBMOStore = create<BMOState>((set) => ({
  mood: 'idle',
  isSpeaking: false,
  isListening: false,
  hologramActive: false,
  messages: [],
  setMood: (mood) => set({ mood }),
  setIsSpeaking: (speaking) => set({ isSpeaking: speaking }),
  setIsListening: (listening) => set({ isListening: listening }),
  triggerHologram: (show) => set({ hologramActive: show }),
  addMessage: (text, sender) =>
    set((state) => ({
      messages: [
        ...state.messages,
        { id: crypto.randomUUID(), text, sender, timestamp: Date.now() },
      ],
    })),
}));
