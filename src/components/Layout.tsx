import React, { useState } from 'react';
import { Menu, X, Settings as SettingsIcon, Sprout, BarChart3, Bot, Activity, Map, ClipboardList } from 'lucide-react';
import { cn } from '../lib/utils';
import { SettingsModal } from './SettingsModal';

export const Layout: React.FC<{ children: React.ReactNode; currentTab: string; setCurrentTab: (tab: string) => void }> = ({ children, currentTab, setCurrentTab }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Tổng quan', icon: BarChart3 },
    { id: 'iot', label: 'Giám sát trạm ĐD', icon: Activity },
    { id: 'logs', label: 'Nhật ký canh tác', icon: ClipboardList },
    { id: 'ai', label: 'Cố vấn AI', icon: Bot },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <header className="md:hidden bg-primary-600 text-white p-4 flex justify-between items-center shadow-md z-20 relative">
        <div className="flex items-center gap-2">
          <Sprout className="w-6 h-6" />
          <h1 className="font-bold text-lg">Skill Education</h1>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:static inset-y-0 left-0 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out z-10 flex flex-col",
        sidebarOpen ? "translate-x-0 mt-[60px] md:mt-0 shadow-xl" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 hidden md:flex items-center gap-3">
          <div className="w-10 h-10 main-gradient rounded-xl flex items-center justify-center text-white text-xl">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 leading-tight">Skill Education</h1>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Hệ thống học tập thông minh</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setCurrentTab(tab.id); setSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold cursor-pointer",
                currentTab === tab.id 
                  ? "bg-slate-50 text-[#28A745]" 
                  : "text-slate-500 sidebar-link"
              )}
            >
              <tab.icon className={cn("w-5 h-5", currentTab === tab.id ? "text-[#28A745]" : "text-slate-400")} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div 
            onClick={() => setSettingsOpen(true)}
            className="bg-slate-900 rounded-2xl p-4 text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-slate-400 uppercase">Cài đặt & AI</span>
              <SettingsIcon className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-sm font-medium">Hệ thống</p>
            <p className="text-[11px] text-slate-400 mt-1">Cấu hình chung</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Desktop Header */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 px-8 items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-slate-800">
              {tabs.find(t => t.id === currentTab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={() => setSettingsOpen(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer text-xs font-bold text-red-600">
               <SettingsIcon className="w-4 h-4" />
               Lấy API key để sử dụng app
             </button>
             <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 gap-2 text-xs text-slate-600">
               <span className="relative flex h-2 w-2 mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
               </span>
               <span>Hệ thống Online</span>
             </div>
             <div className="w-8 h-8 rounded-full main-gradient"></div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>

      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
    </div>
  );
};
