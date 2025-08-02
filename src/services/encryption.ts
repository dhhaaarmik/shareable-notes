import CryptoJS from 'crypto-js';

export const encryptionService = {
  encrypt(text: string, password: string): string {
    try {
      return CryptoJS.AES.encrypt(text, password).toString();
    } catch (error) {
      console.error('Encryption error:', error);
      throw new Error('Failed to encrypt content');
    }
  },

  decrypt(encryptedText: string, password: string): string {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedText, password);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      if (!decrypted) {
        throw new Error('Invalid password');
      }
      return decrypted;
    } catch (error) {
      console.error('Decryption error:', error);
      throw new Error('Failed to decrypt content - invalid password');
    }
  },

  hashPassword(password: string): string {
    return CryptoJS.SHA256(password).toString();
  }
};