import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import EmptyState from './components/EmptyState';
import { Message } from './types/chat';
import { sendMessage, handleError } from './services/ollama';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleSendMessage = useCallback(async (content: string) => {
    setConnectionError(null);

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const allMessages = [...messages, userMessage];
      const response = await sendMessage(allMessages);

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = handleError(error);
      setConnectionError(errorMessage);

      const errorAssistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: 'Connection failed. Please ensure Ollama is running.',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorAssistantMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const handleClearChat = useCallback(() => {
    setMessages([]);
    setConnectionError(null);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      
      {connectionError && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-3">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm text-red-600">{connectionError}</p>
          </div>
        </div>
      )}

      {messages.length === 0 ? (
        <EmptyState />
      ) : (
        <ChatWindow messages={messages} isLoading={isLoading} />
      )}

      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        disabled={!!connectionError}
      />

      {messages.length > 0 && (
        <div className="border-t border-gray-200 bg-white px-4 py-3">
          <div className="max-w-4xl mx-auto flex justify-center">
            <button
              onClick={handleClearChat}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Clear Chat
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;