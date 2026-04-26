import React, { useState } from 'react';
import { FaRobot, FaPaperPlane, FaTimes, FaCommentDots } from 'react-icons/fa';

const BotAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your Study Buddy. Need help understanding a topic?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { text: input, sender: 'user' }]);
    setInput('');

    // Mock AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "That's a great question! Based on your current study plan, this relates closely to the core foundations. Let's break it down together.", 
        sender: 'bot' 
      }]);
    }, 1000);
  };

  return (
    <div className="bot-widget">
      {!isOpen && (
        <button className="bot-toggle" onClick={() => setIsOpen(true)}>
          <FaCommentDots />
        </button>
      )}

      {isOpen && (
        <div className="bot-window">
          <div className="bot-header">
            <FaRobot color="var(--primary)" /> Study Assistant
            <button 
              style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              onClick={() => setIsOpen(false)}
            >
              <FaTimes />
            </button>
          </div>

          <div className="bot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`bot-message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form className="bot-input" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default BotAssistant;
