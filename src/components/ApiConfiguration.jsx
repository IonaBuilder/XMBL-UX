import React, { useState } from 'react';
import { Key, Plus, Eye, EyeOff, Edit2, Trash2, Save, X, Check, AlertCircle } from 'lucide-react';

function ApiConfiguration() {
  const [apiKey, setApiKey] = useState({
    name: 'OpenAI API',
    key: 'sk-...abc123',
    visible: false,
    isValid: true,
    lastUsed: '2 hours ago'
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newKey, setNewKey] = useState({ name: '', key: '' });

  const toggleKeyVisibility = () => {
    setApiKey(prev => ({ ...prev, visible: !prev.visible }));
  };

  const startEditing = () => {
    setIsEditing(true);
  };

  const saveEdit = () => {
    // Simulate API key validation
    const isValid = newKey.key.length > 10 && newKey.key.startsWith('sk-');
    setApiKey(prev => ({ 
      ...prev, 
      name: newKey.name || prev.name,
      key: newKey.key || prev.key,
      isValid,
      lastUsed: 'Just now'
    }));
    setIsEditing(false);
    setNewKey({ name: '', key: '' });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setNewKey({ name: '', key: '' });
  };

  const addNewKey = () => {
    if (newKey.name && newKey.key) {
      const isValid = newKey.key.length > 10 && newKey.key.startsWith('sk-');
      setApiKey({
        name: newKey.name,
        key: newKey.key,
        visible: false,
        isValid,
        lastUsed: 'Just now'
      });
      setNewKey({ name: '', key: '' });
      setShowAddForm(false);
    }
  };

  const maskKey = (key) => {
    if (key.length <= 8) return key;
    return key.substring(0, 4) + '...' + key.substring(key.length - 4);
  };

  return (
    <div className="bg-gray-900 border border-green-800 rounded-lg">
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
        <div className="flex items-center space-x-2">
          <Key className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium text-green-400 font-mono">LLM API Key</span>
        </div>
        {!showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
        >
          <Plus className="w-3 h-3" />
          <span>add</span>
        </button>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Add New Key Form */}
        {showAddForm && (
          <div className="bg-gray-800 border border-gray-600 rounded p-4 space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-2">API Key Name</label>
              <input
                type="text"
                value={newKey.name}
                onChange={(e) => setNewKey(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., OpenAI API, Anthropic API"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-2">API Key</label>
              <input
                type="password"
                value={newKey.key}
                onChange={(e) => setNewKey(prev => ({ ...prev, key: e.target.value }))}
                placeholder="sk-..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Your API key is encrypted and stored securely</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={addNewKey}
                className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
              >
                <Save className="w-3 h-3" />
                <span>save_test</span>
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewKey({ name: '', key: '' });
                }}
                className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
              >
                <X className="w-3 h-3" />
                <span>cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Current API Key */}
        {!showAddForm && (
          <div className="bg-gray-800 border border-gray-600 rounded p-4">
            {isEditing ? (
              // Edit Mode
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-2">Key Name</label>
                  <input
                    type="text"
                    value={newKey.name || apiKey.name}
                    onChange={(e) => setNewKey(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2">API Key</label>
                  <input
                    type="password"
                    value={newKey.key || apiKey.key}
                    onChange={(e) => setNewKey(prev => ({ ...prev, key: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={saveEdit}
                    className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
                  >
                    <Save className="w-3 h-3" />
                    <span>save</span>
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
                  >
                    <X className="w-3 h-3" />
                    <span>cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-white">{apiKey.name}</span>
                    {apiKey.isValid ? (
                      <div className="flex items-center space-x-1 text-green-400">
                        <Check className="w-3 h-3" />
                        <span className="text-xs">Valid</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-red-400">
                        <AlertCircle className="w-3 h-3" />
                        <span className="text-xs">Invalid</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={startEditing}
                      className="p-1 hover:bg-gray-700 rounded transition-colors"
                    >
                      <Edit2 className="w-3 h-3 text-gray-400" />
                    </button>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="p-1 hover:bg-gray-700 rounded transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-red-400" />
                    </button>
                  </div>
                </div>
                
                <div className="relative">
                  <input
                    type={apiKey.visible ? 'text' : 'password'}
                    value={apiKey.visible ? apiKey.key : maskKey(apiKey.key)}
                    readOnly
                    className="w-full px-3 py-2 pr-10 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono"
                  />
                  <button
                    onClick={toggleKeyVisibility}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-600 rounded transition-colors"
                  >
                    {apiKey.visible ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
                
                <div className="text-xs text-gray-500">
                  Last used: {apiKey.lastUsed}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ApiConfiguration;
