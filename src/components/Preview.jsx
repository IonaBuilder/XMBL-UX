import React from 'react';
import { Eye, Code, Maximize2 } from 'lucide-react';

function Preview() {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Eye className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Preview</span>
          <span className="text-xs text-green-400 bg-green-900 bg-opacity-30 px-2 py-1 rounded">Live</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-1 hover:bg-gray-700 rounded transition-colors">
            <Code className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-1 hover:bg-gray-700 rounded transition-colors">
            <Maximize2 className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gray-100 px-4 py-3 border-b">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">My Marketplace</h3>
              <div className="flex items-center space-x-4 text-sm">
                <button className="text-blue-600 hover:text-blue-800">Login</button>
                <button className="text-gray-600 hover:text-gray-800">Cart (0)</button>
              </div>
            </div>
          </div>
          <div className="p-4 grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="border rounded-lg p-3">
                <div className="h-32 bg-gray-200 rounded mb-2"></div>
                <h4 className="font-medium text-gray-800">Product {i}</h4>
                <p className="text-lg font-bold text-green-600">$99.99</p>
                <button className="w-full mt-2 bg-blue-600 text-white py-1 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="px-4 py-3 border-t border-gray-700 bg-gray-800">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">https://marketplace.xmbl.org</span>
          <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
            Open Live Site →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Preview;
