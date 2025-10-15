import React from 'react';

function Header() {
  return (
    <header className="bg-black border-b border-green-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src="/xmbl.png" alt="XMBL" className="w-8 h-8" />
          <div>
            <h1 className="text-xl font-bold text-green-400 font-mono">XMBL Developer Console</h1>
            <p className="text-sm text-green-600 font-mono">Composition-based app builder</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-mono">Network Live</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
