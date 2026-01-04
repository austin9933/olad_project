import React from 'react';
import { BookOpen, MessageSquare, TrendingUp } from 'lucide-react';

interface NavigationProps {
  activeTab: 'learnings' | 'coach' | 'insights';
  onTabChange: (tab: 'learnings' | 'coach' | 'insights') => void;
  learningsCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  learningsCount
}) => (
  <div className="max-w-7xl mx-auto px-4 py-4">
    <div className="flex gap-2 bg-white rounded-lg p-2 shadow-sm">
      <button
        onClick={() => onTabChange('learnings')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          activeTab === 'learnings' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <BookOpen size={20} />
        My Learnings ({learningsCount})
      </button>
      <button
        onClick={() => onTabChange('coach')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          activeTab === 'coach' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <MessageSquare size={20} />
        Career Coach
      </button>
      <button
        onClick={() => onTabChange('insights')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          activeTab === 'insights' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <TrendingUp size={20} />
        Insights
      </button>
    </div>
  </div>
);
