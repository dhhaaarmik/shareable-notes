import { Note, AppSettings } from '../types';

const NOTES_KEY = 'notes-app-notes';
const SETTINGS_KEY = 'notes-app-settings';

export const storageService = {
  async getNotes(): Promise<Note[]> {
    try {
      const data = localStorage.getItem(NOTES_KEY);
      if (data) {
        const notes = JSON.parse(data);
        return notes.map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading notes:', error);
      return [];
    }
  },

  async saveNotes(notes: Note[]): Promise<void> {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  },

  async getSettings(): Promise<AppSettings> {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      if (data) {
        return JSON.parse(data);
      }
      return {
        theme: 'light',
        autoSave: true,
        aiFeatures: true,
      };
    } catch (error) {
      console.error('Error loading settings:', error);
      return {
        theme: 'light',
        autoSave: true,
        aiFeatures: true,
      };
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },
};