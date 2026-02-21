import React, { useState, useEffect } from 'react';
import ChatBot from '../components/ChatBot';
import './ChatbotsPage.css';

const randomTexts = [
  "That's an interesting perspective!",
  "I see what you mean.",
  "Tell me more about that.",
  "Fascinating! I never thought of it that way.",
  "Could you elaborate on that?",
  "That's a great point!",
  "I completely agree with you.",
  "Let me think about that for a moment...",
  "How do you feel about this topic?",
  "That's quite insightful!",
  "I'm curious to hear more.",
  "What makes you say that?",
  "That's an excellent observation!",
  "I appreciate your thoughts on this.",
  "Very well said!"
];

const ChatbotsPage = () => {
  const [messages1, setMessages1] = useState([]);
  const [messages2, setMessages2] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(true);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getRandomText = () => {
    return randomTexts[Math.floor(Math.random() * randomTexts.length)];
  };

  // Chatbot 1 responds automatically to Chatbot 2's messages
  useEffect(() => {
    if (messages2.length > 0) {
      const lastMessage = messages2[messages2.length - 1];
      if (lastMessage.sender === 'user') {
        // Bot 1 responds to Bot 2's user messages after a short delay
        const timer = setTimeout(() => {
          const botResponse = {
            text: getRandomText(),
            sender: 'bot',
            time: getCurrentTime()
          };
          setMessages1(prev => [...prev, botResponse]);
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds

        return () => clearTimeout(timer);
      }
    }
  }, [messages2]);

  const handleSendMessage2 = (text) => {
    const newMessage = {
      text,
      sender: 'user',
      time: getCurrentTime()
    };
    setMessages2(prev => [...prev, newMessage]);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleReopenChat = () => {
    setIsChatOpen(true);
    setMessages1([]);
    setMessages2([]);
  };

  return (
    <div className="chatbots-page">
      <div className="page-container">
        <header className="page-header">
          <div className="header-content">
            <div className="header-icon">
              <span className="icon-robot">🤖</span>
              <span className="icon-sparkle">✨</span>
            </div>
            <h1 className="page-title">AI Venus Chat Box</h1>
            <p className="page-subtitle">Experience intelligent conversation between two AI agents</p>
          </div>
        </header>
        
        {isChatOpen ? (
          <main className="main-content">
            <div className="info-banner">
              <div className="info-icon">💡</div>
              <div className="info-text">
                <strong>How it works:</strong> Type your message in Agent Venus 2 (right), 
                and Agent Venus 1 (left) will respond automatically
              </div>
            </div>

            <div className="chatbots-grid">
              <div className="chatbot-wrapper">
                <div className="bot-label">
                  <span className="label-icon">🤖</span>
                  <span className="label-text">Auto-Response Bot</span>
                </div>
                <ChatBot
                  name="Agent Venus 1"
                  messages={messages1}
                  onSendMessage={null}
                  botNumber={1}
                  disabled={true}
                  onClose={null}
                />
              </div>

              <div className="chatbot-wrapper">
                <div className="bot-label active">
                  <span className="label-icon">👤</span>
                  <span className="label-text">Your Chat</span>
                </div>
                <ChatBot
                  name="Agent Venus 2"
                  messages={messages2}
                  onSendMessage={handleSendMessage2}
                  botNumber={2}
                  disabled={false}
                  onClose={handleCloseChat}
                />
              </div>
            </div>
          </main>
        ) : (
          <div className="chat-closed-container">
            <div className="closed-message">
              <div className="closed-icon-wrapper">
                <div className="closed-icon">💤</div>
                <div className="closed-circle"></div>
              </div>
              <h2 className="closed-title">Chat Session Ended</h2>
              <p className="closed-description">
                Both Agent Venus 1 and Agent Venus 2 are now offline.<br/>
                Start a new conversation anytime!
              </p>
              <button className="reopen-button" onClick={handleReopenChat}>
                <span className="button-icon">🔄</span>
                <span className="button-text">Start New Conversation</span>
              </button>
              <div className="closed-stats">
                <div className="stat-item">
                  <div className="stat-number">{messages2.filter(m => m.sender === 'user').length}</div>
                  <div className="stat-label">Messages Sent</div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-number">{messages1.length}</div>
                  <div className="stat-label">AI Responses</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatbotsPage;
