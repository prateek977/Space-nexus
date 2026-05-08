import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Satellite, Newspaper, BarChart3, Bot, Settings, X } from 'lucide-react';
import useStore from '../store/useStore';

const links = [
  { to: '/', icon: Satellite, label: 'ISS Tracker' },
  { to: '/news', icon: Newspaper, label: 'News Dashboard' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/assistant', icon: Bot, label: 'AI Assistant' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { sidebarOpen, closeSidebar } = useStore();

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-[199] md:hidden" onClick={closeSidebar} />
      )}
      <aside className={`fixed top-0 left-0 bottom-0 w-[260px] bg-space-800 border-r border-white/[0.06] flex flex-col z-[200] transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-xl shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            🚀
          </div>
          <div>
            <h1 className="text-[1.1rem] font-bold bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
              Space Nexus
            </h1>
            <span className="text-[0.7rem] text-slate-500">Intelligence Dashboard</span>
          </div>
          <button onClick={closeSidebar} className="ml-auto md:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={closeSidebar}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              end={l.to === '/'}
            >
              <l.icon size={20} />
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="px-6 py-4 border-t border-white/[0.06] text-[0.72rem] text-slate-500">
          v1.0.0 · Space Nexus
        </div>
      </aside>
    </>
  );
}
