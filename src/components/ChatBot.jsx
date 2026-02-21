import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';

const ChatBot = ({ name, messages, onSendMessage, botNumber, disabled = false, onClose = null }) => {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && onSendMessage && !disabled) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      
      // Show typing indicator briefly
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 1500);
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  const getMessageCount = () => {
    return messages.filter(m => m.sender === 'user').length;
  };

  return (
    <div className={`chatbot-container bot-${botNumber} ${disabled ? 'disabled' : ''}`}>
      <div className="chatbot-header">
        <div className="header-left">
          <div className="bot-avatar">
            <span className="avatar-text">{name.charAt(0)}</span>
            <div className="avatar-glow"></div>
          </div>
          <div className="bot-info">
            <h2 className="bot-name">{name}</h2>
            <div className="bot-status">
              <div className="status-indicator online"></div>
              <span className="status-text">Active</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button className="close-button" onClick={handleClose} title="Close chat" aria-label="Close chat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
      
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              {disabled ? '🤖' : '💬'}
            </div>
            <h3 className="empty-title">
              {disabled ? 'Ready to Respond' : 'Start Chatting'}
            </h3>
            <p className="empty-description">
              {disabled 
                ? 'I will automatically respond when you send messages in Agent Venus 2'
                : 'Type your message below to begin the conversation'}
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-avatar">
                  {msg.sender === 'bot' ? '🤖' : '👤'}
                </div>
                <div className="message-content">
                  <div className="message-bubble">
                    <p className="message-text">{msg.text}</p>
                  </div>
                  <span className="message-time">{msg.time}</span>
                </div>
              </div>
            ))}
            {isTyping && disabled && (
              <div className="typing-indicator">
                <div className="typing-avatar">🤖</div>
                <div className="typing-bubble">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {!disabled ? (
        <form className="input-container" onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message here..."
              className="message-input"
              maxLength={500}
            />
            <div className="input-counter">
              {inputValue.length}/500
            </div>
          </div>
          <button 
            type="submit" 
            className={`send-button ${inputValue.trim() ? 'active' : ''}`}
            disabled={!inputValue.trim()}
            aria-label="Send message"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      ) : (
        <div className="input-container disabled-input">
          <div className="disabled-badge">
            <span className="badge-icon">⚡</span>
            <span className="badge-text">Auto-Response Mode</span>
          </div>
        </div>
      )}
      
      {messages.length > 0 && (
        <div className="message-count-badge">
          {getMessageCount()} {getMessageCount() === 1 ? 'message' : 'messages'}
        </div>
      )}
    </div>
  );
};

export default ChatBot;
