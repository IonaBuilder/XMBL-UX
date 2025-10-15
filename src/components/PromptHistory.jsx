import React from 'react';
import { History, Plus, MessageSquare, Clock, X } from 'lucide-react';

function PromptHistory({ conversations, onNewProject, onSelectConversation, activeConversationId, onClose }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-gray-900 h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium text-green-400 font-mono">Conversations</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onNewProject}
            className="flex items-center space-x-1 px-2 py-1 bg-green-900 hover:bg-green-800 border border-green-600 rounded text-xs font-mono transition-colors text-green-400"
          >
            <Plus className="w-3 h-3" />
            <span>new</span>
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-green-800 rounded transition-colors text-green-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-900">
        {conversations.length === 0 ? (
          <div className="text-center text-green-600 text-sm py-8">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="font-mono">No conversations yet</p>
            <p className="text-xs mt-1 font-mono">Start a new project to begin</p>
          </div>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => onSelectConversation(conversation.id)}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                activeConversationId === conversation.id
                  ? 'bg-green-900 bg-opacity-30 border border-green-500'
                  : 'bg-gray-800 hover:bg-gray-750 border border-green-800'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-green-400 truncate font-mono">
                    {conversation.title}
                  </h4>
                  <p className="text-xs text-green-600 mt-1 line-clamp-2 font-mono">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-xs text-green-600 mt-2 font-mono">
                <Clock className="w-3 h-3" />
                <span>{formatTime(conversation.updatedAt)}</span>
                <span className="ml-auto">{conversation.messageCount} messages</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PromptHistory;
