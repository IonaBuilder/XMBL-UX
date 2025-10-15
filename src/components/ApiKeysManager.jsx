import React, { useState } from 'react';
import { Key, Plus, Eye, EyeOff, Edit2, Trash2, Save, X } from 'lucide-react';

function ApiKeysManager() {
  const [apiKeys, setApiKeys] = useState([
    { id: 1, name: 'OpenAI API', key: 'sk-...abc123', visible: false },
    { id: 2, name: 'Anthropic API', key: 'sk-ant-...def456', visible: false },
  ]);
  const [editingKey, setEditingKey] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newKey, setNewKey] = useState({ name: '', key: '' });

  const toggleKeyVisibility = (id) => {
    setApiKeys(prev => prev.map(key => 
      key.id === id ? { ...key, visible: !key.visible } : key
    ));
  };

  const startEditing = (key) => {
    setEditingKey({ ...key });
  };

  const saveEdit = () => {
    setApiKeys(prev => prev.map(key => 
      key.id === editingKey.id ? editingKey : key
    ));
    setEditingKey(null);
  };

  const cancelEdit = () => {
    setEditingKey(null);
  };

  const deleteKey = (id) => {
    setApiKeys(prev => prev.filter(key => key.id !== id));
  };

  const addNewKey = () => {
    if (newKey.name && newKey.key) {
      const newId = Math.max(...apiKeys.map(k => k.id), 0) + 1;
      setApiKeys(prev => [...prev, { ...newKey, id: newId, visible: false }]);
      setNewKey({ name: '', key: '' });
      setShowAddForm(false);
    }
  };

  const maskKey = (key) => {
    if (key.length <= 8) return key;
    return key.substring(0, 4) + '...' + key.substring(key.length - 4);
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Key className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">API Keys</span>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-xs font-medium transition-colors"
        >
          <Plus className="w-3 h-3" />
          <span>Add Key</span>
        </button>
      </div>

      <div className="p-4 space-y-3">
        {/* Add New Key Form */}
        {showAddForm && (
          <div className="bg-gray-800 border border-gray-600 rounded p-3 space-y-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Key Name</label>
              <input
                type="text"
                value={newKey.name}
                onChange={(e) => setNewKey(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., OpenAI API"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">API Key</label>
              <input
                type="password"
                value={newKey.key}
                onChange={(e) => setNewKey(prev => ({ ...prev, key: e.target.value }))}
                placeholder="sk-..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex space-x-2">
              <button
                onClick={addNewKey}
                className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-500 rounded text-xs font-medium transition-colors"
              >
                <Save className="w-3 h-3" />
                <span>Save</span>
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewKey({ name: '', key: '' });
                }}
                className="flex items-center space-x-1 px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs font-medium transition-colors"
              >
                <X className="w-3 h-3" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Existing Keys */}
        {apiKeys.map(key => (
          <div key={key.id} className="bg-gray-800 border border-gray-600 rounded p-3">
            {editingKey && editingKey.id === key.id ? (
              // Edit Mode
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Key Name</label>
                  <input
                    type="text"
                    value={editingKey.name}
                    onChange={(e) => setEditingKey(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">API Key</label>
                  <input
                    type="password"
                    value={editingKey.key}
                    onChange={(e) => setEditingKey(prev => ({ ...prev, key: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={saveEdit}
                    className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-500 rounded text-xs font-medium transition-colors"
                  >
                    <Save className="w-3 h-3" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="flex items-center space-x-1 px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs font-medium transition-colors"
                  >
                    <X className="w-3 h-3" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{key.name}</span>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => startEditing(key)}
                      className="p-1 hover:bg-gray-700 rounded transition-colors"
                    >
                      <Edit2 className="w-3 h-3 text-gray-400" />
                    </button>
                    <button
                      onClick={() => deleteKey(key.id)}
                      className="p-1 hover:bg-gray-700 rounded transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-red-400" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type={key.visible ? 'text' : 'password'}
                    value={key.visible ? key.key : maskKey(key.key)}
                    readOnly
                    className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono"
                  />
                  <button
                    onClick={() => toggleKeyVisibility(key.id)}
                    className="p-2 hover:bg-gray-700 rounded transition-colors"
                  >
                    {key.visible ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApiKeysManager;
