import React from 'react';
import { MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types/learning';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  input: string;
  isThinking: boolean;
  onInputChange: (input: string) => void;
  onSendMessage: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  input,
  isThinking,
  onInputChange,
  onSendMessage
}) => (
  <div className="bg-white rounded-lg shadow-sm p-6 h-[600px] flex flex-col">
    <div className="flex-1 overflow-y-auto mb-4 space-y-4">
      {messages.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="mb-2">Ask me anything about your career!</p>
          <p className="text-sm">I'll provide advice based on your documented learnings and professional scenarios.</p>
        </div>
      )}
      {messages.map((msg, idx) => (
        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div className={`max-w-[80%] rounded-lg p-4 ${
            msg.role === 'user' 
              ? 'bg-indigo-600 text-white' 
              : 'bg-gray-100 text-gray-900'
          }`}>
            <p className="whitespace-pre-wrap">{msg.content}</p>
          </div>
        </div>
      ))}
      {isThinking && (
        <div className="flex justify-start">
          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-gray-500">Thinking...</p>
          </div>
        </div>
      )}
    </div>
    <div className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && onSendMessage()}
        placeholder="Ask for career advice..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        disabled={isThinking}
      />
      <button
        onClick={onSendMessage}
        disabled={isThinking || !input.trim()}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Send
      </button>
    </div>
  </div>
);
