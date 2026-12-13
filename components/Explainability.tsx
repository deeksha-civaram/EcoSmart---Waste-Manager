
import React, { useState, useEffect } from 'react';
import { Info, HelpCircle, BrainCircuit, MessageSquare, ChevronRight, Sliders, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { explainPrediction } from '../services/geminiService';
import { COLORS } from '../constants';

const Explainability: React.FC = () => {
  const [importanceData] = useState([
    { feature: 'Collection Frequency', value: 85 },
    { feature: 'Labor Hours', value: 72 },
    { feature: 'Vehicle Fuel Efficiency', value: 45 },
    { feature: 'Pop. Density', value: 38 },
    { feature: 'Route Distance', value: 30 },
  ]);

  const [explaining, setExplaining] = useState(false);
  const [insight, setInsight] = useState('');

  const generateInsight = async () => {
    setExplaining(true);
    const mockPrediction = 86.4;
    const mockFeatures = { frequency: 7, labor: 8, fuel: 45 };
    const text = await explainPrediction(mockPrediction, mockFeatures);
    setInsight(text);
    setExplaining(false);
  };

  useEffect(() => {
    generateInsight();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900">AI Insights & Explainability</h2>
        <p className="text-slate-500 mt-1 font-medium">Decoding complex ML decisions into actionable human intelligence.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-8 flex items-center gap-2">
             <Sliders size={20} className="text-emerald-500" /> Feature Importance (Global)
           </h3>
           <div className="h-80">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={importanceData} layout="vertical" margin={{ left: 40 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                 <XAxis type="number" hide />
                 <YAxis dataKey="feature" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} width={120} />
                 <Tooltip cursor={{fill: 'transparent'}} />
                 <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                   {importanceData.map((_, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
           <p className="text-xs text-slate-400 mt-6 leading-relaxed font-medium">
             SHAP Values analysis indicates that <span className="font-bold text-slate-700">Collection Frequency</span> is the most critical driver of efficiency in the current model ensemble.
           </p>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-200 relative overflow-hidden group">
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-emerald-500 rounded-xl">
                    <BrainCircuit size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Natural Language Insights</h4>
                </div>
                
                <div className="bg-emerald-700/50 backdrop-blur-md rounded-2xl p-6 min-h-[200px] border border-emerald-500/30">
                  {explaining ? (
                    <div className="flex flex-col items-center justify-center h-full py-12 gap-3">
                      <RefreshCw size={32} className="animate-spin text-emerald-300" />
                      <p className="text-sm font-bold text-emerald-200">Gemini is analyzing the prediction weights...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm leading-relaxed text-emerald-50 font-medium">
                        {insight}
                      </p>
                      <button 
                        onClick={generateInsight}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-300 hover:text-white transition-colors"
                      >
                        Refresh Analysis <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
             </div>
             <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
               <HelpCircle size={18} className="text-blue-500" /> What-If Analysis
             </h4>
             <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                   <div className="space-y-0.5">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-tight">Scenario: Halve Labor Hours</p>
                      <p className="text-[10px] text-slate-400">Impact on projected efficiency</p>
                   </div>
                   <span className="text-sm font-black text-rose-500">-12.4%</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                   <div className="space-y-0.5">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-tight">Scenario: Daily Collection</p>
                      <p className="text-[10px] text-slate-400">Impact on projected efficiency</p>
                   </div>
                   <span className="text-sm font-black text-emerald-500">+8.1%</span>
                </div>
                <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-xs font-bold text-slate-400 hover:border-emerald-300 hover:text-emerald-500 transition-all">
                  + Add Custom What-If Variable
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explainability;
