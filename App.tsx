

import React, { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Home from './components/Home';
import OnboardingModal from './components/OnboardingModal';
import { AppView } from './types';
import { analytics } from './services/analytics';
import Calculator from './components/Calculator';
import TaskManager from './components/TaskManager';
import About from './components/About';

const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<AppView>('home');
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    try {
      const onboardingComplete = localStorage.getItem('matoolox-onboarding-complete-v2');
      if (!onboardingComplete) {
        setShowOnboarding(true);
        analytics.trackEvent('Onboarding Started', {});
      }
    } catch (e) {
      console.error('Failed to access localStorage for onboarding status.', e);
      analytics.reportError(e as Error, { context: 'Onboarding check' });
    }
  }, []);

  const handleCloseOnboarding = () => {
    try {
      localStorage.setItem('matoolox-onboarding-complete-v2', 'true');
    } catch (e) {
      console.error('Failed to save onboarding status to localStorage.', e);
      analytics.reportError(e as Error, { context: 'Onboarding save' });
    }
    setShowOnboarding(false);
    analytics.trackEvent('Onboarding Completed', {});
  };

  const handleSetView = (view: AppView) => {
    setActiveView(view);
    analytics.trackEvent('View Changed', { view });
  };

  return (
    <div className={`min-h-screen font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300`}>
      <OnboardingModal isOpen={showOnboarding} onClose={handleCloseOnboarding} />
      <Header 
        activeView={activeView} 
        setActiveView={handleSetView} 
        theme={theme} 
        toggleTheme={toggleTheme}
      />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {activeView === 'home' && <Home setActiveView={handleSetView} />}
          {activeView === 'calculator' && <Calculator />}
          {activeView === 'taskManager' && <TaskManager />}
          {activeView === 'about' && <About />}
        </div>
      </main>
      <footer className="text-center p-4 mt-8 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <p>© 2025 Matoolox by Matnum. All rights reserved.</p>
        <p className="mt-1">Made with <span className="inline-block transition-transform hover:scale-125 active:scale-110">❤️</span> by Matnum</p>
      </footer>
    </div>
  );
};

export default App;