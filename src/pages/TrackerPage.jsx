import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import StatCard from '../components/StatCard';
import useStore from '../store/useStore';
import { fetchISSPosition, fetchAstronauts, haversine } from '../services/api';

const issIcon = L.divIcon({
  className: '',
  html: `<div style="width:40px;height:40px;background:linear-gradient(135deg,#22d3ee,#a855f7);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 0 20px rgba(34,211,238,0.5)">🛰️</div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

function MapUpdater({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, map.getZoom(), { animate: true });
  }, [position]);
  return null;
}

export default function TrackerPage() {
  const { issData, issHistory, astronauts, setISSData, setAstronauts } = useStore();
  const [trail, setTrail] = useState([]);
  const prevRef = useRef(null);

  useEffect(() => {
    const poll = async () => {
      try {
        const data = await fetchISSPosition();
        if (!data) return; // API failed, skip this tick
        let speed = data.speed || (data.velocity ? data.velocity * 3.6 : 0);
        if (prevRef.current && !speed) {
          const dist = haversine(prevRef.current.latitude, prevRef.current.longitude, data.latitude, data.longitude);
          speed = (dist / 5) * 3600;
        }
        if (!speed) speed = 27580; // ISS average speed fallback
        prevRef.current = data;
        setISSData({ ...data, speed });
        setTrail((t) => [...t.slice(-80), [data.latitude, data.longitude]]);
      } catch (e) { console.error('ISS error:', e); }
    };
    poll();
    const id = setInterval(poll, 10000);

    fetchAstronauts().then((d) => { if (d?.people) setAstronauts(d.people); }).catch(() => {});

    return () => clearInterval(id);
  }, []);

  const pos = issData ? [issData.latitude, issData.longitude] : [0, 0];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard icon="📍" label="Latitude" value={issData ? `${issData.latitude.toFixed(4)}°` : '—'} color="cyan" delay={0} />
        <StatCard icon="📍" label="Longitude" value={issData ? `${issData.longitude.toFixed(4)}°` : '—'} color="purple" delay={0.05} />
        <StatCard icon="⚡" label="Speed" value={issData ? `${Math.round(issData.speed).toLocaleString()} km/h` : '—'} sub={issData ? `${(issData.speed * 0.621371).toFixed(0)} mph` : ''} color="blue" delay={0.1} />
        <StatCard icon="🔭" label="Altitude" value={issData ? `${(issData.altitude || 408).toFixed(1)} km` : '—'} color="green" delay={0.15} />
        <StatCard icon="👨‍🚀" label="Astronauts" value={astronauts.length || '—'} color="pink" delay={0.2} />
        <StatCard icon="🌍" label="Orbit Period" value="~92 min" color="orange" delay={0.25} />
      </div>

      {/* Map + Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5">
        <div className="glass-card !p-0 overflow-hidden rounded-2xl border border-white/[0.06]" style={{ height: 420 }}>
          <MapContainer center={pos} zoom={3} className="h-full w-full" zoomControl={true} attributionControl={false}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={pos} icon={issIcon} />
            {trail.length > 1 && <Polyline positions={trail} color="#22d3ee" weight={2} opacity={0.5} />}
            {issData && <MapUpdater position={pos} />}
          </MapContainer>
        </div>

        <div className="flex flex-col gap-5">
          {/* Astronauts */}
          <div className="glass-card">
            <h3 className="text-sm font-semibold mb-3">👨‍🚀 Astronauts in Space</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {astronauts.length ? astronauts.map((a, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-space-900/40 border border-transparent hover:border-white/[0.06] transition-all">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-xs font-bold">
                    {a.name?.[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{a.name}</p>
                    <p className="text-[0.7rem] text-slate-500">{a.craft}</p>
                  </div>
                </div>
              )) : <p className="text-sm text-slate-500">Loading astronauts...</p>}
            </div>
          </div>

          {/* Timeline */}
          <div className="glass-card flex-1">
            <h3 className="text-sm font-semibold mb-3">📡 Activity Feed</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {issHistory.slice(-6).reverse().map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-3 p-2.5 rounded-lg bg-space-900/40 border-l-[3px] border-accent-cyan"
                >
                  <span className="text-[0.7rem] text-slate-500 font-mono whitespace-nowrap min-w-[60px]">
                    {new Date(h.time).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                  <span className="text-xs text-slate-400">
                    {h.lat.toFixed(2)}°, {h.lng.toFixed(2)}° — {Math.round(h.speed).toLocaleString()} km/h
                  </span>
                </motion.div>
              ))}
              {!issHistory.length && <p className="text-sm text-slate-500">Waiting for data...</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
