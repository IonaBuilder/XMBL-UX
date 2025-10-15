import React, { useState } from 'react';
import Header from './components/Header';
import Terminal from './components/Terminal';
import CollapsibleComponentGrid from './components/CollapsibleComponentGrid';
import TaskList from './components/TaskList';
import Preview from './components/Preview';
import ActionPanel from './components/ActionPanel';
import PromptHistory from './components/PromptHistory';
import RightSidebar from './components/RightSidebar';
import AiChatResponse from './components/AiChatResponse';
import { componentsList, initialTasks } from './data/components';

function App() {
  const [selectedComponents, setSelectedComponents] = useState([]);
  const [tasks, setTasks] = useState(initialTasks);
  const [showPreview, setShowPreview] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const [conversations, setConversations] = useState([
    {
      id: 1,
      title: 'E-Commerce Marketplace',
      lastMessage: 'Create a decentralized marketplace with payment integration',
      updatedAt: Date.now() - 3600000,
      messageCount: 5
    }
  ]);
  const [activeConversationId, setActiveConversationId] = useState(1);

  const toggleComponent = (compId) => {
    setSelectedComponents(prev => 
      prev.includes(compId) 
        ? prev.filter(id => id !== compId)
        : [...prev, compId]
    );
  };

  const handleSendMessage = (message) => {
    // Add user message
    const userMessage = {
      type: 'user',
      text: message,
      timestamp: Date.now()
    };
    setChatMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        type: 'ai',
        text: `I understand you want to build: "${message}". Let me analyze your requirements and select the optimal components for your project. I'll start by parsing your intent and then configure the necessary infrastructure.`,
        timestamp: Date.now()
      };
      setChatMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      
      // Trigger build process
      simulateBuild();
    }, 2000);
  };

  const handleNewProject = () => {
    const newConversation = {
      id: Date.now(),
      title: 'New Project',
      lastMessage: 'Starting new project...',
      updatedAt: Date.now(),
      messageCount: 0
    };
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
    setChatMessages([]);
    setSelectedComponents([]);
    setTasks(initialTasks);
    setShowPreview(false);
  };

  const handleSelectConversation = (conversationId) => {
    setActiveConversationId(conversationId);
    // Load conversation messages here
    setChatMessages([]);
  };

  const handleBuildComplete = () => {
    setShowPreview(true);
    const successMessage = {
      type: 'ai',
      text: '✅ Build complete!\n✅ App deployed to: marketplace.xmbl.org\n✅ Preview available below\n\nYour decentralized e-commerce marketplace is now live on the XMBL network!',
      timestamp: Date.now()
    };
    setChatMessages(prev => [...prev, successMessage]);
  };

  const simulateBuild = () => {
    setSelectedComponents([1, 2, 5]);
    
    setTimeout(() => {
      setTasks([
        { id: 1, description: 'Parse user requirements & intent', status: 'complete' },
        { id: 2, description: 'Generate database schema for products', status: 'in-progress' },
        { id: 3, description: 'Configure P2P storage nodes', status: 'pending' },
        { id: 4, description: 'Compile smart contracts (Payment)', status: 'pending' },
        { id: 5, description: 'Deploy to XMBL mesh network', status: 'pending' },
      ]);
    }, 500);

    setTimeout(() => {
      setTasks([
        { id: 1, description: 'Parse user requirements & intent', status: 'complete' },
        { id: 2, description: 'Generate database schema for products', status: 'complete' },
        { id: 3, description: 'Configure P2P storage nodes', status: 'in-progress' },
        { id: 4, description: 'Compile smart contracts (Payment)', status: 'pending' },
        { id: 5, description: 'Deploy to XMBL mesh network', status: 'pending' },
      ]);
    }, 1500);

    setTimeout(() => {
      setTasks([
        { id: 1, description: 'Parse user requirements & intent', status: 'complete' },
        { id: 2, description: 'Generate database schema for products', status: 'complete' },
        { id: 3, description: 'Configure P2P storage nodes', status: 'complete' },
        { id: 4, description: 'Compile smart contracts (Payment)', status: 'in-progress' },
        { id: 5, description: 'Deploy to XMBL mesh network', status: 'pending' },
      ]);
    }, 2500);

    setTimeout(() => {
      setTasks([
        { id: 1, description: 'Parse user requirements & intent', status: 'complete' },
        { id: 2, description: 'Generate database schema for products', status: 'complete' },
        { id: 3, description: 'Configure P2P storage nodes', status: 'complete' },
        { id: 4, description: 'Compile smart contracts (Payment)', status: 'complete' },
        { id: 5, description: 'Deploy to XMBL mesh network', status: 'complete' },
      ]);
      handleBuildComplete();
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <Header />
      
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Conversations */}
        {leftSidebarOpen && (
          <div className="w-80 border-r border-green-800">
            <PromptHistory 
              conversations={conversations}
              onNewProject={handleNewProject}
              onSelectConversation={handleSelectConversation}
              activeConversationId={activeConversationId}
              onClose={() => setLeftSidebarOpen(false)}
            />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative">
          {/* Sidebar Toggle Buttons */}
          {!leftSidebarOpen && (
            <button
              onClick={() => setLeftSidebarOpen(true)}
              className="absolute left-4 top-4 z-10 p-2 bg-green-900 hover:bg-green-800 border border-green-600 rounded text-green-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          )}
          {!rightSidebarOpen && (
            <button
              onClick={() => setRightSidebarOpen(true)}
              className="absolute right-4 top-4 z-10 p-2 bg-green-900 hover:bg-green-800 border border-green-600 rounded text-green-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Center Panel */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-black">
            <AiChatResponse 
              messages={chatMessages}
              isTyping={isTyping}
            />
            
            <Terminal 
              onSendMessage={handleSendMessage}
            />

            {showPreview && <Preview />}
          </div>

          {/* Bottom Panel - Collapsible Component Grid */}
          <div className="p-6 bg-gray-900 border-t border-green-800">
            <CollapsibleComponentGrid 
              components={componentsList}
              selectedComponents={selectedComponents}
              onToggle={toggleComponent}
            />
          </div>
        </div>

        {/* Right Panel */}
        {rightSidebarOpen && (
          <div className="w-80 border-l border-green-800">
            <RightSidebar 
              tasks={tasks}
              showPreview={showPreview}
              setShowPreview={setShowPreview}
              selectedCount={selectedComponents.length}
              completedTasks={tasks.filter(t => t.status === 'complete').length}
              totalTasks={tasks.length}
              onClose={() => setRightSidebarOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-green-800 px-6 py-3 bg-gray-900">
        <div className="flex items-center justify-between text-xs text-green-600 font-mono">
          <div className="flex items-center space-x-4">
            <span>XMBL v0.1.0 Beta</span>
            <span>•</span>
            <span>Connected to testnet.xmbl.org</span>
          </div>
          <button className="text-green-400 hover:text-green-300 transition-colors font-mono">
            View Documentation →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
