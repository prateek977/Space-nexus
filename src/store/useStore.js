import { create } from 'zustand';

const useStore = create((set) => ({
  theme: localStorage.getItem('snx-theme') || 'dark',
  sidebarOpen: false,
  issData: null,
  issHistory: [],
  speedHistory: [],
  astronauts: [],
  chatMessages: [{ role: 'bot', text: "Hello! I'm your Space & Astronomy AI assistant. Ask me anything about space, the ISS, or the cosmos! 🚀" }],
  chatLoading: false,

  setTheme: (theme) => {
    localStorage.setItem('snx-theme', theme);
    document.documentElement.className = theme;
    set({ theme });
  },
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),
  setISSData: (data) => set((s) => ({
    issData: data,
    issHistory: [...s.issHistory.slice(-50), { lat: data.latitude, lng: data.longitude, time: Date.now(), speed: data.speed }],
    speedHistory: [...s.speedHistory.slice(-30), { time: Date.now(), speed: data.speed }],
  })),
  setAstronauts: (astronauts) => set({ astronauts }),
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  setChatLoading: (v) => set({ chatLoading: v }),
}));

export default useStore;
