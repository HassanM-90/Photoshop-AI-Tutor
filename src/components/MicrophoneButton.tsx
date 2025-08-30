import React, { useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface MicrophoneButtonProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: (audioBlob: Blob) => void;
  isDarkMode: boolean;
}

const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({
  isRecording,
  onStartRecording,
  onStopRecording,
  isDarkMode,
}) => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [isSupported, setIsSupported] = useState(true);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        onStopRecording(audioBlob);
        
        // Stop all tracks to turn off microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      onStartRecording();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setIsSupported(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  if (!isSupported) {
    return (
      <div className={`text-center p-4 rounded-lg ${
        isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
      }`}>
        <MicOff size={24} className="mx-auto mb-2" />
        <p className="text-sm">Microphone not available</p>
      </div>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={!isSupported}
      className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 ${
        isRecording 
          ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg' 
          : isDarkMode
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'
            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
      } ${
        isRecording ? 'animate-pulse' : ''
      }`}
    >
      {isRecording ? (
        <MicOff size={24} />
      ) : (
        <Mic size={24} />
      )}
      
      {/* Ripple effect when recording */}
      {isRecording && (
        <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping"></div>
      )}
    </button>
  );
};

export default MicrophoneButton;