import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';

const ChatBot = ({ name, messages, onSendMessage, botNumber, disabled = false, onClose = null }) => {
  const [inputValue, setInputValue] = useState('');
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
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={`chatbot-container bot-${botNumber} ${disabled ? 'disabled' : ''}`}>
      <div className="chatbot-header">
        <div className="bot-avatar">{name.charAt(0)}</div>
        <h2>{name}</h2>
        <div className="status-indicator online"></div>
        {onClose && (
          <button className="close-button" onClick={handleClose} title="Close chat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
      
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            {disabled ? (
              <p>🤖 Waiting for messages to respond...</p>
            ) : (
              <p>👤 Start typing to begin the conversation!</p>
            )}
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {!disabled ? (
        <form className="input-container" onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="message-input"
          />
          <button type="submit" className="send-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      ) : (
        <div className="input-container disabled-input">
          <div className="disabled-message">
            <span>🤖 This bot responds automatically</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
