import React from 'react';
import { Eye } from 'lucide-react';

function ActionPanel({ showPreview, setShowPreview, selectedCount, completedTasks, totalTasks }) {
  return (
    <>
      <div className="bg-gray-900 border border-gray-700 rounded-lg">
        <div className="px-4 py-3 border-b border-gray-700">
          <span className="text-sm font-medium text-gray-300">Actions</span>
        </div>
        <div className="p-4 space-y-3">
          <button 
            onClick={() => setShowPreview(!showPreview)}
            className="w-full px-4 py-2 bg-green-900 hover:bg-green-800 border border-green-600 text-green-400 rounded text-sm font-mono transition-colors flex items-center justify-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>{showPreview ? 'hide' : 'show'}_preview</span>
          </button>
          <button className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm font-mono transition-colors">
            deploy_network
          </button>
          <button className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm font-mono transition-colors">
            export_code
          </button>
          <button className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm font-mono transition-colors">
            share_project
          </button>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-700 rounded-lg">
        <div className="px-4 py-3 border-b border-gray-700">
          <span className="text-sm font-medium text-gray-300">Project Info</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Components</span>
            <span className="text-sm font-medium text-white">{selectedCount}/8</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Build Status</span>
            <span className="text-sm font-medium text-white">{completedTasks}/{totalTasks}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Estimated Size</span>
            <span className="text-sm font-medium text-white">2.4 MB</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default ActionPanel;
