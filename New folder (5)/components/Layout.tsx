
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 p-4 sticky top-0 z-50 flex justify-between items-center">
        <h1 className="serif text-2xl font-bold text-amber-900">SoulLink</h1>
        <div className="flex gap-4 items-center">
          <button className="text-amber-800 hover:bg-amber-50 p-2 rounded-full transition-colors">
            <i className="fas fa-bell"></i>
          </button>
          <img src="https://i.pravatar.cc/150?u=me" alt="Me" className="w-8 h-8 rounded-full border-2 border-amber-200" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="bg-white border-t border-gray-100 p-3 fixed bottom-0 left-0 right-0 max-w-md mx-auto flex justify-around items-center z-50">
        <NavButton active={activeTab === 'home'} icon="fa-home" label="Feed" onClick={() => setActiveTab('home')} />
        <NavButton active={activeTab === 'teachers'} icon="fa-person-praying" label="Teachers" onClick={() => setActiveTab('teachers')} />
        <NavButton active={activeTab === 'create'} icon="fa-plus-circle" label="Pray" onClick={() => setActiveTab('create')} primary />
        <NavButton active={activeTab === 'donations'} icon="fa-hand-holding-heart" label="Give" onClick={() => setActiveTab('donations')} />
        <NavButton active={activeTab === 'profile'} icon="fa-user-circle" label="Me" onClick={() => setActiveTab('profile')} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; icon: string; label: string; onClick: () => void; primary?: boolean }> = ({ 
  active, icon, label, onClick, primary 
}) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${
      primary ? 'translate-y-[-12px]' : ''
    }`}
  >
    <div className={`p-2 rounded-xl transition-colors ${
      primary ? 'bg-amber-600 text-white shadow-lg scale-125' : 
      active ? 'bg-amber-50 text-amber-700' : 'text-gray-400'
    }`}>
      <i className={`fas ${icon} text-lg`}></i>
    </div>
    {!primary && <span className={`text-[10px] font-medium ${active ? 'text-amber-700' : 'text-gray-400'}`}>{label}</span>}
  </button>
);

export default Layout;
