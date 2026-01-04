import React from 'react';
import { Edit2, Trash2, Calendar, Tag } from 'lucide-react';
import { Learning } from '../types/learning';

interface LearningCardProps {
  learning: Learning;
  onEdit: (learning: Learning) => void;
  onDelete: (id: string) => void;
}

export const LearningCard: React.FC<LearningCardProps> = ({
  learning,
  onEdit,
  onDelete
}) => (
  <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-2">
      <div className="flex items-center gap-2">
        <Tag size={16} className="text-indigo-600" />
        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
          {learning.category}
        </span>
      </div>
      <div className="flex gap-1">
        <button
          onClick={() => onEdit(learning)}
          className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => onDelete(learning.id)}
          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
    <h3 className="font-semibold text-gray-900 mb-2">{learning.title}</h3>
    <p className="text-sm text-gray-600 line-clamp-3 mb-2">{learning.content}</p>
    {learning.examples && (
      <p className="text-xs text-gray-500 italic line-clamp-2 mb-2">Example: {learning.examples}</p>
    )}
    <div className="flex items-center gap-2 text-xs text-gray-400">
      <Calendar size={12} />
      {new Date(learning.date).toLocaleDateString()}
    </div>
  </div>
);
