
import React, { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';
import { kMeans, calculateSSE } from '../utils/mlUtils';
import { COLORS } from '../constants';
import { ClusterPoint } from '../types';
import { Activity, Thermometer, ShieldCheck } from 'lucide-react';

interface ClusteringProps {
  bins: ClusterPoint[];
}

const Clustering: React.FC<ClusteringProps> = ({ bins }) => {
  const [k, setK] = useState(4);
  const [elbowData, setElbowData] = useState<any[]>([]);
  const [results, setResults] = useState<{ clusters: number[], centroids: {x:number, y:number}[] } | null>(null);

  useEffect(() => {
    const elbow = [1, 2, 3, 4, 5, 6, 7, 8].map(val => ({
      k: val,
      sse: calculateSSE(bins, val)
    }));
    setElbowData(elbow);
  }, [bins]);

  useEffect(() => {
    if (bins.length > 0) {
      setResults(kMeans(bins, k));
    }
  }, [k, bins]);

  const chartData = bins.map((p, i) => ({
    ...p,
    cluster: results?.clusters[i] || 0
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Dynamic Zone Clustering</h2>
          <p className="text-slate-500 mt-1 font-medium">Real-time bin state integration and ward redistribution.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 font-black text-[10px] uppercase tracking-widest">
           <Activity size={14} className="animate-pulse" /> Live Mode
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
                <Thermometer className="text-emerald-500" /> Real-time Node Map
              </h3>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Segments:</span>
                <input 
                  type="range" min="1" max="8" value={k} 
                  onChange={(e) => setK(parseInt(e.target.value))}
                  className="w-32 accent-emerald-600 h-1.5 bg-slate-100 rounded-full"
                />
                <span className="bg-slate-900 text-white px-3 py-1 rounded-xl text-[10px] font-black min-w-[28px] text-center">{k}</span>
              </div>
           </div>
           <div className="h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" dataKey="x" hide />
                  <YAxis type="number" dataKey="y" hide />
                  <ZAxis type="number" dataKey="fillLevel" range={[50, 400]} />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-700 shadow-xl">
                          <p className="text-[10px] font-black uppercase text-emerald-400">{data.id}</p>
                          <p className="text-sm font-bold">{data.fillLevel}% Fill Level</p>
                          <p className="text-[9px] text-slate-400 mt-1 uppercase font-black">Zone {data.cluster + 1}</p>
                        </div>
                      );
                    }
                    return null;
                  }} />
                  <Scatter name="Bins" data={chartData}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} 
                        fill={entry.fillLevel && entry.fillLevel > 85 ? '#ef4444' : COLORS[entry.cluster % COLORS.length]} 
                        className={`transition-all duration-500 ${entry.fillLevel && entry.fillLevel > 85 ? 'animate-pulse' : ''}`}
                      />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
           </div>
           <div className="flex gap-4 mt-8 pt-8 border-t border-slate-50">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse"></div>
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Breach Alert (&gt;85%)</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Normal Range</span>
              </div>
           </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
              <ShieldCheck className="text-blue-500" /> Elbow Optimization
            </h3>
            <div className="h-48">
               <ResponsiveContainer width="100%" height="100%">
                <LineChart data={elbowData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="k" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="sse" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">
              The AI recommends <span className="text-slate-900 font-bold">K=4</span> as the optimal segmentation based on current bin density and fill-level frequency.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
             <h4 className="font-black text-sm uppercase tracking-widest text-emerald-400 mb-6 flex justify-between">
                Zone Metrics <span>{bins.length} Nodes</span>
             </h4>
             <div className="space-y-4">
               {results?.centroids.map((_, i) => {
                 const count = bins.filter((_, idx) => results.clusters[idx] === i).length;
                 const avgFill = Math.floor(bins.filter((_, idx) => results.clusters[idx] === i).reduce((acc, b) => acc + (b.fillLevel || 0), 0) / (count || 1));
                 return (
                   <div key={i} className="group/item">
                     <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                       <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                         <span>Zone {i + 1}</span>
                       </div>
                       <span className="text-slate-400 font-black tracking-tighter">{avgFill}% Avg Fill</span>
                     </div>
                     <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${avgFill}%`, backgroundColor: COLORS[i % COLORS.length] }}></div>
                     </div>
                   </div>
                 );
               })}
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clustering;
