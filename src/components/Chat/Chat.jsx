// components/ChatApp.jsx
import React, { useState, useRef, useEffect } from 'react';
import './Chat.css'
import useChat from '../../hooks/useChat';

const ChatApp = () => {
  const [input, setInput] = useState('');
  const { messages, sendMessage, clearMessages, loading, error } = useChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    
    try {
      await sendMessage(input);
      setInput('');
    } catch (err) {
      console.error('发送消息失败:', err);
    }
  };

  return (
    <div className="chat-app">
      <div className="chat-header">
        <h2>Gemini 聊天</h2>
        <button onClick={clearMessages} className="clear-btn">
          清空对话
        </button>
      </div>

      <div className="messages-container">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}
          >
            <div className="message-content">
              {message.content}
            </div>
            <div className="message-time">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message assistant-message">
            <div className="loading">思考中...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入消息..."
            disabled={loading}
            className="message-input"
          />
          <button 
            type="submit" 
            disabled={loading || !input.trim()}
            className="send-button"
          >
            {loading ? '发送中...' : '发送'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatApp;