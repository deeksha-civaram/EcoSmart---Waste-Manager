
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Analysis from './components/Analysis';
import Classification from './components/Classification';
import Clustering from './components/Clustering';
import Optimization from './components/Optimization';
import Efficiency from './components/Efficiency';
import Explainability from './components/Explainability';
import Robustness from './components/Robustness';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import LiveOperations from './components/LiveOperations';
import Settings from './components/Settings';
import LoginPage from './components/Auth/LoginPage';
import RegisterPage from './components/Auth/RegisterPage';
import { authService } from './services/authService';
import { User, Notification, ClusterPoint, WardPerformance, CollectionTask, TaskStatus } from './types';
import { Settings as SettingsIcon, Bell, Search as SearchIcon } from 'lucide-react';

const INITIAL_WARDS: WardPerformance[] = [
  { name: 'Madhapur', efficiency: 94, tons: 45.2, ai: 'Sensor Sync' },
  { name: 'Jubilee Hills', efficiency: 88, tons: 32.8, ai: 'Route Plan' },
  { name: 'Banjara Hills', efficiency: 82, tons: 28.5, ai: 'Rewards AI' },
  { name: 'Gachibowli', efficiency: 91, tons: 51.0, ai: 'Visual Sort' },
  { name: 'Charminar', efficiency: 65, tons: 19.4, ai: 'Micro-Path' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [initializing, setInitializing] = useState(true);
  
  // GLOBAL SYSTEM STATE
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [tasks, setTasks] = useState<CollectionTask[]>([]);
  const [binState, setBinState] = useState<ClusterPoint[]>(
    Array.from({ length: 40 }).map((_, i) => ({
      id: `BIN-${i + 1}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      label: `Bin ${i + 1}`,
      fillLevel: Math.floor(Math.random() * 60)
    }))
  );
  const [wardState, setWardState] = useState<WardPerformance[]>(INITIAL_WARDS);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setInitializing(false);
  }, []);

  // AUTOMATED DATA INGESTION & TASK DISPATCH ENGINE
  useEffect(() => {
    if (!user) return;

    const locations = wardState.map(w => w.name);
    
    const interval = setInterval(() => {
      const isCritical = Math.random() > 0.7; // Increased frequency for demo
      const targetWard = locations[Math.floor(Math.random() * locations.length)];
      const randomBinIdx = Math.floor(Math.random() * binState.length);
      const binId = binState[randomBinIdx].id;
      const newValue = isCritical ? 90 + Math.floor(Math.random() * 10) : 70 + Math.floor(Math.random() * 15);

      const newNotif: Notification = {
        id: Math.random().toString(36).substr(2, 9),
        type: isCritical ? 'warning' : 'info',
        priority: isCritical ? 'critical' : 'medium',
        title: isCritical ? 'Capacity Threshold Breached' : 'Bin Status Update',
        message: `${isCritical ? 'EMERGENCY' : 'NOTICE'}: Bin ${binId} in ${targetWard} reported a fill level of ${newValue}%.`,
        time: 'Just now',
        read: false,
        timestamp: Date.now(),
        metadata: { binId, wardName: targetWard, value: newValue }
      };

      // 1. Ingest Notification
      setNotifications(prev => [newNotif, ...prev].slice(0, 30));

      // 2. Automated State Update: Bins
      setBinState(prev => prev.map(b => b.id === binId ? { ...b, fillLevel: newValue, lastUpdated: Date.now() } : b));

      // 3. AUTOMATED TASK GENERATION & DISPATCH
      if (isCritical) {
        const taskId = `tsk-${Math.random().toString(36).substr(2, 5)}`;
        const newTask: CollectionTask = {
          id: taskId,
          binId,
          wardName: targetWard,
          vehicleId: `GHMC-V${Math.floor(Math.random() * 99 + 1)}`,
          status: TaskStatus.IN_PROGRESS,
          priority: 'critical',
          timestamp: Date.now()
        };

        setTasks(prev => [newTask, ...prev]);

        // Simulated task lifecycle: Task completes after 25-45 seconds
        setTimeout(() => {
          setTasks(prev => prev.map(t => 
            t.id === taskId ? { ...t, status: TaskStatus.COMPLETED } : t
          ));
          // Reset bin fill level upon task completion
          setBinState(prev => prev.map(b => b.id === binId ? { ...b, fillLevel: 0, lastUpdated: Date.now() } : b));
          // Reward ward efficiency for completion
          setWardState(prev => prev.map(w => 
            w.name === targetWard ? { ...w, efficiency: Math.min(100, w.efficiency + 1.5) } : w
          ));
        }, 30000 + Math.random() * 15000);

        // Simulated efficiency drop on overflow (before collection)
        setWardState(prev => prev.map(w => 
          w.name === targetWard 
            ? { ...w, efficiency: Math.max(40, w.efficiency - 2.5), tons: w.tons + 0.5 } 
            : w
        ));
      }
    }, 15000); // Trigger check every 15s

    return () => clearInterval(interval);
  }, [user, binState.length, wardState]);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleDeleteNotif = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const renderContent = () => {
    if (!user) return null;

    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard 
          notifications={notifications} 
          tasks={tasks}
          wardPerformance={wardState}
          onGoToTask={() => setActiveTab('live-operations')} 
        />;
      case 'live-operations':
        return <LiveOperations tasks={tasks} />;
      case 'analysis': return <Analysis />;
      case 'classification': return <Classification />;
      case 'clustering': return <Clustering bins={binState} />;
      case 'optimization': return <Optimization />;
      case 'efficiency': return <Efficiency />;
      case 'explainability': return <Explainability />;
      case 'robustness': return <Robustness />;
      case 'profile': return <Profile user={user} />;
      case 'notifications': return (
        <Notifications 
          notifications={notifications} 
          onMarkAsRead={handleMarkAsRead}
          onDelete={handleDeleteNotif}
          onMarkAllRead={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
        />
      );
      case 'settings': return <Settings />;
      default: return <Dashboard notifications={notifications} tasks={tasks} wardPerformance={wardState} onGoToTask={() => setActiveTab('live-operations')} />;
    }
  };

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return authView === 'login' ? (
      <LoginPage onLogin={(u) => { setUser(u); setActiveTab('dashboard'); }} onNavigateToRegister={() => setAuthView('register')} />
    ) : (
      <RegisterPage onRegister={(u) => { setUser(u); setActiveTab('dashboard'); }} onNavigateToLogin={() => setAuthView('login')} />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={() => { authService.logout(); setUser(null); }} />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10 bg-white/50 backdrop-blur-md sticky top-0 z-40 py-4 border-b border-slate-100 -mt-8 -mx-8 px-8">
          <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-1.5 w-96 shadow-sm">
            <SearchIcon size={18} className="text-slate-400" />
            <input type="text" placeholder="Search GHMC records or bin IDs..." className="bg-transparent border-none focus:ring-0 text-sm flex-1 ml-2 outline-none font-medium" />
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab('notifications')} className={`p-2 transition-all rounded-xl relative ${activeTab === 'notifications' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] flex items-center justify-center bg-rose-500 text-white text-[10px] font-black rounded-full border-2 border-white px-1">
                  {unreadCount}
                </span>
              )}
            </button>
            <button onClick={() => setActiveTab('settings')} className={`p-2 transition-all rounded-xl ${activeTab === 'settings' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}><SettingsIcon size={20} /></button>
            <div className="w-px h-6 bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-black text-slate-800">{user.name}</p>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{user.role}</p>
              </div>
              <button onClick={() => setActiveTab('profile')}><img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-2xl border-2 border-white shadow-sm hover:border-emerald-500 transition-all object-cover" /></button>
            </div>
          </div>
        </header>
        <div className="animate-in fade-in duration-500">{renderContent()}</div>
      </main>
    </div>
  );
};

export default App;
