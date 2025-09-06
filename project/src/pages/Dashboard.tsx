import React, { useMemo } from 'react';
import { useNotes } from '../context/NotesContext';
import NoteCard from '../components/NoteCard';
import VisibilityTabs from '../components/VisibilityTabs';
import SearchAndFilters from '../components/SearchAndFilters';
import { Plus, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { state } = useNotes();

  const filteredNotes = useMemo(() => {
    let notes = [...state.notes];

    // Filter by visibility
    if (state.selectedVisibility !== 'ALL') {
      notes = notes.filter(note => note.visibility === state.selectedVisibility);
    }

    // Filter by search query
    if (state.searchQuery) {
      notes = notes.filter(note =>
        note.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        note.contentMd?.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    }

    // Filter by tags
    if (state.selectedTags.length > 0) {
      notes = notes.filter(note =>
        note.tags?.some(tag => state.selectedTags.includes(tag.label))
      );
    }

    return notes.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [state.notes, state.selectedVisibility, state.searchQuery, state.selectedTags]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Notes</h1>
              <p className="text-gray-600">
                {filteredNotes.length} of {state.notes.length} notes
              </p>
            </div>
            <Link
              to="/editor"
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>New Note</span>
            </Link>
          </div>

          {/* Visibility Tabs */}
          <div className="mb-6">
            <VisibilityTabs />
          </div>

          {/* Search and Filters */}
          <SearchAndFilters />
        </div>

        {/* Notes Grid */}
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <FileText className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No notes found</h3>
            <p className="text-gray-600 mb-6">
              {state.searchQuery || state.selectedTags.length > 0
                ? 'Try adjusting your search criteria or filters'
                : 'Create your first note to get started'}
            </p>
            <Link
              to="/editor"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Create Note</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;