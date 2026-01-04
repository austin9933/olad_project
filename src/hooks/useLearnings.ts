import { useState, useEffect } from 'react';
import { Learning, FormData } from '../types/learning';

const INITIAL_FORM_STATE: FormData = {
  title: '',
  content: '',
  category: 'communication',
  examples: '',
  date: new Date().toISOString().split('T')[0]
};

export const useLearnings = () => {
  const [learnings, setLearnings] = useState<Learning[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLearnings = async () => {
    try {
      const result = await (window as any).storage.list('learning:');
      if (result && result.keys) {
        const loadedLearnings = await Promise.all(
          result.keys.map(async (key: string) => {
            try {
              const item = await (window as any).storage.get(key);
              return item ? JSON.parse(item.value) : null;
            } catch {
              return null;
            }
          })
        );
        setLearnings(loadedLearnings.filter(l => l !== null));
      }
    } catch (error) {
      console.log('No existing learnings found, starting fresh');
      setLearnings([]);
    }
    setLoading(false);
  };

  const saveLearning = async (formData: FormData, editingId: string | null) => {
    const learning: Learning = {
      id: editingId || `learning_${Date.now()}`,
      ...formData,
      createdAt: editingId 
        ? learnings.find(l => l.id === editingId)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await (window as any).storage.set(`learning:${learning.id}`, JSON.stringify(learning));
      await loadLearnings();
      return true;
    } catch (error) {
      console.error('Failed to save learning', error);
      return false;
    }
  };

  const deleteLearning = async (id: string) => {
    try {
      await (window as any).storage.delete(`learning:${id}`);
      await loadLearnings();
      return true;
    } catch (error) {
      console.error('Failed to delete learning', error);
      return false;
    }
  };

  useEffect(() => {
    loadLearnings();
  }, []);

  return {
    learnings,
    loading,
    loadLearnings,
    saveLearning,
    deleteLearning
  };
};

export const useFormData = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_STATE);

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
  };

  const loadLearningForEdit = (learning: Learning) => {
    setFormData({
      title: learning.title,
      content: learning.content,
      category: learning.category,
      examples: learning.examples || '',
      date: learning.date
    });
  };

  return {
    formData,
    setFormData,
    updateFormData,
    resetForm,
    loadLearningForEdit
  };
};
