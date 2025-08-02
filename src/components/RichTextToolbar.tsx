import React from 'react';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Type } from 'lucide-react';
import { EditorState } from '../types';
import { useNotes } from '../contexts/NotesContext';

interface RichTextToolbarProps {
  toggleBold: () => void;
  toggleItalic: () => void;
  toggleUnderline: () => void;
  setAlignment: (alignment: 'left' | 'center' | 'right') => void;
  setFontSize: (size: 'small' | 'normal' | 'large') => void;
  formatting: EditorState['formatting'];
}

export const RichTextToolbar: React.FC<RichTextToolbarProps> = ({
  toggleBold,
  toggleItalic,
  toggleUnderline,
  setAlignment,
  setFontSize,
  formatting,
}) => {
  const { state } = useNotes();

  const ToolbarButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
    title: string;
  }> = ({ onClick, isActive, children, title }) => (
    <button
      onClick={onClick}
      title={title}
      className={`
        p-2 rounded transition-colors
        ${isActive 
          ? (state.settings.theme === 'dark'
              ? 'bg-blue-900 text-blue-300 border border-blue-700'
              : 'bg-blue-100 text-blue-700 border border-blue-200')
          : (state.settings.theme === 'dark'
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-gray-100 text-gray-600')
        }
      `}
    >
      {children}
    </button>
  );

  return (
    <div className="flex items-center space-x-1">
      {/* Text Formatting */}
      <div className={`flex items-center space-x-1 pr-3 border-r ${
        state.settings.theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
      }`}>
        <ToolbarButton
          onClick={toggleBold}
          isActive={formatting.bold}
          title="Bold (Ctrl+B)"
        >
          <Bold size={16} />
        </ToolbarButton>
        
        <ToolbarButton
          onClick={toggleItalic}
          isActive={formatting.italic}
          title="Italic (Ctrl+I)"
        >
          <Italic size={16} />
        </ToolbarButton>
        
        <ToolbarButton
          onClick={toggleUnderline}
          isActive={formatting.underline}
          title="Underline (Ctrl+U)"
        >
          <Underline size={16} />
        </ToolbarButton>
      </div>

      {/* Alignment */}
      <div className={`flex items-center space-x-1 pr-3 border-r ${
        state.settings.theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
      }`}>
        <ToolbarButton
          onClick={() => setAlignment('left')}
          isActive={formatting.alignment === 'left'}
          title="Align Left"
        >
          <AlignLeft size={16} />
        </ToolbarButton>
        
        <ToolbarButton
          onClick={() => setAlignment('center')}
          isActive={formatting.alignment === 'center'}
          title="Align Center"
        >
          <AlignCenter size={16} />
        </ToolbarButton>
        
        <ToolbarButton
          onClick={() => setAlignment('right')}
          isActive={formatting.alignment === 'right'}
          title="Align Right"
        >
          <AlignRight size={16} />
        </ToolbarButton>
      </div>

      {/* Font Size */}
      <div className="flex items-center space-x-1">
        <Type size={16} className={state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
        <select
          value={formatting.fontSize}
          onChange={(e) => setFontSize(e.target.value as 'small' | 'normal' | 'large')}
          className={`px-2 py-1 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            state.settings.theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="small">Small</option>
          <option value="normal">Normal</option>
          <option value="large">Large</option>
        </select>
      </div>
    </div>
  );
};