import React, { useState } from 'react';
import { useReaderStore } from '@/store/useReaderStore';
import { useReader } from '@/hooks/useReader';

interface MenuItemProps {
  label: string;
  items: { label: string; onClick?: () => void; shortcut?: string }[];
  theme: 'light' | 'sepia' | 'dark';
}

const MenuItem: React.FC<MenuItemProps> = ({ label, items, theme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getMenuStyles = () => {
    switch (theme) {
      case 'sepia':
        return {
          buttonHover: 'hover:bg-amber-700',
          dropdownBg: 'bg-amber-50',
          dropdownBorder: 'border-amber-300',
          dropdownText: 'text-amber-900',
          dropdownHover: 'hover:bg-amber-200',
          shortcutText: 'text-amber-600',
        };
      case 'dark':
        return {
          buttonHover: 'hover:bg-gray-700',
          dropdownBg: 'bg-gray-800',
          dropdownBorder: 'border-gray-600',
          dropdownText: 'text-gray-100',
          dropdownHover: 'hover:bg-gray-700',
          shortcutText: 'text-gray-400',
        };
      default:
        return {
          buttonHover: 'hover:bg-gray-700',
          dropdownBg: 'bg-white',
          dropdownBorder: 'border-gray-300',
          dropdownText: 'text-gray-800',
          dropdownHover: 'hover:bg-blue-100',
          shortcutText: 'text-gray-500',
        };
    }
  };

  const styles = getMenuStyles();

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className={`px-3 py-1 text-sm ${styles.buttonHover} text-white`}>
        {label}
      </button>
      {isOpen && (
        <div className={`absolute top-full left-0 ${styles.dropdownBg} border ${styles.dropdownBorder} shadow-lg min-w-48 z-50`}>
          {items.map((item, index) => (
            <button
              key={index}
              className={`w-full text-left px-4 py-2 text-sm ${styles.dropdownText} ${styles.dropdownHover} flex justify-between items-center`}
              onClick={() => {
                item.onClick?.();
                setIsOpen(false);
              }}
            >
              <span>{item.label}</span>
              {item.shortcut && (
                <span className={`${styles.shortcutText} text-xs`}>{item.shortcut}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface MenuBarProps {
  theme: 'light' | 'sepia' | 'dark';
}

export const MenuBar: React.FC<MenuBarProps> = ({ theme }) => {
  const { toggleSearch, toggleSettings } = useReaderStore();
  const { openFile, goPrev, goNext } = useReader();

  const getBarBg = () => {
    switch (theme) {
      case 'sepia': return 'bg-amber-800';
      case 'dark': return 'bg-gray-800';
      default: return 'bg-gray-800';
    }
  };

  return (
    <div className={`${getBarBg()} flex items-center`}>
      <MenuItem 
        label="文件"
        theme={theme}
        items={[
          { label: '打开...', onClick: openFile, shortcut: 'Ctrl+O' },
          { label: '保存书签', shortcut: 'Ctrl+S' },
          { label: '关闭', shortcut: 'Ctrl+W' },
        ]}
      />
      <MenuItem 
        label="编辑"
        theme={theme}
        items={[
          { label: '查找', onClick: toggleSearch, shortcut: 'Ctrl+F' },
          { label: '添加书签' },
        ]}
      />
      <MenuItem 
        label="视图"
        theme={theme}
        items={[
          { label: '上一页', onClick: goPrev, shortcut: 'PageUp' },
          { label: '下一页', onClick: goNext, shortcut: 'PageDown' },
          { label: '放大' },
          { label: '缩小' },
        ]}
      />
      <MenuItem 
        label="工具"
        theme={theme}
        items={[
          { label: '设置', onClick: toggleSettings },
        ]}
      />
      <MenuItem 
        label="帮助"
        theme={theme}
        items={[
          { label: '关于 EPUB 阅读器' },
        ]}
      />
    </div>
  );
};
