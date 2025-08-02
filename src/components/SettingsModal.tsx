import React from 'react';
import { X, Moon, Sun, Zap, Save } from 'lucide-react';
import { useNotes } from '../contexts/NotesContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useNotes();

  if (!isOpen) return null;

  const updateSetting = (key: keyof typeof state.settings, value: any) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { [key]: value },
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 w-full max-w-md mx-4 ${
        state.settings.theme === 'dark' ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-lg font-semibold ${
            state.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>Settings</h3>
          <button
            onClick={onClose}
            className={`p-1 rounded transition-colors ${
              state.settings.theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-400' 
                : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Theme */}
          <div>
            <label className={`block text-sm font-medium mb-3 ${
              state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Theme
            </label>
            <div className="flex space-x-3">
              <button
                onClick={() => updateSetting('theme', 'light')}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors text-sm
                  ${state.settings.theme === 'light'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : (state.settings.theme === 'dark'
                        ? 'border-gray-600 hover:bg-gray-700 text-gray-300'
                        : 'border-gray-300 hover:bg-gray-50 text-gray-700')
                  }
                `}
              >
                <Sun size={16} />
                <span>Light</span>
              </button>
              <button
                onClick={() => updateSetting('theme', 'dark')}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors text-sm
                  ${state.settings.theme === 'dark'
                    ? 'border-blue-500 bg-blue-900 text-blue-300'
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                  }
                `}
              >
                <Moon size={16} />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* Auto Save */}
          <div className="flex items-center justify-between">
            <div>
              <label className={`text-sm font-medium ${
                state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>Auto Save</label>
              <p className={`text-xs ${
                state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>Automatically save changes as you type</p>
            </div>
            <button
              onClick={() => updateSetting('autoSave', !state.settings.autoSave)}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                ${state.settings.autoSave ? 'bg-blue-600' : 'bg-gray-200'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${state.settings.autoSave ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {/* AI Features */}
          <div className="flex items-center justify-between">
            <div>
              <label className={`text-sm font-medium ${
                state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>AI Features</label>
              <p className={`text-xs ${
                state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>Enable AI-powered insights and grammar checking</p>
            </div>
            <button
              onClick={() => updateSetting('aiFeatures', !state.settings.aiFeatures)}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                ${state.settings.aiFeatures ? 'bg-blue-600' : 'bg-gray-200'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${state.settings.aiFeatures ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {/* Storage Info */}
          <div className={`pt-4 border-t ${
            state.settings.theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <h4 className={`text-sm font-medium mb-2 ${
              state.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>Storage</h4>
            <div className={`text-xs space-y-1 ${
              state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <p>Notes: {state.notes.length} items</p>
              <p>Storage: Local Browser Storage</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <button
            onClick={onClose}
            className={`px-4 py-2 text-white rounded-lg transition-colors flex items-center space-x-2 ${
              state.settings.theme === 'dark'
                ? 'bg-blue-600 hover:bg-blue-500'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            <Save size={16} />
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};