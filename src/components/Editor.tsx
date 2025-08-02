import React, { useState, useEffect } from 'react';
import { Save, Lock, Unlock, Lightbulb, BookOpen, CheckCircle } from 'lucide-react';
import { useNotes } from '../contexts/NotesContext';
import { useRichTextEditor } from '../hooks/useRichTextEditor';
import { aiService } from '../services/ai';
import { encryptionService } from '../services/encryption';
import { RichTextToolbar } from './RichTextToolbar';
import { AIInsights } from './AIInsights';
import { GlossaryTooltip } from './GlossaryTooltip';
import { PasswordModal } from './PasswordModal';

export const Editor: React.FC = () => {
  const { state, dispatch } = useNotes();
  const [title, setTitle] = useState('');
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [decryptedContent, setDecryptedContent] = useState('');
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const {
    editorRef,
    editorState,
    toggleBold,
    toggleItalic,
    toggleUnderline,
    setAlignment,
    setFontSize,
    handleInput,
    getPlainText,
    glossaryTerms,
    setGlossaryTerms,
    grammarErrors,
    setGrammarErrors,
    updateContent,
  } = useRichTextEditor();

  useEffect(() => {
    if (state.activeNote) {
      setTitle(state.activeNote.title);
      if (state.activeNote.isEncrypted) {
        setIsDecrypted(false);
        updateContent('');
      } else {
        setIsDecrypted(true);
        updateContent(state.activeNote.content);
      }
    } else {
      setTitle('');
      updateContent('');
      setIsDecrypted(true);
    }
  }, [state.activeNote, updateContent]);

  const saveNote = async () => {
    if (!state.activeNote) return;

    let contentToSave = editorState.content;
    
    if (state.activeNote.isEncrypted && isDecrypted) {
      // If the note is encrypted and we're editing decrypted content, we need the password
      setIsPasswordModalOpen(true);
      return;
    }

    const updatedNote = {
      ...state.activeNote,
      title,
      content: contentToSave,
      updatedAt: new Date(),
    };

    dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
  };

  const handlePasswordSubmit = async (password: string, isNewPassword: boolean = false) => {
    if (!state.activeNote) return;

    try {
      let contentToSave = editorState.content;

      if (isNewPassword) {
        // Encrypting for the first time
        contentToSave = encryptionService.encrypt(editorState.content, password);
        const updatedNote = {
          ...state.activeNote,
          title,
          content: contentToSave,
          isEncrypted: true,
          updatedAt: new Date(),
        };
        dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
      } else if (state.activeNote.isEncrypted && !isDecrypted) {
        // Decrypting existing note
        const decrypted = encryptionService.decrypt(state.activeNote.content, password);
        setDecryptedContent(decrypted);
        updateContent(decrypted);
        setIsDecrypted(true);
      } else if (state.activeNote.isEncrypted && isDecrypted) {
        // Saving encrypted note
        contentToSave = encryptionService.encrypt(editorState.content, password);
        const updatedNote = {
          ...state.activeNote,
          title,
          content: contentToSave,
          updatedAt: new Date(),
        };
        dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
      }

      setIsPasswordModalOpen(false);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const toggleEncryption = () => {
    if (!state.activeNote) return;

    if (state.activeNote.isEncrypted) {
      // Remove encryption
      if (confirm('Remove password protection from this note?')) {
        const updatedNote = {
          ...state.activeNote,
          isEncrypted: false,
          content: editorState.content,
          updatedAt: new Date(),
        };
        dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
        setIsDecrypted(true);
      }
    } else {
      // Add encryption
      setIsPasswordModalOpen(true);
    }
  };

  const generateAIInsights = async () => {
    if (!state.activeNote || !state.settings.aiFeatures) return;

    setIsGeneratingAI(true);
    try {
      const plainText = getPlainText();
      if (plainText.trim()) {
        const [summary, themes, glossary, grammar] = await Promise.all([
          aiService.summarizeNote(plainText),
          aiService.extractThemes(plainText),
          aiService.generateGlossary(plainText),
          aiService.checkGrammar(plainText),
        ]);

        const updatedNote = {
          ...state.activeNote,
          summary,
          themes,
          glossaryTerms: glossary,
        };

        dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
        setGlossaryTerms(glossary);
        setGrammarErrors(grammar);
        setShowAIInsights(true);
      }
    } catch (error) {
      console.error('Error generating AI insights:', error);
      alert('Failed to generate AI insights. Please check your API key.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  if (!state.activeNote) {
    return (
      <div className={`flex-1 flex items-center justify-center ${
        state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <div className="text-center">
          <BookOpen size={48} className={`mx-auto mb-4 ${
            state.settings.theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
          }`} />
          <p className="text-lg">Select a note to start editing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Title */}
      <div className={`p-6 ${
        state.settings.theme === 'dark' 
          ? 'border-b border-gray-700' 
          : 'border-b border-gray-200'
      }`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          className={`w-full text-2xl font-bold bg-transparent border-none outline-none ${
            state.settings.theme === 'dark'
              ? 'text-white placeholder-gray-500'
              : 'text-gray-900 placeholder-gray-400'
          }`}
        />
      </div>

      {/* Toolbar */}
      <div className={`p-4 ${
        state.settings.theme === 'dark'
          ? 'border-b border-gray-700 bg-gray-800'
          : 'border-b border-gray-200 bg-white'
      }`}>
        <div className="flex items-center justify-between">
          <RichTextToolbar
            toggleBold={toggleBold}
            toggleItalic={toggleItalic}
            toggleUnderline={toggleUnderline}
            setAlignment={setAlignment}
            setFontSize={setFontSize}
            formatting={editorState.formatting}
          />
          
          <div className="flex items-center space-x-2">
            {state.settings.aiFeatures && (
              <button
                onClick={generateAIInsights}
                disabled={isGeneratingAI}
                className="px-3 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg transition-colors flex items-center space-x-2"
              >
                <Lightbulb size={16} />
                <span>{isGeneratingAI ? 'Analyzing...' : 'AI Insights'}</span>
              </button>
            )}
            
            <button
              onClick={toggleEncryption}
              className={`px-3 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                state.activeNote.isEncrypted
                  ? (state.settings.theme === 'dark' 
                      ? 'bg-yellow-900 hover:bg-yellow-800 text-yellow-300'
                      : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800')
                  : (state.settings.theme === 'dark'
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700')
              }`}
            >
              {state.activeNote.isEncrypted ? <Lock size={16} /> : <Unlock size={16} />}
              <span>{state.activeNote.isEncrypted ? 'Encrypted' : 'Encrypt'}</span>
            </button>
            
            <button
              onClick={saveNote}
              className={`px-4 py-2 text-white rounded-lg transition-colors flex items-center space-x-2 ${
                state.settings.theme === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-500'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              <Save size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main Editor */}
        <div className="flex-1 flex flex-col">
          {state.activeNote.isEncrypted && !isDecrypted ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Lock size={48} className={`mx-auto mb-4 ${
                  state.settings.theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                }`} />
                <p className={`text-lg mb-4 ${
                  state.settings.theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>This note is password protected</p>
                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className={`px-4 py-2 text-white rounded-lg transition-colors ${
                    state.settings.theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-500'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  Enter Password
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="relative">
                <GlossaryTooltip
                  terms={glossaryTerms}
                  grammarErrors={grammarErrors}
                >
                  <div
                    ref={editorRef}
                    contentEditable
                    onInput={handleInput}
                    className={`min-h-96 w-full p-4 leading-relaxed outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 rounded-lg border ${
                      state.settings.theme === 'dark'
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                    style={{
                      fontSize: editorState.formatting.fontSize === 'small' ? '14px' 
                              : editorState.formatting.fontSize === 'large' ? '18px' 
                              : '16px',
                      textAlign: editorState.formatting.alignment,
                    }}
                    suppressContentEditableWarning={true}
                  />
                </GlossaryTooltip>
              </div>
            </div>
          )}
        </div>

        {/* AI Insights Panel */}
        {showAIInsights && state.activeNote.summary && (
          <div className={`w-80 ${
            state.settings.theme === 'dark'
              ? 'border-l border-gray-700 bg-gray-800'
              : 'border-l border-gray-200 bg-gray-50'
          }`}>
            <AIInsights
              note={state.activeNote}
              onClose={() => setShowAIInsights(false)}
            />
          </div>
        )}
      </div>

      {/* Password Modal */}
      <PasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSubmit={handlePasswordSubmit}
        isNewPassword={!state.activeNote.isEncrypted}
      />
    </div>
  );
};