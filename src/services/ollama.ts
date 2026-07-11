import { Message, OllamaMessage, OllamaRequest, OllamaResponse } from '../types/chat';

const OLLAMA_BASE_URL = 'http://localhost:11434';
const DEFAULT_MODEL = 'smollm2:135m';

/**
 * Builds the messages array for the Ollama API request
 * @param messages - Array of chat messages
 * @returns Array of OllamaMessage objects
 */
export function buildMessages(messages: Message[]): OllamaMessage[] {
  return messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));
}

/**
 * Sends a message to the Ollama API and returns the response
 * @param messages - Array of chat messages including the new user message
 * @returns The assistant's response content
 * @throws Error if the request fails or Ollama is not running
 */
export async function sendMessage(messages: Message[]): Promise<string> {
  const requestBody: OllamaRequest = {
    model: DEFAULT_MODEL,
    messages: buildMessages(messages),
    stream: false,
  };

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: OllamaResponse = await response.json();
    return data.message.content;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(
        'Cannot connect to Ollama. Please ensure Ollama is running using: ollama serve'
      );
    }
    throw error;
  }
}

/**
 * Handles errors and returns a user-friendly error message
 * @param error - The error object
 * @returns A user-friendly error message
 */
export function handleError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
}