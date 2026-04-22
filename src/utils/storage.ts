import type { Note, Notes } from '../types';

const STORAGE_KEY = 'markdown-notes';

/**
 * 从 LocalStorage 加载所有笔记
 */
export const loadNotes = (): Notes => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load notes from localStorage:', error);
    return [];
  }
};

/**
 * 保存笔记列表到 LocalStorage
 */
export const saveNotes = (notes: Notes): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Failed to save notes to localStorage:', error);
  }
};

/**
 * 创建新笔记
 */
export const createNote = (): Note => {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    title: 'Untitled Note',
    content: '# New Note\n\nStart writing...',
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * 更新笔记内容
 */
export const updateNote = (note: Note, updates: Partial<Omit<Note, 'id' | 'createdAt'>>): Note => {
  return {
    ...note,
    ...updates,
    updatedAt: Date.now(),
  };
};

/**
 * 删除笔记
 */
export const deleteNote = (notes: Notes, noteId: string): Notes => {
  return notes.filter(note => note.id !== noteId);
};
