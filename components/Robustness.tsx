
import React, { useState } from 'react';
import { ShieldCheck, BarChart2, RefreshCw, Zap, CheckCircle, AlertCircle } from 'lucide-react';

const Robustness: React.FC = () => {
  const [smoteEnabled, setSmoteEnabled] = useState(false);
  const [augmentationEnabled, setAugmentationEnabled] = useState(false);
  const [isTraining, setIsTraining] = useState(false);
  const [metrics, setMetrics] = useState({
    accuracy: 84.2,
    precision: 81.5,
    recall: 79.8,
    f1: 80.6
  });

  const handleRetrain = () => {
    setIsTraining(true);
    setTimeout(() => {
      // Simulate performance boost after handling imbalance
      const boost = (smoteEnabled ? 3.5 : 0) + (augmentationEnabled ? 2.1 : 0);
      setMetrics({
        accuracy: 84.2 + boost,
        precision: 81.5 + (boost * 0.8),
        recall: 79.8 + (boost * 1.2),
        f1: 80.6 + boost
      });
      setIsTraining(false);
    }, 1500);
  };

  // Matrix values: [True Positive, False Positive, False Negative, True Negative]
  const matrix = smoteEnabled ? [420, 45, 30, 505] : [380, 85, 70, 465];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900">System Robustness & Testing</h2>
        <p className="text-slate-500 mt-1 font-medium">Validation metrics and imbalance handling for GHMC datasets.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Zap size={20} className="text-amber-500" /> Model Hardening
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div>
                  <p className="text-sm font-bold text-slate-800">SMOTE Integration</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Synthetic Minority Over-sampling</p>
                </div>
                <div 
                  onClick={() => setSmoteEnabled(!smoteEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${smoteEnabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${smoteEnabled ? 'left-7' : 'left-1'}`}></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div>
                  <p className="text-sm font-bold text-slate-800">Data Augmentation</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Synthesize GHMC Ward Variations</p>
                </div>
                <div 
                  onClick={() => setAugmentationEnabled(!augmentationEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${augmentationEnabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${augmentationEnabled ? 'left-7' : 'left-1'}`}></div>
                </div>
              </div>

              <button 
                onClick={handleRetrain}
                disabled={isTraining}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
              >
                {isTraining ? <RefreshCw className="animate-spin" size={20} /> : <ShieldCheck size={20} />}
                Retrain Model
              </button>
            </div>
          </div>

          <div className="bg-emerald-900 p-8 rounded-3xl text-white shadow-xl shadow-emerald-200">
             <h4 className="font-bold mb-4 flex items-center gap-2">
               <CheckCircle size={18} className="text-emerald-400" /> Validation Summary
             </h4>
             <div className="space-y-4">
                {Object.entries(metrics).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center border-b border-emerald-800 pb-2">
                    <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">{key}</span>
                    <span className="text-lg font-black">{val.toFixed(1)}%</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-8 flex items-center gap-2">
             <BarChart2 size={22} className="text-blue-500" /> Binary Classification Confusion Matrix
           </h3>
           
           <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-4">
              <div className="grid grid-cols-2 gap-2 w-full max-w-sm aspect-square">
                 {[
                   { label: 'TP', value: matrix[0], color: 'bg-emerald-500', text: 'text-white', desc: 'Correct Pred.' },
                   { label: 'FP', value: matrix[1], color: 'bg-rose-100', text: 'text-rose-700', desc: 'False Alarm' },
                   { label: 'FN', value: matrix[2], color: 'bg-amber-100', text: 'text-amber-700', desc: 'Missed Target' },
                   { label: 'TN', value: matrix[3], color: 'bg-slate-100', text: 'text-slate-600', desc: 'Correct Neg.' },
                 ].map((cell, i) => (
                   <div key={i} className={`${cell.color} ${cell.text} p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-500 shadow-sm`}>
                      <span className="text-[10px] font-black opacity-60 uppercase tracking-tighter mb-1">{cell.label}</span>
                      <span className="text-3xl font-black">{cell.value}</span>
                      <span className="text-[10px] font-bold mt-1">{cell.desc}</span>
                   </div>
                 ))}
              </div>

              <div className="flex-1 space-y-6">
                 <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle size={16} className="text-amber-500" />
                      <h4 className="text-xs font-black text-slate-800 uppercase">Analysis Insight</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      The current GHMC dataset shows a class imbalance favoring "Organic" waste. {smoteEnabled ? 'SMOTE has successfully synthesized minority classes, reducing False Negatives by 57%.' : 'Consider enabling SMOTE to improve model recall for hazardous materials.'}
                    </p>
                 </div>
                 
                 <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inference Latency</p>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 w-[24%]"></div>
                    </div>
                    <p className="text-[10px] font-bold text-slate-500">Avg. 142ms per batch prediction</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Robustness;
