import React from 'react';
import { X, Type, Palette, AlignLeft } from 'lucide-react';
import { useReaderStore } from '@/store/useReaderStore';

interface SettingsPanelProps {
  visible: boolean;
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ visible, onClose }) => {
  const { settings, updateSettings } = useReaderStore();

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-xl w-96 max-h-[80vh] overflow-auto">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">设置</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* 字体大小 */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Type size={18} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">字体大小</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="12"
                max="32"
                value={settings.fontSize}
                onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
                className="flex-1"
              />
              <span className="text-sm text-gray-600 w-8">{settings.fontSize}px</span>
            </div>
          </div>

          {/* 行高 */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlignLeft size={18} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">行高</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="3"
                step="0.1"
                value={settings.lineHeight}
                onChange={(e) => updateSettings({ lineHeight: Number(e.target.value) })}
                className="flex-1"
              />
              <span className="text-sm text-gray-600 w-8">{settings.lineHeight.toFixed(1)}</span>
            </div>
          </div>

          {/* 主题 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Palette size={18} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">阅读主题</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => updateSettings({ theme: 'light' })}
                className={`p-3 rounded border-2 ${
                  settings.theme === 'light' 
                    ? 'border-blue-500' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-full h-8 bg-white border border-gray-300 rounded mb-1" />
                <span className="text-xs text-gray-600">浅色</span>
              </button>
              <button
                onClick={() => updateSettings({ theme: 'sepia' })}
                className={`p-3 rounded border-2 ${
                  settings.theme === 'sepia' 
                    ? 'border-blue-500' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-full h-8 bg-amber-50 border border-amber-200 rounded mb-1" />
                <span className="text-xs text-gray-600">护眼</span>
              </button>
              <button
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`p-3 rounded border-2 ${
                  settings.theme === 'dark' 
                    ? 'border-blue-500' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-full h-8 bg-gray-800 border border-gray-700 rounded mb-1" />
                <span className="text-xs text-gray-600">深色</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
