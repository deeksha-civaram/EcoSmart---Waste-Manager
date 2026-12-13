
import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Cpu, 
  Globe, 
  Save, 
  Moon, 
  Sun,
  Smartphone,
  // Fix: Added missing Trash2 import from lucide-react
  Trash2
} from 'lucide-react';

const Settings: React.FC = () => {
  const [activeSection, setActiveSection] = useState('general');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  const sections = [
    { id: 'general', label: 'General', icon: <SettingsIcon size={18} /> },
    { id: 'account', label: 'Account', icon: <User size={18} /> },
    { id: 'notifications', label: 'Alerts', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'system', label: 'AI Engine', icon: <Cpu size={18} /> },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">System Settings</h2>
        <p className="text-slate-500 mt-1">Configure your EcoSmart environment and administrative preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-white text-emerald-600 font-bold shadow-sm shadow-slate-200/50'
                  : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              {section.icon}
              <span className="text-sm">{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            {activeSection === 'general' && (
              <div className="space-y-8">
                <section>
                  <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Globe size={20} className="text-emerald-500" /> Regional & Display
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Primary Language</label>
                      <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/20">
                        <option>English (Indian)</option>
                        <option>Telugu (Local)</option>
                        <option>Hindi (National)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Time Zone</label>
                      <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/20">
                        <option>IST (UTC+05:30)</option>
                        <option>UTC</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="pt-8 border-t border-slate-50">
                  <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Sun size={20} className="text-emerald-500" /> Theme Preferences
                  </h4>
                  <div className="flex gap-4">
                    <button className="flex-1 p-4 border-2 border-emerald-500 bg-emerald-50 rounded-2xl flex flex-col items-center gap-3 transition-all">
                      <Sun className="text-emerald-600" />
                      <span className="text-sm font-bold text-emerald-900">Light Mode</span>
                    </button>
                    <button className="flex-1 p-4 border-2 border-slate-100 bg-slate-50 rounded-2xl flex flex-col items-center gap-3 opacity-50 cursor-not-allowed transition-all">
                      <Moon className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-400">Dark Mode (Coming)</span>
                    </button>
                  </div>
                </section>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-slate-900 mb-2">Alert Triggers</h4>
                <p className="text-slate-500 text-sm mb-6">Choose how and when you want to be notified about waste management events.</p>
                
                <div className="space-y-4">
                  {[
                    { title: 'Critical Bin Alerts', desc: 'Notify when bins exceed 90% capacity', icon: <Trash2 size={18} /> },
                    { title: 'Logistics Optimized', desc: 'When a route is improved by more than 10%', icon: <Save size={18} /> },
                    { title: 'Officer Activity', desc: 'When another officer uploads new ward data', icon: <User size={18} /> },
                    { title: 'System Diagnostics', desc: 'Weekly AI health and robustness reports', icon: <Smartphone size={18} /> },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-white rounded-xl text-slate-400 shadow-sm">{item.icon}</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'system' && (
              <div className="space-y-8">
                <h4 className="text-lg font-bold text-slate-900 mb-6">AI Configuration</h4>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Model Precision Level</label>
                      <input type="range" className="w-full accent-emerald-500" min="1" max="5" defaultValue="4" />
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        <span>Speed Priority</span>
                        <span>Balanced</span>
                        <span>Accuracy Focus</span>
                      </div>
                   </div>

                   <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-4">
                      <div className="p-2 bg-white rounded-xl text-amber-500 h-fit shadow-sm">
                        <Cpu size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-amber-900">Edge Computing Node</p>
                        <p className="text-xs text-amber-700 mt-1">Currently syncing with Gemini Flash-3 for real-time inference. Latency: 240ms.</p>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* Default Save Footer */}
            <div className="mt-12 pt-8 border-t border-slate-50 flex justify-end gap-3">
              <button className="px-6 py-2.5 text-slate-500 text-sm font-bold hover:bg-slate-50 rounded-xl transition-colors">
                Discard Changes
              </button>
              <button 
                onClick={handleSave}
                disabled={saving}
                className="px-8 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Settings
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
