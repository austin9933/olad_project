export interface Learning {
  id: string;
  title: string;
  content: string;
  category: string;
  examples?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface FormData {
  title: string;
  content: string;
  category: string;
  examples: string;
  date: string;
}
