import { GlossaryTerm, GrammarError } from '../types';

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_BASE = 'https://api.openai.com/v1';

class AIService {
  private async makeRequest(endpoint: string, data: any) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  }

  async generateGlossary(content: string): Promise<GlossaryTerm[]> {
    if (!content.trim()) return [];

    try {
      const response = await this.makeRequest('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that identifies important terms in text and provides concise definitions. Return a JSON array of objects with "term" and "definition" properties for 3-5 key terms from the text.',
          },
          {
            role: 'user',
            content: `Analyze this text and identify 3-5 important terms that would benefit from definitions:\n\n${content}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 800,
      });

      const termsData = JSON.parse(response.choices[0].message.content);
      const glossaryTerms: GlossaryTerm[] = [];

      termsData.forEach((item: { term: string; definition: string }) => {
        const regex = new RegExp(`\\b${item.term}\\b`, 'gi');
        let match;
        
        while ((match = regex.exec(content)) !== null) {
          glossaryTerms.push({
            term: item.term,
            definition: item.definition,
            startIndex: match.index,
            endIndex: match.index + match[0].length,
          });
        }
      });

      return glossaryTerms;
    } catch (error) {
      console.error('Error generating glossary:', error);
      return [];
    }
  }

  async checkGrammar(content: string): Promise<GrammarError[]> {
    if (!content.trim()) return [];

    try {
      const response = await this.makeRequest('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a grammar checker. Analyze the text and return a JSON array of grammar errors with "text" (the error), "suggestion" (correction), and "type" (grammar/spelling/style) properties.',
          },
          {
            role: 'user',
            content: `Check this text for grammar, spelling, and style errors:\n\n${content}`,
          },
        ],
        temperature: 0.1,
        max_tokens: 1000,
      });

      const errorsData = JSON.parse(response.choices[0].message.content);
      const grammarErrors: GrammarError[] = [];

      errorsData.forEach((error: { text: string; suggestion: string; type: string }) => {
        const index = content.indexOf(error.text);
        if (index !== -1) {
          grammarErrors.push({
            text: error.text,
            suggestion: error.suggestion,
            startIndex: index,
            endIndex: index + error.text.length,
            type: error.type as 'grammar' | 'spelling' | 'style',
          });
        }
      });

      return grammarErrors;
    } catch (error) {
      console.error('Error checking grammar:', error);
      return [];
    }
  }

  async summarizeNote(content: string): Promise<string> {
    if (!content.trim()) return '';

    try {
      const response = await this.makeRequest('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'Provide a concise 2-3 sentence summary of the main points in the given text.',
          },
          {
            role: 'user',
            content: content,
          },
        ],
        temperature: 0.3,
        max_tokens: 150,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('Error summarizing note:', error);
      return '';
    }
  }

  async extractThemes(content: string): Promise<string[]> {
    if (!content.trim()) return [];

    try {
      const response = await this.makeRequest('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'Extract 3-5 main themes or topics from the text. Return as a JSON array of strings.',
          },
          {
            role: 'user',
            content: content,
          },
        ],
        temperature: 0.3,
        max_tokens: 200,
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Error extracting themes:', error);
      return [];
    }
  }
}

export const aiService = new AIService();