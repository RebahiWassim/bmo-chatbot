import { useState, useRef, useEffect, useCallback } from 'react';
import { useBMOStore } from '../state/bmoStore';
import { sendToLLM } from '../services/llmService';
import { getAnimationClass } from '../services/emotionMapper';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import VoiceInput from './VoiceInput';
import BMOAvatar from './BMOAvatar';
import AnimationController from './AnimationController';

const BOREDOM_TIMEOUT = 20000;
const BMO_BOOT_MESSAGE = {
  id: 'bmo-boot',
  text: `Beep boop! BMO is online and ready to play! What game shall we play today? [excited]`,
  sender: 'bmo' as const,
  timestamp: Date.now(),
};

const ChatInterface = () => {
  const {
    messages,
    mood,
    addMessage,
    setMood,
  } = useBMOStore();
  const { speak } = useTextToSpeech();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const boredomRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetBoredomTimer = useCallback(() => {
    if (boredomRef.current) {
      clearTimeout(boredomRef.current);
    }
    boredomRef.current = setTimeout(() => {
      setMood('bored');
    }, BOREDOM_TIMEOUT);
  }, [setMood]);

  useEffect(() => {
    if (messages.length === 0) {
      const boot = BMO_BOOT_MESSAGE;
      useBMOStore.getState().messages.push(boot);
      useBMOStore.setState({ messages: [...useBMOStore.getState().messages] });
      const emotionMatch = boot.text.match(/\[(.*?)\]/);
      if (emotionMatch) {
        setMood(emotionMatch[1] as any);
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (boredomRef.current) clearTimeout(boredomRef.current);
    };
  }, []);

  const handleUserMessage = useCallback(
    async (text: string) => {
      resetBoredomTimer();
      addMessage(text, 'user');
      setMood('idle');
      setIsLoading(true);

      try {
        const { reply, emotion } = await sendToLLM(text);
        addMessage(reply, 'bmo');
        setMood(emotion);
        speak(reply.replace(/\[.*?\]/g, '').trim());
      } catch {
        addMessage('Beep boop! Something went wrong... [sad]', 'bmo');
        setMood('sad');
      } finally {
        setIsLoading(false);
      }
    },
    [addMessage, setMood, speak, resetBoredomTimer]
  );

  const handleSendText = () => {
    if (!inputText.trim() || isLoading) return;
    handleUserMessage(inputText.trim());
    setInputText('');
  };

  const handleVoiceTranscript = (text: string) => {
    handleUserMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="chat-interface">
      <header className="chat-header">
        <div className="bmo-status">
          <span className={`status-dot ${mood}`} />
          <span className="mood-label">{mood}</span>
        </div>
        <h1>BMO Chatbot</h1>
      </header>

      <div className="chat-main">
        <div className="avatar-section">
          <BMOAvatar />
          <AnimationController />
        </div>

        <div className="messages-section">
          <div className="messages-container">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${msg.sender} ${msg.sender === 'bmo' ? getAnimationClass(mood) : ''}`}
              >
                <div className="message-bubble">
                  <p>{msg.text.replace(/\[.*?\]/g, '').trim()}</p>
                  <span className="message-time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message bmo loading">
                <div className="message-bubble">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      <footer className="chat-footer">
        <VoiceInput onTranscript={handleVoiceTranscript} disabled={isLoading} />
        <div className="text-input-row">
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              resetBoredomTimer();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            disabled={isLoading}
            className="text-input"
          />
          <button
            onClick={handleSendText}
            disabled={!inputText.trim() || isLoading}
            className="send-text-btn"
            aria-label="Send message"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatInterface;
