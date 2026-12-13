
import React, { useState, useEffect } from 'react';
import { Shield, Mail, Calendar, MapPin, Edit3, Filter, Users, Search } from 'lucide-react';
import { User, UserRole } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch users from local storage
    const storedUsers = JSON.parse(localStorage.getItem('ecosmart_users') || '[]');
    setUsers(storedUsers);
  }, []);

  const filteredUsers = users.filter(u => {
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         u.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Account Profile</h2>
        <p className="text-slate-500 mt-1 font-medium">Manage your administrative credentials and team directory.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center sticky top-24">
            <div className="relative inline-block mb-6">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-32 h-32 rounded-3xl border-4 border-slate-50 shadow-inner object-cover"
              />
              <button className="absolute -bottom-2 -right-2 p-2 bg-emerald-500 text-white rounded-xl border-4 border-white shadow-lg hover:bg-emerald-600 transition-colors">
                <Edit3 size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">{user.name}</h3>
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest">
              <Shield size={12} />
              {user.role}
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-50 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 uppercase tracking-tight">System Status</span>
                <span className="text-emerald-500 uppercase">Active Node</span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 uppercase tracking-tight">Last Sync</span>
                <span className="text-slate-600 uppercase">2m ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 mb-6 pb-4 border-b border-slate-50 tracking-tight">General Information</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</p>
                  <p className="text-slate-900 font-bold">{user.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Joined System</p>
                  <p className="text-slate-900 font-bold">May 12, 2024</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Jurisdiction</p>
                  <p className="text-slate-900 font-bold">Metropolitan Headquarters (Hyderabad)</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Management Section */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-50">
              <h4 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
                <Users size={20} className="text-emerald-500" /> User Management
              </h4>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input 
                    type="text"
                    placeholder="Search team..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500/20 outline-none w-40"
                  />
                </div>
                <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2">
                  <Filter size={14} className="text-slate-400 ml-1" />
                  <select 
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest py-2 px-1 focus:ring-0 outline-none cursor-pointer text-slate-600"
                  >
                    <option value="All">All Roles</option>
                    <option value={UserRole.ADMIN}>Admins</option>
                    <option value={UserRole.OFFICER}>Officers</option>
                    <option value={UserRole.ANALYST}>Analysts</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u, i) => (
                  <div key={u.id} className="group p-4 bg-slate-50 hover:bg-white hover:shadow-md hover:border-emerald-100 border border-transparent rounded-2xl transition-all flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img 
                        src={u.avatar} 
                        alt={u.name} 
                        className="w-10 h-10 rounded-xl border-2 border-white shadow-sm object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{u.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium">{u.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                        u.role === UserRole.ADMIN ? 'bg-amber-50 text-amber-700 border-amber-100' :
                        u.role === UserRole.OFFICER ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        'bg-blue-50 text-blue-700 border-blue-100'
                      }`}>
                        {u.role}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Users className="mx-auto text-slate-300 mb-2" size={32} />
                  <p className="text-sm font-bold text-slate-400">No users found matching filters</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden group">
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Shield size={20} className="text-emerald-400" /> Administrative Security
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
              Access level <span className="text-emerald-400 font-bold">{user.role}</span> grants permissions to modify ward-wise datasets and re-train efficiency models. 
              Logs are recorded for all AI configuration changes.
            </p>
            <button className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-emerald-900/20">
              Review Security Logs
            </button>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
