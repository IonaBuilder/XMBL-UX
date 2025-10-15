import React, { useState } from 'react';
import { X, Terminal, Database, Globe, Link, Save, ArrowRight } from 'lucide-react';

function ConfigModal({ isOpen, onClose, onSave }) {
  const [config, setConfig] = useState({
    projectName: 'My E-Commerce DApp',
    projectType: 'ecommerce',
    description: 'A decentralized e-commerce marketplace built on XMBL',
    database: 'integrated',
    platform: 'blockchain',
    blockchain: 'ethereum',
    customDatabase: {
      host: '',
      port: '',
      username: '',
      password: ''
    }
  });
  const [currentSection, setCurrentSection] = useState('basic');

  const projectTypes = [
    { value: 'ecommerce', label: 'E-Commerce' },
    { value: 'social', label: 'Social Media' },
    { value: 'finance', label: 'DeFi' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'nft', label: 'NFT Marketplace' },
    { value: 'dao', label: 'DAO' },
    { value: 'custom', label: 'Custom' }
  ];

  const blockchains = [
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'polygon', label: 'Polygon' },
    { value: 'arbitrum', label: 'Arbitrum' },
    { value: 'optimism', label: 'Optimism' },
    { value: 'base', label: 'Base' },
    { value: 'solana', label: 'Solana' },
    { value: 'none', label: 'No Blockchain' }
  ];

  const sections = [
    { id: 'basic', label: 'Basic Info', icon: Terminal },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'platform', label: 'Platform', icon: Globe },
    { id: 'blockchain', label: 'Blockchain', icon: Link }
  ];

  const handleSave = () => {
    onSave(config);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Terminal className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Project Configuration</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-gray-800 border-r border-gray-700 p-4">
            <div className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setCurrentSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-sm transition-colors ${
                      currentSection === section.id
                        ? 'bg-gray-700 text-white border border-gray-600'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-2xl">
              {/* Basic Info Section */}
              {currentSection === 'basic' && (
                <div className="space-y-6">
                  <div className="border-b border-gray-700 pb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Basic Project Information</h3>
                    <p className="text-sm text-gray-400">Configure your project's basic settings and metadata</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">project_name:</label>
                      <input
                        type="text"
                        value={config.projectName}
                        onChange={(e) => setConfig(prev => ({ ...prev, projectName: e.target.value }))}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                        placeholder="my-awesome-project"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">project_type:</label>
                      <select
                        value={config.projectType}
                        onChange={(e) => setConfig(prev => ({ ...prev, projectType: e.target.value }))}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                      >
                        {projectTypes.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">description:</label>
                      <textarea
                        value={config.description}
                        onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500 resize-none"
                        placeholder="A brief description of your project..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Database Section */}
              {currentSection === 'database' && (
                <div className="space-y-6">
                  <div className="border-b border-gray-700 pb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Database Configuration</h3>
                    <p className="text-sm text-gray-400">Choose your database setup and connection details</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">database_type:</label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="database"
                            value="integrated"
                            checked={config.database === 'integrated'}
                            onChange={(e) => setConfig(prev => ({ ...prev, database: e.target.value }))}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-300 font-mono">integrated (XMBL managed)</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="database"
                            value="custom"
                            checked={config.database === 'custom'}
                            onChange={(e) => setConfig(prev => ({ ...prev, database: e.target.value }))}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-300 font-mono">custom (self-managed)</span>
                        </label>
                      </div>
                    </div>

                    {config.database === 'custom' && (
                      <div className="bg-gray-800 border border-gray-600 rounded p-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-300 mb-2 font-mono">db_host:</label>
                            <input
                              type="text"
                              value={config.customDatabase.host}
                              onChange={(e) => setConfig(prev => ({ 
                                ...prev, 
                                customDatabase: { ...prev.customDatabase, host: e.target.value }
                              }))}
                              placeholder="localhost"
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-300 mb-2 font-mono">db_port:</label>
                            <input
                              type="text"
                              value={config.customDatabase.port}
                              onChange={(e) => setConfig(prev => ({ 
                                ...prev, 
                                customDatabase: { ...prev.customDatabase, port: e.target.value }
                              }))}
                              placeholder="5432"
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-300 mb-2 font-mono">db_user:</label>
                            <input
                              type="text"
                              value={config.customDatabase.username}
                              onChange={(e) => setConfig(prev => ({ 
                                ...prev, 
                                customDatabase: { ...prev.customDatabase, username: e.target.value }
                              }))}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-300 mb-2 font-mono">db_pass:</label>
                            <input
                              type="password"
                              value={config.customDatabase.password}
                              onChange={(e) => setConfig(prev => ({ 
                                ...prev, 
                                customDatabase: { ...prev.customDatabase, password: e.target.value }
                              }))}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Platform Section */}
              {currentSection === 'platform' && (
                <div className="space-y-6">
                  <div className="border-b border-gray-700 pb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Platform Configuration</h3>
                    <p className="text-sm text-gray-400">Select your deployment platform and architecture</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">platform_type:</label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="platform"
                            value="web2"
                            checked={config.platform === 'web2'}
                            onChange={(e) => setConfig(prev => ({ ...prev, platform: e.target.value }))}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-300 font-mono">web2 (traditional)</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="platform"
                            value="blockchain"
                            checked={config.platform === 'blockchain'}
                            onChange={(e) => setConfig(prev => ({ ...prev, platform: e.target.value }))}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-300 font-mono">blockchain (decentralized)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Blockchain Section */}
              {currentSection === 'blockchain' && (
                <div className="space-y-6">
                  <div className="border-b border-gray-700 pb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Blockchain Configuration</h3>
                    <p className="text-sm text-gray-400">Configure blockchain network and smart contract settings</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2 font-mono">blockchain_network:</label>
                      <select
                        value={config.blockchain}
                        onChange={(e) => setConfig(prev => ({ ...prev, blockchain: e.target.value }))}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                      >
                        {blockchains.map(chain => (
                          <option key={chain.value} value={chain.value}>{chain.label}</option>
                        ))}
                      </select>
                    </div>

                    {config.blockchain !== 'none' && (
                      <div className="bg-gray-800 border border-gray-600 rounded p-4 space-y-4">
                        <div>
                          <label className="block text-sm text-gray-300 mb-2 font-mono">contract_compiler:</label>
                          <select className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500">
                            <option value="solidity">Solidity 0.8.19</option>
                            <option value="vyper">Vyper 0.3.7</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-300 mb-2 font-mono">gas_limit:</label>
                          <input
                            type="text"
                            placeholder="3000000"
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-700">
          <div className="text-sm text-gray-400 font-mono">
            Configuration saved to: ~/.xmbl/config.json
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm font-mono transition-colors"
            >
              cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm font-mono transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>save_config</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfigModal;
