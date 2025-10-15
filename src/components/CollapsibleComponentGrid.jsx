import React, { useState } from 'react';
import { Box, ChevronUp, ChevronDown } from 'lucide-react';
import ComponentGrid from './ComponentGrid';

function CollapsibleComponentGrid({ components, selectedComponents, onToggle }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="bg-gray-900 border border-green-800 rounded-lg">
      <div 
        className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20 cursor-pointer"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="flex items-center space-x-2">
          <Box className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium text-green-400 font-mono">Extract (XMBL) Components</span>
          <span className="text-xs text-green-600 font-mono">({selectedComponents.length} selected)</span>
        </div>
        <button className="p-1 hover:bg-green-800 rounded transition-colors text-green-400">
          {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>
      
      {!isCollapsed && (
        <div className="p-4 bg-gray-900">
          <ComponentGrid 
            components={components}
            selectedComponents={selectedComponents}
            onToggle={onToggle}
          />
        </div>
      )}
    </div>
  );
}

export default CollapsibleComponentGrid;
