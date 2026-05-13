import React from 'react';
import {
  FolderOpen,
  Save,
  BookOpen,
  Search,
  Settings,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Bookmark,
  Menu,
} from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';

interface ToolButtonProps {
  icon: React.ReactNode;
  label?: string;
  onClick?: () => void;
  active?: boolean;
  theme: 'light' | 'sepia' | 'dark';
}

const ToolButton: React.FC<ToolButtonProps> = ({ icon, label, onClick, active, theme }) => {
  const getStyles = () => {
    switch (theme) {
      case 'sepia':
        return {
          hover: 'hover:bg-amber-200',
          active: 'bg-amber-300',
          iconColor: 'text-amber-800',
          labelColor: 'text-amber-700',
        };
      case 'dark':
        return {
          hover: 'hover:bg-gray-700',
          active: 'bg-blue-900',
          iconColor: 'text-gray-300',
          labelColor: 'text-gray-400',
        };
      default:
        return {
          hover: 'hover:bg-gray-200',
          active: 'bg-blue-100',
          iconColor: 'text-gray-700',
          labelColor: 'text-gray-600',
        };
    }
  };

  const styles = getStyles();

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center px-3 py-1 ${styles.hover} transition-colors ${
        active ? styles.active : ''
      }`}
      title={label}
    >
      <span className={styles.iconColor}>{icon}</span>
      {label && <span className={`text-xs ${styles.labelColor} mt-0.5`}>{label}</span>}
    </button>
  );
};

interface ToolBarProps {
  theme: 'light' | 'sepia' | 'dark';
}

export const ToolBar: React.FC<ToolBarProps> = ({ theme }) => {
  const { toggleSidebar, toggleSearch, toggleSettings, addBookmark, bookTitle } = useReaderStore();
  const { openFile, goPrev, goNext, rendition } = useReader();

  const handleAddBookmark = () => {
    if (bookTitle !== '未打开书籍') {
      addBookmark({
        bookTitle,
        chapter: '当前章节',
        position: 0,
      });
    }
  };

  const getBarStyles = () => {
    switch (theme) {
      case 'sepia':
        return { bg: 'bg-amber-100', border: 'border-amber-300', divider: 'bg-amber-300' };
      case 'dark':
        return { bg: 'bg-gray-800', border: 'border-gray-700', divider: 'bg-gray-600' };
      default:
        return { bg: 'bg-gray-100', border: 'border-gray-300', divider: 'bg-gray-300' };
    }
  };

  const barStyles = getBarStyles();

  return (
    <div className={`${barStyles.bg} border-b ${barStyles.border} flex items-center px-1`}>
      <ToolButton theme={theme} icon={<Menu size={18} />} onClick={toggleSidebar} label="导航" />
      <div className={`w-px h-8 ${barStyles.divider} mx-1`} />
      <ToolButton theme={theme} icon={<FolderOpen size={18} />} onClick={openFile} label="打开" />
      <ToolButton theme={theme} icon={<Save size={18} />} label="保存" />
      <div className={`w-px h-8 ${barStyles.divider} mx-1`} />
      <ToolButton theme={theme} icon={<ChevronLeft size={18} />} onClick={goPrev} label="上一页" />
      <ToolButton theme={theme} icon={<ChevronRight size={18} />} onClick={goNext} label="下一页" />
      <div className={`w-px h-8 ${barStyles.divider} mx-1`} />
      <ToolButton theme={theme} icon={<ZoomIn size={18} />} label="放大" />
      <ToolButton theme={theme} icon={<ZoomOut size={18} />} label="缩小" />
      <div className={`w-px h-8 ${barStyles.divider} mx-1`} />
      <ToolButton theme={theme} icon={<Bookmark size={18} />} onClick={handleAddBookmark} label="书签" />
      <ToolButton theme={theme} icon={<Search size={18} />} onClick={toggleSearch} label="搜索" />
      <ToolButton theme={theme} icon={<Settings size={18} />} onClick={toggleSettings} label="设置" />
    </div>
  );
};
