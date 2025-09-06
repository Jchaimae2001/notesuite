import React from 'react';
import { Lock, Users, Globe } from 'lucide-react';
import { Visibility } from '../types';
import { useNotes } from '../context/NotesContext';

const VisibilityTabs: React.FC = () => {
  const { state, dispatch } = useNotes();

  const tabs = [
    { key: 'ALL' as const, label: 'All Notes', icon: null },
    { key: 'PRIVATE' as Visibility, label: 'Private', icon: Lock },
    { key: 'SHARED' as Visibility, label: 'Shared', icon: Users },
    { key: 'PUBLIC' as Visibility, label: 'Public', icon: Globe },
  ];

  const getNotesCount = (visibility: Visibility | 'ALL') => {
    if (visibility === 'ALL') return state.notes.length;
    return state.notes.filter(note => note.visibility === visibility).length;
  };

  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
      {tabs.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => dispatch({ type: 'SET_SELECTED_VISIBILITY', payload: key })}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
            state.selectedVisibility === key
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
          }`}
        >
          {Icon && <Icon className="w-4 h-4" />}
          <span>{label}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            state.selectedVisibility === key
              ? 'bg-blue-100 text-blue-600'
              : 'bg-gray-200 text-gray-500'
          }`}>
            {getNotesCount(key)}
          </span>
        </button>
      ))}
    </div>
  );
};

export default VisibilityTabs;