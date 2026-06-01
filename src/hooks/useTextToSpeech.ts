import { useCallback } from 'react';
import { useBMOStore } from '../state/bmoStore';

export const useTextToSpeech = () => {
  const setIsSpeaking = useBMOStore((state) => state.setIsSpeaking);

  const speak = useCallback(
    (text: string) => {
      if (!window.speechSynthesis) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.rate = 1.2;
      utterance.pitch = 1.6;
      utterance.volume = 1;

      const voices = window.speechSynthesis.getVoices();
      const highPitchedVoice = voices.find(
        (v) => v.name.includes('Google UK') || v.name.includes('Female')
      );
      if (highPitchedVoice) {
        utterance.voice = highPitchedVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }

      window.speechSynthesis.speak(utterance);
    },
    [setIsSpeaking]
  );

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [setIsSpeaking]);

  return { speak, stop };
};
