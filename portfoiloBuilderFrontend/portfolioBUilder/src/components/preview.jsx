import React, { useState } from 'react';
import { Edit2, Send, RefreshCw, Download, Palette, Type } from 'lucide-react';
import Button from './Button';

export default function Preview({
  html,
  formData,
  setFormData,
  styles,
  setStyles,
  onAICommand,
  onRegenerate,
  onExport
}) {
  const [aiCommand, setAiCommand] = useState('');
  const [showStyleEditor, setShowStyleEditor] = useState(false);
  const [previewMode, setPreviewMode] = useState('desktop');

  const handleAISubmit = () => {
    if (aiCommand.trim()) {
      onAICommand(aiCommand);
      setAiCommand('');
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-100 relative">
      {/* Preview Area */}
      <div className="flex-1 flex flex-col overflow-hidden mr-96">
        {/* Toolbar */}
        <div className="bg-white border-b px-4 py-3 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800">Preview</h2>
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${previewMode === 'desktop'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
              >
                Desktop
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${previewMode === 'mobile'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
              >
                Mobile
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={onRegenerate} variant="secondary" icon={RefreshCw} size="sm">
              Refresh
            </Button>
            <Button onClick={onExport} icon={Download} size="sm">
              Export
            </Button>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="flex-1 overflow-auto p-8 flex justify-center bg-gray-50/50">
          <div className={`transition-all duration-300 bg-white shadow-2xl ${previewMode === 'mobile'
            ? 'w-[375px] h-[667px] rounded-3xl border-8 border-gray-900 overflow-hidden'
            : 'w-full h-full rounded-lg border border-gray-200'
            }`}>
            <iframe
              srcDoc={html}
              className="w-full h-full border-0"
              title="Portfolio Preview"
            />
          </div>
        </div>
      </div>

      {/* Editor Sidebar */}
      <div className="fixed right-0 top-16 bottom-0 w-96 bg-white border-l border-gray-200 flex flex-col shadow-xl z-20">
        <div className="p-4 border-b">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Edit2 size={20} className="text-blue-600" />
            Editor
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* AI Command Input */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <h4 className="font-medium text-sm text-gray-700 mb-3 flex items-center gap-2">
              <Send size={16} />
              AI Assistant
            </h4>
            <textarea
              value={aiCommand}
              onChange={(e) => setAiCommand(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              rows={3}
              placeholder="Ask AI to change colors, fonts, or content..."
            />
            <Button onClick={handleAISubmit} className="w-full text-sm">
              Apply Changes
            </Button>
          </div>

          {/* Style Editor */}
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-3 flex items-center gap-2">
              <Type size={16} />
              Style Settings
            </h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Primary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={styles.primaryColor}
                    onChange={(e) => setStyles({ ...styles, primaryColor: e.target.value })}
                    className="h-9 w-12 border border-gray-200 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={styles.primaryColor}
                    onChange={(e) => setStyles({ ...styles, primaryColor: e.target.value })}
                    className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Background Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={styles.backgroundColor}
                    onChange={(e) => setStyles({ ...styles, backgroundColor: e.target.value })}
                    className="h-9 w-12 border border-gray-200 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={styles.backgroundColor}
                    onChange={(e) => setStyles({ ...styles, backgroundColor: e.target.value })}
                    className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Font Family
                </label>
                <select
                  value={styles.fontFamily}
                  onChange={(e) => setStyles({ ...styles, fontFamily: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="Inter">Inter</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Poppins">Poppins</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Open Sans">Open Sans</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-gray-700">
                  Dark Mode
                </label>
                <button
                  onClick={() => setStyles({ ...styles, darkMode: !styles.darkMode })}
                  className={`relative w-10 h-5 rounded-full transition-colors ${styles.darkMode ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${styles.darkMode ? 'translate-x-5' : 'translate-x-0'
                      }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}