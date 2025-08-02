import React, { useState } from 'react';
import { Plus, Search, Pin, Lock, Trash2, Edit3 } from 'lucide-react';
import { useNotes } from '../contexts/NotesContext';
import { Note } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const Sidebar: React.FC = () => {
  const { state, dispatch } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');

  const createNewNote = () => {
    const newNote: Note = {
      id: uuidv4(),
      title: 'Untitled Note',
      content: '',
      isPinned: false,
      isEncrypted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    dispatch({ type: 'ADD_NOTE', payload: newNote });
    dispatch({ type: 'SET_ACTIVE_NOTE', payload: newNote });
  };

  const selectNote = (note: Note) => {
    dispatch({ type: 'SET_ACTIVE_NOTE', payload: note });
  };

  const togglePin = (note: Note, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedNote = { ...note, isPinned: !note.isPinned, updatedAt: new Date() };
    dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
  };

  const deleteNote = (note: Note, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this note?')) {
      dispatch({ type: 'DELETE_NOTE', payload: note.id });
    }
  };

  const filteredNotes = state.notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pinnedNotes = filteredNotes.filter(note => note.isPinned);
  const regularNotes = filteredNotes.filter(note => !note.isPinned);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getPreview = (content: string) => {
    const div = document.createElement('div');
    div.innerHTML = content;
    const text = div.textContent || div.innerText || '';
    return text.length > 100 ? text.substring(0, 100) + '...' : text;
  };

  const NoteItem: React.FC<{ note: Note; isActive: boolean }> = ({ note, isActive }) => (
    <div
      onClick={() => selectNote(note)}
      className={`
        p-4 cursor-pointer transition-colors
        ${state.settings.theme === 'dark' 
          ? `border-b border-gray-700 hover:bg-gray-700 ${
              isActive ? 'bg-blue-900 border-l-4 border-l-blue-400' : ''
            }`
          : `border-b border-gray-100 hover:bg-gray-50 ${
              isActive ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
            }`
        }
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className={`font-medium truncate flex-1 mr-2 ${
          state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          {note.title}
        </h3>
        <div className="flex items-center space-x-1">
          {note.isPinned && (
            <Pin size={14} className={state.settings.theme === 'dark' ? 'text-blue-400' : 'text-blue-500'} />
          )}
          {note.isEncrypted && (
            <Lock size={14} className={state.settings.theme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'} />
          )}
          <button
            onClick={(e) => togglePin(note, e)}
            className={`p-1 rounded transition-colors ${
              state.settings.theme === 'dark' 
                ? 'hover:bg-gray-600' 
                : 'hover:bg-gray-200'
            }`}
            title={note.isPinned ? 'Unpin note' : 'Pin note'}
          >
            <Pin size={14} className={
              note.isPinned 
                ? (state.settings.theme === 'dark' ? 'text-blue-400' : 'text-blue-500')
                : (state.settings.theme === 'dark' ? 'text-gray-500' : 'text-gray-400')
            } />
          </button>
          <button
            onClick={(e) => deleteNote(note, e)}
            className={`p-1 rounded transition-colors ${
              state.settings.theme === 'dark'
                ? 'hover:bg-red-900 hover:text-red-400'
                : 'hover:bg-red-100 hover:text-red-600'
            }`}
            title="Delete note"
          >
            <Trash2 size={14} className={state.settings.theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} />
          </button>
        </div>
      </div>
      <p className={`text-sm mb-2 line-clamp-2 ${
        state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
      }`}>
        {getPreview(note.content) || 'No content'}
      </p>
      <div className={`flex items-center justify-between text-xs ${
        state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <span>{formatDate(note.updatedAt)}</span>
        {note.summary && (
          <div className="flex items-center space-x-1">
            <Edit3 size={12} />
            <span>AI Summary</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className={`p-4 ${
        state.settings.theme === 'dark' 
          ? 'border-b border-gray-700' 
          : 'border-b border-gray-200'
      }`}>
        <button
          onClick={createNewNote}
          className={`w-full px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
            state.settings.theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <Plus size={20} />
          <span>New Note</span>
        </button>
      </div>

      {/* Search */}
      <div className={`p-4 ${
        state.settings.theme === 'dark' 
          ? 'border-b border-gray-700' 
          : 'border-b border-gray-200'
      }`}>
        <div className="relative">
          <Search size={20} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
            state.settings.theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
          }`} />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              state.settings.theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto">
        {state.isLoading ? (
          <div className={`p-4 text-center ${
            state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>Loading notes...</div>
        ) : (
          <>
            {/* Pinned Notes */}
            {pinnedNotes.length > 0 && (
              <div>
                <div className={`px-4 py-2 text-sm font-medium sticky top-0 ${
                  state.settings.theme === 'dark'
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  📌 Pinned Notes
                </div>
                {pinnedNotes.map(note => (
                  <NoteItem
                    key={note.id}
                    note={note}
                    isActive={state.activeNote?.id === note.id}
                  />
                ))}
              </div>
            )}

            {/* Regular Notes */}
            {regularNotes.length > 0 && (
              <div>
                {pinnedNotes.length > 0 && (
                  <div className={`px-4 py-2 text-sm font-medium sticky top-0 ${
                    state.settings.theme === 'dark'
                      ? 'bg-gray-700 text-gray-300'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    📝 Notes
                  </div>
                )}
                {regularNotes.map(note => (
                  <NoteItem
                    key={note.id}
                    note={note}
                    isActive={state.activeNote?.id === note.id}
                  />
                ))}
              </div>
            )}

            {filteredNotes.length === 0 && (
              <div className={`p-8 text-center ${
                state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {searchTerm ? 'No notes match your search' : 'No notes yet'}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};