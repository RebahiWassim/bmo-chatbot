import { useState, useRef, useEffect, useCallback } from 'react';
import { useBMOStore } from '../state/bmoStore';
import { sendToLLM } from '../services/llmService';
import { getAnimationClass } from '../services/emotionMapper';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import VoiceInput from './VoiceInput';
import BMOAvatar from './BMOAvatar';
import AnimationController from './AnimationController';

const BOREDOM_TIMEOUT = 120000; // 2 minutes in milliseconds
const BMO_BOOT_MESSAGE = {
  id: 'bmo-boot',
  text: `Beep boop! BMO is online and ready to play! What game shall we play today? [excited]`,
  sender: 'bmo' as const,
  timestamp: Date.now(),
};

const moodEmoji: Record<string, string> = {
  idle: '💤',
  happy: '😊',
  sad: '😢',
  excited: '🎮',
  bored: '😴',
  angry: '😠',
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
      const boredMsg = "Finn, Jake where are you guys?";
      addMessage(boredMsg, 'bmo');
      speak(boredMsg);
    }, BOREDOM_TIMEOUT);
  }, [setMood, addMessage, speak]);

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

  const handleVoiceTranscriptChange = useCallback((text: string) => {
    setInputText(text);
  }, []);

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
      {/* ── Header ── */}
      <header className="chat-header">
        <div className="header-left">
          <div className="bmo-logo">
            <span className="logo-icon">▶</span>
            <span className="logo-text">BMO</span>
          </div>
        </div>
        <div className="header-center">
          <h1>Chat with BMO</h1>
          <p className="header-subtitle">Your Adventure Time companion</p>
        </div>
        <div className="header-right">
          <div className={`bmo-status ${mood}`}>
            <span className={`status-dot ${mood}`} />
            <span className="mood-emoji">{moodEmoji[mood] || '💤'}</span>
            <span className="mood-label">{mood}</span>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <div className="chat-main">
        {/* Left Column: Avatar Panel */}
        <div className="avatar-section">
          <div className="avatar-glow" />
          <BMOAvatar />
          <AnimationController />
        </div>

        {/* Right Column: Chat Panel */}
        <div className="chat-conversation-section">
          {/* Messages */}
          <div className="messages-section">
            <div className="messages-container">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.sender} ${msg.sender === 'bmo' ? getAnimationClass(mood) : ''}`}
                >
                  {msg.sender === 'bmo' && (
                    <div className="message-avatar">
                      <span>▶</span>
                    </div>
                  )}
                  <div className="message-content">
                    <div className="message-bubble">
                      <p>{msg.text.replace(/\[.*?\]/g, '').trim()}</p>
                    </div>
                    <span className="message-time">{formatTime(msg.timestamp)}</span>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="message bmo loading">
                  <div className="message-avatar">
                    <span>▶</span>
                  </div>
                  <div className="message-content">
                    <div className="message-bubble">
                      <div className="typing-indicator">
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Unified Input Footer */}
          <footer className="chat-footer">
            <div className="input-row">
              <VoiceInput onTranscriptChange={handleVoiceTranscriptChange} disabled={isLoading} />
              <input
                type="text"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  resetBoredomTimer();
                }}
                onKeyDown={handleKeyDown}
                placeholder="Say something to BMO..."
                disabled={isLoading}
                className="text-input"
                id="chat-input"
              />
              <button
                onClick={handleSendText}
                disabled={!inputText.trim() || isLoading}
                className="send-text-btn"
                aria-label="Send message"
                id="send-button"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
