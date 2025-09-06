import React, { useState } from 'react';
import { Search, Tag, X } from 'lucide-react';
import { useNotes } from '../context/NotesContext';

const SearchAndFilters: React.FC = () => {
  const { state, dispatch } = useNotes();
  const [showTagFilter, setShowTagFilter] = useState(false);

  // Get all unique tags from all notes
  const allTags = Array.from(
    new Set(
      state.notes.flatMap(note => note.tags?.map(tag => tag.label) || [])
    )
  );

  const toggleTag = (tagLabel: string) => {
    const newTags = state.selectedTags.includes(tagLabel)
      ? state.selectedTags.filter(t => t !== tagLabel)
      : [...state.selectedTags, tagLabel];
    dispatch({ type: 'SET_SELECTED_TAGS', payload: newTags });
  };

  const clearAllFilters = () => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
    dispatch({ type: 'SET_SELECTED_TAGS', payload: [] });
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search notes by title..."
          value={state.searchQuery}
          onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />
      </div>

      {/* Tags Filter */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setShowTagFilter(!showTagFilter)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
            showTagFilter || state.selectedTags.length > 0
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Filter by Tags</span>
          {state.selectedTags.length > 0 && (
            <span className="px-2 py-0.5 bg-blue-200 text-blue-800 rounded-full text-xs">
              {state.selectedTags.length}
            </span>
          )}
        </button>

        {(state.searchQuery || state.selectedTags.length > 0) && (
          <button
            onClick={clearAllFilters}
            className="flex items-center space-x-1 px-3 py-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Clear filters</span>
          </button>
        )}
      </div>

      {/* Tag Filter Dropdown */}
      {showTagFilter && allTags.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-lg">
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  state.selectedTags.includes(tag)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Tags Display */}
      {state.selectedTags.length > 0 && (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          {state.selectedTags.map(tag => (
            <span
              key={tag}
              className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
            >
              <span>{tag}</span>
              <button
                onClick={() => toggleTag(tag)}
                className="text-blue-500 hover:text-blue-700"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilters;