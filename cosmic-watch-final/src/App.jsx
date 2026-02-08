import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Shield, Orbit, AlertTriangle, Clock, Zap, Star, Moon, Sun } from 'lucide-react';

// Mock NEO data generator
const BACKEND_URL = "http://127.0.0.1:8000/asteroids";

const generateMockNEOs = () => {
  const names = [
    '(2024 XR)', '(2025 AB)', '(2024 ZQ)', '(2025 CD)', '(2024 YP)',
    '(2025 EF)', '(2024 WM)', '(2025 GH)', '(2024 VN)', '(2025 IJ)'
  ];
  
  return names.map((name, index) => ({
    id: `neo-${index}`,
    name: name,
    diameter: (Math.random() * 2 + 0.1).toFixed(2),
    velocity: (Math.random() * 30 + 10).toFixed(2),
    missDistance: (Math.random() * 10 + 0.5).toFixed(4),
    isHazardous: Math.random() > 0.7,
    approachDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    magnitude: (Math.random() * 5 + 18).toFixed(1),
    watched: false
  }));
};

function App() {
  const [neos, setNeos] = useState([]);
  const [filteredNeos, setFilteredNeos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterHazardous, setFilterHazardous] = useState(false);
  const [selectedNeo, setSelectedNeo] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [watchedCount, setWatchedCount] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    hazardous: 0,
    approaching: 0,
    watched: 0
  });

useEffect(() => {
  fetch(BACKEND_URL)
    .then(res => res.json())
    .then(data => {
      // NASA → UI mapping
      const formatted = data.map((neo, index) => ({
        id: neo.id || `neo-${index}`,
        name: neo.name,
        diameter: neo.estimated_diameter_km,
        velocity: neo.velocity_km_s,
        missDistance: neo.miss_distance_ld,
        isHazardous: neo.is_potentially_hazardous_asteroid,
        approachDate: neo.close_approach_date,
        magnitude: neo.absolute_magnitude_h,
        watched: false
      }));

      setNeos(formatted);
      setFilteredNeos(formatted);
      updateStats(formatted);
    })
    .catch(err => {
      console.error("Backend failed, using mock data", err);
      const fallback = generateMockNEOs();
      setNeos(fallback);
      setFilteredNeos(fallback);
      updateStats(fallback);
    });
}, []);


  useEffect(() => {
    let filtered = neos;
    
    if (searchTerm) {
      filtered = filtered.filter(neo => 
        neo.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterHazardous) {
      filtered = filtered.filter(neo => neo.isHazardous);
    }
    
    setFilteredNeos(filtered);
  }, [searchTerm, filterHazardous, neos]);

  const updateStats = (neoList) => {
    setStats({
      total: neoList.length,
      hazardous: neoList.filter(n => n.isHazardous).length,
      approaching: neoList.filter(n => parseFloat(n.missDistance) < 2).length,
      watched: neoList.filter(n => n.watched).length
    });
  };

  const toggleWatch = (neoId) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }
    
    const updatedNeos = neos.map(neo => 
      neo.id === neoId ? { ...neo, watched: !neo.watched } : neo
    );
    setNeos(updatedNeos);
    setFilteredNeos(updatedNeos.filter(neo => 
      (!searchTerm || neo.name.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (!filterHazardous || neo.isHazardous)
    ));
    updateStats(updatedNeos);
    setWatchedCount(updatedNeos.filter(n => n.watched).length);
  };

  const getRiskLevel = (neo) => {
    const distance = parseFloat(neo.missDistance);
    const diameter = parseFloat(neo.diameter);
    
    if (neo.isHazardous && distance < 1 && diameter > 1) return 'CRITICAL';
    if (neo.isHazardous && distance < 2) return 'HIGH';
    if (distance < 3 || diameter > 1.5) return 'MEDIUM';
    return 'LOW';
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'CRITICAL': return 'from-red-500 to-orange-500';
      case 'HIGH': return 'from-orange-500 to-amber-500';
      case 'MEDIUM': return 'from-yellow-500 to-lime-500';
      default: return 'from-cyan-500 to-blue-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated Background Stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-md bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Orbit className="w-10 h-10 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight">
                  COSMIC WATCH
                </h1>
                <p className="text-xs text-slate-400 tracking-widest">NEAR-EARTH OBJECT MONITORING</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                <Bell className="w-5 h-5 text-slate-300 group-hover:text-white" />
                {watchedCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full text-xs flex items-center justify-center font-bold animate-pulse">
                    {watchedCount}
                  </span>
                )}
              </button>
              
              {isLoggedIn ? (
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              ) : (
                <button 
                  onClick={() => setShowLogin(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/20 transition-all"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard 
            icon={<Orbit className="w-6 h-6" />}
            label="Total NEOs"
            value={stats.total}
            color="from-cyan-500 to-blue-500"
          />
          <StatCard 
            icon={<AlertTriangle className="w-6 h-6" />}
            label="Hazardous"
            value={stats.hazardous}
            color="from-red-500 to-orange-500"
          />
          <StatCard 
            icon={<Zap className="w-6 h-6" />}
            label="Close Approach"
            value={stats.approaching}
            color="from-yellow-500 to-amber-500"
          />
          <StatCard 
            icon={<Star className="w-6 h-6" />}
            label="Watched"
            value={stats.watched}
            color="from-purple-500 to-pink-500"
          />
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search asteroids by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all placeholder:text-slate-500"
            />
          </div>
          
          <button
            onClick={() => setFilterHazardous(!filterHazardous)}
            className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all font-medium ${
              filterHazardous 
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white' 
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
          >
            <Shield className="w-5 h-5" />
            Hazardous Only
          </button>
        </div>

        {/* NEO Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredNeos.map((neo) => (
            <NeoCard 
              key={neo.id}
              neo={neo}
              onSelect={() => setSelectedNeo(neo)}
              onToggleWatch={() => toggleWatch(neo.id)}
              getRiskLevel={getRiskLevel}
              getRiskColor={getRiskColor}
            />
          ))}
        </div>

        {filteredNeos.length === 0 && (
          <div className="text-center py-20">
            <Orbit className="w-16 h-16 text-slate-600 mx-auto mb-4 opacity-50" />
            <p className="text-slate-400 text-lg">No asteroids found matching your criteria</p>
          </div>
        )}
      </main>

      {/* Login Modal */}
      {showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)}
          onLogin={() => {
            setIsLoggedIn(true);
            setShowLogin(false);
          }}
        />
      )}

      {/* Detail Modal */}
      {selectedNeo && (
        <DetailModal 
          neo={selectedNeo}
          onClose={() => setSelectedNeo(null)}
          getRiskLevel={getRiskLevel}
          getRiskColor={getRiskColor}
        />
      )}
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }) {
  return (
    <div className="relative group">
      <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity rounded-2xl`} />
      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${color} mb-3`}>
          {icon}
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <div className="text-sm text-slate-400 tracking-wide">{label}</div>
      </div>
    </div>
  );
}

// NEO Card Component
function NeoCard({ neo, onSelect, onToggleWatch, getRiskLevel, getRiskColor }) {
  const risk = getRiskLevel(neo);
  
  return (
    <div className="relative group cursor-pointer" onClick={onSelect}>
      <div className={`absolute inset-0 bg-gradient-to-r ${getRiskColor(risk)} opacity-0 group-hover:opacity-20 blur-xl transition-opacity rounded-2xl`} />
      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold">{neo.name}</h3>
              {neo.isHazardous && (
                <span className="px-2 py-1 text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg">
                  HAZARDOUS
                </span>
              )}
            </div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r ${getRiskColor(risk)} text-white text-sm font-bold`}>
              <AlertTriangle className="w-4 h-4" />
              {risk} RISK
            </div>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWatch();
            }}
            className={`p-2 rounded-lg transition-all ${
              neo.watched 
                ? 'bg-yellow-500 text-white' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Star className={`w-5 h-5 ${neo.watched ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-slate-400 mb-1">Diameter</div>
            <div className="font-mono font-bold text-cyan-400">{neo.diameter} km</div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">Velocity</div>
            <div className="font-mono font-bold text-cyan-400">{neo.velocity} km/s</div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">Miss Distance</div>
            <div className="font-mono font-bold text-cyan-400">{neo.missDistance} LD</div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">Approach Date</div>
            <div className="font-mono font-bold text-cyan-400">{neo.approachDate}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Login Modal Component
function LoginModal({ onClose, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl" />
        
        <div className="relative">
          <div className="text-center mb-6">
            <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 mb-4">
              <User className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
            <p className="text-slate-400">Sign in to track your asteroids</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all"
                placeholder="astronomer@cosmic.watch"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all font-medium"
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// Detail Modal Component
function DetailModal({ neo, onClose, getRiskLevel, getRiskColor }) {
  const risk = getRiskLevel(neo);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-2xl w-full my-8">
        <div className={`absolute inset-0 bg-gradient-to-br ${getRiskColor(risk)} opacity-10 rounded-2xl`} />
        
        <div className="relative">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">{neo.name}</h2>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${getRiskColor(risk)} text-white font-bold`}>
                <AlertTriangle className="w-5 h-5" />
                {risk} RISK LEVEL
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <DetailItem label="Diameter" value={`${neo.diameter} km`} icon={<Orbit />} />
            <DetailItem label="Velocity" value={`${neo.velocity} km/s`} icon={<Zap />} />
            <DetailItem label="Miss Distance" value={`${neo.missDistance} LD`} icon={<Moon />} />
            <DetailItem label="Approach Date" value={neo.approachDate} icon={<Clock />} />
            <DetailItem label="Magnitude" value={neo.magnitude} icon={<Sun />} />
            <DetailItem 
              label="Hazardous" 
              value={neo.isHazardous ? 'YES' : 'NO'} 
              icon={<Shield />}
              valueClass={neo.isHazardous ? 'text-red-400' : 'text-green-400'}
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-cyan-400" />
              Risk Assessment
            </h3>
            <p className="text-slate-300 leading-relaxed">
              This Near-Earth Object has been classified as <span className="font-bold text-white">{risk} RISK</span> based on its trajectory, size, and proximity to Earth. 
              {neo.isHazardous && ' It has been flagged as potentially hazardous due to its orbital characteristics.'}
              {' '}The miss distance of {neo.missDistance} lunar distances indicates {parseFloat(neo.missDistance) < 1 ? 'a very close' : parseFloat(neo.missDistance) < 3 ? 'a relatively close' : 'a safe'} approach to Earth.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all font-medium"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}

// Detail Item Component
function DetailItem({ label, value, icon, valueClass = 'text-cyan-400' }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <div className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
        <div className="text-cyan-400">{icon}</div>
        {label}
      </div>
      <div className={`text-xl font-mono font-bold ${valueClass}`}>{value}</div>
    </div>
  );
}

export default App;
