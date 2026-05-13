import React, { useState } from 'react';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';

interface MenuItemProps {
  label: string;
  items: { label: string; onClick?: () => void; shortcut?: string }[];
}

const MenuItem: React.FC<MenuItemProps> = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="px-3 py-1 text-sm hover:bg-gray-700 text-white">
        {label}
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 bg-white border border-gray-300 shadow-lg min-w-48 z-50">
          {items.map((item, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-blue-100 flex justify-between items-center"
              onClick={() => {
                item.onClick?.();
                setIsOpen(false);
              }}
            >
              <span>{item.label}</span>
              {item.shortcut && (
                <span className="text-gray-500 text-xs">{item.shortcut}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const MenuBar: React.FC = () => {
  const { toggleSearch, toggleSettings } = useReaderStore();
  const { openFile, goPrev, goNext } = useReader();

  return (
    <div className="bg-gray-800 flex items-center">
      <MenuItem 
        label="文件"
        items={[
          { label: '打开...', onClick: openFile, shortcut: 'Ctrl+O' },
          { label: '保存书签', shortcut: 'Ctrl+S' },
          { label: '关闭', shortcut: 'Ctrl+W' },
        ]}
      />
      <MenuItem 
        label="编辑"
        items={[
          { label: '查找', onClick: toggleSearch, shortcut: 'Ctrl+F' },
          { label: '添加书签' },
        ]}
      />
      <MenuItem 
        label="视图"
        items={[
          { label: '上一页', onClick: goPrev, shortcut: 'PageUp' },
          { label: '下一页', onClick: goNext, shortcut: 'PageDown' },
          { label: '放大' },
          { label: '缩小' },
        ]}
      />
      <MenuItem 
        label="工具"
        items={[
          { label: '设置', onClick: toggleSettings },
        ]}
      />
      <MenuItem 
        label="帮助"
        items={[
          { label: '关于 EPUB 阅读器' },
        ]}
      />
    </div>
  );
};
