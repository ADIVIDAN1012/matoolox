import React from 'react';
import { AppView, Theme } from '../types';
import { SunIcon, MoonIcon } from '../constants';
import Logo from './Logo';

interface HeaderProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  theme: Theme;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, theme, toggleTheme }) => {
  const navItemClasses = (view: AppView) => 
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      activeView === view
        ? 'bg-brand-primary-500 text-white shadow-sm'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
    }`;
  
  const navItems: { view: AppView, label: string }[] = [
    { view: 'home', label: 'Home' },
    { view: 'calculator', label: 'Calculator' },
    { view: 'taskManager', label: 'Task Manager' },
    { view: 'about', label: 'About' },
  ];

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <button onClick={() => setActiveView('home')} className="flex items-center space-x-2" aria-label="Go to homepage">
              <Logo className="h-8 w-8 text-brand-primary-500" />
              <span className="text-2xl font-bold text-brand-primary-600 dark:text-brand-primary-400">Matoolox</span>
            </button>
            <nav className="hidden md:flex md:space-x-4">
              {navItems.map(item => (
                <button key={item.view} onClick={() => setActiveView(item.view)} className={navItemClasses(item.view)}>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors w-11 h-11 flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <div className="md:hidden pb-3">
            <nav className="flex space-x-2">
                 {navItems.map(item => (
                    <button key={item.view} onClick={() => setActiveView(item.view)} className={`${navItemClasses(item.view)} w-full h-11`}>
                        {item.label}
                    </button>
                 ))}
            </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;