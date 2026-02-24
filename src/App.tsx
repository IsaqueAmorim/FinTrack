import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import Income from './components/Income';
import Expenses from './components/Expenses';
import Accounts from './components/Accounts';
import Settings from './components/Settings';
import Bills from './components/Bills';
import Goals from './components/Goals';
import Activity from './components/Activity';
import CardDetails from './components/CardDetails';
import { FinanceProvider, useFinance } from './context/FinanceContext';

type View = 'dashboard' | 'analytics' | 'income' | 'expenses' | 'accounts' | 'settings' | 'activity' | 'calendar' | 'notifications' | 'security' | 'friends' | 'bills' | 'goals' | 'card_details';

function AppContent() {
  const { loading, apiError, refreshAll } = useFinance();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedEntityId, setSelectedEntityId] = useState<number | null>(null);

  const handleNavigate = (view: View, id?: number) => {
    setCurrentView(view);
    setSelectedEntityId(id || null);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'analytics': return <Analytics />;
      case 'income': return <Income />;
      case 'expenses': return <Expenses />;
      case 'accounts': return <Accounts onNavigate={handleNavigate} />;
      case 'card_details': return <CardDetails cardId={selectedEntityId!} onBack={() => handleNavigate('accounts')} />;
      case 'bills': return <Bills />;
      case 'goals': return <Goals />;
      case 'activity': return <Activity />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  if (apiError) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex flex-col items-center justify-center gap-6 p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <span className="text-3xl">⚡</span>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Backend Offline</h2>
          <p className="text-zinc-400 text-sm max-w-sm">
            Não foi possível conectar à API na porta <code className="text-[#007bff]">3333</code>.<br />
            Inicie o servidor com:
          </p>
          <pre className="mt-3 bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-[#00d4ff] text-left">
            cd ~/fintrack/backend{'\n'}npm run dev
          </pre>
        </div>
        <button
          onClick={() => { refreshAll(); }}
          className="px-6 py-3 bg-[#007bff] hover:bg-blue-500 text-white font-bold rounded-xl transition-colors text-sm"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 bg-[#007bff] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(0,123,255,0.5)] animate-pulse">
          <span className="text-white font-black text-2xl">S</span>
        </div>
        <p className="text-zinc-500 text-sm tracking-widest uppercase animate-pulse">Carregando dados...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white selection:bg-[#007bff] selection:text-white">
      <Sidebar
        currentView={currentView}
        setCurrentView={(view) => handleNavigate(view)}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="lg:pl-64 min-h-screen transition-all duration-300">
        {/* Mobile Toggle */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 lg:hidden bg-[#0b0e14]/80 backdrop-blur-md border-b border-[#1c212c]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#007bff] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">STARPAYE</h1>
          </div>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-xl bg-[#11141d] text-white hover:bg-zinc-800 transition-colors"
          >
            <Menu size={24} />
          </button>
        </header>

        <div className="p-6 lg:p-10 max-w-[1600px] mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App;
