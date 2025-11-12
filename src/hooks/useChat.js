// hooks/useChat.js
import { useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
const apiKey = "AIzaSyBPPS_cSttewD-nFsywVajmxDnsLYZbOP0"

const useChat = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([]);

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const sendMessage = useCallback(async (content) => {
    setLoading(true);
    setError(null);

    // 添加用户消息
    const userMessage = { role: 'user', content, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);

    try {
      const result = await model.generateContent(content);
      const assistantContent = result.response.text();
      
      // 添加助手回复
      const assistantMessage = { 
        role: 'assistant', 
        content: assistantContent, 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      return assistantContent;
    } catch (err) {
      const errorMsg = err.message || '请求失败';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    sendMessage,
    clearMessages,
    loading,
    error
  };
};

export default useChat;