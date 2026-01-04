import { useState } from 'react';
import { ChatMessage } from '../types/learning';
import { aiService } from '../utils/aiService';

export const useAIChat = () => {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAIThinking, setIsAIThinking] = useState(false);

  const sendMessage = async (input: string, learnings: any[]) => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsAIThinking(true);

    try {
      const aiResponse = await aiService.getCareerAdvice(
        chatMessages,
        input,
        learnings
      );
      setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    }
    setIsAIThinking(false);
  };

  const generateSummary = async (learnings: any[]) => {
    setIsAIThinking(true);
    try {
      const summary = await aiService.generateSummary(learnings);
      setChatMessages([{ role: 'assistant', content: summary }]);
      return true;
    } catch (error) {
      console.error('Failed to generate summary', error);
      return false;
    } finally {
      setIsAIThinking(false);
    }
  };

  const clearChat = () => {
    setChatMessages([]);
    setChatInput('');
  };

  return {
    chatMessages,
    chatInput,
    isAIThinking,
    setChatInput,
    sendMessage,
    generateSummary,
    clearChat
  };
};
