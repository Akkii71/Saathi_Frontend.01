import React, { useState, useEffect } from 'react';
import { 
  Home, Heart, Activity, Users, Brain, Smile, 
  Settings, Bell, Phone, MapPin, Calendar, 
  ChevronRight, Play, Pause, SkipForward, SkipBack,
  Mic, Globe, LogOut, Plus, Trash2, X, Search,
  Menu, Lock, Mail, User as UserIcon
} from 'lucide-react';
import axios from 'axios';

// --- CONFIGURATION ---
// Change this URL to your deployed backend URL when pushing to production
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// --- COMPONENTS ---

// 0. Auth Screen (New - Required for Capstone)
const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/signup';
      const { data } = await axios.post(`${API_BASE_URL}${endpoint}`, formData);
      
      if (isLogin) {
        // Save JWT to local storage
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.name);
        onLogin(data.name);
      } else {
        setIsLogin(true); // Switch to login after signup
        alert('Account created! Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">ॐ</div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome to Saathi</h1>
          <p className="text-gray-500">Your Digital Companion</p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <UserIcon className="absolute left-3 top-3 text-gray-400" size={20} />
              <input 
                type="text" placeholder="Full Name" required
                className="w-full pl-10 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="email" placeholder="Email Address" required
              className="w-full pl-10 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="password" placeholder="Password" required
              className="w-full pl-10 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
              value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity">
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <button onClick={() => setIsLogin(!isLogin)} className="w-full mt-6 text-sm text-gray-500 hover:text-orange-600">
          {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
        </button>
      </div>
    </div>
  );
};

// 1. Sidebar Navigation (Desktop)
const Sidebar = ({ currentTab, setCurrentTab, user, onLogout }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'spiritual', label: 'Spiritual Center', icon: Heart },
    { id: 'wellness', label: 'Wellness Hub', icon: Activity },
    { id: 'games', label: 'Brain Games', icon: Brain },
    { id: 'yoga', label: 'Yoga Studio', icon: Smile },
    { id: 'social', label: 'Community', icon: Users },
  ];

  return (
    <div className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 flex flex-col z-50 hidden md:flex">
      <div className="p-6 flex items-center gap-3 border-b border-gray-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-xl shadow-md">
          <span className="font-hindi">ॐ</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-orange-600 tracking-tight">Saathi</h1>
          <p className="text-xs text-gray-400">Digital Companion</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-orange-50 text-orange-600 shadow-sm font-semibold' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-orange-500' : 'text-gray-400 group-hover:text-gray-600'} />
              <span className="text-sm">{tab.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-gray-50 p-3 rounded-xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold text-xs">
             {user ? user[0].toUpperCase() : 'G'}
          </div>
          <div className="flex-1 min-w-0">
             <p className="text-sm font-bold text-gray-700 truncate">{user || 'Guest'}</p>
             <p className="text-xs text-gray-400 truncate">Connected</p>
          </div>
          <button onClick={onLogout} className="p-1.5 hover:bg-white rounded-lg text-gray-400 hover:text-red-500 transition-colors">
             <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. Top Header
const TopHeader = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200 px-8 py-4 flex justify-between items-center ml-0 md:ml-64 transition-all">
      <div className="flex items-center gap-4">
        <div className="relative hidden lg:block">
           <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
           <input 
             type="text" 
             placeholder="Search activities, medicines..." 
             className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-300 transition-all"
           />
        </div>
        <h2 className="text-xl font-bold text-gray-800 md:hidden">Saathi</h2>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-100 transition-colors">
           <Globe size={16} />
           <span>English</span>
        </button>
        <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors border border-gray-100">
           <Bell size={18} />
        </button>
        <button className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-bold shadow-md shadow-red-200 flex items-center gap-2 transition-transform active:scale-95">
           <Phone size={16} /> Emergency SOS
        </button>
      </div>
    </header>
  );
};

// 3. Home Screen
const HomeScreen = ({ setCurrentTab, userName }) => {
  const date = new Date();
  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      <div className="lg:col-span-8 space-y-8">
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <div className="relative z-10">
             <div className="flex items-center gap-2 mb-2 text-orange-100 font-medium">
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm">Evening Edition</span>
             </div>
             <h2 className="text-4xl font-bold mb-2">Namaste, {userName}</h2>
             <p className="text-orange-50 opacity-90 text-lg max-w-lg">Hope you had a peaceful day. Here is your dashboard for today.</p>
             
             <div className="mt-8 flex gap-6">
                <div>
                   <div className="text-xs uppercase opacity-70 tracking-wider font-bold">Time</div>
                   <div className="text-3xl font-bold">{date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                </div>
                <div className="w-px bg-white/30 h-10 self-center"></div>
                <div>
                   <div className="text-xs uppercase opacity-70 tracking-wider font-bold">Date</div>
                   <div className="text-xl font-medium">{date.toLocaleDateString(undefined, {month:'short', day:'numeric'})}</div>
                </div>
             </div>
          </div>
        </div>

        <div>
           <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="text-orange-500" /> Quick Actions
           </h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                 { id: 'games', label: 'Brain Games', icon: Brain, color: 'bg-blue-500', sub: 'Sharpen Mind' },
                 { id: 'yoga', label: 'Yoga Studio', icon: Smile, color: 'bg-purple-500', sub: 'Stay Fit' },
                 { id: 'social', label: 'Connect', icon: Users, color: 'bg-green-500', sub: 'Family & Friends' },
                 { id: 'wellness', label: 'Vitals', icon: Heart, color: 'bg-red-500', sub: 'Check Health' }
              ].map((item) => (
                 <button 
                   key={item.id}
                   onClick={() => setCurrentTab(item.id)}
                   className={`${item.color} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left relative overflow-hidden group`}
                 >
                    <div className="absolute right-[-10px] bottom-[-10px] opacity-20 transform rotate-12 group-hover:scale-110 transition-transform">
                       <item.icon size={80} />
                    </div>
                    <div className="relative z-10">
                       <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                          <item.icon size={24} />
                       </div>
                       <h4 className="font-bold text-lg leading-none mb-1">{item.label}</h4>
                       <span className="text-xs opacity-80">{item.sub}</span>
                    </div>
                 </button>
              ))}
           </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-8">
         <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-800 flex items-center gap-2"><Calendar size={20} className="text-orange-500"/> Calendar</h3>
               <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded">Oct 2025</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
               {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <span key={d} className="text-gray-400 text-xs font-bold">{d}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-2">
               {Array.from({length: 31}, (_, i) => i + 1).map(day => (
                  <button key={day} className={`h-8 w-8 text-sm rounded-full flex items-center justify-center transition-colors ${day === 30 ? 'bg-orange-500 text-white font-bold shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
                     {day}
                  </button>
               ))}
            </div>
         </div>

         <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="text-6xl">🕉️</span>
             </div>
             <h3 className="text-orange-800 font-bold mb-4">Today's Panchang</h3>
             <ul className="space-y-3">
                <li className="flex justify-between text-sm">
                   <span className="text-gray-600">Tithi</span>
                   <span className="font-bold text-orange-700">Krishna Trayodashi</span>
                </li>
                <li className="flex justify-between text-sm">
                   <span className="text-gray-600">Nakshatra</span>
                   <span className="font-bold text-orange-700">Rohini</span>
                </li>
                <li className="flex justify-between text-sm">
                   <span className="text-gray-600">Sunrise</span>
                   <span className="font-bold text-orange-700">06:14 AM</span>
                </li>
             </ul>
         </div>
      </div>
    </div>
  );
};

// 4. Spiritual Screen
const SpiritualScreen = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="p-8 h-full flex flex-col animate-fade-in">
       <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Spiritual Center</h2>
          <p className="text-gray-500">Connect with your faith and traditions</p>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
          <div className="grid grid-cols-2 gap-6 h-min">
             {[
               { label: 'Bhajan & Aarti', icon: '🎵', desc: 'Listen daily', color: 'bg-gradient-to-br from-pink-500 to-orange-400 text-white' },
               { label: 'Temple Darshan', icon: '📍', desc: 'Virtual tours', color: 'bg-white border border-gray-100 hover:border-orange-200' },
               { label: 'Prayer Times', icon: '🕒', desc: 'Daily schedule', color: 'bg-white border border-gray-100 hover:border-orange-200' },
               { label: 'Festivals', icon: '📅', desc: 'Upcoming events', color: 'bg-white border border-gray-100 hover:border-orange-200' },
               { label: 'Scriptures', icon: '📖', desc: 'Read Gita/Ramayan', color: 'bg-white border border-gray-100 hover:border-orange-200' },
               { label: 'Community', icon: '💬', desc: 'Discussion forum', color: 'bg-white border border-gray-100 hover:border-orange-200' },
             ].map((item, idx) => (
               <button key={idx} className={`rounded-2xl p-6 flex flex-col justify-between h-40 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 text-left ${item.color}`}>
                  <span className="text-3xl mb-2 block">{item.icon}</span>
                  <div>
                     <h4 className={`font-bold text-lg ${item.color.includes('white') ? 'text-gray-800' : 'text-white'}`}>{item.label}</h4>
                     <p className={`text-xs ${item.color.includes('white') ? 'text-gray-400' : 'text-orange-100'}`}>{item.desc}</p>
                  </div>
               </button>
             ))}
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><span className="text-xl">🎵</span> Now Playing</h3>
                <div className="flex gap-2">
                   <button className="p-2 hover:bg-gray-100 rounded-full"><Settings size={18} className="text-gray-400"/></button>
                </div>
             </div>
             <div className="flex-1 bg-orange-500 relative flex flex-col items-center justify-center p-12 text-center text-white">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="w-48 h-48 bg-gradient-to-tr from-orange-600 to-yellow-500 rounded-full shadow-2xl flex items-center justify-center mb-8 ring-8 ring-white/10">
                   <span className="text-6xl animate-pulse">🕉️</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">Hare Krishna Mahamantra</h2>
                <p className="text-orange-100 text-lg mb-8">Jagadguru Shri Kripalu Ji Maharaj</p>
                
                <div className="w-full max-w-md space-y-4">
                   <div className="flex items-center gap-4 text-xs font-medium opacity-80">
                      <span>1:45</span>
                      <div className="flex-1 h-1.5 bg-black/20 rounded-full overflow-hidden">
                         <div className="h-full bg-white w-[30%]"></div>
                      </div>
                      <span>5:30</span>
                   </div>
                   <div className="flex items-center justify-center gap-8">
                      <button className="p-3 hover:bg-white/10 rounded-full transition-colors"><SkipBack size={32} fill="currentColor"/></button>
                      <button onClick={() => setIsPlaying(!isPlaying)} className="w-20 h-20 bg-white text-orange-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                         {isPlaying ? <Pause size={36} fill="currentColor"/> : <Play size={36} fill="currentColor" className="ml-2"/>}
                      </button>
                      <button className="p-3 hover:bg-white/10 rounded-full transition-colors"><SkipForward size={32} fill="currentColor"/></button>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

// 5. Wellness Screen (Modified to use Express/Prisma Backend)
const WellnessScreen = () => {
  const [bp, setBp] = useState('');
  const [sugar, setSugar] = useState('');
  const [medicines, setMedicines] = useState([]);
  const [newMedName, setNewMedName] = useState('');
  const [newMedTime, setNewMedTime] = useState('');
  const [loading, setLoading] = useState(true);

  // Get Token for Authenticated Requests
  const token = localStorage.getItem('token');

  const fetchMedicines = async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/medicines`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMedicines(data);
    } catch (error) {
      console.error("Error fetching medicines", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(token) fetchMedicines();
  }, []);

  const addMedicine = async (e) => {
    e.preventDefault();
    if (!newMedName) return;
    try {
      const { data } = await axios.post(`${API_BASE_URL}/medicines`, 
        { name: newMedName, time: newMedTime || '09:00' },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      setMedicines([...medicines, data]);
      setNewMedName('');
      setNewMedTime('');
    } catch (error) {
      console.error("Error adding medicine", error);
    }
  };

  const deleteMedicine = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/medicines/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMedicines(medicines.filter(m => m.id !== id));
    } catch (error) {
      console.error("Error deleting", error);
    }
  };

  return (
    <div className="p-8 animate-fade-in">
       <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Wellness Hub</h2>
            <p className="text-gray-500">Manage your health vitals and medications</p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2">
             <Phone size={18} /> Consult Doctor
          </button>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-red-600"><Heart size={20} className="fill-red-100"/> Vitals Check</h3>
                
                <div className="space-y-6">
                   <div className="bg-red-50 p-4 rounded-xl">
                      <label className="text-xs font-bold text-red-800 uppercase tracking-wide mb-2 block">Blood Pressure</label>
                      <div className="flex gap-2">
                         <input 
                           value={bp} onChange={e => setBp(e.target.value)}
                           className="flex-1 bg-white border border-red-100 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200" 
                           placeholder="120/80" 
                         />
                         <button className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-red-600 transition-colors">Log</button>
                      </div>
                   </div>

                   <div className="bg-orange-50 p-4 rounded-xl">
                      <label className="text-xs font-bold text-orange-800 uppercase tracking-wide mb-2 block">Blood Sugar</label>
                      <div className="flex gap-2">
                         <input 
                           value={sugar} onChange={e => setSugar(e.target.value)}
                           className="flex-1 bg-white border border-orange-100 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200" 
                           placeholder="100 mg/dL" 
                         />
                         <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-orange-600 transition-colors">Log</button>
                      </div>
                   </div>
                </div>
             </div>

             <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-3xl shadow-lg">
                <h3 className="font-bold text-xl mb-2">Yoga for You</h3>
                <p className="opacity-90 text-sm mb-4">Daily 15 min session to keep BP in control.</p>
                <button className="bg-white text-green-600 w-full py-3 rounded-xl font-bold hover:bg-green-50 transition-colors">Start Session</button>
             </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50 rounded-t-3xl">
                   <div>
                      <h3 className="font-bold text-lg text-blue-900 flex items-center gap-2"><Bell size={20} className="text-blue-500"/> Medicine Schedule</h3>
                      <p className="text-xs text-blue-400 mt-1">Don't miss a dose</p>
                   </div>
                   <form onSubmit={addMedicine} className="flex gap-2">
                      <input 
                        value={newMedName} onChange={e => setNewMedName(e.target.value)}
                        placeholder="Pill Name..." 
                        className="bg-white border border-blue-100 rounded-lg px-3 py-1.5 text-sm focus:outline-none w-48"
                      />
                      <input 
                         type="time" 
                         value={newMedTime} onChange={e => setNewMedTime(e.target.value)}
                         className="bg-white border border-blue-100 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
                      />
                      <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"><Plus size={18}/></button>
                   </form>
                </div>
                
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">
                   {loading ? <div className="col-span-2 text-center">Loading Medicines...</div> : 
                   medicines.length === 0 ? (
                      <div className="col-span-2 text-center py-12 text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                         No medicines added yet. Use the form above.
                      </div>
                   ) : (
                      medicines.map(med => (
                        <div key={med.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">Rx</div>
                              <div>
                                 <h4 className="font-bold text-gray-800">{med.name}</h4>
                                 <span className="text-xs font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">{med.time}</span>
                              </div>
                           </div>
                           <button onClick={() => deleteMedicine(med.id)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                        </div>
                      ))
                   )}
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

// 6. Brain Games (Unchanged)
const BrainGamesScreen = () => {
  return (
    <div className="p-8 animate-fade-in">
       <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Brain Gym</h2>
          <p className="text-lg text-gray-500">Keep your mind sharp and active with our curated collection of cognitive exercises.</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Memory Match', desc: 'Find matching pairs of cards', level: 'Easy', color: 'bg-blue-500', icon: Brain },
            { title: 'Math Challenge', desc: 'Simple arithmetic puzzles', level: 'Medium', color: 'bg-green-500', icon: Activity },
            { title: 'Word Scramble', desc: 'Unscramble daily words', level: 'Medium', color: 'bg-purple-500', icon: Search },
            { title: 'Pattern Find', desc: 'Identify the next shape', level: 'Hard', color: 'bg-orange-500', icon: Settings },
            { title: 'Quick React', desc: 'Tap as fast as you can', level: 'Hard', color: 'bg-red-500', icon: Activity },
            { title: 'Sudoku', desc: 'Classic number puzzle', level: 'Expert', color: 'bg-teal-500', icon: Calendar },
          ].map((game, i) => (
             <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-2 group cursor-pointer">
                <div className={`${game.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                   <game.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{game.title}</h3>
                <p className="text-gray-500 text-sm mb-6 h-10">{game.desc}</p>
                <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                   <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{game.level}</span>
                   <button className={`px-6 py-2 rounded-full text-white font-bold text-sm ${game.color} opacity-90 hover:opacity-100`}>Play</button>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

// 7. Yoga Screen (Unchanged)
const YogaScreen = () => {
  return (
    <div className="p-8 animate-fade-in">
       <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Yoga Studio</h2>
          <p className="text-gray-500">Gentle movements tailored for flexibility and peace.</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Neck Pain Relief', time: '8 min', level: 'Beginner', color: 'bg-orange-100 text-orange-600' },
            { title: 'Shoulder Mobility', time: '10 min', level: 'Beginner', color: 'bg-purple-100 text-purple-600' },
            { title: 'Gentle Back Care', time: '12 min', level: 'Beginner', color: 'bg-blue-100 text-blue-600' },
            { title: 'Leg Strength', time: '10 min', level: 'Intermediate', color: 'bg-green-100 text-green-600' },
            { title: 'Morning Stretch', time: '15 min', level: 'All Levels', color: 'bg-pink-100 text-pink-600' },
            { title: 'Bedtime Calm', time: '20 min', level: 'Beginner', color: 'bg-indigo-100 text-indigo-600' },
            { title: 'Balance Focus', time: '10 min', level: 'Intermediate', color: 'bg-teal-100 text-teal-600' },
            { title: 'Chair Yoga', time: '12 min', level: 'Senior Friendly', color: 'bg-yellow-100 text-yellow-600' },
          ].map((item, i) => (
             <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-orange-200 transition-colors cursor-pointer group">
                <div className="aspect-video bg-gray-100 rounded-xl mb-4 relative overflow-hidden">
                   <div className={`absolute inset-0 opacity-10 ${item.color.split(' ')[0]}`}></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                         <Play size={20} className="ml-1 text-gray-800" />
                      </div>
                   </div>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <div className="flex justify-between items-center text-xs mt-2">
                   <span className="flex items-center gap-1 text-gray-500">🕒 {item.time}</span>
                   <span className={`px-2 py-1 rounded font-bold ${item.color}`}>{item.level}</span>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [userName, setUserName] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedName = localStorage.getItem('userName');
    if (storedToken) {
      setToken(storedToken);
      setUserName(storedName);
    }
  }, []);

  const handleLogin = (name) => {
    setToken(localStorage.getItem('token'));
    setUserName(name);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setToken(null);
    setUserName(null);
    setCurrentTab('home');
  };

  const renderContent = () => {
    switch(currentTab) {
      case 'home': return <HomeScreen setCurrentTab={setCurrentTab} userName={userName} />;
      case 'spiritual': return <SpiritualScreen />;
      case 'wellness': return <WellnessScreen />;
      case 'games': return <BrainGamesScreen />;
      case 'yoga': return <YogaScreen />;
      case 'social': return <div className="p-12 text-center text-gray-400">Community features coming soon.</div>;
      default: return <HomeScreen setCurrentTab={setCurrentTab} userName={userName} />;
    }
  };

  if (!token) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} user={userName} onLogout={handleLogout} />
      
      <div className="flex-1 ml-0 md:ml-64 flex flex-col min-h-screen">
         <TopHeader />
         <main className="flex-1 max-w-7xl w-full mx-auto">
            {renderContent()}
         </main>
      </div>

      <style>{`
        .font-hindi { font-family: 'Noto Sans Devanagari', sans-serif; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
}
