import { ArrowLeft, CheckCircle, Verified, Star, MessageSquare, Bookmark, BookmarkCheck, MapPin, Building, Calendar, Users, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSLATIONS } from '../data';
import { Job, Language, ViewType } from '../types';

interface JobDetailViewProps {
  language: Language;
  job: Job;
  allJobs: Job[];
  setView: (view: ViewType) => void;
  setSelectedJob: (job: Job) => void;
  bookmarkedIds: string[];
  toggleBookmarkStatus: (id: string) => void;
  appliedIds: string[];
  applyJobStatus: (id: string) => void;
  triggerToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function JobDetailView({
  language,
  job,
  allJobs,
  setView,
  setSelectedJob,
  bookmarkedIds,
  toggleBookmarkStatus,
  appliedIds,
  applyJobStatus,
  triggerToast,
}: JobDetailViewProps) {
  const t = TRANSLATIONS[language];
  const isBookmarked = bookmarkedIds.includes(job.id);
  const isApplied = appliedIds.includes(job.id);

  // Filter similar jobs in the same city or category
  const similarJobs = allJobs
    .filter(j => j.id !== job.id && (j.city === job.city || j.category === job.category))
    .slice(0, 2);

  // Handle WhatsApp click
  const handleWhatsAppContact = () => {
    // Standard Indian phone formatting or fallback
    const phone = job.whatsappNumber.startsWith('91') ? job.whatsappNumber : `91${job.whatsappNumber}`;
    const textMessage = encodeURIComponent(
      language === 'en'
        ? `Hello, I'm interested in the "${job.title}" job at "${job.company}" posted on Rozgaar. Is this vacancy still open?`
        : `नमस्ते, मैं रोज़गार पर पोस्ट की गई आपकी "${job.title}" नौकरी में रुचि रखता हूँ। क्या यह पद अभी भी खाली है?`
    );
    
    // Perform application state updates on contact click
    applyJobStatus(job.id);
    triggerToast(
      language === 'en' 
        ? 'Redirecting to WhatsApp to contact employer...' 
        : 'नियोक्ता से संपर्क करने के लिए व्हाट्सएप पर भेजा जा रहा है...', 
      'success'
    );
    
    // Open WA in a new tab safely
    window.open(`https://wa.me/${phone}?text=${textMessage}`, '_blank', 'noopener,noreferrer');
  };

  const handleApplyClick = () => {
    if (isApplied) {
      triggerToast(
        language === 'en' ? 'Already applied!' : 'पहले से ही आवेदन किया जा चुका है!',
        'info'
      );
      return;
    }
    applyJobStatus(job.id);
    triggerToast(
      language === 'en' 
        ? `Applied successfully! Employer at ${job.company} has been notified.` 
        : `सफलतापूर्वक आवेदन किया! ${job.company} के नियोक्ता को सूचित कर दिया गया है।`, 
      'success'
    );
  };

  const handleToggleBookmark = () => {
    toggleBookmarkStatus(job.id);
    triggerToast(
      !isBookmarked
        ? (language === 'en' ? 'Saved to bookmarks' : 'बुकमार्क में सहेजा गया')
        : (language === 'en' ? 'Removed from bookmarks' : 'बुकमार्क से हटाया गया'),
      'success'
    );
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex-grow">
      {/* Back Button */}
      <button
        onClick={() => setView('listings')}
        className="flex items-center gap-1.5 text-gray-500 hover:text-rust font-bold text-sm mb-6 cursor-pointer group transition-colors"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        <span>{t.backToSearch}</span>
      </button>

      {/* Main Grid: 12 Cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Columns - Details */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <section className="glass-card rounded-2xl p-6 md:p-8 shadow-sm">
            
            {/* Header section with category and pay */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <h1 className="font-sans text-3xl font-extrabold text-brand-charcoal mb-2">{job.title}</h1>
                <p className="text-base font-semibold text-gray-500 flex items-center gap-1">
                  <MapPin className="h-4.5 w-4.5 text-rust" />
                  <span>{job.area} | {job.city === 'Delhi' && language === 'hi' ? 'दिल्ली' : job.city}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-orange-50 dark:bg-zinc-850 text-rust border border-orange-100 dark:border-zinc-800 px-4 py-1.5 rounded-full font-bold text-sm">
                  {job.pay}
                </span>
                <span className="bg-gray-200/60 dark:bg-zinc-800 text-brand-charcoal dark:text-zinc-200 px-4 py-1.5 rounded-full font-bold text-sm">
                  {job.timing}
                </span>
              </div>
            </div>

            {/* Lobby image with fallbacks */}
            <div className="w-full h-72 rounded-xl overflow-hidden mb-8 border border-warm-stone/20">
              <img
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                src={job.imageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiOtPVUHFxAOpUOGWFsUfV6blAS1YTf3k3sT-5jrFbs3iydOWqLH9d798SsKFLdu6SjgiHAb2iteQPZOxRZudu9g8qAiq7kAuAk8kdsYA1UmMmx1nHVn9UXSQd_uRYIHT3AYhlExXNqKq31N9Va45gZrV2hfcNGF21FmQINFhc2SZeV4zJVwRvod1Ai8HpJVmzFACuf3VaKUFZnMdY1sXLZSPEfVsZeX_qsCySeE3K_LUdbOzSPa5n92945BVe26aRnivYtrajED8'}
                alt={job.title}
              />
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h2 className="font-sans text-2xl font-bold text-brand-charcoal dark:text-white mb-4">{t.jobDescription}</h2>
                <p className="text-base text-gray-600 dark:text-zinc-300 font-medium leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Responsibilities and Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-warm-stone/25">
                {/* Responsibilities */}
                <div>
                  <h3 className="text-sm font-extrabold text-brand-charcoal uppercase tracking-wider mb-4">
                    {t.responsibilities}
                  </h3>
                  <ul className="space-y-3.5">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-zinc-300 font-semibold leading-relaxed items-start">
                        <CheckCircle className="h-5 w-5 text-rust shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div>
                  <h3 className="text-sm font-extrabold text-brand-charcoal uppercase tracking-wider mb-4">
                    {t.requirements}
                  </h3>
                  <ul className="space-y-3.5">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-zinc-300 font-semibold leading-relaxed items-start">
                        <Verified className="h-5 w-5 text-rust shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </section>

          {/* Location Map Area */}
          <section className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="font-sans text-xl font-bold text-brand-charcoal mb-4">{t.location}</h2>
            <div className="w-full h-56 rounded-xl overflow-hidden relative border border-warm-stone/30">
              <img
                className="w-full h-full object-cover grayscale opacity-75"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4-DEre4xZw5p44cL59hIQNG0Rxpj_xey0AvybPErfVOQos62W-4UyZdjD0585bqh6BtLXmThUvlHJ5X58dBKIPlLrax173XOn6MuvKp2hCqoG-OPkNIWRa9w8OwBtOy06hXdh_GPDtRVmTgRePaeMzC5JqY977REY8ngrHLEb3BNNqojfNZPgPLHulF4FVmTqxNhBy828UM_wXLUPr_ZDGkGYP_XErM4FlgeaL9Qe-RxnH23wCgNfdsvLpvjpyUjG6Kn8DTPC2xw"
                alt="map"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-brand-charcoal text-white p-2.5 rounded-full shadow-lg"
                >
                  <MapPin className="h-6 w-6 text-rust" />
                </motion.div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Columns - Employer & Apply Card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <section className="glass-card rounded-2xl p-6 md:p-8 shadow-md">
            {/* Employer info */}
            <div className="mb-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">{t.employer}</span>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-zinc-800/85 flex items-center justify-center">
                  <Building className="h-6 w-6 text-rust" />
                </div>
                <div>
                  <p className="font-bold text-base text-brand-charcoal dark:text-white leading-tight">{job.company}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 text-rust fill-rust" />
                    <span className="text-xs font-bold text-gray-500">
                      {job.employerRating} ({job.employerReviews} {language === 'en' ? 'reviews' : 'समीक्षाएं'})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Table */}
            <div className="space-y-4 border-t border-warm-stone/25 pt-6">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-500 flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {t.shiftTime}
                </span>
                <span className="font-bold text-brand-charcoal">{job.timing}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-500 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {t.workDays}
                </span>
                <span className="font-bold text-brand-charcoal">{job.workDays}</span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-500 flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  {t.openings}
                </span>
                <span className="font-bold text-brand-charcoal">
                  {job.openings} {job.openings === 1 ? (language === 'en' ? 'Vacancy' : 'पद') : (language === 'en' ? 'Vacancies' : 'रिक्तियां')}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={handleWhatsAppContact}
                className="bg-rust hover:brightness-110 active:scale-97 text-white font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md w-full"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>{t.contactWhatsapp}</span>
              </button>

              <button
                onClick={handleToggleBookmark}
                className="w-full border-2 border-warm-stone dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800 text-brand-charcoal dark:text-zinc-200 font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="h-4.5 w-4.5 text-rust" />
                    <span>{t.saved}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4.5 w-4.5" />
                    <span>{t.saveForLater}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-6 text-center text-xs font-bold text-gray-500">
              {job.postedAt} • {language === 'en' ? 'Verified Partner' : 'सत्यापित भागीदार'}
            </p>
          </section>

          {/* Similar Jobs section */}
          {similarJobs.length > 0 && (
            <section className="glass-card rounded-2xl p-5">
              <h3 className="font-bold text-sm text-brand-charcoal mb-4">
                {t.similarIn} {job.city === 'Delhi' && language === 'hi' ? 'दिल्ली - एनसीआर' : job.city}
              </h3>
              
              <div className="flex flex-col gap-3">
                {similarJobs.map((simJob) => (
                  <div
                    key={simJob.id}
                    onClick={() => setSelectedJob(simJob)}
                    className="p-3.5 rounded-xl hover:bg-white/50 dark:hover:bg-zinc-800/40 border border-transparent hover:border-warm-stone/30 dark:hover:border-zinc-800/30 transition-all cursor-pointer group"
                  >
                    <p className="font-bold text-sm text-brand-charcoal dark:text-zinc-200 group-hover:text-rust transition-colors">
                      {simJob.title}
                    </p>
                    <p className="text-xs font-bold text-gray-500 mt-1">
                      {simJob.pay} • {simJob.area}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
