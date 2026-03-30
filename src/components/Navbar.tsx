import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { LANGUAGES } from '../constants';
import { Home, List, PlusCircle, User, Globe, Clock } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-orange-600 flex items-center gap-2">
              <Home className="w-8 h-8" />
              {t('app.title')}
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100 text-gray-500 text-sm font-medium">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>{formatTime(currentTime)}</span>
            </div>
            <a href="#" className="text-gray-700 hover:text-orange-600 flex items-center gap-1">
              <List className="w-4 h-4" />
              {t('nav.listings')}
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 flex items-center gap-1">
              <PlusCircle className="w-4 h-4" />
              {t('nav.post')}
            </a>
            <div className="flex items-center gap-2 border-l pl-8">
              <Globe className="w-4 h-4 text-gray-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="text-sm bg-transparent border-none focus:ring-0 cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 flex items-center gap-2">
              <User className="w-4 h-4" />
              {t('nav.login')}
            </button>
          </div>

          <div className="md:hidden">
            {/* Mobile menu button could go here */}
            <Globe className="w-6 h-6 text-gray-600" />
          </div>
        </div>
      </div>
    </nav>
  );
};
