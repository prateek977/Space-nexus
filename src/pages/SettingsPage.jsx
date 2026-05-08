import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import useStore from '../store/useStore';

export default function SettingsPage() {
  const { theme, setTheme } = useStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="glass-card max-w-2xl space-y-8">
        {/* Appearance */}
        <div>
          <h3 className="font-semibold mb-4 pb-2 border-b border-white/[0.06]">🎨 Appearance</h3>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm">Dark Mode</p>
              <p className="text-xs text-slate-500 mt-0.5">Toggle between dark and light theme</p>
            </div>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`w-12 h-7 rounded-full relative transition-colors duration-300 ${theme === 'dark' ? 'bg-accent-cyan' : 'bg-slate-400'}`}
              aria-label="Toggle theme"
            >
              <span className={`absolute top-[3px] left-[3px] w-[20px] h-[20px] rounded-full bg-white transition-transform duration-300 flex items-center justify-center text-[10px] ${theme === 'dark' ? 'translate-x-[20px]' : ''}`}>
                {theme === 'dark' ? <Moon size={10} /> : <Sun size={10} />}
              </span>
            </button>
          </div>
        </div>

        {/* API */}
        <div>
          <h3 className="font-semibold mb-4 pb-2 border-b border-white/[0.06]">🔑 API Configuration</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div><p className="text-sm">HuggingFace Token</p><p className="text-xs text-slate-500">Set VITE_HF_TOKEN in .env file</p></div>
              <span className="px-2.5 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan text-xs border border-accent-cyan/20">Configure</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <div><p className="text-sm">AI Model</p><p className="text-xs text-slate-500">mistralai/Mistral-7B-Instruct-v0.2</p></div>
              <span className="px-2.5 py-1 rounded-full bg-accent-green/10 text-accent-green text-xs border border-accent-green/20">Active</span>
            </div>
          </div>
        </div>

        {/* Data Sources */}
        <div>
          <h3 className="font-semibold mb-4 pb-2 border-b border-white/[0.06]">📊 Data Sources</h3>
          <div className="space-y-3">
            {[
              { name: 'ISS Tracking', desc: 'wheretheiss.at — 5s interval' },
              { name: 'Space News', desc: 'Spaceflight News API v4' },
              { name: 'Astronauts', desc: 'Open Notify API' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div><p className="text-sm">{s.name}</p><p className="text-xs text-slate-500">{s.desc}</p></div>
                <span className="text-accent-green text-sm">● Live</span>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold mb-4 pb-2 border-b border-white/[0.06]">ℹ️ About</h3>
          <div className="text-sm text-slate-400 leading-relaxed space-y-2">
            <p><strong className="text-slate-200">Space Nexus Dashboard</strong> v1.0.0</p>
            <p>Real-time space intelligence platform with ISS tracking, space news, AI assistant, and analytics.</p>
            <p className="text-slate-500">Built with React, Vite, Tailwind CSS, Framer Motion, Zustand, React Leaflet, Chart.js, and HuggingFace.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
