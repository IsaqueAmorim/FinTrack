import React, { useState } from 'react';
import { User, Bell, Shield, CreditCard, Globe, Moon, Save, LogOut } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'appearance', label: 'Appearance', icon: Moon },
    { id: 'language', label: 'Language', icon: Globe },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white tracking-tight">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${
                  activeTab === tab.id 
                    ? 'bg-[#007bff] text-white shadow-lg shadow-[#007bff]/20' 
                    : 'text-zinc-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <div className="pt-4">
            <button className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all font-bold text-sm">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="star-card p-8 space-y-8">
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div className="flex items-center space-x-6">
                  <div className="relative group">
                    <img 
                      src="https://picsum.photos/seed/user/128/128" 
                      alt="Profile" 
                      className="w-24 h-24 rounded-3xl object-cover border-4 border-zinc-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider">Change</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Alex Johnson</h3>
                    <p className="text-sm text-zinc-500">Premium Member since 2023</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Full Name</label>
                    <input type="text" className="w-full star-input p-4" defaultValue="Alex Johnson" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Email Address</label>
                    <input type="email" className="w-full star-input p-4" defaultValue="alex@starpaye.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Phone Number</label>
                    <input type="text" className="w-full star-input p-4" defaultValue="+1 (555) 000-0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Location</label>
                    <input type="text" className="w-full star-input p-4" defaultValue="San Francisco, CA" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Bio</label>
                  <textarea 
                    className="w-full star-input p-4 h-32 resize-none" 
                    defaultValue="Financial enthusiast and early adopter of Starpaye. Managing investments and daily expenses with ease."
                  />
                </div>

                <div className="flex justify-end">
                  <button className="star-button px-8 py-4 flex items-center space-x-2">
                    <Save size={20} />
                    <span className="text-sm uppercase tracking-widest">Save Changes</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab !== 'profile' && (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-700">
                  {React.createElement(tabs.find(t => t.id === activeTab)?.icon || User, { size: 40 })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white capitalize">{activeTab} Settings</h3>
                  <p className="text-zinc-500 max-w-xs">This section is currently under development. Check back soon for more options.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
