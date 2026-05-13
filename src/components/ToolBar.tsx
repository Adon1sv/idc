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
}

const ToolButton: React.FC<ToolButtonProps> = ({ icon, label, onClick, active }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center px-3 py-1 hover:bg-gray-200 transition-colors ${
      active ? 'bg-blue-100' : ''
    }`}
    title={label}
  >
    <span className="text-gray-700">{icon}</span>
    {label && <span className="text-xs text-gray-600 mt-0.5">{label}</span>}
  </button>
);

export const ToolBar: React.FC = () => {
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

  return (
    <div className="bg-gray-100 border-b border-gray-300 flex items-center px-1">
      <ToolButton icon={<Menu size={18} />} onClick={toggleSidebar} label="导航" />
      <div className="w-px h-8 bg-gray-300 mx-1" />
      <ToolButton icon={<FolderOpen size={18} />} onClick={openFile} label="打开" />
      <ToolButton icon={<Save size={18} />} label="保存" />
      <div className="w-px h-8 bg-gray-300 mx-1" />
      <ToolButton icon={<ChevronLeft size={18} />} onClick={goPrev} label="上一页" />
      <ToolButton icon={<ChevronRight size={18} />} onClick={goNext} label="下一页" />
      <div className="w-px h-8 bg-gray-300 mx-1" />
      <ToolButton icon={<ZoomIn size={18} />} label="放大" />
      <ToolButton icon={<ZoomOut size={18} />} label="缩小" />
      <div className="w-px h-8 bg-gray-300 mx-1" />
      <ToolButton icon={<Bookmark size={18} />} onClick={handleAddBookmark} label="书签" />
      <ToolButton icon={<Search size={18} />} onClick={toggleSearch} label="搜索" />
      <ToolButton icon={<Settings size={18} />} onClick={toggleSettings} label="设置" />
    </div>
  );
};
