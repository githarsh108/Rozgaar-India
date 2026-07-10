import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Bolt, Users, MapPin, ChevronRight, MessageSquare, Briefcase } from 'lucide-react';
import { TRANSLATIONS, addJob } from '../data';
import { CategoryType, Job, Language, ViewType } from '../types';

interface PostJobViewProps {
  language: Language;
  setView: (view: ViewType) => void;
  setSelectedCity: (city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => void;
  setSelectedCategory: (cat: CategoryType | 'All') => void;
  triggerToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onJobAdded: () => void;
}

export default function PostJobView({
  language,
  setView,
  setSelectedCity,
  setSelectedCategory,
  triggerToast,
  onJobAdded,
}: PostJobViewProps) {
  const t = TRANSLATIONS[language];

  // Form States
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType | ''>('');
  const [city, setCity] = useState<'Delhi' | 'Mumbai' | 'Bangalore'>('Delhi');
  const [area, setArea] = useState('');
  const [pay, setPay] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [timing, setTiming] = useState('Full Time');
  const [company, setCompany] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category || !area || !pay || !whatsapp) {
      triggerToast(
        language === 'en' ? 'Please fill in all required fields' : 'कृपया सभी आवश्यक फ़ील्ड भरें', 
        'error'
      );
      return;
    }

    if (whatsapp.length !== 10 || !/^\d+$/.test(whatsapp)) {
      triggerToast(
        language === 'en' ? 'WhatsApp number must be exactly 10 digits' : 'व्हाट्सएप नंबर बिल्कुल 10 अंकों का होना चाहिए', 
        'error'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // Structure the new job parameters
      const parsedPay = parseInt(pay, 10);
      const isDaily = timing.toLowerCase().includes('day') || timing.toLowerCase().includes('visit');
      
      const newJobData = {
        title: title.trim(),
        company: company.trim() || (language === 'en' ? 'Local Shop / Employer' : 'स्थानीय नियोक्ता'),
        city,
        area: area.trim(),
        category: category as CategoryType,
        pay: isDaily ? `₹${parsedPay}/Day` : `₹${parsedPay.toLocaleString('en-IN')}/Month`,
        payNum: parsedPay,
        payType: (isDaily ? 'daily' : 'monthly') as any,
        timing,
        description: language === 'en' 
          ? `We are looking for an energetic and reliable ${title} in ${area}. Candidates must be hardworking and regular in attendance.`
          : `हमें ${area} में एक ऊर्जावान और विश्वसनीय ${title} की आवश्यकता है। उम्मीदवारों को मेहनती होना चाहिए।`,
        responsibilities: language === 'en'
          ? [
              `Report on time for daily tasks in ${area}.`,
              'Follow standard safety and cleaning protocols.',
              'Maintain polite and professional communication.'
            ]
          : [
              `${area} में दैनिक कार्यों के लिए समय पर रिपोर्ट करें।`,
              'मानक सुरक्षा और स्वच्छता प्रोटोकॉल का पालन करें।',
              'विनम्र और पेशेवर संचार बनाए रखें।'
            ],
        requirements: language === 'en'
          ? [
              'No high qualifications required. 10th/12th Pass is good.',
              'Valid Aadhar Card and verification documents.',
              'Prior experience in similar roles is preferred.'
            ]
          : [
              'किसी उच्च योग्यता की आवश्यकता नहीं है। 10वीं/12वीं पास ठीक है।',
              'सत्यापन के लिए वैध आधार कार्ड होना चाहिए।',
              'समान भूमिकाओं में पूर्व अनुभव को प्राथमिकता दी जाएगी।'
            ],
        isImmediate: true,
        isActiveNow: true,
        openings: 1,
        workDays: '6 Days / Week',
        whatsappNumber: whatsapp.trim()
      };

      // Call database writer helper
      addJob(newJobData);

      // Trigger callbacks & state updates
      onJobAdded();
      setSelectedCity(city);
      setSelectedCategory(category);
      triggerToast(
        language === 'en' 
          ? 'Job posted successfully! Candidates can now apply.' 
          : 'नौकरी सफलतापूर्वक पोस्ट की गई! उम्मीदवार अब आवेदन कर सकते हैं।', 
        'success'
      );

      // Reset Form
      setTitle('');
      setCategory('');
      setArea('');
      setPay('');
      setWhatsapp('');
      setTiming('Full Time');
      setCompany('');

      // Redirect directly to listings so they can see their fresh posting in real-time
      setView('listings');
    } catch (err) {
      console.error(err);
      triggerToast(language === 'en' ? 'Something went wrong' : 'कुछ गलत हो गया', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <div className="w-full max-w-[540px] flex flex-col gap-8">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="font-sans text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
            {t.findRightHands}
          </h1>
          <p className="text-sm font-semibold text-gray-500">
            {t.postReqLessMinute}
          </p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-2xl p-6 md:p-8 shadow-md"
        >
          <form className="space-y-5" onSubmit={handleSubmit}>
            
            {/* Job Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="job-title">
                {t.jobTitle} *
              </label>
              <input
                id="job-title"
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.jobTitlePlaceholder}
                className="w-full bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all placeholder:text-gray-300 text-sm shadow-sm"
              />
            </div>

            {/* Employer / Shop Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="company">
                {language === 'en' ? 'Shop / Company Name (Optional)' : 'दुकान या कंपनी का नाम (वैकल्पिक)'}
              </label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={language === 'en' ? 'e.g. Sharma Kirana Store' : 'जैसे- शर्मा किराना स्टोर'}
                className="w-full bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all placeholder:text-gray-300 text-sm shadow-sm"
              />
            </div>

            {/* Category Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="category">
                {t.categoryFilter} *
              </label>
              <div className="relative">
                <select
                  id="category"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all text-sm cursor-pointer shadow-sm"
                >
                  <option value="" disabled>{t.selectCategory}</option>
                  <option value="Delivery">{language === 'en' ? 'Delivery Partner' : 'डिलीवरी पार्टनर'}</option>
                  <option value="Construction">{language === 'en' ? 'Construction & Labor' : 'निर्माण एवं श्रम'}</option>
                  <option value="Security">{language === 'en' ? 'Security Guard' : 'सुरक्षा गार्ड'}</option>
                  <option value="Housekeeping">{language === 'en' ? 'Housekeeping & Maid' : 'हाउसकीपिंग और मेड'}</option>
                  <option value="Cooking">{language === 'en' ? 'Cooking & Chef' : 'रसोइया और शेफ'}</option>
                  <option value="Logistics">{language === 'en' ? 'Logistics / Driver' : 'लॉजिस्टिक्स / ड्राइवर'}</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                  <ChevronRight className="h-4 w-4 rotate-90" />
                </div>
              </div>
            </div>

            {/* City & Area Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* City Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="city">
                  {t.cityFilter} *
                </label>
                <div className="relative">
                  <select
                    id="city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value as any)}
                    className="w-full appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all text-sm cursor-pointer shadow-sm"
                  >
                    <option value="Delhi">Delhi - NCR</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                    <ChevronRight className="h-4 w-4 rotate-90" />
                  </div>
                </div>
              </div>

              {/* Area Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="location">
                  {t.locationCityArea} *
                </label>
                <div className="relative">
                  <input
                    id="location"
                    required
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all placeholder:text-gray-300 text-sm shadow-sm"
                  />
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 h-4.5 w-4.5" />
                </div>
              </div>
            </div>

            {/* Pay Field & Job Timing Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Monthly Pay */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="pay">
                  {t.monthlyPay} *
                </label>
                <input
                  id="pay"
                  required
                  type="number"
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  placeholder={t.monthlyPayPlaceholder}
                  className="w-full bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all placeholder:text-gray-300 text-sm shadow-sm"
                />
              </div>

              {/* Job Timing */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="timing">
                  {language === 'en' ? 'Job Shift / Timing' : 'काम की शिफ्ट'}
                </label>
                <select
                  id="timing"
                  value={timing}
                  onChange={(e) => setTiming(e.target.value)}
                  className="w-full appearance-none bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all text-sm cursor-pointer shadow-sm"
                >
                  <option value="Full Time">{language === 'en' ? 'Full Time (9 AM - 6 PM)' : 'पूर्णकालिक (9 AM - 6 PM)'}</option>
                  <option value="Night Shift">{language === 'en' ? 'Night Shift (8 PM - 4 AM)' : 'नाइट शिफ्ट (8 PM - 4 AM)'}</option>
                  <option value="Flexible Shift">{language === 'en' ? 'Flexible Shift / Daily' : 'लचीला समय / दैनिक'}</option>
                </select>
              </div>
            </div>

            {/* WhatsApp Number */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider" htmlFor="whatsapp">
                {t.whatsappNumber} *
              </label>
              <div className="flex gap-2">
                <div className="w-16 flex items-center justify-center bg-gray-200/60 dark:bg-zinc-800 border border-warm-stone dark:border-zinc-800 rounded-xl font-bold text-gray-600 dark:text-zinc-300 text-sm">
                  +91
                </div>
                <input
                  id="whatsapp"
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ''))}
                  placeholder={t.whatsappPlaceholder}
                  className="flex-grow bg-white dark:bg-zinc-900 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust transition-all placeholder:text-gray-300 text-sm shadow-sm"
                />
              </div>
              <p className="text-xs font-bold text-gray-500 flex items-center gap-1.5 mt-1 leading-relaxed">
                <Shield className="h-4 w-4 text-rust" />
                <span>{t.whatsappNote}</span>
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-rust hover:brightness-110 active:scale-[0.98] disabled:opacity-50 transition-all text-white font-bold py-4 rounded-xl shadow-md cursor-pointer text-sm"
              >
                {isSubmitting ? (language === 'en' ? 'Posting...' : 'पोस्ट किया जा रहा है...') : t.submitPostJob}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 opacity-60 text-brand-charcoal font-bold text-xs">
          <div className="flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-rust" />
            <span>{t.verifiedWorkers}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bolt className="h-4 w-4 text-rust" />
            <span>{t.fastResponse}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-rust" />
            <span>{t.localCommunity}</span>
          </div>
        </div>

      </div>
    </main>
  );
}
