export const CATEGORIES = [
  'communication',
  'prioritization',
  'data-analysis',
  'customer-experience',
  'pm-routine',
  'technical',
  'stakeholder-management',
  'personal-growth'
];

export const formatCategory = (category: string): string => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};
