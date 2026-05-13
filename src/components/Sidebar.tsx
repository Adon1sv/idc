import React, { useState } from 'react';
import { BookOpen, Bookmark } from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';

interface SidebarProps {
  visible: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ visible }) => {
  const [activeTab, setActiveTab] = useState<'toc' | 'bookmarks'>('toc');
  const { bookmarks, removeBookmark } = useReaderStore();
  const { toc, goTo } = useReader();

  if (!visible) return null;

  const renderTocItem = (item: any, level: number = 0) => (
    <div key={item.href} className="toc-item">
      <button
        onClick={() => goTo(item.href)}
        className="w-full text-left px-3 py-1.5 text-sm hover:bg-blue-100 text-gray-700 border-l-2 border-transparent hover:border-blue-500"
        style={{ paddingLeft: `${12 + level * 12}px` }}
      >
        {item.label}
      </button>
      {item.subitems && item.subitems.map((sub: any) => renderTocItem(sub, level + 1))}
    </div>
  );

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-300 flex flex-col h-full">
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setActiveTab('toc')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-colors ${
            activeTab === 'toc' 
              ? 'bg-white border-b-2 border-blue-500 text-blue-600' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <BookOpen size={16} />
          <span>目录</span>
        </button>
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-colors ${
            activeTab === 'bookmarks' 
              ? 'bg-white border-b-2 border-blue-500 text-blue-600' 
              : 'text-gray-600 hover:bg-gray-100'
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
              <div className="px-3 py-4 text-sm text-gray-500 text-center">
                请先打开一个EPUB文件
              </div>
            )}
          </div>
        ) : (
          <div className="py-2">
            {bookmarks.length > 0 ? (
              bookmarks.map((bookmark) => (
                <div key={bookmark.id} className="px-3 py-2 border-b border-gray-200 hover:bg-blue-50 group">
                  <div className="text-sm font-medium text-gray-800">{bookmark.chapter}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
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
              <div className="px-3 py-4 text-sm text-gray-500 text-center">
                暂无书签
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
