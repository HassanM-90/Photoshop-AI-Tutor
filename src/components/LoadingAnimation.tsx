import React from 'react';

interface LoadingAnimationProps {
  isDarkMode: boolean;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ isDarkMode }) => {
  return (
    <div className="flex justify-start">
      <div className={`max-w-xs lg:max-w-md rounded-2xl rounded-bl-md px-4 py-3 shadow-sm ${
        isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
      }`}>
        <div className="flex items-center space-x-1">
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            isDarkMode ? 'bg-gray-400' : 'bg-gray-500'
          }`} style={{ animationDelay: '0ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            isDarkMode ? 'bg-gray-400' : 'bg-gray-500'
          }`} style={{ animationDelay: '150ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            isDarkMode ? 'bg-gray-400' : 'bg-gray-500'
          }`} style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
      
      {/* Avatar placeholder */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ml-3 ${
        isDarkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-300 text-gray-600'
      }`}>
        🤖
      </div>
    </div>
  );
};

export default LoadingAnimation;