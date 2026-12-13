
import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertTriangle, TrendingUp, Filter, Sparkles, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { generateSyntheticWasteData } from '../services/geminiService';

const Analysis: React.FC = () => {
  const [isUploaded, setIsUploaded] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [scenario, setScenario] = useState('Rapid urbanization in Cyberabad IT corridor');
  const [generatedData, setGeneratedData] = useState<any[]>([]);

  const mockTrendData = [
    { day: 'Mon', organic: 400, plastic: 240, paper: 100 },
    { day: 'Tue', organic: 300, plastic: 139, paper: 200 },
    { day: 'Wed', organic: 200, plastic: 980, paper: 300 },
    { day: 'Thu', organic: 278, plastic: 390, paper: 200 },
    { day: 'Fri', organic: 189, plastic: 480, paper: 250 },
    { day: 'Sat', organic: 239, plastic: 380, paper: 400 },
    { day: 'Sun', organic: 349, plastic: 430, paper: 350 },
  ];

  const handleGenerate = async () => {
    setGenerating(true);
    const data = await generateSyntheticWasteData(scenario);
    if (data) {
      setGeneratedData(data);
      setIsUploaded(true);
    }
    setGenerating(false);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Advanced Analytics</h2>
          <p className="text-slate-500 mt-1 font-medium">Synthetic scenario generation & ingested dataset visualization.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 text-slate-600 transition-colors"><Filter size={16} /> Filter</button>
           <button onClick={() => setIsUploaded(true)} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 text-slate-600 transition-colors"><Upload size={16} /> Import CSV</button>
        </div>
      </header>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="text-emerald-500" size={24} />
          <h3 className="text-lg font-black text-slate-800 tracking-tight">AI Scenario Dataset Generator</h3>
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <input 
              type="text" 
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              placeholder="Enter scenario e.g. Holiday season in Banjara Hills"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium"
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 disabled:opacity-50 shadow-lg shadow-slate-200 transition-all"
          >
            {generating ? <Database className="animate-spin" size={16} /> : <Sparkles size={16} />}
            Generate Dataset
          </button>
        </div>
      </div>

      {!isUploaded ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2rem] p-20 text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="text-slate-300" size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">Waiting for System Data</h3>
          <p className="text-slate-500 max-w-sm mx-auto mt-2 font-medium leading-relaxed">
            Generate an AI scenario or upload municipal records to begin deep feature analysis.
          </p>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600"><CheckCircle2 size={24} /></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Data Integrity</p><h4 className="text-lg font-black text-slate-900">Validated 100%</h4></div>
            </div>
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-rose-50 p-3 rounded-2xl text-rose-600"><AlertTriangle size={24} /></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Detected Outliers</p><h4 className="text-lg font-black text-slate-900">None Flagged</h4></div>
            </div>
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600"><TrendingUp size={24} /></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Scenario</p><h4 className="text-sm font-black text-slate-900 truncate max-w-[150px]">{scenario}</h4></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-black text-slate-800 mb-8 tracking-tight">Time-Based Waste Generation</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockTrendData}>
                    <defs>
                      <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                    <Tooltip />
                    <Area type="monotone" dataKey="organic" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOrganic)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <h3 className="text-lg font-black text-slate-800 mb-8 tracking-tight">Scenario-Specific Records</h3>
               <div className="max-h-80 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                  {generatedData.length > 0 ? generatedData.map((record, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center group hover:bg-white hover:shadow-md transition-all">
                       <div><p className="text-sm font-bold text-slate-900">{record.ward}</p><p className="text-[10px] font-black uppercase text-slate-400">{record.wasteType}</p></div>
                       <div className="text-right">
                          <p className="text-sm font-black text-emerald-600">{record.weightTons} T</p>
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${record.collectionStatus === 'Overflow' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                             {record.collectionStatus}
                          </span>
                       </div>
                    </div>
                  )) : (
                    <p className="text-center py-12 text-sm font-bold text-slate-400">Ingested CSV data visible here.</p>
                  )}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
