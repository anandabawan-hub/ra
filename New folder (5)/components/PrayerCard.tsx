
import React, { useState } from 'react';
import { Prayer } from '../types';

interface PrayerCardProps {
  prayer: Prayer;
  onIntercede: (id: string) => void;
}

const PrayerCard: React.FC<PrayerCardProps> = ({ prayer, onIntercede }) => {
  const [liked, setLiked] = useState(false);
  const [interceded, setInterceded] = useState(false);

  const handleIntercede = () => {
    if (!interceded) {
      onIntercede(prayer.id);
      setInterceded(true);
    }
  };

  return (
    <div className="bg-white border-b border-gray-100 p-5 animate-fadeIn">
      <div className="flex items-center gap-3 mb-4">
        <img src={prayer.userAvatar} alt={prayer.userName} className="w-10 h-10 rounded-full bg-gray-200" />
        <div>
          <h4 className="font-semibold text-gray-900 text-sm">{prayer.userName}</h4>
          <p className="text-[11px] text-gray-500">
            {new Date(prayer.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 
            {prayer.type.charAt(0).toUpperCase() + prayer.type.slice(1)} Intention
          </p>
        </div>
      </div>

      <div className="mb-4">
        {prayer.type === 'text' && (
          <p className="text-gray-800 leading-relaxed text-sm italic serif">"{prayer.content}"</p>
        )}
        {prayer.type === 'audio' && (
          <div className="bg-amber-50 rounded-lg p-4 flex items-center gap-4">
            <button className="w-10 h-10 bg-amber-600 text-white rounded-full flex items-center justify-center">
              <i className="fas fa-play"></i>
            </button>
            <div className="flex-1 h-1 bg-amber-200 rounded-full relative">
              <div className="absolute top-0 left-0 h-full w-1/3 bg-amber-600 rounded-full"></div>
            </div>
          </div>
        )}
        {prayer.type === 'video' && (
          <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden group">
            <video src={prayer.mediaUrl} className="w-full h-full object-cover opacity-80" />
            <button className="absolute inset-0 m-auto w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <i className="fas fa-play"></i>
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {prayer.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-gray-50 text-gray-500 rounded text-[10px] font-medium uppercase tracking-wider">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-1.5 text-xs transition-colors ${liked ? 'text-rose-500' : 'text-gray-500'}`}
          >
            <i className={`${liked ? 'fas' : 'far'} fa-heart`}></i>
            <span>{prayer.likes + (liked ? 1 : 0)}</span>
          </button>
          <button 
            onClick={handleIntercede}
            className={`flex items-center gap-1.5 text-xs transition-colors ${interceded ? 'text-amber-600' : 'text-gray-500'}`}
          >
            <i className={`fas fa-hands-praying`}></i>
            <span>{prayer.intercessions + (interceded ? 1 : 0)}</span>
          </button>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-amber-600">
          <i className="far fa-share-square"></i>
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};

export default PrayerCard;
