import React, { useState } from 'react';
import { Send } from 'lucide-react';

function Terminal({ onSendMessage }) {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (!input.trim()) return;
    
    onSendMessage(input);
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-black border border-green-800 rounded-lg">
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-green-400 font-mono">Terminal</span>
        </div>
      </div>

      {/* Terminal Input */}
      <div className="p-4 bg-black">
        <div className="flex items-center space-x-2 bg-black border border-green-800 rounded px-3 py-2 font-mono">
          <span className="text-green-400 text-sm">user@xmbl:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="describe your project..."
            className="flex-1 bg-transparent outline-none text-green-400 placeholder-green-600 text-sm"
            autoFocus
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="flex items-center justify-center w-8 h-8 bg-green-900 hover:bg-green-800 disabled:bg-gray-800 disabled:cursor-not-allowed border border-green-600 rounded text-green-400 transition-colors font-mono"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Terminal;
