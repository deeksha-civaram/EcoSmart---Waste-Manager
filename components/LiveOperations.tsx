import React from 'react';
// Added missing ChevronRight and Activity icon imports from lucide-react
import { Truck, MapPin, Clock, CheckCircle, Zap, AlertCircle, ChevronRight, Activity } from 'lucide-react';
import { CollectionTask, TaskStatus } from '../types';

interface LiveOperationsProps {
  tasks: CollectionTask[];
}

const LiveOperations: React.FC<LiveOperationsProps> = ({ tasks }) => {
  const activeTasks = tasks.filter(t => t.status !== TaskStatus.COMPLETED);
  const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Live Operations Room</h2>
          <p className="text-slate-500 mt-1 font-medium">Real-time dispatch monitoring and vehicle tracking.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-slate-900 text-emerald-400 rounded-xl font-black text-xs uppercase tracking-widest border border-slate-700 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            Ops Terminal v2.4
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
                <Truck className="text-emerald-500" /> Active Dispatch Queue
              </h3>
              <span className="text-[10px] font-black uppercase text-slate-400">{activeTasks.length} Active Missions</span>
            </div>

            <div className="space-y-4">
              {activeTasks.length > 0 ? (
                activeTasks.map((task) => (
                  <div key={task.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white hover:shadow-xl hover:border-emerald-100 transition-all">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${task.priority === 'critical' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                        <Truck size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-slate-900">Task #{task.id.toUpperCase()}</h4>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                            task.status === TaskStatus.IN_PROGRESS ? 'bg-blue-500 text-white' : 'bg-amber-500 text-white'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                            <MapPin size={12} className="text-slate-400" /> {task.wardName} (Bin {task.binId})
                          </span>
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                            <Clock size={12} className="text-slate-400" /> Dispatched {new Date(task.timestamp).toLocaleTimeString()}
                          </span>
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-tight">
                            <Zap size={12} /> Vehicle: {task.vehicleId}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right hidden md:block">
                        <p className="text-[10px] font-black uppercase text-slate-400">ETA</p>
                        <p className="text-xs font-bold text-slate-700">8 mins</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white transition-all cursor-pointer">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <CheckCircle className="mx-auto text-emerald-300 mb-4" size={48} />
                  <h4 className="text-lg font-bold text-slate-800">Clear Operations</h4>
                  <p className="text-sm text-slate-500 font-medium">All municipal bins are currently within safe limits.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden group">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2">
              <Activity className="text-emerald-400" /> Fleet Summary
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">On Mission</p>
                <p className="text-2xl font-black text-emerald-400">{activeTasks.length}</p>
              </div>
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Standby</p>
                <p className="text-2xl font-black text-white">14</p>
              </div>
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Fuel Avg</p>
                <p className="text-2xl font-black text-blue-400">84%</p>
              </div>
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Incidents</p>
                <p className="text-2xl font-black text-rose-400">0</p>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <CheckCircle className="text-emerald-500" /> Recent Activity
            </h3>
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
              {completedTasks.length > 0 ? (
                completedTasks.slice(0, 10).map((task) => (
                  <div key={task.id} className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <div className="flex-1">
                      <p className="text-[11px] font-bold text-slate-900">Task {task.id.toUpperCase()} Resolved</p>
                      <p className="text-[9px] text-slate-400 font-black uppercase">{task.wardName} Ward • Depot In</p>
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Done</span>
                  </div>
                ))
              ) : (
                <p className="text-center py-12 text-xs font-bold text-slate-400 uppercase tracking-widest">No recent completions</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveOperations;