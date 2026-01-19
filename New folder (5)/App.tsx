
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import PrayerCard from './components/PrayerCard';
import Recorder from './components/Recorder';
import { TEACHERS, INITIAL_PRAYERS } from './constants';
import { Prayer, PrayerType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [prayers, setPrayers] = useState<Prayer[]>(INITIAL_PRAYERS);
  const [isRecording, setIsRecording] = useState<{ active: boolean; type: 'audio' | 'video' }>({ active: false, type: 'audio' });
  const [isDonating, setIsDonating] = useState(false);

  const handleCreatePrayer = (type: PrayerType, content?: string, mediaUrl?: string) => {
    const newPrayer: Prayer = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'me',
      userName: 'A Humble Devotee',
      userAvatar: 'https://i.pravatar.cc/150?u=me',
      type,
      content,
      mediaUrl,
      timestamp: Date.now(),
      likes: 0,
      sharedCount: 0,
      intercessions: 0,
      tags: ['New']
    };
    setPrayers([newPrayer, ...prayers]);
    setActiveTab('home');
    setIsRecording({ active: false, type: 'audio' });
  };

  const handleIntercede = (id: string) => {
    setPrayers(prayers.map(p => p.id === id ? { ...p, intercessions: p.intercessions + 1 } : p));
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'home' && (
        <div className="animate-fadeIn">
          <div className="bg-amber-50 p-6 text-center">
            <h2 className="serif text-xl text-amber-900 mb-2">Morning Reflections</h2>
            <p className="text-amber-800 text-xs italic">"Peace begins with a single mindful breath."</p>
          </div>
          <div className="divide-y divide-gray-100">
            {prayers.map(prayer => (
              <PrayerCard key={prayer.id} prayer={prayer} onIntercede={handleIntercede} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'teachers' && (
        <div className="p-4 space-y-6 animate-fadeIn">
          <h2 className="serif text-2xl font-bold text-gray-900 px-2">Spiritual Guides</h2>
          {TEACHERS.map(teacher => (
            <div key={teacher.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
              <div className="relative h-48">
                <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <h3 className="text-lg font-bold">{teacher.name}</h3>
                  <p className="text-xs opacity-80">{teacher.title}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-4">{teacher.description}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveTab('create')}
                    className="flex-1 bg-amber-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-amber-700 transition-colors"
                  >
                    Pray with Teacher
                  </button>
                  <button 
                    onClick={() => setActiveTab('donations')}
                    className="px-4 py-2 border border-amber-600 text-amber-600 rounded-lg text-sm font-semibold"
                  >
                    Support
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'create' && (
        <div className="p-6 animate-fadeIn">
          <h2 className="serif text-2xl font-bold text-gray-900 mb-6">Create Intention</h2>
          <div className="space-y-4">
            <button 
              onClick={() => setIsRecording({ active: true, type: 'video' })}
              className="w-full flex items-center gap-4 p-4 bg-gray-900 text-white rounded-2xl hover:bg-black transition-all"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <i className="fas fa-video text-xl"></i>
              </div>
              <div className="text-left">
                <h4 className="font-bold">Record Video Prayer</h4>
                <p className="text-[11px] opacity-60 uppercase tracking-tighter">Connect visually with your guide</p>
              </div>
            </button>

            <button 
              onClick={() => setIsRecording({ active: true, type: 'audio' })}
              className="w-full flex items-center gap-4 p-4 bg-amber-600 text-white rounded-2xl hover:bg-amber-700 transition-all"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <i className="fas fa-microphone text-xl"></i>
              </div>
              <div className="text-left">
                <h4 className="font-bold">Record Audio Prayer</h4>
                <p className="text-[11px] opacity-60 uppercase tracking-tighter">Your voice is your message</p>
              </div>
            </button>

            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <textarea 
                className="w-full h-32 resize-none text-sm focus:outline-none text-gray-800 italic"
                placeholder="Write your heart's intention..."
                id="textPrayer"
              ></textarea>
              <div className="flex justify-end mt-2">
                <button 
                  onClick={() => {
                    const el = document.getElementById('textPrayer') as HTMLTextAreaElement;
                    if (el.value.trim()) handleCreatePrayer('text', el.value.trim());
                  }}
                  className="bg-amber-900 text-white px-6 py-2 rounded-full text-xs font-bold uppercase"
                >
                  Post Text Prayer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'donations' && (
        <div className="p-6 animate-fadeIn text-center">
          <div className="mb-8 mt-4">
            <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-hand-holding-heart text-3xl"></i>
            </div>
            <h2 className="serif text-2xl font-bold text-gray-900">Support the Ministry</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">Your contributions help maintain this platform and support our spiritual teachers worldwide.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {[10, 25, 50, 100].map(amt => (
              <button key={amt} className="py-4 border-2 border-amber-100 rounded-xl hover:border-amber-600 transition-all group">
                <span className="text-gray-400 group-hover:text-amber-600 text-xs">$</span>
                <span className="text-2xl font-bold text-gray-800 group-hover:text-amber-600">{amt}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => setIsDonating(true)}
              className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-amber-200"
            >
              Continue to Payment
            </button>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Secure encrypted transactions</p>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="animate-fadeIn">
          <div className="p-8 text-center bg-gray-50">
            <div className="relative inline-block mb-4">
              <img src="https://i.pravatar.cc/150?u=me" alt="Profile" className="w-24 h-24 rounded-full border-4 border-white shadow-xl" />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center shadow-lg">
                <i className="fas fa-camera text-xs"></i>
              </button>
            </div>
            <h3 className="text-xl font-bold text-gray-900">A Humble Devotee</h3>
            <p className="text-gray-500 text-sm">Joined April 2024</p>
          </div>
          
          <div className="grid grid-cols-3 divide-x divide-gray-100 border-y border-gray-100 py-4 bg-white">
            <div className="text-center">
              <p className="text-lg font-bold text-amber-900">{prayers.filter(p => p.userId === 'me').length}</p>
              <p className="text-[10px] text-gray-400 uppercase">Prayers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-amber-900">12</p>
              <p className="text-[10px] text-gray-400 uppercase">Intercessions</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-amber-900">150</p>
              <p className="text-[10px] text-gray-400 uppercase">Seeds</p>
            </div>
          </div>

          <div className="p-4">
             <h4 className="text-sm font-bold text-gray-900 mb-4 px-2 uppercase tracking-widest">My Recent Intentions</h4>
             <div className="divide-y divide-gray-100">
               {prayers.filter(p => p.userId === 'me').map(p => (
                 <PrayerCard key={p.id} prayer={p} onIntercede={handleIntercede} />
               ))}
               {prayers.filter(p => p.userId === 'me').length === 0 && (
                 <div className="text-center py-12 text-gray-400 italic">No prayers recorded yet.</div>
               )}
             </div>
          </div>
        </div>
      )}

      {isRecording.active && (
        <Recorder 
          type={isRecording.type}
          onSave={(url) => handleCreatePrayer(isRecording.type, undefined, url)}
          onCancel={() => setIsRecording({ active: false, type: 'audio' })}
        />
      )}

      {isDonating && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-sm p-8 text-center animate-popIn">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">Blessings Received</h3>
            <p className="text-gray-500 text-sm mb-6">Your generous donation has been processed. Thank you for supporting the community.</p>
            <button 
              onClick={() => setIsDonating(false)}
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
