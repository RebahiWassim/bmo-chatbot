import { useEffect } from 'react';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { useBMOStore } from '../state/bmoStore';

interface VoiceInputProps {
  onTranscriptChange: (text: string) => void;
  disabled?: boolean;
}

const VoiceInput = ({ onTranscriptChange, disabled = false }: VoiceInputProps) => {
  const { transcript, listening, start, stop, resetTranscript } = useSpeechToText();
  const isListening = useBMOStore((state) => state.isListening);
  const setIsListening = useBMOStore((state) => state.setIsListening);

  useEffect(() => {
    setIsListening(listening);
  }, [listening, setIsListening]);

  // Push transcript into parent's text input in real time
  useEffect(() => {
    if (transcript) {
      onTranscriptChange(transcript);
    }
  }, [transcript, onTranscriptChange]);

  const handleClick = () => {
    if (isListening) {
      stop();
    } else {
      resetTranscript();
      start();
    }
  };

  return (
    <button
      className={`voice-btn ${isListening ? 'listening' : ''}`}
      onClick={handleClick}
      disabled={disabled}
      aria-label={isListening ? 'Stop listening' : 'Start voice input'}
    >
      {isListening ? '🔴' : '🎤'}
    </button>
  );
};

export default VoiceInput;
