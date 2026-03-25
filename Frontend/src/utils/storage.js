/**
 * Safe Local Storage Helpers
 */
import { STORAGE_KEYS } from './constants';

export const storage = {

  setItem: (key, value) => {
    if (typeof window !== "undefined") {
      try {
        const serializedValue = JSON.stringify(value);
        localStorage.setItem(key, serializedValue);
      } catch (e) {
        console.error("Error saving to localStorage", e);
      }
    }
  },

  getItem: (key) => {
    if (typeof window !== "undefined") {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (e) {
        console.error("Error reading from localStorage", e);
        return null;
      }
    }
    return null;
  },

  removeItem: (key) => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key);
    }
  },
  
  clear: () => {
    if (typeof window !== "undefined") {
      localStorage.clear();
    }
  }
};
