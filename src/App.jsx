import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import useStore from './store/useStore';

const TrackerPage = lazy(() => import('./pages/TrackerPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const AssistantPage = lazy(() => import('./pages/AssistantPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

const titles = {
  '/': '🛰️ ISS Live Tracker',
  '/news': '📰 Space News',
  '/analytics': '📊 Analytics',
  '/assistant': '🤖 AI Assistant',
  '/settings': '⚙️ Settings',
};

function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-3 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin" />
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const title = titles[location.pathname] || '🛰️ ISS Live Tracker';

  return (
    <>
      <Sidebar />
      <div className="md:ml-[260px] min-h-screen flex flex-col">
        <Topbar title={title} />
        <main className="flex-1 p-4 md:p-7">
          <Suspense fallback={<Loading />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<TrackerPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/assistant" element={<AssistantPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>
    </>
  );
}

export default function App() {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
