import React, { useState } from 'react';
import { Settings, Terminal } from 'lucide-react';
import ConfigModal from './ConfigModal';

function ProjectConfiguration() {
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [currentConfig, setCurrentConfig] = useState({
    projectName: 'My E-Commerce DApp',
    projectType: 'ecommerce',
    platform: 'blockchain'
  });

  const handleSaveConfig = (config) => {
    setCurrentConfig(config);
    console.log('Configuration saved:', config);
  };

  return (
    <>
      <div className="bg-gray-900 border border-green-800 rounded-lg">
        <div className="flex items-center justify-between px-4 py-3 border-b border-green-800 bg-green-900 bg-opacity-20">
          <div className="flex items-center space-x-2">
            <Settings className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-green-400 font-mono">Config</span>
          </div>
          <button
            onClick={() => setShowConfigModal(true)}
            className="flex items-center space-x-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-xs font-mono transition-colors"
          >
            <Terminal className="w-3 h-3" />
            <span>configure</span>
          </button>
        </div>

        <div className="p-4 space-y-3 bg-gray-900">
          <div className="bg-black border border-green-800 rounded p-3">
            <div className="text-sm text-green-400 font-mono">
              <div className="text-green-400">$ xmbl config status</div>
              <div className="mt-2 space-y-1">
                <div><span className="text-green-600">project:</span> {currentConfig.projectName}</div>
                <div><span className="text-green-600">type:</span> {currentConfig.projectType}</div>
                <div><span className="text-green-600">platform:</span> {currentConfig.platform}</div>
                <div><span className="text-green-600">status:</span> <span className="text-green-400">configured</span></div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <ConfigModal
        isOpen={showConfigModal}
        onClose={() => setShowConfigModal(false)}
        onSave={handleSaveConfig}
      />
    </>
  );
}

export default ProjectConfiguration;
