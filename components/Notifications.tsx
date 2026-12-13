
import React, { useState } from 'react';
import { Bell, Info, AlertTriangle, CheckCircle2, Trash2, Check, Clock, Filter, ArrowUpDown } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  onMarkAllRead: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ 
  notifications, 
  onMarkAsRead, 
  onDelete, 
  onMarkAllRead 
}) => {
  const [sortByPriority, setSortByPriority] = useState(true);

  const getPriorityWeight = (p: string) => {
    switch (p) {
      case 'critical': return 4;
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 0;
    }
  };

  const sortedNotifications = [...notifications].sort((a, b) => {
    if (sortByPriority) {
      const weightDiff = getPriorityWeight(b.priority) - getPriorityWeight(a.priority);
      if (weightDiff !== 0) return weightDiff;
    }
    return b.timestamp - a.timestamp;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Live Feed & Dispatch Queue</h2>
          <p className="text-slate-500 mt-1 font-medium">Real-time GHMC operational logs. Critical items are prioritized at the top.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSortByPriority(!sortByPriority)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all ${sortByPriority ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
          >
            <ArrowUpDown size={14} /> {sortByPriority ? 'By Priority' : 'By Time'}
          </button>
          {notifications.some(n => !n.read) && (
            <button 
              onClick={onMarkAllRead}
              className="text-xs font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              Mark all read
            </button>
          )}
        </div>
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {notifications.length > 0 ? (
          <div className="divide-y divide-slate-50">
            {sortedNotifications.map((n) => (
              <div 
                key={n.id} 
                className={`p-6 flex items-start gap-4 transition-colors hover:bg-slate-50/50 ${!n.read ? 'bg-emerald-50/10' : ''}`}
              >
                <div className={`p-2.5 rounded-xl ${
                  n.priority === 'critical' ? 'bg-rose-100 text-rose-600 animate-pulse' :
                  n.priority === 'high' ? 'bg-amber-100 text-amber-600' : 
                  n.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 
                  'bg-blue-100 text-blue-600'
                }`}>
                  {n.priority === 'critical' ? <AlertTriangle size={20} /> : 
                   n.priority === 'high' ? <AlertTriangle size={20} /> :
                   n.type === 'success' ? <CheckCircle2 size={20} /> : 
                   <Info size={20} />}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className={`font-bold flex items-center gap-2 ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>
                        {n.title}
                        {!n.read && <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block mb-1"></span>}
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                          n.priority === 'critical' ? 'bg-rose-500 text-white' :
                          n.priority === 'high' ? 'bg-amber-500 text-white' :
                          n.priority === 'medium' ? 'bg-blue-500 text-white' :
                          'bg-slate-200 text-slate-500'
                        }`}>
                          {n.priority}
                        </span>
                      </h4>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 flex items-center gap-1 uppercase tracking-tight">
                      <Clock size={12} /> {n.time}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">{n.message}</p>
                  
                  <div className="flex gap-4 mt-3">
                    {!n.read && (
                      <button 
                        onClick={() => onMarkAsRead(n.id)}
                        className="text-[10px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-1 hover:underline"
                      >
                        <Check size={14} /> Mark read
                      </button>
                    )}
                    <button 
                      onClick={() => onDelete(n.id)}
                      className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="text-slate-300" size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">System Silent</h3>
            <p className="text-slate-500 text-sm">Waiting for real-time sensor ingestion...</p>
          </div>
        )}
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl text-white relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-2 tracking-tight">GHMC Priority Dispatch Node</h4>
            <p className="text-slate-400 text-sm font-medium">Auto-prioritizing bins with fill levels above 90%.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Node Uplink Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
