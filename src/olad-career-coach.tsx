import React, { useState } from 'react';
import { useLearnings, useFormData } from './hooks/useLearnings';
import { useAIChat } from './hooks/useAIChat';
import { filterLearnings } from './utils/learningFilters';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { SearchBar } from './components/SearchBar';
import { LearningCard } from './components/LearningCard';
import { LearningModal } from './components/LearningModal';
import { ChatInterface } from './components/ChatInterface';
import { InsightsDashboard } from './components/InsightsDashboard';
import { LoadingState } from './components/LoadingState';

const OLADCareerCoach = () => {
  const [activeTab, setActiveTab] = useState<'learnings' | 'coach' | 'insights'>('learnings');
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { learnings, loading, saveLearning, deleteLearning } = useLearnings();
  const { formData, updateFormData, resetForm, loadLearningForEdit } = useFormData();
  const {
    chatMessages,
    chatInput,
    isAIThinking,
    setChatInput,
    sendMessage,
    generateSummary
  } = useAIChat();

  const [editingId, setEditingId] = useState<string | null>(null);

  const handleEditLearning = (learning: any) => {
    loadLearningForEdit(learning);
    setEditingId(learning.id);
    setShowAddModal(true);
  };

  const handleSaveLearning = async () => {
    const success = await saveLearning(formData, editingId);
    if (success) {
      setShowAddModal(false);
      setEditingId(null);
      resetForm();
    } else {
      alert('Failed to save learning. Please try again.');
    }
  };

  const handleDeleteLearning = async (id: string) => {
    if (confirm('Are you sure you want to delete this learning?')) {
      const success = await deleteLearning(id);
      if (!success) {
        alert('Failed to delete learning.');
      }
    }
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingId(null);
    resetForm();
  };

  const handleGenerateSummary = async () => {
    const success = await generateSummary(learnings);
    if (success) {
      setActiveTab('coach');
    } else {
      alert('Failed to generate summary. Please try again.');
    }
  };

  const filteredLearnings = filterLearnings(learnings, searchTerm, selectedCategory);

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header onAddClick={() => setShowAddModal(true)} />
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        learningsCount={learnings.length}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        {activeTab === 'learnings' && (
          <div className="space-y-4">
            <SearchBar
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              onSearchChange={setSearchTerm}
              onCategoryChange={setSelectedCategory}
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredLearnings.map(learning => (
                <LearningCard
                  key={learning.id}
                  learning={learning}
                  onEdit={handleEditLearning}
                  onDelete={handleDeleteLearning}
                />
              ))}
            </div>

            {filteredLearnings.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <p className="text-gray-500">No learnings found. Start adding your professional insights!</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'coach' && (
          <ChatInterface
            messages={chatMessages}
            input={chatInput}
            isThinking={isAIThinking}
            onInputChange={setChatInput}
            onSendMessage={() => sendMessage(chatInput, learnings)}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsDashboard
            learnings={learnings}
            isLoading={isAIThinking}
            onGenerateSummary={handleGenerateSummary}
          />
        )}
      </div>

      <LearningModal
        isOpen={showAddModal}
        isEditing={editingId !== null}
        formData={formData}
        onFormChange={updateFormData}
        onSave={handleSaveLearning}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default OLADCareerCoach;
