import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Search, 
  SlidersHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  BookmarkCheck,
  Wallet,
  Clock,
  CheckCircle,
  Briefcase
} from 'lucide-react';
import { TRANSLATIONS } from '../data';
import { CategoryType, Job, Language, ViewType } from '../types';

interface ListingsViewProps {
  language: Language;
  jobs: Job[];
  setView: (view: ViewType) => void;
  setSelectedJob: (job: Job) => void;
  selectedCity: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All';
  setSelectedCity: (city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => void;
  selectedCategory: CategoryType | 'All';
  setSelectedCategory: (cat: CategoryType | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  bookmarkedIds: string[];
  toggleBookmarkStatus: (id: string) => void;
  appliedIds: string[];
  applyJobStatus: (id: string) => void;
  triggerToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function ListingsView({
  language,
  jobs,
  setView,
  setSelectedJob,
  selectedCity,
  setSelectedCity,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  bookmarkedIds,
  toggleBookmarkStatus,
  appliedIds,
  applyJobStatus,
  triggerToast,
}: ListingsViewProps) {
  const t = TRANSLATIONS[language];

  // Filters State
  const [salaryFilter, setSalaryFilter] = useState<'All' | 'low' | 'mid' | 'high'>('All');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [selectedTiming, setSelectedTiming] = useState<string>('All');
  const [onlyImmediate, setOnlyImmediate] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // 1. City Filter
      if (selectedCity !== 'All' && job.city.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }
      // 2. Category Filter
      if (selectedCategory !== 'All' && job.category !== selectedCategory) {
        return false;
      }
      // 3. Search query (matches title, company, description, or area)
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesQuery = 
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q) ||
          job.area.toLowerCase().includes(q) ||
          job.category.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      // 4. Salary Range Filter
      if (salaryFilter !== 'All') {
        const pay = job.payNum;
        if (salaryFilter === 'low' && pay >= 18000) return false;
        if (salaryFilter === 'mid' && (pay < 18000 || pay > 24000)) return false;
        if (salaryFilter === 'high' && pay <= 24000) return false;
      }
      // 5. Job Timing Filter
      if (selectedTiming !== 'All') {
        if (selectedTiming === 'fulltime' && !job.timing.toLowerCase().includes('full')) return false;
        if (selectedTiming === 'hourly' && !job.timing.toLowerCase().includes('hour') && !job.timing.toLowerCase().includes('visit')) return false;
      }
      // 6. Immediate Filter
      if (onlyImmediate && !job.isImmediate) {
        return false;
      }

      return true;
    });
  }, [jobs, selectedCity, selectedCategory, searchQuery, salaryFilter, selectedTiming, onlyImmediate]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage) || 1;
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredJobs.slice(start, start + itemsPerPage);
  }, [filteredJobs, currentPage]);

  const handleApply = (e: React.MouseEvent, job: Job) => {
    e.stopPropagation();
    if (appliedIds.includes(job.id)) {
      triggerToast(
        language === 'en' 
          ? `You have already applied to ${job.title}` 
          : `आपने पहले ही ${job.title} के लिए आवेदन कर दिया है`, 
        'info'
      );
      return;
    }
    applyJobStatus(job.id);
    triggerToast(
      language === 'en' 
        ? `Applied successfully to ${job.title}! Employer will contact you on WhatsApp.` 
        : `सफलतापूर्वक ${job.title} के लिए आवेदन किया! नियोक्ता व्हाट्सएप पर आपसे संपर्क करेगा।`, 
      'success'
    );
  };

  const handleJobCardClick = (job: Job) => {
    setSelectedJob(job);
    setView('detail');
  };

  const handleResetFilters = () => {
    setSelectedCity('All');
    setSelectedCategory('All');
    setSalaryFilter('All');
    setSearchQuery('');
    setSelectedTiming('All');
    setOnlyImmediate(false);
    setCurrentPage(1);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex-grow">
      {/* Search & Filter Bar Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-sans text-3xl md:text-4xl font-extrabold text-brand-charcoal">
              {t.availableJobsIn} 
              {selectedCity === 'All' 
                ? (language === 'en' ? 'All Cities' : 'सभी शहर') 
                : (selectedCity === 'Delhi' && language === 'hi' ? 'दिल्ली - एनसीआर' : selectedCity)}
            </h1>
            <p className="text-gray-500 mt-2 font-medium flex items-center gap-1.5 text-sm">
              <MapPin className="h-4 w-4 text-rust" />
              <span>
                {language === 'en' 
                  ? `Showing ${filteredJobs.length}+ verified local jobs` 
                  : `दिखाए जा रहे हैं ${filteredJobs.length}+ सत्यापित स्थानीय काम`}
              </span>
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 h-4.5 w-4.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all text-sm shadow-sm"
            />
          </div>
        </div>

        {/* Filters Grid */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* City Selector */}
          <div className="relative">
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value as any);
                setCurrentPage(1);
              }}
              className="appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl pl-4 pr-10 py-2.5 font-bold text-sm text-gray-700 dark:text-zinc-200 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust cursor-pointer shadow-sm"
            >
              <option value="All">{language === 'en' ? 'City: All' : 'शहर: सभी'}</option>
              <option value="Delhi">{language === 'en' ? 'Delhi - NCR' : 'दिल्ली - एनसीआर'}</option>
              <option value="Mumbai">{language === 'en' ? 'Mumbai' : 'मुंबई'}</option>
              <option value="Bangalore">{language === 'en' ? 'Bangalore' : 'बेंगलुरु'}</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronRight className="h-4 w-4 rotate-90" />
            </div>
          </div>

          {/* Category Selector */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value as any);
                setCurrentPage(1);
              }}
              className="appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl pl-4 pr-10 py-2.5 font-bold text-sm text-gray-700 dark:text-zinc-200 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust cursor-pointer shadow-sm"
            >
              <option value="All">{language === 'en' ? 'Category: All' : 'श्रेणी: सभी'}</option>
              <option value="Delivery">{language === 'en' ? 'Delivery' : 'डिलीवरी'}</option>
              <option value="Construction">{language === 'en' ? 'Construction' : 'निर्माण'}</option>
              <option value="Security">{language === 'en' ? 'Security' : 'सुरक्षा'}</option>
              <option value="Housekeeping">{language === 'en' ? 'Housekeeping' : 'हाउसकीपिंग'}</option>
              <option value="Cooking">{language === 'en' ? 'Cooking' : 'रसोइया'}</option>
              <option value="Logistics">{language === 'en' ? 'Logistics' : 'लॉजिस्टिक्स'}</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronRight className="h-4 w-4 rotate-90" />
            </div>
          </div>

          {/* Salary Selector */}
          <div className="relative">
            <select
              value={salaryFilter}
              onChange={(e) => {
                setSalaryFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-850 rounded-xl pl-4 pr-10 py-2.5 font-bold text-sm text-gray-700 dark:text-zinc-200 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust cursor-pointer shadow-sm"
            >
              <option value="All">{language === 'en' ? 'Salary Range: All' : 'वेतन सीमा: सभी'}</option>
              <option value="low">{language === 'en' ? 'Under ₹18,000' : '₹18,000 से कम'}</option>
              <option value="mid">{language === 'en' ? '₹18,000 - ₹24,000' : '₹18,000 - ₹24,000'}</option>
              <option value="high">{language === 'en' ? '₹24,000+' : '₹24,000 से अधिक'}</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronRight className="h-4 w-4 rotate-90" />
            </div>
          </div>

          {/* Toggle More Filters Button */}
          <button
            onClick={() => setShowMoreFilters(!showMoreFilters)}
            className={`flex items-center gap-1.5 px-5 py-2.5 border-2 rounded-xl font-bold text-sm transition-all cursor-pointer shadow-sm ${
              showMoreFilters || selectedTiming !== 'All' || onlyImmediate
                ? 'border-rust text-rust bg-orange-50 dark:bg-zinc-900/50'
                : 'border-warm-stone dark:border-zinc-800 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>{t.moreFilters}</span>
          </button>

          {/* Reset Filters */}
          {(selectedCity !== 'All' || selectedCategory !== 'All' || salaryFilter !== 'All' || searchQuery || selectedTiming !== 'All' || onlyImmediate) && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-gray-500 hover:text-rust underline cursor-pointer ml-auto"
            >
              {language === 'en' ? 'Clear All Filters' : 'सभी फ़िल्टर हटाएँ'}
            </button>
          )}
        </div>

        {/* Collapsible More Filters */}
        {showMoreFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-5 bg-white dark:bg-zinc-900 border border-warm-stone/50 dark:border-zinc-800 rounded-2xl shadow-sm flex flex-wrap gap-8"
          >
            {/* Job Timing */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                {language === 'en' ? 'Job Timing' : 'काम का समय'}
              </span>
              <div className="flex gap-2">
                {[
                  { value: 'All', label: language === 'en' ? 'All' : 'सभी' },
                  { value: 'fulltime', label: language === 'en' ? 'Full Time' : 'पूर्णकालिक' },
                  { value: 'hourly', label: language === 'en' ? 'Part Time / On-call' : 'पार्ट टाइम / ऑन-कॉल' }
                ].map((timing) => (
                  <button
                    key={timing.value}
                    onClick={() => {
                      setSelectedTiming(timing.value);
                      setCurrentPage(1);
                    }}
                    className={`text-xs font-bold px-4 py-2 rounded-lg border cursor-pointer transition-all ${
                      selectedTiming === timing.value
                        ? 'bg-rust border-rust text-white'
                        : 'border-warm-stone dark:border-zinc-800 text-gray-600 dark:text-zinc-350 hover:bg-gray-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {timing.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Badges Filter */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                {language === 'en' ? 'Joining Urgency' : 'सक्रियता'}
              </span>
              <label className="flex items-center gap-2 text-sm font-bold text-brand-charcoal cursor-pointer mt-1.5">
                <input
                  type="checkbox"
                  checked={onlyImmediate}
                  onChange={(e) => {
                    setOnlyImmediate(e.target.checked);
                    setCurrentPage(1);
                  }}
                  className="rounded border-gray-300 text-rust focus:ring-rust h-4 w-4 cursor-pointer"
                />
                <span>{language === 'en' ? 'Only Immediate Requirements' : 'केवल तुरंत आवश्यकता वाले काम'}</span>
              </label>
            </div>
          </motion.div>
        )}
      </section>

      {/* Jobs Grid Container */}
      {paginatedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedJobs.map((job) => {
            const isBookmarked = bookmarkedIds.includes(job.id);
            const isApplied = appliedIds.includes(job.id);
            
            return (
              <motion.div
                key={job.id}
                layoutId={job.id}
                onClick={() => handleJobCardClick(job)}
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-5 h-full cursor-pointer relative"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-bold">
                      <MapPin className="h-3.5 w-3.5 text-rust" />
                      <span>{job.area}, {job.city === 'Delhi' && language === 'hi' ? 'दिल्ली' : job.city}</span>
                    </div>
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

                  <h3 className="font-sans text-xl font-bold text-brand-charcoal mb-1 line-clamp-1 group-hover:text-rust transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-4">{job.company}</p>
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
                    onClick={(e) => handleApply(e, job)}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer shadow-sm ${
                      isApplied
                        ? 'bg-orange-50 dark:bg-zinc-900/40 border-2 border-rust text-rust flex items-center justify-center gap-1.5'
                        : 'bg-brand-charcoal dark:bg-zinc-100 dark:text-zinc-900 text-white hover:bg-rust dark:hover:bg-rust dark:hover:text-white'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-rust" />
                        <span>{t.applied}</span>
                      </>
                    ) : (
                      t.applyNow
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-warm-stone/30 dark:border-zinc-800/80 rounded-3xl p-8 max-w-lg mx-auto">
          <p className="text-lg font-bold text-brand-charcoal mb-2">
            {language === 'en' ? 'No local jobs match your filter' : 'आपकी पसंद से मेल खाती कोई नौकरी नहीं मिली'}
          </p>
          <p className="text-sm text-gray-500 font-medium mb-6 leading-relaxed">
            {language === 'en' 
              ? 'Try adjusting your city, category, or resetting all filters to browse all openings.' 
              : 'सभी रिक्तियां देखने के लिए कृपया अपने फ़िल्टर को बदलें या रीसेट करें।'}
          </p>
          <button
            onClick={handleResetFilters}
            className="bg-rust text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            {language === 'en' ? 'Reset All Filters' : 'सभी फ़िल्टर हटाएँ'}
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {filteredJobs.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-3 mt-12">
          {/* Back page */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="p-2 rounded-xl border border-warm-stone dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    currentPage === pageNum
                      ? 'bg-brand-charcoal dark:bg-zinc-100 dark:text-zinc-950 text-white'
                      : 'border border-warm-stone dark:border-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next page */}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="p-2 rounded-xl border border-warm-stone dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </main>
  );
}
