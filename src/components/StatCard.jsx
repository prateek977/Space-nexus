import { motion } from 'framer-motion';

const colors = {
  cyan: 'bg-accent-cyan/10 text-accent-cyan',
  purple: 'bg-accent-purple/10 text-accent-purple',
  blue: 'bg-accent-blue/10 text-accent-blue',
  green: 'bg-accent-green/10 text-accent-green',
  pink: 'bg-accent-pink/10 text-accent-pink',
  orange: 'bg-accent-orange/10 text-accent-orange',
};

export default function StatCard({ icon, label, value, sub, color = 'cyan', delay = 0 }) {
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-[0.78rem] text-slate-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-bold font-mono">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </motion.div>
  );
}
