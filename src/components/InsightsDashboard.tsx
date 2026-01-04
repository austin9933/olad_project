import React from 'react';
import { Learning } from '../types/learning';
import { getCategoryStats, getLearningsThisMonth } from '../utils/learningFilters';
import { CATEGORIES } from '../utils/categories';

interface InsightsDashboardProps {
  learnings: Learning[];
  isLoading: boolean;
  onGenerateSummary: () => void;
}

export const InsightsDashboard: React.FC<InsightsDashboardProps> = ({
  learnings,
  isLoading,
  onGenerateSummary
}) => {
  const stats = getCategoryStats(learnings, CATEGORIES);
  const thisMonth = getLearningsThisMonth(learnings);
  const avgPerWeek = learnings.length > 0 ? Math.round(learnings.length / 4) : 0;
  const activeCategories = Object.values(stats).filter(v => v > 0).length;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Growth Dashboard</h2>
          <button
            onClick={onGenerateSummary}
            disabled={isLoading || learnings.length === 0}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Generate AI Summary
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-indigo-600 font-medium">Total Learnings</p>
            <p className="text-3xl font-bold text-indigo-900">{learnings.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-green-600 font-medium">Categories</p>
            <p className="text-3xl font-bold text-green-900">{activeCategories}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-purple-600 font-medium">This Month</p>
            <p className="text-3xl font-bold text-purple-900">{thisMonth}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <p className="text-sm text-orange-600 font-medium">Avg/Week</p>
            <p className="text-3xl font-bold text-orange-900">{avgPerWeek}</p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900 mb-3">Category Breakdown</h3>
          {Object.entries(stats)
            .filter(([_, count]) => count > 0)
            .sort(([_, a], [__, b]) => b - a)
            .map(([category, count]) => (
              <div key={category} className="flex items-center gap-3">
                <div className="w-32 text-sm text-gray-600 capitalize">
                  {category.replace('-', ' ')}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-indigo-600 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${(count / learnings.length) * 100}%` }}
                  />
                </div>
                <div className="w-12 text-sm font-medium text-gray-900 text-right">{count}</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
