import { useEffect, useState } from 'react';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { useBMOStore } from '../state/bmoStore';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  disabled?: boolean;
}

const VoiceInput = ({ onTranscript, disabled = false }: VoiceInputProps) => {
  const { transcript, listening, start, stop, resetTranscript } = useSpeechToText();
  const isListening = useBMOStore((state) => state.isListening);
  const setIsListening = useBMOStore((state) => state.setIsListening);
  const [pendingTranscript, setPendingTranscript] = useState('');

  useEffect(() => {
    setIsListening(listening);
  }, [listening, setIsListening]);

  useEffect(() => {
    if (transcript && transcript !== pendingTranscript) {
      setPendingTranscript(transcript);
    }
  }, [transcript, pendingTranscript]);

  const handleClick = () => {
    if (isListening) {
      stop();
    } else {
      resetTranscript();
      setPendingTranscript('');
      start();
    }
  };

  const handleSend = () => {
    if (pendingTranscript.trim()) {
      onTranscript(pendingTranscript.trim());
      resetTranscript();
      setPendingTranscript('');
    }
  };

  return (
    <div className="voice-input">
      <button
        className={`voice-btn ${isListening ? 'listening' : ''}`}
        onClick={handleClick}
        disabled={disabled}
        aria-label={isListening ? 'Stop listening' : 'Start voice input'}
      >
        {isListening ? '🔴' : '🎤'}
      </button>

      {pendingTranscript && (
        <div className="transcript-preview">
          <span className="transcript-text">{pendingTranscript}</span>
          <button className="send-btn" onClick={handleSend} aria-label="Send message">
            Send
          </button>
          <button
            className="cancel-btn"
            onClick={() => {
              resetTranscript();
              setPendingTranscript('');
            }}
            aria-label="Cancel"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default VoiceInput;
