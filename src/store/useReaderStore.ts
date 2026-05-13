import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Bookmark {
  id: string;
  bookTitle: string;
  chapter: string;
  position: number;
  timestamp: string;
}

interface Settings {
  theme: 'light' | 'sepia' | 'dark';
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
}

interface ReaderState {
  bookTitle: string;
  currentChapter: string;
  progress: number;
  bookmarks: Bookmark[];
  settings: Settings;
  sidebarVisible: boolean;
  searchVisible: boolean;
  settingsVisible: boolean;
  
  setBookTitle: (title: string) => void;
  setCurrentChapter: (chapter: string) => void;
  setProgress: (progress: number) => void;
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'timestamp'>) => void;
  removeBookmark: (id: string) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  toggleSidebar: () => void;
  toggleSearch: () => void;
  toggleSettings: () => void;
}

const defaultSettings: Settings = {
  theme: 'light',
  fontSize: 18,
  fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  lineHeight: 1.6,
};

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      bookTitle: '未打开书籍',
      currentChapter: '',
      progress: 0,
      bookmarks: [],
      settings: defaultSettings,
      sidebarVisible: true,
      searchVisible: false,
      settingsVisible: false,

      setBookTitle: (title) => set({ bookTitle: title }),
      setCurrentChapter: (chapter) => set({ currentChapter: chapter }),
      setProgress: (progress) => set({ progress }),
      
      addBookmark: (bookmark) => {
        const newBookmark: Bookmark = {
          ...bookmark,
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
        };
        set((state) => ({ bookmarks: [...state.bookmarks, newBookmark] }));
      },
      
      removeBookmark: (id) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== id),
        }));
      },
      
      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },
      
      toggleSidebar: () => set((state) => ({ sidebarVisible: !state.sidebarVisible })),
      toggleSearch: () => set((state) => ({ searchVisible: !state.searchVisible })),
      toggleSettings: () => set((state) => ({ settingsVisible: !state.settingsVisible })),
    }),
    {
      name: 'reader-storage',
      partialize: (state) => ({
        bookmarks: state.bookmarks,
        settings: state.settings,
      }),
    }
  )
);
