import React from 'react';
import { Plus } from 'lucide-react';

interface HeaderProps {
  onAddClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddClick }) => (
  <div className="bg-white shadow-sm border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-indigo-900">OLAD</h1>
          <p className="text-sm text-gray-600">One Learning A Day - Your Career Coach</p>
        </div>
        <button
          onClick={onAddClick}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} />
          Add Learning
        </button>
      </div>
    </div>
  </div>
);
