import { Menu, Moon, Sun } from 'lucide-react';
import useStore from '../store/useStore';

export default function Topbar({ title }) {
  const { theme, setTheme, toggleSidebar } = useStore();

  return (
    <header className="h-16 px-4 md:px-7 flex items-center justify-between border-b border-white/[0.06] bg-space-900/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="w-9 h-9 rounded-xl bg-space-800/60 border border-white/[0.06] text-slate-400 flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/20 transition-all md:hidden"
          aria-label="Menu"
        >
          <Menu size={18} />
        </button>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 rounded-xl bg-space-800/60 border border-white/[0.06] text-slate-400 flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/20 transition-all"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-sm cursor-pointer">
          👤
        </div>
      </div>
    </header>
  );
}
