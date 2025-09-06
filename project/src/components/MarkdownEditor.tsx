import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Eye, Edit, Code } from 'lucide-react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = 'Start writing your note...'
}) => {
  const [mode, setMode] = useState<'edit' | 'preview' | 'split'>('edit');

  const handleModeChange = (newMode: 'edit' | 'preview' | 'split') => {
    setMode(newMode);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Mode Selector */}
      <div className="flex items-center justify-between mb-4 bg-gray-50 p-2 rounded-lg">
        <div className="flex space-x-1">
          <button
            onClick={() => handleModeChange('edit')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              mode === 'edit'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={() => handleModeChange('preview')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              mode === 'preview'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          <button
            onClick={() => handleModeChange('split')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              mode === 'split'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Split</span>
          </button>
        </div>
        <div className="text-xs text-gray-500">
          {value.length} characters
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex space-x-4 min-h-0">
        {/* Editor */}
        {(mode === 'edit' || mode === 'split') && (
          <div className={`${mode === 'split' ? 'flex-1' : 'w-full'} flex flex-col`}>
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="flex-1 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
            />
          </div>
        )}

        {/* Preview */}
        {(mode === 'preview' || mode === 'split') && (
          <div className={`${mode === 'split' ? 'flex-1' : 'w-full'} flex flex-col`}>
            <div className="flex-1 p-4 border border-gray-300 rounded-lg bg-white overflow-y-auto">
              {value.trim() ? (
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>{value}</ReactMarkdown>
                </div>
              ) : (
                <div className="text-gray-400 italic">Preview will appear here...</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarkdownEditor;