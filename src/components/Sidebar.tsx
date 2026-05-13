import React, { useState } from 'react';
import { BookOpen, Bookmark } from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';

interface SidebarProps {
  visible: boolean;
  theme: 'light' | 'sepia' | 'dark';
}

export const Sidebar: React.FC<SidebarProps> = ({ visible, theme }) => {
  const [activeTab, setActiveTab] = useState<'toc' | 'bookmarks'>('toc');
  const { bookmarks, removeBookmark } = useReaderStore();
  const { toc, goTo } = useReader();

  if (!visible) return null;

  const getStyles = () => {
    switch (theme) {
      case 'sepia':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-300',
          tabBg: 'bg-amber-100',
          tabActive: 'bg-amber-50 border-amber-500 text-amber-700',
          tabInactive: 'text-amber-700 hover:bg-amber-200',
          itemHover: 'hover:bg-amber-200',
          itemText: 'text-amber-900',
          itemHoverBorder: 'hover:border-amber-500',
          emptyText: 'text-amber-600',
          bookmarkBg: 'border-amber-200',
          bookmarkHover: 'hover:bg-amber-100',
          bookmarkText: 'text-amber-900',
          bookmarkSubtext: 'text-amber-600',
        };
      case 'dark':
        return {
          bg: 'bg-gray-800',
          border: 'border-gray-700',
          tabBg: 'bg-gray-850',
          tabActive: 'bg-gray-800 border-blue-500 text-blue-400',
          tabInactive: 'text-gray-400 hover:bg-gray-700',
          itemHover: 'hover:bg-gray-700',
          itemText: 'text-gray-200',
          itemHoverBorder: 'hover:border-blue-500',
          emptyText: 'text-gray-500',
          bookmarkBg: 'border-gray-700',
          bookmarkHover: 'hover:bg-gray-700',
          bookmarkText: 'text-gray-100',
          bookmarkSubtext: 'text-gray-400',
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-300',
          tabBg: 'bg-gray-100',
          tabActive: 'bg-white border-blue-500 text-blue-600',
          tabInactive: 'text-gray-600 hover:bg-gray-100',
          itemHover: 'hover:bg-blue-100',
          itemText: 'text-gray-700',
          itemHoverBorder: 'hover:border-blue-500',
          emptyText: 'text-gray-500',
          bookmarkBg: 'border-gray-200',
          bookmarkHover: 'hover:bg-blue-50',
          bookmarkText: 'text-gray-800',
          bookmarkSubtext: 'text-gray-500',
        };
    }
  };

  const styles = getStyles();

  const renderTocItem = (item: any, level: number = 0) => (
    <div key={item.href} className="toc-item">
      <button
        onClick={() => goTo(item.href)}
        className={`w-full text-left px-3 py-1.5 text-sm ${styles.itemHover} ${styles.itemText} border-l-2 border-transparent ${styles.itemHoverBorder}`}
        style={{ paddingLeft: `${12 + level * 12}px` }}
      >
        {item.label}
      </button>
      {item.subitems && item.subitems.map((sub: any) => renderTocItem(sub, level + 1))}
    </div>
  );

  return (
    <div className={`w-64 ${styles.bg} border-r ${styles.border} flex flex-col h-full`}>
      <div className={`flex border-b ${styles.border}`}>
        <button
          onClick={() => setActiveTab('toc')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-colors ${
            activeTab === 'toc' 
              ? `${styles.tabBg} border-b-2 ${styles.tabActive}` 
              : styles.tabInactive
          }`}
        >
          <BookOpen size={16} />
          <span>目录</span>
        </button>
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-colors ${
            activeTab === 'bookmarks' 
              ? `${styles.tabBg} border-b-2 ${styles.tabActive}` 
              : styles.tabInactive
          }`}
        >
          <Bookmark size={16} />
          <span>书签</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'toc' ? (
          <div className="py-2">
            {toc.length > 0 ? (
              toc.map((item) => renderTocItem(item))
            ) : (
              <div className={`px-3 py-4 text-sm ${styles.emptyText} text-center`}>
                请先打开一个 EPUB 文件
              </div>
            )}
          </div>
        ) : (
          <div className="py-2">
            {bookmarks.length > 0 ? (
              bookmarks.map((bookmark) => (
                <div key={bookmark.id} className={`px-3 py-2 border-b ${styles.bookmarkBg} ${styles.bookmarkHover} group`}>
                  <div className={`text-sm font-medium ${styles.bookmarkText}`}>{bookmark.chapter}</div>
                  <div className={`text-xs ${styles.bookmarkSubtext} mt-0.5`}>
                    {new Date(bookmark.timestamp).toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => removeBookmark(bookmark.id)}
                    className="text-xs text-red-500 mt-1 opacity-0 group-hover:opacity-100 hover:underline"
                  >
                    删除
                  </button>
                </div>
              ))
            ) : (
              <div className={`px-3 py-4 text-sm ${styles.emptyText} text-center`}>
                暂无书签
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
