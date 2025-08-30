import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import MicrophoneButton from './components/MicrophoneButton';
import LoadingAnimation from './components/LoadingAnimation';

interface Message {
  id: string;
  type: 'user' | 'tutor';
  content: string;
  audioUrl?: string;
  timestamp: Date;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleAudioRecorded = async (audioBlob: Blob) => {
    setIsRecording(false);
    setIsLoading(true);

    try {
      // Create FormData to send audio file
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      // Send to backend (this would be your actual API endpoint)
      const response = await fetch('/api/ask', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        
        // Add user's transcribed message
        if (data.transcription) {
          addMessage({
            type: 'user',
            content: data.transcription,
          });
        }

        // Add tutor's response
        if (data.response) {
          addMessage({
            type: 'tutor',
            content: data.response,
            audioUrl: data.audioUrl, // Optional MP3 URL from backend
          });
        }
      } else {
        // Handle API error
        addMessage({
          type: 'tutor',
          content: 'Sorry, I couldn\'t process your request. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error sending audio:', error);
      
      // For demo purposes, simulate a response
      addMessage({
        type: 'user',
        content: 'How do I use the brush tool in Photoshop?',
      });
      
      setTimeout(() => {
        addMessage({
          type: 'tutor',
          content: 'Great question! To use the brush tool in Photoshop, select it from the toolbar (shortcut: B), choose your brush size and hardness, pick your foreground color, and start painting on your canvas. You can adjust opacity and flow for different effects.',
        });
      }, 1000);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-4xl mx-auto h-screen flex flex-col">
        {/* Header */}
        <header className={`${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } border-b px-4 py-4 flex items-center justify-between transition-colors duration-300`}>
          <h1 className={`text-xl font-semibold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            🎨 Photoshop AI Tutor
          </h1>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              isDarkMode 
                ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className={`text-6xl mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}>
                🎙️
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Start by asking me anything about Photoshop!
              </p>
              <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                Click the microphone to record your question
              </p>
            </div>
          )}
          
          {messages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message} 
              isDarkMode={isDarkMode}
            />
          ))}
          
          {isLoading && <LoadingAnimation isDarkMode={isDarkMode} />}
        </div>

        {/* Input Area */}
        <div className={`${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } border-t p-4 transition-colors duration-300`}>
          <div className="flex items-center justify-center">
            <MicrophoneButton
              isRecording={isRecording}
              onStartRecording={() => setIsRecording(true)}
              onStopRecording={handleAudioRecorded}
              isDarkMode={isDarkMode}
            />
          </div>
          {isRecording && (
            <div className="text-center mt-3">
              <p className={`text-sm font-medium ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              } animate-pulse`}>
                🎙️ Listening...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;