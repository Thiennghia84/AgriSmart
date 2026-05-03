import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { FarmingLogs } from './pages/FarmingLogs';
import { AIAssistant } from './pages/AIAssistant';
import { IoTControls } from './pages/IoTControls';

const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');

  let Content = Dashboard;
  if (currentTab === 'iot') Content = IoTControls;
  if (currentTab === 'logs') Content = FarmingLogs;
  if (currentTab === 'ai') Content = AIAssistant;

  return (
    <Layout currentTab={currentTab} setCurrentTab={setCurrentTab}>
      <Content />
    </Layout>
  );
};


export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
