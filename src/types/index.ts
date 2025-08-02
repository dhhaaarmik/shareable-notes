export interface Note {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isEncrypted: boolean;
  createdAt: Date;
  updatedAt: Date;
  summary?: string;
  themes?: string[];
  glossaryTerms?: GlossaryTerm[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  startIndex: number;
  endIndex: number;
}

export interface GrammarError {
  text: string;
  suggestion: string;
  startIndex: number;
  endIndex: number;
  type: 'grammar' | 'spelling' | 'style';
}

export interface EditorState {
  content: string;
  selection: {
    start: number;
    end: number;
  };
  formatting: {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    fontSize: 'small' | 'normal' | 'large';
    alignment: 'left' | 'center' | 'right';
  };
}

export interface AppSettings {
  theme: 'light' | 'dark';
  autoSave: boolean;
  aiFeatures: boolean;
}