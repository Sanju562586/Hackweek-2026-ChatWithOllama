# Local Ollama Chat

A modern React + TypeScript + Vite web application for chatting with locally running Ollama models.

## Features

- 💬 Chat with local Ollama models
- 📜 Message history with context
- ⏳ Loading indicator with animated dots
- 🗑️ Clear chat button
- 🎨 Modern, responsive UI with Tailwind CSS
- ⌨️ Enter to send, Shift+Enter for newline
- 📱 Mobile-friendly design
- ⚡ Real-time chat interface

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Ollama installed and running locally

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start Ollama server (in a separate terminal):
```bash
ollama serve
```

3. Pull the default model:
```bash
ollama pull smollm2:135m
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:5173
```

## Usage

1. Make sure Ollama is running (`ollama serve`)
2. Type your message in the input box
3. Press Enter or click Send to send your message
4. Wait for the AI response
5. Continue the conversation - the model remembers context
6. Use "Clear Chat" to start a new conversation

## Configuration

The application is configured to connect to:
- **URL**: `http://localhost:11434`
- **Default Model**: `smollm2:135m`

To use a different model, modify the `DEFAULT_MODEL` constant in `src/services/ollama.ts`.

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # App header with model info
│   ├── ChatWindow.tsx      # Scrollable chat message area
│   ├── MessageBubble.tsx   # Individual message display
│   ├── ChatInput.tsx       # Message input with send button
│   ├── LoadingIndicator.tsx # Animated loading indicator
│   └── EmptyState.tsx      # Initial state with examples
├── services/
│   └── ollama.ts           # Ollama API integration
├── types/
│   └── chat.ts             # TypeScript interfaces
├── App.tsx                 # Main application component
├── main.tsx                # Application entry point
└── index.css               # Global styles with Tailwind
```

## Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Fetch API** - HTTP requests to Ollama

## Error Handling

The application handles various error scenarios:
- Ollama not running: Displays connection error message
- Network errors: Shows user-friendly error in chat
- Invalid responses: Gracefully handles malformed data

## Development

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## License

MIT

## Contributing

This project was created for HackWeek 2026. Feel free to fork and enhance!