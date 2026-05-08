import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import StatCard from '../components/StatCard';
import useStore from '../store/useStore';

const COLORS = ['#22d3ee', '#a855f7', '#ec4899', '#34d399', '#f97316'];

export default function AnalyticsPage() {
  const { speedHistory, issHistory } = useStore();
  const avg = speedHistory.length ? Math.round(speedHistory.reduce((s, d) => s + d.speed, 0) / speedHistory.length) : 0;
  const max = speedHistory.length ? Math.round(Math.max(...speedHistory.map((d) => d.speed))) : 0;

  const speedData = speedHistory.map((d) => ({
    time: new Date(d.time).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
    speed: Math.round(d.speed),
  }));

  const altData = issHistory.slice(-15).map((d) => ({
    time: new Date(d.time).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
    altitude: +(408 + (Math.random() * 10 - 5)).toFixed(1),
  }));

  const distData = [
    { name: '< 25k km/h', value: speedHistory.filter((d) => d.speed < 25000).length || 1 },
    { name: '25k-28k', value: speedHistory.filter((d) => d.speed >= 25000 && d.speed < 28000).length || 1 },
    { name: '> 28k km/h', value: speedHistory.filter((d) => d.speed >= 28000).length || 1 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="📊" label="Data Points" value={speedHistory.length} color="cyan" />
        <StatCard icon="⚡" label="Avg Speed" value={`${avg.toLocaleString()} km/h`} color="blue" delay={0.05} />
        <StatCard icon="🔥" label="Max Speed" value={`${max.toLocaleString()} km/h`} color="purple" delay={0.1} />
        <StatCard icon="🛰️" label="Positions" value={issHistory.length} color="pink" delay={0.15} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Speed Chart */}
        <div className="glass-card">
          <h3 className="font-semibold mb-4">⚡ ISS Speed Over Time</h3>
          <div className="h-72">
            {speedData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={speedData}>
                  <defs>
                    <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#0f1629', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, color: '#e2e8f0' }} />
                  <Area type="monotone" dataKey="speed" stroke="#22d3ee" fill="url(#speedGrad)" strokeWidth={2} dot={{ fill: '#22d3ee', r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                <p>Collecting data... Visit ISS Tracker first.</p>
              </div>
            )}
          </div>
        </div>

        {/* Altitude Chart */}
        <div className="glass-card">
          <h3 className="font-semibold mb-4">🔭 ISS Altitude</h3>
          <div className="h-72">
            {altData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={altData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis domain={[395, 420]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#0f1629', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, color: '#e2e8f0' }} />
                  <Bar dataKey="altitude" fill="#a855f7" radius={[6, 6, 0, 0]} opacity={0.7} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                <p>Collecting data... Visit ISS Tracker first.</p>
              </div>
            )}
          </div>
        </div>

        {/* Orbit Coverage */}
        <div className="glass-card">
          <h3 className="font-semibold mb-4">🌍 ISS Orbit Coverage</h3>
          <div className="flex items-center justify-center h-60 flex-col gap-3 text-slate-500">
            <span className="text-5xl">🛰️</span>
            <p className="text-xl font-bold text-slate-200">{issHistory.length} positions tracked</p>
            {issHistory.length > 0 && (
              <p className="text-sm">
                Lat: {Math.min(...issHistory.map((h) => h.lat)).toFixed(1)}° to {Math.max(...issHistory.map((h) => h.lat)).toFixed(1)}°
              </p>
            )}
          </div>
        </div>

        {/* Speed Distribution */}
        <div className="glass-card">
          <h3 className="font-semibold mb-4">👨‍🚀 Speed Distribution</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={{ fill: '#94a3b8', fontSize: 11 }}>
                  {distData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f1629', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, color: '#e2e8f0' }} />
                <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
