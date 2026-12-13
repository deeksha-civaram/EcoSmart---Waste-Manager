
import React, { useState, useEffect } from 'react';
import { TrendingUp, BarChart, ChevronRight, Activity, Zap, Layers, RefreshCw } from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PredictionFeatures, ModelMetric } from '../types';
import { COLORS } from '../constants';

const Efficiency: React.FC = () => {
  const [features, setFeatures] = useState<PredictionFeatures>({
    frequency: 7,
    fuel: 45,
    distance: 120,
    labor: 8,
    density: 1200
  });

  const [prediction, setPrediction] = useState(0);
  const [loading, setLoading] = useState(false);

  const modelMetrics: ModelMetric[] = [
    { name: 'Random Forest', accuracy: 92.4, mae: 0.05, r2: 0.91 },
    { name: 'AdaBoost', accuracy: 88.7, mae: 0.08, r2: 0.86 },
    { name: 'Gradient Boosting', accuracy: 94.1, mae: 0.04, r2: 0.93 },
  ];

  const calculatePrediction = () => {
    setLoading(true);
    setTimeout(() => {
      // Simulation of an ensemble model (Weighted factors)
      const base = 75;
      const freqFactor = (features.frequency / 14) * 10;
      const fuelFactor = -(features.fuel / 100) * 15;
      const distFactor = -(features.distance / 300) * 10;
      const laborFactor = (features.labor / 12) * 20;
      const result = Math.min(99.9, Math.max(40, base + freqFactor + fuelFactor + distFactor + laborFactor));
      setPrediction(result);
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    calculatePrediction();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900">Efficiency Prediction</h2>
        <p className="text-slate-500 mt-1 font-medium">Ensemble AI forecasting for municipal collection performance.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Zap size={20} className="text-amber-500" /> Input Parameters
            </h3>
            
            <div className="space-y-6">
              {[
                { key: 'frequency', label: 'Collection Freq (Days/Wk)', min: 1, max: 14, unit: 'd/w' },
                { key: 'fuel', label: 'Fuel Cons. (L/100km)', min: 10, max: 100, unit: 'L' },
                { key: 'distance', label: 'Route Distance (km)', min: 10, max: 500, unit: 'km' },
                { key: 'labor', label: 'Labor Hours (H/Day)', min: 2, max: 16, unit: 'hrs' },
                { key: 'density', label: 'Pop. Density (sq/km)', min: 100, max: 5000, unit: 'pop' },
              ].map((item) => (
                <div key={item.key}>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-slate-600 uppercase">{item.label}</label>
                    <span className="text-xs font-black text-emerald-600">{features[item.key as keyof PredictionFeatures]} {item.unit}</span>
                  </div>
                  <input 
                    type="range"
                    min={item.min}
                    max={item.max}
                    value={features[item.key as keyof PredictionFeatures]}
                    onChange={(e) => setFeatures({...features, [item.key]: parseFloat(e.target.value)})}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>
              ))}
              
              <button 
                onClick={calculatePrediction}
                disabled={loading}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50"
              >
                {loading ? <RefreshCw className="animate-spin" size={20} /> : <TrendingUp size={20} />}
                Run Forecasting
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
             <div className="relative z-10">
                <p className="text-emerald-400 text-sm font-black uppercase tracking-widest mb-2">Predicted Efficiency Output</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-7xl font-black">{prediction.toFixed(1)}</h3>
                  <span className="text-4xl font-bold text-emerald-400 mb-2">%</span>
                </div>
                <div className="mt-8 flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Activity size={18} className="text-emerald-400" />
                    <span className="text-xs font-bold text-slate-300">Confidence: 94.2%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers size={18} className="text-blue-400" />
                    <span className="text-xs font-bold text-slate-300">Ensemble: Voting Regressor</span>
                  </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <BarChart size={20} className="text-blue-500" /> Ensemble Performance Comparison
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={modelMetrics}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} />
                  <Bar dataKey="accuracy" radius={[8, 8, 0, 0]} barSize={40}>
                    {modelMetrics.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-8">
              {modelMetrics.map((m, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">{m.name}</p>
                  <p className="text-sm font-bold text-slate-900">MAE: {m.mae}</p>
                  <p className="text-xs font-bold text-emerald-600 mt-1">R²: {m.r2}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Efficiency;
