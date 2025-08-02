import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Note, AppSettings } from '../types';
import { storageService } from '../services/storage';

interface NotesState {
  notes: Note[];
  activeNote: Note | null;
  settings: AppSettings;
  isLoading: boolean;
}

type NotesAction =
  | { type: 'SET_NOTES'; payload: Note[] }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'SET_ACTIVE_NOTE'; payload: Note | null }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: NotesState = {
  notes: [],
  activeNote: null,
  settings: {
    theme: 'light',
    autoSave: true,
    aiFeatures: true,
  },
  isLoading: false,
};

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
        activeNote: state.activeNote?.id === action.payload.id ? action.payload : state.activeNote,
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload),
        activeNote: state.activeNote?.id === action.payload ? null : state.activeNote,
      };
    case 'SET_ACTIVE_NOTE':
      return { ...state, activeNote: action.payload };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

const NotesContext = createContext<{
  state: NotesState;
  dispatch: React.Dispatch<NotesAction>;
} | null>(null);

export const NotesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(notesReducer, initialState);

  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const notes = await storageService.getNotes();
        const settings = await storageService.getSettings();
        dispatch({ type: 'SET_NOTES', payload: notes });
        dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (state.notes.length > 0) {
      storageService.saveNotes(state.notes);
    }
  }, [state.notes]);

  useEffect(() => {
    storageService.saveSettings(state.settings);
  }, [state.settings]);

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