import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';

interface SearchPanelProps {
  visible: boolean;
  onClose: () => void;
  theme: 'light' | 'sepia' | 'dark';
}

export const SearchPanel: React.FC<SearchPanelProps> = ({ visible, onClose, theme }) => {
  const [searchText, setSearchText] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchText.trim()) return;
    setSearching(true);
    
    // 模拟搜索
    setTimeout(() => {
      setSearching(false);
      // 这里应该调用 epub.js 的搜索功能
      setResults([]);
    }, 500);
  };

  const getStyles = () => {
    switch (theme) {
      case 'sepia':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-300',
          borderLight: 'border-amber-200',
          icon: 'text-amber-600',
          text: 'text-amber-900',
          hover: 'hover:bg-amber-100',
          subtext: 'text-amber-600',
          empty: 'text-amber-600',
        };
      case 'dark':
        return {
          bg: 'bg-gray-800',
          border: 'border-gray-600',
          borderLight: 'border-gray-700',
          icon: 'text-gray-400',
          text: 'text-gray-100',
          hover: 'hover:bg-gray-700',
          subtext: 'text-gray-400',
          empty: 'text-gray-400',
        };
      default:
        return {
          bg: 'bg-white',
          border: 'border-gray-300',
          borderLight: 'border-gray-200',
          icon: 'text-gray-400',
          text: 'text-gray-800',
          hover: 'hover:bg-blue-50',
          subtext: 'text-gray-500',
          empty: 'text-gray-500',
        };
    }
  };

  const styles = getStyles();

  if (!visible) return null;

  return (
    <div className={`absolute top-20 right-4 ${styles.bg} rounded shadow-lg border ${styles.border} w-80 z-40`}>
      <div className={`flex items-center gap-2 px-3 py-2 border-b ${styles.borderLight}`}>
        <Search size={16} className={styles.icon} />
        <input
          type="text"
          placeholder="在书中搜索..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className={`flex-1 text-sm outline-none ${styles.text} bg-transparent`}
          autoFocus
        />
        <button onClick={onClose} className={`p-1 ${styles.hover} rounded`}>
          <X size={16} className={styles.icon} />
        </button>
      </div>
      
      <div className="max-h-64 overflow-y-auto">
        {searching ? (
          <div className={`p-4 text-center text-sm ${styles.empty}`}>搜索中...</div>
        ) : results.length > 0 ? (
          <div className="py-1">
            {results.map((result, index) => (
              <button key={index} className={`w-full text-left px-3 py-2 text-sm ${styles.hover} border-b ${styles.borderLight}`}>
                <div className={styles.text}>{result.excerpt}</div>
                <div className={`text-xs ${styles.subtext} mt-0.5`}>第 {result.page} 页</div>
              </button>
            ))}
          </div>
        ) : searchText ? (
          <div className={`p-4 text-center text-sm ${styles.empty}`}>未找到结果</div>
        ) : (
          <div className={`p-4 text-center text-sm ${styles.empty}`}>输入关键词开始搜索</div>
        )}
      </div>
    </div>
  );
};
