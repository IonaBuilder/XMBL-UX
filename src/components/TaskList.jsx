import React from 'react';
import { CheckSquare } from 'lucide-react';

function TaskList({ tasks }) {
  return (
    <div className="bg-gray-900 border border-green-800 rounded-lg">
      <div className="flex items-center space-x-2 px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <CheckSquare className="w-4 h-4 text-green-400" />
        <span className="text-sm font-medium text-green-400 font-mono">Tasks</span>
      </div>
      <div className="p-4 space-y-3 bg-gray-900">
        {tasks.map(task => (
          <div key={task.id} className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
              task.status === 'complete' ? 'bg-green-500' :
              task.status === 'in-progress' ? 'bg-yellow-500 animate-pulse' :
              'bg-green-800'
            }`}></div>
            <div className="text-sm text-green-400 font-mono">{task.description}</div>
            <span className={`text-xs font-semibold capitalize ml-2 font-mono ${
              task.status === 'complete' ? 'text-green-400' :
              task.status === 'in-progress' ? 'text-yellow-400' :
              'text-green-600'
            }`}>
              {task.status === 'in-progress' ? 'building...' : task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
