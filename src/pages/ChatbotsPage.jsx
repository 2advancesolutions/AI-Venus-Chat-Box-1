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
      <div className="page-header">
        <h1>🤖 AI Venus Chat Box</h1>
        <p>Two intelligent chatbots in conversation</p>
      </div>
      
      {isChatOpen ? (
        <>
          <div className="chatbots-grid">
            <ChatBot
              name="Agent Venus 1"
              messages={messages1}
              onSendMessage={null}
              botNumber={1}
              disabled={true}
              onClose={null}
            />
            <ChatBot
              name="Agent Venus 2"
              messages={messages2}
              onSendMessage={handleSendMessage2}
              botNumber={2}
              disabled={false}
              onClose={handleCloseChat}
            />
          </div>
          
          <div className="page-footer">
            <p>💬 Type in Agent Venus 2 (right) - Agent Venus 1 responds automatically</p>
          </div>
        </>
      ) : (
        <div className="chat-closed-container">
          <div className="closed-message">
            <div className="closed-icon">💤</div>
            <h2>Chats Closed</h2>
            <p>Both Agent Venus 1 and Agent Venus 2 are now offline</p>
            <button className="reopen-button" onClick={handleReopenChat}>
              <span>🔄</span> Reopen Chats
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotsPage;
