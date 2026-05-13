import React from 'react';
import { MenuBar } from '@/components/MenuBar';
import { ToolBar } from '@/components/ToolBar';
import { Sidebar } from '@/components/Sidebar';
import { SettingsPanel } from '@/components/SettingsPanel';
import { SearchPanel } from '@/components/SearchPanel';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';
import { BookOpen } from 'lucide-react';

export default function Home() {
  const { 
    bookTitle, 
    progress, 
    sidebarVisible, 
    searchVisible, 
    settingsVisible,
    toggleSearch, 
    toggleSettings,
    settings,
  } = useReaderStore();
  
  const { 
    viewerRef, 
    fileInputRef, 
    handleFileChange, 
    loading,
    book,
  } = useReader();

  const getThemeColors = () => {
    switch (settings.theme) {
      case 'sepia':
        return { bg: 'bg-amber-50', text: 'text-gray-800' };
      case 'dark':
        return { bg: 'bg-gray-800', text: 'text-gray-200' };
      default:
        return { bg: 'bg-white', text: 'text-gray-900' };
    }
  };

  const themeColors = getThemeColors();

  return (
    <div className="h-screen flex flex-col bg-gray-200">
      {/* 标题栏 */}
      <div className="bg-blue-800 text-white px-4 py-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white rounded-sm" />
          <span className="text-sm font-medium">EPUB 阅读器 - {bookTitle}</span>
        </div>
      </div>

      {/* 菜单栏 */}
      <MenuBar />

      {/* 工具栏 */}
      <ToolBar />

      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 侧边栏 */}
        <Sidebar visible={sidebarVisible} />

        {/* 阅读器区域 */}
        <div className={`flex-1 flex flex-col relative ${themeColors.bg}`}>
          {/* 内容区 */}
          <div 
            ref={viewerRef} 
            className="flex-1 overflow-hidden"
            style={{
              fontSize: `${settings.fontSize}px`,
              lineHeight: settings.lineHeight,
              fontFamily: settings.fontFamily,
            }}
          >
            {!book && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-gray-500">
                <BookOpen size={64} className="mb-4 opacity-50" />
                <h2 className="text-xl font-medium mb-2">打开 EPUB 文件</h2>
                <p className="text-sm">点击工具栏的"打开"按钮或使用快捷键 Ctrl+O</p>
              </div>
            )}
            {loading && (
              <div className="h-full flex items-center justify-center text-gray-500">
                <div className="animate-pulse">加载中...</div>
              </div>
            )}
          </div>

          {/* 状态栏 */}
          <div className="bg-gray-100 border-t border-gray-300 px-4 py-1 flex items-center justify-between text-xs text-gray-600">
            <div className="flex items-center gap-4">
              <span>第 {Math.round(progress)}%</span>
            </div>
            <div>
              {bookTitle !== '未打开书籍' && bookTitle}
            </div>
          </div>

          {/* 搜索面板 */}
          <SearchPanel visible={searchVisible} onClose={toggleSearch} />
        </div>
      </div>

      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".epub"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* 设置面板 */}
      <SettingsPanel visible={settingsVisible} onClose={toggleSettings} />
    </div>
  );
}