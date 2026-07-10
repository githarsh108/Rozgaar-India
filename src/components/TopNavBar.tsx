import { Menu, Globe, Briefcase, PlusCircle, Sun, Moon } from 'lucide-react';
import { TRANSLATIONS } from '../data';
import { Language, ViewType } from '../types';

interface TopNavBarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  selectedCity: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All';
  setSelectedCity: (city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function TopNavBar({
  currentView,
  setView,
  language,
  setLanguage,
  selectedCity,
  setSelectedCity,
  darkMode,
  setDarkMode,
}: TopNavBarProps) {
  const t = TRANSLATIONS[language];

  const handleCityClick = (city: 'Delhi' | 'Mumbai' | 'Bangalore') => {
    setSelectedCity(city);
    setView('listings');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <header className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-warm-stone/30 dark:border-zinc-800/60 sticky top-0 z-40 transition-colors duration-300">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto">
        {/* Left branding and navigation */}
        <div className="flex items-center gap-8 md:gap-12">
          <span
            onClick={() => setView('home')}
            className="font-sans text-2xl font-extrabold text-brand-charcoal dark:text-white cursor-pointer tracking-tight hover:scale-102 transition-transform"
          >
            {t.appName}
          </span>
          
          <nav className="hidden md:flex gap-6 items-center">
            {(['Delhi', 'Mumbai', 'Bangalore'] as const).map((city) => (
              <button
                key={city}
                onClick={() => handleCityClick(city)}
                className={`font-sans text-base font-semibold pb-1 hover:text-rust transition-colors duration-200 cursor-pointer ${
                  selectedCity === city && currentView === 'listings'
                    ? 'text-rust border-b-2 border-rust'
                    : 'text-gray-500 dark:text-zinc-400 dark:hover:text-rust'
                }`}
              >
                {city === 'Delhi' && language === 'hi' ? 'दिल्ली' : city}
              </button>
            ))}
          </nav>
        </div>

        {/* Right language and action elements */}
        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-semibold text-gray-600 dark:text-zinc-300 hover:text-rust dark:hover:text-rust transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-white/50 dark:hover:bg-zinc-800/50"
          >
            <Globe className="h-4 w-4 text-gray-500 dark:text-zinc-400" />
            <span className="hidden sm:inline">{t.englishHindi}</span>
            <span className="sm:hidden">{language === 'en' ? 'HI' : 'EN'}</span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-rust hover:bg-white/50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? (
              <Sun className="h-4.5 w-4.5 text-orange-400" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-gray-500 dark:text-zinc-400" />
            )}
          </button>
          
          <button
            onClick={() => setView('post-job')}
            className={`flex items-center gap-1 bg-brand-charcoal dark:bg-zinc-100 dark:text-zinc-900 text-white px-4 md:px-6 py-2.5 rounded-xl font-semibold text-sm active:scale-95 transition-transform hover:bg-rust dark:hover:bg-rust dark:hover:text-white duration-200 cursor-pointer ${
              currentView === 'post-job' ? 'bg-rust dark:bg-rust dark:text-white' : ''
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.postAJob}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
