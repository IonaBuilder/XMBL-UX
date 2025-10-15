import React from 'react';
import { Terminal as TerminalIcon, Loader2 } from 'lucide-react';

function AiChatResponse({ messages, isTyping }) {
  return (
    <div className="bg-black border border-green-800 rounded-lg h-64 flex flex-col">
      <div className="flex items-center space-x-2 px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <TerminalIcon className="w-4 h-4 text-green-400" />
        <span className="text-sm font-medium text-green-400 font-mono">XMBL Response</span>
        {isTyping && (
          <div className="flex items-center space-x-1 ml-auto">
            <Loader2 className="w-3 h-3 text-green-400 animate-spin" />
            <span className="text-xs text-green-600 font-mono">Processing...</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 font-mono text-sm bg-black">
        {messages.length === 0 ? (
          <div className="text-green-600 text-sm py-8">
            <div className="text-green-400">$ Ready to process your request...</div>
            <div className="text-green-600 mt-2">Type your prompt below to start building</div>
          </div>
        ) : (
          messages.map((message, idx) => (
            <div key={idx} className="space-y-1">
              {message.type === 'user' && (
                <div className="text-green-400">
                  <span className="text-green-600">user@xmbl:</span> {message.text}
                </div>
              )}
              {message.type === 'ai' && (
                <div className="text-green-300 whitespace-pre-wrap">
                  <span className="text-green-400">xmbl@system:</span> {message.text}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AiChatResponse;
