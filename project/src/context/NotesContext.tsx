import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Note, NotesState, Visibility, PublicLink, Share } from '../types';
import { useAuth } from './AuthContext';


type NotesAction =
  | { type: 'SET_NOTES'; payload: Note[] }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: number }
  | { type: 'SET_CURRENT_NOTE'; payload: Note | null }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_VISIBILITY'; payload: Visibility | 'ALL' }
  | { type: 'SET_SELECTED_TAGS'; payload: string[] }
  | { type: 'ADD_PUBLIC_LINK'; payload: { noteId: number; publicLink: PublicLink } }
  | { type: 'REMOVE_PUBLIC_LINK'; payload: number }
  | { type: "ADD_SHARE"; payload: { noteId: number; share: Share } }
  | { type: "REMOVE_SHARE"; payload: { noteId: number; shareId: number } };

const NotesContext = createContext<{
  state: NotesState;
  dispatch: React.Dispatch<NotesAction>;
} | null>(null);

const notesReducer = (state: NotesState, action: NotesAction): NotesState => {
  switch (action.type) {
    case 'SET_NOTES':
      return { ...state, notes: action.payload };
    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] };
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? action.payload : note
        ),
        currentNote:
          state.currentNote?.id === action.payload.id ? action.payload : state.currentNote,
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload),
        currentNote: state.currentNote?.id === action.payload ? null : state.currentNote,
      };
    case 'SET_CURRENT_NOTE':
      return { ...state, currentNote: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_SELECTED_VISIBILITY':
      return { ...state, selectedVisibility: action.payload };
    case 'SET_SELECTED_TAGS':
      return { ...state, selectedTags: action.payload };
    case "ADD_SHARE":
      return {
        ...state,
        notes: state.notes.map(n =>
          n.id === action.payload.noteId
            ? { ...n, shares: [...(n.shares || []), action.payload.share] }
            : n
        )
      };

    case 'ADD_PUBLIC_LINK':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.noteId
            ? { ...note, publicLink: action.payload.publicLink }
            : note
        ),
      };
    case 'REMOVE_PUBLIC_LINK':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload ? { ...note, publicLink: undefined } : note
        ),
      };
    default:
      return state;
  }
};

export const NotesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth(); // ✅ now inside a component
  const [state, dispatch] = useReducer(notesReducer, {
    notes: [],
    currentNote: null,
    user: user
      ? {
          id: user.id, 
          email: user.email,
          created_at: new Date().toISOString(),
        }
      : null,
    searchQuery: '',
    selectedVisibility: 'ALL',
    selectedTags: [],
  });

  // Fetch notes from backend when user is available
  useEffect(() => {
    if (!user) return;

    const fetchNotes = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/api/notes?ownerId=${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${user.token}`, // ✅ secure with JWT
            },
          }
        );
        const data = await res.json();
        dispatch({ type: 'SET_NOTES', payload: data });
      } catch (error) {
        console.error('Failed to fetch notes', error);
      }
    };

    fetchNotes();
  }, [user]);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
