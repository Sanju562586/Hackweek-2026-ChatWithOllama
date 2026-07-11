import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span className="text-3xl">🤖</span>
              Local Ollama Chat
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Connected to local Ollama model
            </p>
          </div>
          <div className="bg-gray-100 px-4 py-2 rounded-lg">
            <p className="text-xs text-gray-500 font-medium">Current Model</p>
            <p className="text-sm font-semibold text-gray-700">smollm2:135m</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;