import React from 'react';
import {
  LayoutDashboard,
  CreditCard,
  BarChart2,
  Activity,
  Calendar,
  Bell,
  Shield,
  Users,
  Settings,
  LogOut,
  X,
  Star,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View =
  | 'dashboard'
  | 'analytics'
  | 'income'
  | 'expenses'
  | 'accounts'
  | 'settings'
  | 'activity'
  | 'calendar'
  | 'notifications'
  | 'security'
  | 'friends'
  | 'bills'
  | 'goals'
  | 'card_details';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar = ({ currentView, setCurrentView, isOpen, setIsOpen }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'GERENCIAR' },
    { id: 'income', label: 'Receitas', icon: ArrowUpRight, section: 'GERENCIAR' },
    { id: 'expenses', label: 'Despesas', icon: ArrowDownRight, section: 'GERENCIAR' },
    { id: 'accounts', label: 'Meus Cartões', icon: CreditCard, section: 'GERENCIAR' },
    { id: 'bills', label: 'Vencimentos', icon: Calendar, section: 'GERENCIAR', badge: 3 },
    { id: 'goals', label: 'Metas', icon: Target, section: 'GERENCIAR' },
    { id: 'analytics', label: 'Estatísticas', icon: BarChart2, section: 'GERENCIAR' },
    { id: 'activity', label: 'Atividade', icon: Activity, section: 'GERENCIAR' },
    { id: 'notifications', label: 'Notificações', icon: Bell, section: 'GERENCIAR', badge: 6 },
    { id: 'security', label: 'Segurança', icon: Shield, section: 'GERENCIAR' },
    { id: 'friends', label: 'Meus Amigos', icon: Users, section: 'PREFERÊNCIAS' },
    { id: 'settings', label: 'Configurações', icon: Settings, section: 'PREFERÊNCIAS' },
  ];

  const renderSection = (sectionName: string) => {
    const items = menuItems.filter(item => item.section === sectionName);
    return (
      <div key={sectionName} className="mb-8">
        <h3 className="px-6 mb-4 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">
          {sectionName}
        </h3>
        <nav className="space-y-1 px-3">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as View);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${currentView === item.id
                ? 'text-[#007bff]'
                : 'text-zinc-500 hover:text-white hover:bg-white/5'
                }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon size={20} className={currentView === item.id ? 'text-[#007bff]' : 'text-zinc-500 group-hover:text-white'} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-[#007bff]/10 text-[#007bff] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 star-sidebar transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-8 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#007bff] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,123,255,0.4)]">
                <Star size={24} className="text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">STARPAYE</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden text-zinc-500 hover:text-white">
              <X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto py-4">
            {renderSection('GERENCIAR')}
            {renderSection('PREFERÊNCIAS')}
          </div>

          {/* Logout */}
          <div className="p-6 border-t border-zinc-800/50">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-zinc-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <LogOut size={20} />
              <span className="text-sm font-medium">Sair</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
