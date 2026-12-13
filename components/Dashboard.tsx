
import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_CITIES, COLORS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { AlertCircle, TrendingUp, Activity, CheckCircle, Clock, ChevronRight, Zap, Truck, PieChart as PieIcon } from 'lucide-react';
import { Notification, WardPerformance, CollectionTask, TaskStatus } from '../types';

interface DashboardProps {
  notifications: Notification[];
  tasks: CollectionTask[];
  wardPerformance: WardPerformance[];
  onGoToTask: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ notifications, tasks, wardPerformance, onGoToTask }) => {
  const [liveStats, setLiveStats] = useState({
    waste: 1.2,
    efficiency: 86.4,
    fleet: 92,
    critical: 12,
    activeTasks: 0
  });

  const totalTons = useMemo(() => 
    wardPerformance.reduce((acc, w) => acc + w.tons, 0),
  [wardPerformance]);

  const compositionData = [
    { name: 'Organic', value: 45, color: COLORS[0] },
    { name: 'Plastic', value: 25, color: COLORS[1] },
    { name: 'Paper', value: 15, color: COLORS[2] },
    { name: 'Electronic', value: 10, color: COLORS[3] },
    { name: 'Others', value: 5, color: COLORS[4] },
  ];

  useEffect(() => {
    const avgEff = wardPerformance.reduce((acc, w) => acc + w.efficiency, 0) / (wardPerformance.length || 1);
    const ongoingTasks = tasks.filter(t => t.status !== TaskStatus.COMPLETED).length;
    
    setLiveStats({
      waste: Number((totalTons / 10).toFixed(2)),
      efficiency: Number(avgEff.toFixed(1)),
      fleet: 90 + Math.floor(Math.random() * 14),
      critical: notifications.filter(n => (n.priority === 'critical' || n.priority === 'high') && !n.read).length,
      activeTasks: ongoingTasks
    });
  }, [notifications, tasks, wardPerformance, totalTons]);

  const ongoingTasks = tasks
    .filter(t => t.status !== TaskStatus.COMPLETED)
    .slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">City Intelligence Dashboard</h2>
          <p className="text-slate-500 mt-1 font-medium">Monitoring GHMC Zone 4 • Hitech City Cluster.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 font-bold text-xs uppercase tracking-widest">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
          State Synchronization Active
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Waste (Today)', value: `${liveStats.waste}k Tons`, icon: <TrendingUp className="text-blue-600" />, sub: 'Real-time Ingestion', color: 'bg-blue-50' },
          { label: 'Avg. Efficiency', value: `${liveStats.efficiency}%`, icon: <CheckCircle className="text-emerald-600" />, sub: 'Cluster Metric', color: 'bg-emerald-50' },
          { label: 'Active Missions', value: `${liveStats.activeTasks}`, icon: <Truck className="text-amber-600" />, sub: 'Vehicles Dispatched', color: 'bg-amber-50' },
          { label: 'Pending Critical', value: `${liveStats.critical}`, icon: <AlertCircle className="text-rose-600" />, sub: 'Unresolved Alerts', color: 'bg-rose-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 ${stat.color} rounded-2xl group-hover:scale-110 transition-transform`}>{stat.icon}</div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
            <p className="text-[10px] text-slate-500 mt-1 font-black uppercase tracking-tight">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
                  <Zap className="text-amber-500 fill-amber-500" /> Live Operations
                </h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ongoing Collections</span>
             </div>
             
             <div className="space-y-4">
               {ongoingTasks.length > 0 ? (
                 ongoingTasks.map((task) => (
                   <div key={task.id} className="group p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between hover:bg-white hover:shadow-md hover:border-emerald-100 transition-all">
                     <div className="flex items-start gap-4">
                       <div className="mt-1">
                          <Truck size={20} className="text-emerald-600" />
                       </div>
                       <div>
                         <p className="text-sm font-bold text-slate-900">Task #{task.id.toUpperCase()} <span className="text-[10px] font-black text-slate-400 ml-2 uppercase tracking-widest">In Progress</span></p>
                         <p className="text-xs text-slate-500 font-medium">{task.wardName} ward • {task.vehicleId} assigned</p>
                       </div>
                     </div>
                     <button onClick={onGoToTask} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all">
                       Track <ChevronRight size={14} />
                     </button>
                   </div>
                 ))
               ) : (
                 <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <CheckCircle className="mx-auto text-emerald-300 mb-2" size={32} />
                    <p className="text-sm font-bold text-slate-400">All dispatched tasks currently resolved</p>
                 </div>
               )}
             </div>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Active Ward Status</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80">
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Ward</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Efficiency</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Daily Tons</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {wardPerformance.map((ward, i) => (
                    <tr key={i} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-5 font-bold text-slate-900">{ward.name}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full max-w-[100px] overflow-hidden">
                            <div className={`h-full rounded-full transition-all duration-1000 ${ward.efficiency > 85 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${ward.efficiency}%` }}></div>
                          </div>
                          <span className="text-xs font-black text-slate-700">{ward.efficiency}%</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-bold text-slate-600">{ward.tons.toFixed(1)} T</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Waste Composition</h3>
              <PieIcon size={20} className="text-slate-300" />
            </div>
            
            <div className="relative flex-1 min-h-[220px]">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={compositionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={6}
                    dataKey="value"
                    stroke="none"
                  >
                    {compositionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-2xl font-black text-slate-900">{(totalTons).toFixed(0)}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Total Tons</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 mt-6">
              {compositionData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-xs font-bold text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
             <div className="relative z-10">
                <h4 className="text-lg font-black mb-4 flex items-center gap-2">
                  <Activity size={20} className="text-emerald-400" /> SWM Network Health
                </h4>
                <div className="space-y-4">
                   <div>
                      <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 mb-1.5">
                        <span>Ingestion Accuracy</span>
                        <span className="text-emerald-400">99.8%</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[99.8%]"></div>
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 mb-1.5">
                        <span>Sensor Sync Latency</span>
                        <span className="text-blue-400">240ms</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[85%]"></div>
                      </div>
                   </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
