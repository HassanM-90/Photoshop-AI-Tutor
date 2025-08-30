import React from 'react';
import { Play } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'tutor';
  content: string;
  audioUrl?: string;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
  isDarkMode: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isDarkMode }) => {
  const handlePlayAudio = () => {
    if (message.audioUrl) {
      const audio = new Audio(message.audioUrl);
      audio.play().catch(error => {
        console.error('Error playing audio:', error);
      });
    }
  };

  const isUser = message.type === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md ${isUser ? 'order-2' : 'order-1'}`}>
        {/* Message bubble */}
        <div className={`rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md ${
          isUser 
            ? 'bg-blue-500 text-white' 
            : isDarkMode 
              ? 'bg-gray-700 text-gray-100' 
              : 'bg-gray-200 text-gray-900'
        } ${
          isUser 
            ? 'rounded-br-md' 
            : 'rounded-bl-md'
        }`}>
          <p className="text-sm leading-relaxed">{message.content}</p>
          
          {/* Audio playback button for tutor messages */}
          {!isUser && message.audioUrl && (
            <button
              onClick={handlePlayAudio}
              className={`mt-2 flex items-center space-x-1 text-xs px-2 py-1 rounded-full transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                  : 'bg-gray-300 text-gray-600 hover:bg-gray-400'
              }`}
            >
              <Play size={12} className="fill-current" />
              <span>Play audio</span>
            </button>
          )}
        </div>
        
        {/* Timestamp */}
        <div className={`text-xs mt-1 px-2 ${
          isUser ? 'text-right' : 'text-left'
        } ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
      
      {/* Avatar placeholder */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
        isUser 
          ? 'order-1 mr-3 bg-blue-500 text-white' 
          : isDarkMode
            ? 'order-2 ml-3 bg-gray-600 text-gray-300'
            : 'order-2 ml-3 bg-gray-300 text-gray-600'
      }`}>
        {isUser ? 'U' : '🤖'}
      </div>
    </div>
  );
};

export default ChatMessage;