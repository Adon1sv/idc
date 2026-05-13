import { useState, useRef, useEffect, useCallback } from 'react';
import ePub, { Book, Rendition } from 'epubjs';
import { useReaderStore } from '@/store/useReaderStore';

export const useReader = () => {
  const [book, setBook] = useState<Book | null>(null);
  const [rendition, setRendition] = useState<Rendition | null>(null);
  const [toc, setToc] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { setBookTitle, setCurrentChapter, setProgress } = useReaderStore();

  const openFile = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const url = URL.createObjectURL(file);
      const newBook = ePub(url);
      
      await newBook.opened;
      setBook(newBook);
      setBookTitle(file.name.replace('.epub', ''));
      
      const newToc = await newBook.loaded.navigation;
      setToc(newToc.toc);
      
      if (viewerRef.current) {
        const newRendition = newBook.renderTo(viewerRef.current, {
          width: '100%',
          height: '100%',
          spread: 'none',
        });
        
        newRendition.themes.default({
          body: {
            margin: '0 !important',
            padding: '20px !important',
          },
        });
        
        await newRendition.display();
        setRendition(newRendition);
        
        newRendition.on('relocated', (location) => {
          setProgress(location.start.percentage * 100);
          if (location.start.displayed) {
            setCurrentChapter(location.start.displayed.page);
          }
        });
      }
    } catch (error) {
      console.error('Error loading EPUB:', error);
      alert('无法加载EPUB文件，请尝试另一个文件。');
    } finally {
      setLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [setBookTitle, setCurrentChapter, setProgress]);

  const goPrev = useCallback(() => {
    rendition?.prev();
  }, [rendition]);

  const goNext = useCallback(() => {
    rendition?.next();
  }, [rendition]);

  const goTo = useCallback((href: string) => {
    rendition?.display(href);
  }, [rendition]);

  useEffect(() => {
    return () => {
      if (book) {
        book.destroy();
      }
    };
  }, [book]);

  return {
    book,
    rendition,
    toc,
    loading,
    viewerRef,
    fileInputRef,
    openFile,
    handleFileChange,
    goPrev,
    goNext,
    goTo,
  };
};
