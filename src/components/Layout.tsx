import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Editor } from './Editor';
import { SettingsModal } from './SettingsModal';
import { useNotes } from '../contexts/NotesContext';

export const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { state } = useNotes();

  return (
    <div className={`flex h-screen ${state.settings.theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={`p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow ${
            state.settings.theme === 'dark' 
              ? 'bg-gray-800 text-white' 
              : 'bg-white text-gray-900'
          }`}
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed lg:relative lg:translate-x-0 z-40
        w-80 h-full ${
          state.settings.theme === 'dark' 
            ? 'bg-gray-800 border-r border-gray-700' 
            : 'bg-white border-r border-gray-200'
        }
        transition-transform duration-300 ease-in-out
      `}>
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className={`px-6 py-4 flex items-center justify-between ${
          state.settings.theme === 'dark' 
            ? 'bg-gray-800 border-b border-gray-700' 
            : 'bg-white border-b border-gray-200'
        }`}>
          <h1 className={`text-xl font-semibold ${
            state.settings.theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            {state.activeNote ? state.activeNote.title : 'Notes App'}
          </h1>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className={`p-2 rounded-lg transition-colors ${
              state.settings.theme === 'dark'
                ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Settings size={20} />
          </button>
        </header>

        {/* Editor */}
        <div className="flex-1 overflow-hidden">
          <Editor />
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};