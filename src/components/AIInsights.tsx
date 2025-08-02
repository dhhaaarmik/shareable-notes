import React from 'react';
import { X, Lightbulb, Tags, FileText } from 'lucide-react';
import { Note } from '../types';
import { useNotes } from '../contexts/NotesContext';

interface AIInsightsProps {
  note: Note;
  onClose: () => void;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ note, onClose }) => {
  const { state } = useNotes();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className={`p-4 flex items-center justify-between ${
        state.settings.theme === 'dark'
          ? 'border-b border-gray-700 bg-gray-800'
          : 'border-b border-gray-200 bg-white'
      }`}>
        <div className="flex items-center space-x-2">
          <Lightbulb size={20} className={state.settings.theme === 'dark' ? 'text-purple-400' : 'text-purple-600'} />
          <h3 className={`font-semibold ${state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI Insights</h3>
        </div>
        <button
          onClick={onClose}
          className={`p-1 rounded transition-colors ${
            state.settings.theme === 'dark' 
              ? 'hover:bg-gray-700 text-gray-400' 
              : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <X size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Summary */}
        {note.summary && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <FileText size={16} className={state.settings.theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />
              <h4 className={`font-medium ${state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Summary</h4>
            </div>
            <p className={`text-sm leading-relaxed p-3 rounded-lg ${
              state.settings.theme === 'dark'
                ? 'text-gray-300 bg-blue-900'
                : 'text-gray-700 bg-blue-50'
            }`}>
              {note.summary}
            </p>
          </div>
        )}

        {/* Themes */}
        {note.themes && note.themes.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Tags size={16} className={state.settings.theme === 'dark' ? 'text-green-400' : 'text-green-600'} />
              <h4 className={`font-medium ${state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Main Themes</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {note.themes.map((theme, index) => (
                <span
                  key={index}
                  className={`px-3 py-1 text-sm rounded-full ${
                    state.settings.theme === 'dark'
                      ? 'bg-green-900 text-green-300'
                      : 'bg-green-100 text-green-800'
                  }`}
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Glossary Terms */}
        {note.glossaryTerms && note.glossaryTerms.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb size={16} className={state.settings.theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'} />
              <h4 className={`font-medium ${state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Key Terms</h4>
            </div>
            <div className="space-y-3">
              {note.glossaryTerms.slice(0, 5).map((term, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  state.settings.theme === 'dark' ? 'bg-yellow-900' : 'bg-yellow-50'
                }`}>
                  <h5 className={`font-medium mb-1 ${
                    state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>{term.term}</h5>
                  <p className={`text-sm ${
                    state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>{term.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className={`p-4 rounded-lg ${
          state.settings.theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <h4 className={`font-medium mb-2 ${
            state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>Document Stats</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className={state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Words:</span>
              <span className="ml-2 font-medium">
                {note.content.split(/\s+/).filter(word => word.length > 0).length}
              </span>
            </div>
            <div>
              <span className={state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Characters:</span>
              <span className="ml-2 font-medium">{note.content.length}</span>
            </div>
            <div>
              <span className={state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Key Terms:</span>
              <span className="ml-2 font-medium">{note.glossaryTerms?.length || 0}</span>
            </div>
            <div>
              <span className={state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Themes:</span>
              <span className="ml-2 font-medium">{note.themes?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};