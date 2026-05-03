import React, { createContext, useContext, useState, useEffect } from 'react';

export type Category = 'Gieo hạt' | 'Làm đất' | 'Tưới tiêu' | 'Bón phân' | 'Phòng dịch' | 'Thu hoạch';
export type Status = 'Kế hoạch' | 'Đang xử lý' | 'Hoàn thành' | 'Hủy';

export interface FarmingLog {
  id: string;
  title: string;
  category: Category;
  status: Status;
  priority: 'Cao' | 'Trung bình' | 'Thấp';
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  apiKey: string;
  aiModel: string;
  theme: 'light' | 'dark';
}

interface AppState {
  logs: FarmingLog[];
  settings: Settings;
  addLog: (log: Omit<FarmingLog, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateLog: (id: string, log: Partial<FarmingLog>) => void;
  deleteLog: (id: string) => void;
  updateSettings: (settings: Partial<Settings>) => void;
}

const defaultLogs: FarmingLog[] = [
  {
    id: '1',
    title: 'Xuống giống lúa HT',
    category: 'Gieo hạt',
    status: 'Hoàn thành',
    priority: 'Cao',
    description: 'Sử dụng giống OM18, mật độ 120kg/ha',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '2',
    title: 'Bón phân đợt 1',
    category: 'Bón phân',
    status: 'Đang xử lý',
    priority: 'Trung bình',
    description: 'Urê 50kg, Lân 100kg',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: '3',
    title: 'Phun phòng đạo ôn',
    category: 'Phòng dịch',
    status: 'Kế hoạch',
    priority: 'Cao',
    description: 'Thuốc Filia, liều lượng 0.5L/ha',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const defaultSettings: Settings = {
  apiKey: '',
  aiModel: 'gemini-3.1-pro-preview', // fallbacks implemented in AI utility
  theme: 'light'
};

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<FarmingLog[]>(() => {
    const saved = localStorage.getItem('farmData_logs');
    return saved ? JSON.parse(saved) : defaultLogs;
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('farmData_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('farmData_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('farmData_settings', JSON.stringify(settings));
  }, [settings]);

  const addLog = (logData: Omit<FarmingLog, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newLog: FarmingLog = {
      ...logData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const updateLog = (id: string, logUpdate: Partial<FarmingLog>) => {
    setLogs(prev => prev.map(log => 
      log.id === id ? { ...log, ...logUpdate, updatedAt: new Date().toISOString() } : log
    ));
  };

  const deleteLog = (id: string) => {
    setLogs(prev => prev.filter(log => log.id !== id));
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AppContext.Provider value={{ logs, settings, addLog, updateLog, deleteLog, updateSettings }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
