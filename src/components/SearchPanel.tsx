import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';

interface SearchPanelProps {
  visible: boolean;
  onClose: () => void;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({ visible, onClose }) => {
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

  if (!visible) return null;

  return (
    <div className="absolute top-20 right-4 bg-white rounded shadow-lg border border-gray-300 w-80 z-40">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="在书中搜索..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="flex-1 text-sm outline-none"
          autoFocus
        />
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
          <X size={16} className="text-gray-500" />
        </button>
      </div>
      
      <div className="max-h-64 overflow-y-auto">
        {searching ? (
          <div className="p-4 text-center text-sm text-gray-500">搜索中...</div>
        ) : results.length > 0 ? (
          <div className="py-1">
            {results.map((result, index) => (
              <button key={index} className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 border-b border-gray-100">
                <div className="text-gray-800">{result.excerpt}</div>
                <div className="text-xs text-gray-500 mt-0.5">第 {result.page} 页</div>
              </button>
            ))}
          </div>
        ) : searchText ? (
          <div className="p-4 text-center text-sm text-gray-500">未找到结果</div>
        ) : (
          <div className="p-4 text-center text-sm text-gray-500">输入关键词开始搜索</div>
        )}
      </div>
    </div>
  );
};
