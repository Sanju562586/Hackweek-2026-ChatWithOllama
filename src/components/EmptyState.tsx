import React from 'react';

const EmptyState: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">💬</div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Start chatting with your local Ollama model
        </h2>
        <p className="text-gray-500 mb-6">
          Try one of these examples to get started:
        </p>
        <div className="space-y-2 text-left">
          <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm text-gray-700">
            Hello
          </div>
          <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm text-gray-700">
            What is React?
          </div>
          <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm text-gray-700">
            Tell me a joke
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;