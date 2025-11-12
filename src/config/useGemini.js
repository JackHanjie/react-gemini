// hooks/useGemini.js
import { useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
const apiKey = "AIzaSyBPPS_cSttewD-nFsywVajmxDnsLYZbOP0"


const useGemini = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState('');
  const [history, setHistory] = useState('')

  const genAI = new GoogleGenerativeAI(apiKey);

  const generateContent = useCallback(async (prompt) => {
    setLoading(true);
    setError(null);
    setHistory(prompt);
    setResponse('');
    
    try {
      // const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      // const result = await model.generateContent(prompt);
      // const text = result.response.text();
      // console.log(text)
      // setResponse(text);
      //return text;
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const stream = await model.generateContentStream(prompt);
      
      let fullText = '';
      for await (const chunk of stream.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        setResponse(fullText); // 实时更新显示
      }
      
      return fullText;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { generateContent, loading, error, response,history };
};

export default useGemini;