import { useState, useRef, useCallback, useEffect } from 'react';
import { EditorState, GlossaryTerm, GrammarError } from '../types';

export const useRichTextEditor = (initialContent: string = '') => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editorState, setEditorState] = useState<EditorState>({
    content: initialContent,
    selection: { start: 0, end: 0 },
    formatting: {
      bold: false,
      italic: false,
      underline: false,
      fontSize: 'normal',
      alignment: 'left',
    },
  });

  const [glossaryTerms, setGlossaryTerms] = useState<GlossaryTerm[]>([]);
  const [grammarErrors, setGrammarErrors] = useState<GrammarError[]>([]);

  const updateContent = useCallback((newContent: string) => {
    setEditorState(prev => ({
      ...prev,
      content: newContent,
    }));
  }, []);

  const execCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      updateContent(editorRef.current.innerHTML);
    }
  }, [updateContent]);

  const toggleBold = useCallback(() => {
    execCommand('bold');
    setEditorState(prev => ({
      ...prev,
      formatting: { ...prev.formatting, bold: !prev.formatting.bold },
    }));
  }, [execCommand]);

  const toggleItalic = useCallback(() => {
    execCommand('italic');
    setEditorState(prev => ({
      ...prev,
      formatting: { ...prev.formatting, italic: !prev.formatting.italic },
    }));
  }, [execCommand]);

  const toggleUnderline = useCallback(() => {
    execCommand('underline');
    setEditorState(prev => ({
      ...prev,
      formatting: { ...prev.formatting, underline: !prev.formatting.underline },
    }));
  }, [execCommand]);

  const setAlignment = useCallback((alignment: 'left' | 'center' | 'right') => {
    const command = alignment === 'left' ? 'justifyLeft' 
                  : alignment === 'center' ? 'justifyCenter' 
                  : 'justifyRight';
    execCommand(command);
    setEditorState(prev => ({
      ...prev,
      formatting: { ...prev.formatting, alignment },
    }));
  }, [execCommand]);

  const setFontSize = useCallback((size: 'small' | 'normal' | 'large') => {
    const sizeValue = size === 'small' ? '1' : size === 'normal' ? '3' : '5';
    execCommand('fontSize', sizeValue);
    setEditorState(prev => ({
      ...prev,
      formatting: { ...prev.formatting, fontSize: size },
    }));
  }, [execCommand]);

  const handleInput = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const content = e.currentTarget.innerHTML;
    updateContent(content);
  }, [updateContent]);

  const getPlainText = useCallback(() => {
    const div = document.createElement('div');
    div.innerHTML = editorState.content;
    return div.textContent || div.innerText || '';
  }, [editorState.content]);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== editorState.content) {
      editorRef.current.innerHTML = editorState.content;
    }
  }, [editorState.content]);

  return {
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
  };
};