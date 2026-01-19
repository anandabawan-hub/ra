
import React, { useState, useRef, useEffect } from 'react';
import { mediaService } from '../services/mediaService';

interface RecorderProps {
  type: 'audio' | 'video';
  onSave: (url: string) => void;
  onCancel: () => void;
}

const Recorder: React.FC<RecorderProps> = ({ type, onSave, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: type === 'video', 
        audio: true 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing media devices.", err);
      alert("Permission denied or device not found.");
      onCancel();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      const url = await mediaService.stopRecording();
      setPreviewUrl(url);
      setIsRecording(false);
    } else {
      if (streamRef.current) {
        await mediaService.startRecording(streamRef.current);
        setIsRecording(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-between p-8">
      <div className="w-full flex justify-between items-center">
        <button onClick={onCancel} className="text-white text-xl">
          <i className="fas fa-times"></i>
        </button>
        <span className="text-white font-medium text-sm tracking-widest uppercase">
          {isRecording ? 'Recording...' : 'Record Prayer'}
        </span>
        <div className="w-8"></div>
      </div>

      <div className="w-full flex-1 flex items-center justify-center">
        {previewUrl ? (
          type === 'video' ? (
            <video src={previewUrl} className="w-full rounded-2xl" controls autoPlay />
          ) : (
            <div className="text-white text-center">
              <i className="fas fa-microphone-lines text-6xl text-amber-500 mb-4"></i>
              <p>Audio Recorded Successfully</p>
            </div>
          )
        ) : (
          type === 'video' ? (
            <video ref={videoRef} autoPlay muted playsInline className="w-full rounded-2xl bg-gray-800 mirror" />
          ) : (
            <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center ${isRecording ? 'border-red-500 animate-pulse' : 'border-amber-500'}`}>
              <i className={`fas fa-microphone text-4xl ${isRecording ? 'text-red-500' : 'text-amber-500'}`}></i>
            </div>
          )
        )}
      </div>

      <div className="w-full flex items-center justify-center gap-8 mb-8">
        {!previewUrl ? (
          <button 
            onClick={toggleRecording}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              isRecording ? 'bg-white scale-90' : 'bg-red-600 hover:scale-105'
            }`}
          >
            <div className={`rounded ${isRecording ? 'w-6 h-6 bg-red-600' : 'w-14 h-14 border-4 border-black bg-transparent'}`}></div>
          </button>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={() => setPreviewUrl(null)}
              className="px-6 py-2 bg-gray-800 text-white rounded-full font-medium"
            >
              Retry
            </button>
            <button 
              onClick={() => onSave(previewUrl)}
              className="px-6 py-2 bg-amber-600 text-white rounded-full font-medium"
            >
              Post Prayer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recorder;
