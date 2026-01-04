import { Learning } from '../types/learning';

export const filterLearnings = (
  learnings: Learning[],
  searchTerm: string,
  selectedCategory: string
): Learning[] => {
  return learnings.filter(learning => {
    const matchesSearch = 
      learning.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      learning.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = 
      selectedCategory === 'all' || learning.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
};

export const getCategoryStats = (learnings: Learning[], categories: string[]) => {
  const stats: Record<string, number> = {};
  categories.forEach(cat => {
    stats[cat] = learnings.filter(l => l.category === cat).length;
  });
  return stats;
};

export const getLearningsThisMonth = (learnings: Learning[]): number => {
  const now = new Date();
  return learnings.filter(l => {
    const date = new Date(l.date);
    return date.getMonth() === now.getMonth() && 
           date.getFullYear() === now.getFullYear();
  }).length;
};
