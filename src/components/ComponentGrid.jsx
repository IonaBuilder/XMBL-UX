import React from 'react';
import { Box } from 'lucide-react';

function ComponentGrid({ components, selectedComponents, onToggle }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button className="text-xs text-green-400 hover:text-green-300 transition-colors font-mono">
          + add_custom
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {components.map(comp => (
          <div 
            key={comp.id}
            onClick={() => onToggle(comp.id)}
            className={`bg-black border rounded p-3 cursor-pointer transition-all ${
              selectedComponents.includes(comp.id)
                ? 'border-green-500 bg-green-900 bg-opacity-20'
                : 'border-green-800 hover:border-green-600'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium text-green-400 font-mono">{comp.name}</div>
              {selectedComponents.includes(comp.id) && (
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              )}
            </div>
            <div className="text-xs text-green-600 font-mono">{comp.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComponentGrid;
