import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './screens/Home';
import Library from './screens/Library';
import Profile from './screens/Profile';
import DailyEgg from './screens/DailyEgg';
import InsightDetail from './screens/InsightDetail';
import TopicDetail from './screens/TopicDetail';
import SourceTraceability from './screens/SourceTraceability';
import PostStudio from './screens/PostStudio';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  
  // Routes where we want to hide the bottom navigation
  const hideNavRoutes = [
    '/egg', 
    '/detail', 
    '/topic', 
    '/trace', 
    '/studio'
  ];
  
  const shouldShowNav = !hideNavRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div className="flex justify-center min-h-screen bg-neutral-100 dark:bg-black font-display text-slate-900 dark:text-white">
      <div className="w-full max-w-md bg-background-light dark:bg-background-dark min-h-screen relative shadow-2xl flex flex-col overflow-hidden">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/egg" element={<DailyEgg />} />
          <Route path="/detail/:id" element={<InsightDetail />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/trace" element={<SourceTraceability />} />
          <Route path="/studio" element={<PostStudio />} />
        </Routes>

        {shouldShowNav && <BottomNav />}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;