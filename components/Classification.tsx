
import React, { useState } from 'react';
import { Camera, Search, RefreshCcw, Sparkles } from 'lucide-react';
import { classifyWasteGemini } from '../services/geminiService';
import { ModelMetric } from '../types';

const Classification: React.FC = () => {
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const modelMetrics: ModelMetric[] = [
    { name: 'KNN', accuracy: 82, precision: 79, recall: 81, f1Score: 80 },
    { name: 'Decision Tree', accuracy: 78, precision: 76, recall: 75, f1Score: 75 },
    { name: 'Logistic Regression', accuracy: 85, precision: 84, recall: 86, f1Score: 85 },
    { name: 'Naive Bayes', accuracy: 71, precision: 72, recall: 68, f1Score: 70 },
  ];

  const handleClassify = async () => {
    if (!description) return;
    setLoading(true);
    const data = await classifyWasteGemini(description);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Automated Classification</h2>
        <p className="text-slate-500 mt-1">AI-powered waste sorting and recyclability prediction.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Search size={20} className="text-emerald-600" /> Live Prediction
            </h3>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Describe the waste item</label>
              <div className="flex gap-3">
                <input 
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., A crushed plastic soda bottle"
                  className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                />
                <button 
                  onClick={handleClassify}
                  disabled={loading}
                  className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <RefreshCcw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                  Classify
                </button>
              </div>
            </div>

            {result && (
              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Classification Result</h4>
                    <p className="text-2xl font-bold text-slate-900">{result.type}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${result.recyclable ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {result.recyclable ? 'RECYCLABLE' : 'NON-RECYCLABLE'}
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${result.confidence * 100}%` }}></div>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">{(result.confidence * 100).toFixed(0)}% Confidence</span>
                </div>
                <p className="text-sm text-slate-600 italic">"{result.reason}"</p>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h3 className="text-lg font-semibold text-slate-800 mb-6">Model Comparison Matrix</h3>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-3 text-xs font-semibold text-slate-500 uppercase">Model</th>
                      <th className="py-3 text-xs font-semibold text-slate-500 uppercase">Accuracy</th>
                      <th className="py-3 text-xs font-semibold text-slate-500 uppercase">Precision</th>
                      <th className="py-3 text-xs font-semibold text-slate-500 uppercase">Recall</th>
                      <th className="py-3 text-xs font-semibold text-slate-500 uppercase text-right">F1-Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {modelMetrics.map((m, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 font-medium text-slate-900">{m.name}</td>
                        <td className="py-4 text-sm text-slate-600">{m.accuracy}%</td>
                        <td className="py-4 text-sm text-slate-600">{m.precision}%</td>
                        <td className="py-4 text-sm text-slate-600">{m.recall}%</td>
                        <td className="py-4 text-sm font-semibold text-emerald-600 text-right">{m.f1Score}%</td>
                      </tr>
                    ))}
                  </tbody>
               </table>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                <Camera size={40} className="mb-4 text-emerald-300" />
                <h4 className="text-xl font-bold mb-2">Visual Inspection</h4>
                <p className="text-emerald-100/80 text-sm mb-6">
                  Coming soon: Direct image-to-classification using Gemini Flash image-to-text capabilities.
                </p>
                <button className="w-full py-2.5 bg-white text-emerald-900 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors">
                  Open Camera
                </button>
             </div>
             <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h4 className="font-semibold text-slate-800 mb-4">How it works</h4>
            <div className="space-y-4">
              {[
                { step: '1', text: 'Input data is pre-processed and vectorized.' },
                { step: '2', text: 'Ensemble of ML models performs initial grouping.' },
                { step: '3', text: 'Gemini LLM validates classification and provides human-readable reasoning.' },
              ].map((s, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">{s.step}</div>
                  <p className="text-sm text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Classification;
