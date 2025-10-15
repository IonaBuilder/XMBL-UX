import React from 'react';
import { X } from 'lucide-react';
import ApiConfiguration from './ApiConfiguration';
import ProjectConfiguration from './ProjectConfiguration';
import TaskList from './TaskList';
import ActionPanel from './ActionPanel';

function RightSidebar({ 
  tasks, 
  showPreview, 
  setShowPreview, 
  selectedCount, 
  completedTasks, 
  totalTasks, 
  onClose 
}) {
  return (
    <div className="bg-gray-900 h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <span className="text-sm font-medium text-green-400 font-mono">Configuration</span>
        <button
          onClick={onClose}
          className="p-1 hover:bg-green-800 rounded transition-colors text-green-400"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <ApiConfiguration />
        <ProjectConfiguration />
        <TaskList tasks={tasks} />
        <ActionPanel 
          showPreview={showPreview}
          setShowPreview={setShowPreview}
          selectedCount={selectedCount}
          completedTasks={completedTasks}
          totalTasks={totalTasks}
        />
      </div>
    </div>
  );
}

export default RightSidebar;
