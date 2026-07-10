import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  MapPin, 
  ChevronRight, 
  Truck, 
  Hammer, 
  Shield, 
  Sparkles, 
  Utensils, 
  Car, 
  Bookmark, 
  BookmarkCheck, 
  ArrowRight,
  ShieldCheck,
  Building,
  Wallet,
  Clock,
  Briefcase
} from 'lucide-react';
import { TRANSLATIONS } from '../data';
import { CategoryType, Job, Language, ViewType } from '../types';

interface HomeViewProps {
  language: Language;
  jobs: Job[];
  setView: (view: ViewType) => void;
  setSelectedJob: (job: Job) => void;
  setSelectedCity: (city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => void;
  setSelectedCategory: (cat: CategoryType | 'All') => void;
  setSearchQuery: (query: string) => void;
  bookmarkedIds: string[];
  toggleBookmarkStatus: (id: string) => void;
}

export default function HomeView({
  language,
  jobs,
  setView,
  setSelectedJob,
  setSelectedCity,
  setSelectedCategory,
  setSearchQuery,
  bookmarkedIds,
  toggleBookmarkStatus,
}: HomeViewProps) {
  const t = TRANSLATIONS[language];
  const [localCity, setLocalCity] = useState<'Delhi' | 'Mumbai' | 'Bangalore'>('Delhi');
  const [localSearch, setLocalSearch] = useState('');

  // Handle category selection
  const handleCategoryClick = (category: CategoryType) => {
    setSelectedCategory(category);
    setSelectedCity('All'); // show category across all cities by default or match local choice
    setSearchQuery('');
    setView('listings');
  };

  // Handle Search button submit
  const handleSearchSubmit = () => {
    setSelectedCity(localCity);
    setSearchQuery(localSearch);
    setSelectedCategory('All');
    setView('listings');
  };

  // Predefined lists for categories
  const categories: { name: CategoryType; icon: React.ComponentType<{ className?: string }> }[] = [
    { name: 'Delivery', icon: Truck },
    { name: 'Construction', icon: Hammer },
    { name: 'Security', icon: Shield },
    { name: 'Housekeeping', icon: Sparkles },
    { name: 'Cooking', icon: Utensils },
    { name: 'Logistics', icon: Car },
  ];

  // Get first 2 urgent jobs matching Delhi context or any urgent jobs to display
  const urgentJobs = jobs.filter(j => j.isImmediate || j.isActiveNow).slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-6 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden w-full">
        <div className="md:w-3/4 lg:w-2/3">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-sans text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-charcoal mb-6 leading-[1.1] tracking-tight"
          >
            {language === 'en' ? (
              <>Find work in your<br />neighborhood.</>
            ) : (
              <>अपने पड़ोस में<br />काम खोजें।</>
            )}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 items-stretch md:items-center mt-10"
          >
            {/* Location selector */}
            <div className="relative flex-1">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={localCity}
                onChange={(e) => setLocalCity(e.target.value as any)}
                className="w-full pl-12 pr-10 py-4 bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl font-semibold text-brand-charcoal dark:text-zinc-100 appearance-none focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all cursor-pointer shadow-sm"
              >
                <option value="Delhi">{language === 'en' ? 'Delhi - NCR' : 'दिल्ली - एनसीआर'}</option>
                <option value="Mumbai">{language === 'en' ? 'Mumbai' : 'मुंबई'}</option>
                <option value="Bangalore">{language === 'en' ? 'Bangalore' : 'बेंगलुरु'}</option>
              </select>
            </div>

            {/* Search query input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearchSubmit();
                  }
                }}
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all shadow-sm"
              />
            </div>

            {/* Search Jobs button */}
            <button
              onClick={handleSearchSubmit}
              className="bg-rust text-white px-8 py-4 rounded-xl font-bold hover:brightness-110 active:scale-98 transition-all shadow-md cursor-pointer"
            >
              {t.searchBtn}
            </button>
          </motion.div>

          {/* Trending keywords */}
          <div className="mt-8 flex flex-wrap gap-2 items-center">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t.trending}</span>
            {['Electrician', 'Home Care', 'Delivery', 'Driver'].map((term) => (
              <button
                key={term}
                onClick={() => {
                  setLocalSearch(term);
                  setSelectedCity(localCity);
                  setSearchQuery(term);
                  setView('listings');
                }}
                className="text-xs font-semibold px-4 py-1.5 bg-gray-200/60 dark:bg-zinc-800 hover:bg-warm-stone/30 dark:hover:bg-zinc-700 rounded-full text-brand-charcoal dark:text-zinc-200 transition-colors cursor-pointer"
              >
                {term === 'Electrician' && language === 'hi' ? 'बिजली मिस्त्री' :
                 term === 'Home Care' && language === 'hi' ? 'घरेलू देखभाल' :
                 term === 'Delivery' && language === 'hi' ? 'डिलीवरी' :
                 term === 'Driver' && language === 'hi' ? 'ड्राइवर' : term}
              </button>
            ))}
          </div>
        </div>

        {/* Decorative Visual Circle Grid (from mockup) */}
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-80 h-80 hidden lg:block pointer-events-none opacity-20">
          <div className="w-80 h-80 border-2 border-warm-stone rounded-full animate-pulse"></div>
          <div className="w-64 h-64 border-2 border-warm-stone rounded-full -mt-48 ml-16 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="pt-6 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-sans text-3xl font-extrabold text-brand-charcoal tracking-tight">{t.browseCategory}</h2>
            <p className="text-base text-gray-500 mt-2 font-medium">{t.connectingVerified}</p>
          </div>
          <button 
            onClick={() => {
              setSelectedCategory('All');
              setSelectedCity('All');
              setSearchQuery('');
              setView('listings');
            }}
            className="hidden md:flex items-center gap-1 font-bold text-sm text-rust hover:underline cursor-pointer"
          >
            {t.viewAllCategories} <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const categoryNameTranslated = 
              cat.name === 'Delivery' && language === 'hi' ? 'डिलीवरी' :
              cat.name === 'Construction' && language === 'hi' ? 'निर्माण' :
              cat.name === 'Security' && language === 'hi' ? 'सुरक्षा' :
              cat.name === 'Housekeeping' && language === 'hi' ? 'सफाई कर्मचारी' :
              cat.name === 'Cooking' && language === 'hi' ? 'रसोइया' :
              cat.name === 'Logistics' && language === 'hi' ? 'लॉजिस्टिक्स' : cat.name;

            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => handleCategoryClick(cat.name)}
                className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-orange-100 dark:bg-zinc-800/80 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-rust transition-all">
                  <Icon className="h-6 w-6 text-rust group-hover:text-white transition-colors" />
                </div>
                <span className="font-bold text-sm text-brand-charcoal dark:text-zinc-200">{categoryNameTranslated}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Job Cards (Bento Style Layout) */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto bg-gray-100/50 dark:bg-zinc-900/40 border border-transparent dark:border-zinc-800/50 rounded-3xl mb-6 w-full">
        <div className="mb-8 px-2">
          <h2 className="font-sans text-3xl font-extrabold text-brand-charcoal dark:text-white tracking-tight">{t.urgentRequirements}</h2>
          <p className="text-base text-gray-500 dark:text-zinc-400 mt-2 font-medium">{t.immediateOpportunities}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-2">
          {/* Loop over our 2 urgent Delhi jobs */}
          {urgentJobs.map((job) => {
            const isBookmarked = bookmarkedIds.includes(job.id);
            const categoryTranslated = 
              job.category === 'Delivery' && language === 'hi' ? 'डिलीवरी' :
              job.category === 'Construction' && language === 'hi' ? 'निर्माण' :
              job.category === 'Security' && language === 'hi' ? 'सुरक्षा' :
              job.category === 'Housekeeping' && language === 'hi' ? 'सफाई' :
              job.category === 'Cooking' && language === 'hi' ? 'रसोई' :
              job.category === 'Logistics' && language === 'hi' ? 'लॉजिस्टिक्स' : job.category;

            return (
              <motion.div
                key={job.id}
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-4 h-full relative"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-rust bg-orange-100 dark:bg-zinc-800/80 px-3 py-1 rounded-full uppercase tracking-wider">
                      {job.isImmediate ? (language === 'en' ? 'Immediate' : 'तुरंत आवश्यकता') : (language === 'en' ? 'Active Now' : 'सक्रिय')}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmarkStatus(job.id);
                      }}
                      className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-400 hover:text-rust transition-colors cursor-pointer"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="h-5 w-5 text-rust" />
                      ) : (
                        <Bookmark className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  <h3 className="font-sans text-2xl font-bold text-brand-charcoal mb-2">{job.title}</h3>
                  <p className="text-xs font-semibold text-gray-500 mb-4">{job.company}</p>
                  <p className="text-sm text-gray-600 dark:text-zinc-300 line-clamp-3 font-medium leading-relaxed mb-6">
                    {job.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <span className="flex items-center gap-1 text-xs font-bold bg-orange-50 dark:bg-zinc-850 text-rust border border-orange-100 dark:border-zinc-800 px-3 py-1.5 rounded-full">
                      <Wallet className="h-3.5 w-3.5" />
                      {job.pay}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold bg-gray-200/60 dark:bg-zinc-800 text-brand-charcoal dark:text-zinc-300 px-3 py-1.5 rounded-full">
                      <Clock className="h-3.5 w-3.5" />
                      {job.timing}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setView('detail');
                    }}
                    className="w-full border-2 border-warm-stone dark:border-zinc-800 hover:bg-brand-charcoal dark:hover:bg-zinc-100 hover:text-white dark:hover:text-zinc-950 py-3 rounded-xl font-bold text-sm text-brand-charcoal dark:text-zinc-200 transition-all cursor-pointer"
                  >
                    {language === 'en' ? 'View Details' : 'विवरण देखें'}
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* Job Card 3 (Hero Style for Bento Grid Effect) */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-brand-charcoal dark:bg-zinc-900 border border-brand-charcoal dark:border-zinc-800 text-white flex flex-col justify-between gap-6 shadow-md"
          >
            <div>
              <div className="h-36 w-full rounded-xl overflow-hidden mb-4">
                <img 
                  className="w-full h-full object-cover brightness-95" 
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuhwOf81CczcvaPkYIv6XljQUUC10aq6iT6N5FN7nB4JdlJ1sDeEu1Oy0OJBd8hft9Pqm5Z46z_upeJ58K7uUWlvDuW5H8BDlpfn7IzE_nN2yT_ZAb6Bd5i2UZlRMSGk4uPeWDw3Lzxdsnmay0qYugifTYadSNPE9tpxkvxong5ie2yKElPMBBjOd7deGWXbWssctSHMCeajDMJVPN2z53BXXtpAigAvu8YA9LLNSv2MG36UNXV9OY34sEp8qK8zb4-5Meun94SYc"
                  alt="Hiring"
                />
              </div>
              <h3 className="font-sans text-2xl font-bold mb-2">{t.hiringForShop}</h3>
              <p className="text-sm font-medium text-gray-300 leading-relaxed">
                {t.postJobToday}
              </p>
            </div>

            <button
              onClick={() => setView('post-job')}
              className="bg-white text-brand-charcoal w-full py-3.5 rounded-xl font-bold text-sm hover:bg-rust hover:text-white transition-all cursor-pointer shadow-md"
            >
              {t.getStartedFree}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="pt-6 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center border-t border-warm-stone/25 dark:border-zinc-800/50 w-full">
        <h2 className="font-sans text-3xl font-extrabold text-brand-charcoal dark:text-white mb-14 tracking-tight">
          {t.whyWorkersChoose}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Verified Employers */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-warm-stone dark:border-zinc-800 mb-6 shadow-sm">
              <ShieldCheck className="h-8 w-8 text-rust" />
            </div>
            <h4 className="font-sans text-xl font-bold mb-3 text-brand-charcoal dark:text-white">{t.verifiedEmployers}</h4>
            <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">
              {t.verifiedEmployersDesc}
            </p>
          </div>

          {/* Hyper-Local Jobs */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-warm-stone dark:border-zinc-800 mb-6 shadow-sm">
              <Building className="h-8 w-8 text-rust" />
            </div>
            <h4 className="font-sans text-xl font-bold mb-3 text-brand-charcoal dark:text-white">{t.hyperLocalJobs}</h4>
            <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">
              {t.hyperLocalJobsDesc}
            </p>
          </div>

          {/* Direct Payment */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-warm-stone dark:border-zinc-800 mb-6 shadow-sm">
              <Wallet className="h-8 w-8 text-rust" />
            </div>
            <h4 className="font-sans text-xl font-bold mb-3 text-brand-charcoal dark:text-white">{t.directPayment}</h4>
            <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">
              {t.directPaymentDesc}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
