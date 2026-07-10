import React, { useState } from 'react';
import { 
  Globe, 
  Share2, 
  X, 
  Check, 
  Copy, 
  MessageCircle, 
  Send, 
  ShieldCheck, 
  Building, 
  MapPin, 
  Wallet,
  PhoneCall,
  Lock,
  ChevronRight,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../data';
import { Language, ViewType, CategoryType } from '../types';

interface FooterProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  setView: (view: ViewType) => void;
  setSelectedCity: (city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => void;
  setSelectedCategory: (cat: CategoryType | 'All') => void;
  setSearchQuery: (query: string) => void;
  triggerToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

const MODAL_TEXTS = {
  en: {
    aboutTitle: "About Rozgaar",
    aboutHeading: "Connecting Local Workers with Local Jobs",
    aboutText1: "Rozgaar is India's leading hyper-local job search platform designed specifically for blue-collar, pink-collar, and gray-collar workers. We bring you direct, fast, and completely free opportunities to find work in your immediate neighborhood.",
    aboutFeature1: "100% Verified Employers",
    aboutFeature1Desc: "Our dedicated on-ground team manually verifies every single business profile and job listing to ensure maximum safety.",
    aboutFeature2: "Direct Connection",
    aboutFeature2Desc: "No middlemen or high agency fees. Connect instantly with employers via WhatsApp or phone call in seconds.",
    aboutFeature3: "Completely Free",
    aboutFeature3Desc: "Searching and applying for jobs is completely free of charge. No premium fees ever.",
    
    contactTitle: "Contact Support",
    contactHeading: "We are here to help you!",
    nameLabel: "Your Name",
    phoneLabel: "WhatsApp / Mobile Number",
    subjectLabel: "Subject / Topic",
    messageLabel: "How can we help you?",
    submitBtn: "Send Message",
    submittingBtn: "Sending...",
    contactSuccess: "Support ticket submitted successfully! Our team will contact you on WhatsApp/Mobile shortly.",
    subjectOptions: [
      "Job application issues",
      "Problem with an employer",
      "Unable to post a job",
      "General suggestion",
      "Other help"
    ],
    
    privacyTitle: "Privacy Policy",
    privacyHeading: "Your trust and security is our priority",
    privacyIntro: "We value your privacy highly. Since Rozgaar is built with a localized, client-first architecture, your security is guaranteed:",
    privacyPoints: [
      {
        title: "Device Storage Focus",
        desc: "Your bookmarked jobs and application logs are saved locally on your current device. We do not track your location or read private files."
      },
      {
        title: "Employer Contact Protection",
        desc: "When applying for jobs, your WhatsApp details are only shared directly with that specific, verified employer to prevent unsolicited spam."
      },
      {
        title: "Secured Postings",
        desc: "Employers listing job requirements are strictly verified and details are safely archived inside our cloud indexes solely for active recruitment."
      }
    ],
    
    regionalTitle: "Regional Selection",
    regionalHeading: "Choose Your Active Work Hub",
    regionalIntro: "Filter job listings automatically for your preferred location context:",
    cities: {
      Delhi: "Delhi - NCR",
      Mumbai: "Mumbai",
      Bangalore: "Bangalore",
      All: "All Regions (Pan India)"
    },
    cityDescs: {
      Delhi: "Find opportunities across Noida, Gurugram, Delhi, and Ghaziabad.",
      Mumbai: "Explore active openings across Andheri, Thane, Navi Mumbai, and South Mumbai.",
      Bangalore: "Discover jobs in Whitefield, Koramangala, Indiranagar, and Electronic City.",
      All: "See all immediate requirements published throughout major national cities."
    },
    regionSuccess: "Work hub changed to {city}!",
    
    shareTitle: "Share Rozgaar",
    shareHeading: "Help Friends & Family Find Work",
    shareIntro: "Share this application with job seekers or local business owners to help them find workers or work instantly:",
    copyLink: "Copy App Link",
    linkCopied: "Link copied to clipboard!",
    shareWA: "Share on WhatsApp",
    shareMessage: "Hey! Check out Rozgaar to find immediate, verified local jobs in Delhi, Mumbai, and Bangalore. You can connect directly with employers over WhatsApp or phone call. It is 100% free! Check it out here: "
  },
  hi: {
    aboutTitle: "रोज़गार के बारे में",
    aboutHeading: "स्थानीय श्रमिकों को स्थानीय नौकरियों से जोड़ना",
    aboutText1: "रोज़गार भारत का प्रमुख हाइपर-लोकल जॉब सर्च प्लेटफ़ॉर्म है जो विशेष रूप से ब्लू-कॉलर, पिंक-कॉलर और ग्रे-कॉलर श्रमिकों के लिए डिज़ाइन किया गया है। हम आपके पड़ोस में काम खोजने के सीधे, तेज़ और पूरी तरह से मुफ्त अवसर लाते हैं।",
    aboutFeature1: "100% सत्यापित नियोक्ता",
    aboutFeature1Desc: "हमारी समर्पित जमीनी टीम अधिकतम सुरक्षा सुनिश्चित करने के लिए हर एक बिजनेस प्रोफाइल और जॉब लिस्टिंग की मैन्युअल रूप से जांच करती है।",
    aboutFeature2: "सीधा संपर्क",
    aboutFeature2Desc: "कोई बिचौलिया या भारी एजेंसी शुल्क नहीं। नियोक्ताओं के साथ कुछ ही सेकंड में सीधे व्हाट्सएप या फोन कॉल के माध्यम से जुड़ें।",
    aboutFeature3: "पूरी तरह से मुफ्त",
    aboutFeature3Desc: "नौकरियों को खोजना और आवेदन करना पूरी तरह से निःशुल्क है। कभी भी कोई प्रीमियम शुल्क नहीं लिया जाएगा।",
    
    contactTitle: "सहायता से संपर्क करें",
    contactHeading: "हम आपकी मदद के लिए यहां हैं!",
    nameLabel: "आपका नाम",
    phoneLabel: "व्हाट्सएप / मोबाइल नंबर",
    subjectLabel: "विषय / टॉपिक",
    messageLabel: "हम आपकी क्या मदद कर सकते हैं?",
    submitBtn: "संदेश भेजें",
    submittingBtn: "भेजा जा रहा है...",
    contactSuccess: "सहायता टिकट सफलतापूर्वक जमा किया गया! हमारी टीम जल्द ही आपसे व्हाट्सएप/मोबाइल पर संपर्क करेगी।",
    subjectOptions: [
      "नौकरी आवेदन में समस्या",
      "नियोक्ता के साथ समस्या",
      "नौकरी पोस्ट करने में असमर्थ",
      "सामान्य सुझाव",
      "अन्य सहायता"
    ],
    
    privacyTitle: "गोपनीयता नीति",
    privacyHeading: "आपका विश्वास और सुरक्षा हमारी प्राथमिकता है",
    privacyIntro: "हम आपकी गोपनीयता का अत्यधिक सम्मान करते हैं। चूंकि रोज़गार एक स्थानीय, क्लाइंट-प्रथम आर्किटेक्चर के साथ बनाया गया है, इसलिए आपकी सुरक्षा की गारंटी है:",
    privacyPoints: [
      {
        title: "डिवाइस स्टोरेज पर ध्यान",
        desc: "आपकी बुकमार्क की गई नौकरियां और एप्लिकेशन लॉग आपके वर्तमान डिवाइस पर स्थानीय रूप से सहेजे जाते हैं। हम आपका स्थान ट्रैक नहीं करते हैं या निजी फाइलें नहीं पढ़ते हैं।"
      },
      {
        title: "नियोक्ता संपर्क सुरक्षा",
        desc: "नौकरियों के लिए आवेदन करते समय, अनचाहे स्पैम को रोकने के लिए आपके व्हाट्सएप विवरण केवल उसी विशिष्ट, सत्यापित नियोक्ता के साथ साझा किए जाते हैं।"
      },
      {
        title: "सुरक्षित लिस्टिंग",
        desc: "नौकरी की आवश्यकताओं को सूचीबद्ध करने वाले नियोक्ताओं का कड़ाई से सत्यापन किया जाता है और विवरण केवल सक्रिय भर्ती के लिए हमारे क्लाउड इंडेक्स के भीतर सुरक्षित रूप से संग्रहीत किए जाते हैं।"
      }
    ],
    
    regionalTitle: "क्षेत्र चयन",
    regionalHeading: "अपना सक्रिय कार्य हब चुनें",
    regionalIntro: "अपने पसंदीदा स्थान के संदर्भ में नौकरियों को फ़िल्टर करें:",
    cities: {
      Delhi: "दिल्ली - एनसीआर",
      Mumbai: "मुंबई",
      Bangalore: "बेंगलुरु",
      All: "सभी क्षेत्र (अखिल भारतीय)"
    },
    cityDescs: {
      Delhi: "नोएडा, गुरुग्राम, दिल्ली और गाजियाबाद में अवसर खोजें।",
      Mumbai: "अंधेरी, ठाणे, नवी मुंबई और दक्षिण मुंबई में सक्रिय अवसर खोजें।",
      Bangalore: "व्हाइटफील्ड, कोरमंगला, इंदिरानगर और इलेक्ट्रॉनिक सिटी में नौकरियों की खोज करें।",
      All: "प्रमुख राष्ट्रीय शहरों में प्रकाशित सभी तत्काल आवश्यकताओं को देखें।"
    },
    regionSuccess: "कार्य हब बदलकर {city} कर दिया गया है!",
    
    shareTitle: "रोज़गार साझा करें",
    shareHeading: "दोस्तों और परिवार को काम ढूंढने में मदद करें",
    shareIntro: "इस ऐप को नौकरी चाहने वालों या स्थानीय व्यापार मालिकों के साथ साझा करें ताकि वे तुरंत काम या कर्मचारी ढूंढ सकें:",
    copyLink: "ऐप लिंक कॉपी करें",
    linkCopied: "लिंक क्लिपबोर्ड पर कॉपी किया गया!",
    shareWA: "व्हाट्सएप पर साझा करें",
    shareMessage: "अरे! दिल्ली, मुंबई और बेंगलुरु में तत्काल, सत्यापित स्थानीय नौकरियों को खोजने के लिए रोज़गार देखें। आप व्हाट्सएप या फोन कॉल पर नियोक्ताओं से सीधे जुड़ सकते हैं। यह 100% मुफ्त है! इसे यहाँ देखें: "
  }
};

export default function Footer({ 
  language, 
  setLanguage,
  setView, 
  setSelectedCity,
  setSelectedCategory,
  setSearchQuery,
  triggerToast 
}: FooterProps) {
  const t = TRANSLATIONS[language];
  const m = MODAL_TEXTS[language];

  // Active modal state: 'about' | 'contact' | 'privacy' | 'regional' | 'share' | null
  const [activeModal, setActiveModal] = useState<'about' | 'contact' | 'privacy' | 'regional' | 'share' | null>(null);

  // Form states for contact
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState(m.subjectOptions[0]);
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Copy status for share link
  const [isCopied, setIsCopied] = useState(false);

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal('share');
  };

  const executeCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin);
    setIsCopied(true);
    triggerToast(m.linkCopied, 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(m.shareMessage + window.location.origin);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone || !contactMessage) {
      triggerToast(language === 'en' ? 'Please fill all required fields.' : 'कृपया सभी आवश्यक फ़ील्ड भरें।', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/harshinternship108@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "Name / नाम": contactName,
          "WhatsApp & Phone / व्हाट्सएप और फोन": contactPhone,
          "Subject / विषय": contactSubject,
          "Message / संदेश": contactMessage,
          "_subject": `[Rozgaar Support] ${contactSubject} - from ${contactName}`
        })
      });

      if (response.ok) {
        triggerToast(m.contactSuccess, 'success');
        setContactName('');
        setContactPhone('');
        setContactMessage('');
        setActiveModal(null);
      } else {
        throw new Error("Failed to send support request");
      }
    } catch (err: any) {
      console.error(err);
      triggerToast(
        language === 'en' 
          ? 'Failed to send support message. Please try again.' 
          : 'सहायता संदेश भेजने में विफल। कृपया पुनः प्रयास करें।',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectCityFromFooter = (cityKey: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All') => {
    setSelectedCity(cityKey);
    setSelectedCategory('All');
    setSearchQuery('');
    setView('listings');
    setActiveModal(null);
    
    const cityName = m.cities[cityKey];
    triggerToast(m.regionSuccess.replace('{city}', cityName), 'success');
  };

  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-warm-stone/30 dark:border-zinc-900 mt-auto py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand block */}
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <span 
              onClick={() => setView('home')}
              className="font-sans text-2xl font-extrabold text-brand-charcoal dark:text-white cursor-pointer tracking-tight"
            >
              {t.appName}
            </span>
            <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">
              © {new Date().getFullYear()} {t.appName}. {t.footerTagline}
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <button
              onClick={() => setActiveModal('about')}
              className="text-sm font-semibold text-gray-600 dark:text-zinc-400 hover:text-rust dark:hover:text-rust transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              {t.aboutUs}
            </button>
            <button
              onClick={() => setActiveModal('contact')}
              className="text-sm font-semibold text-gray-600 dark:text-zinc-400 hover:text-rust dark:hover:text-rust transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              {t.contactSupport}
            </button>
            <button
              onClick={() => setActiveModal('privacy')}
              className="text-sm font-semibold text-gray-600 dark:text-zinc-400 hover:text-rust dark:hover:text-rust transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              {t.privacyPolicy}
            </button>
            <button
              onClick={() => setActiveModal('regional')}
              className="text-sm font-semibold text-rust hover:underline transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              {t.regionalSelection}
            </button>
          </div>

          {/* Social / actions */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                const newLang = language === 'en' ? 'hi' : 'en';
                setLanguage(newLang);
                triggerToast(
                  newLang === 'en' ? 'Language changed to English!' : 'भाषा बदलकर हिंदी कर दी गई है!',
                  'success'
                );
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-warm-stone/50 dark:border-zinc-800 hover:bg-brand-bg dark:hover:bg-zinc-900 transition-all cursor-pointer bg-transparent"
              title="Change Language"
            >
              <Globe className="h-5 w-5 text-gray-600 dark:text-zinc-400 hover:text-rust dark:hover:text-rust" />
            </button>
            <button
              onClick={handleShareClick}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-warm-stone/50 dark:border-zinc-800 hover:bg-brand-bg dark:hover:bg-zinc-900 transition-all cursor-pointer bg-transparent"
              title="Share App"
            >
              <Share2 className="h-5 w-5 text-gray-600 dark:text-zinc-400 hover:text-rust dark:hover:text-rust" />
            </button>
          </div>

        </div>
      </div>

      {/* MODALS RENDER SECTION */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop to close on click outside */}
            <div className="absolute inset-0" onClick={() => setActiveModal(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-900 border border-warm-stone/50 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-warm-stone/20 dark:border-zinc-800/80">
                <h3 className="font-sans text-lg font-extrabold text-brand-charcoal dark:text-white tracking-tight">
                  {activeModal === 'about' && m.aboutTitle}
                  {activeModal === 'contact' && m.contactTitle}
                  {activeModal === 'privacy' && m.privacyTitle}
                  {activeModal === 'regional' && m.regionalTitle}
                  {activeModal === 'share' && m.shareTitle}
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-400 hover:text-rust dark:hover:text-rust transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5">

                {/* ABOUT US MODAL */}
                {activeModal === 'about' && (
                  <div className="space-y-4">
                    <h4 className="font-sans text-xl font-extrabold text-rust leading-snug">
                      {m.aboutHeading}
                    </h4>
                    <p className="text-sm font-medium text-gray-600 dark:text-zinc-300 leading-relaxed">
                      {m.aboutText1}
                    </p>

                    <div className="border-t border-warm-stone/20 dark:border-zinc-800 pt-4 space-y-4">
                      {/* Feature 1 */}
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                          <ShieldCheck className="h-5 w-5 text-rust" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-brand-charcoal dark:text-white">{m.aboutFeature1}</p>
                          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5 leading-relaxed">{m.aboutFeature1Desc}</p>
                        </div>
                      </div>

                      {/* Feature 2 */}
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                          <PhoneCall className="h-5 w-5 text-rust" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-brand-charcoal dark:text-white">{m.aboutFeature2}</p>
                          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5 leading-relaxed">{m.aboutFeature2Desc}</p>
                        </div>
                      </div>

                      {/* Feature 3 */}
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                          <Wallet className="h-5 w-5 text-rust" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-brand-charcoal dark:text-white">{m.aboutFeature3}</p>
                          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5 leading-relaxed">{m.aboutFeature3Desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CONTACT SUPPORT MODAL */}
                {activeModal === 'contact' && (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <p className="text-sm font-semibold text-gray-600 dark:text-zinc-300">
                      {m.contactHeading}
                    </p>

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-brand-charcoal dark:text-zinc-300 uppercase tracking-wider">{m.nameLabel} *</label>
                      <input 
                        type="text" 
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Sharma Ji"
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-sm text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-brand-charcoal dark:text-zinc-300 uppercase tracking-wider">{m.phoneLabel} *</label>
                      <input 
                        type="tel" 
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="9876543210"
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-sm text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust"
                      />
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-brand-charcoal dark:text-zinc-300 uppercase tracking-wider">{m.subjectLabel}</label>
                      <select 
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-sm text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust cursor-pointer"
                      >
                        {m.subjectOptions.map((opt, i) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-brand-charcoal dark:text-zinc-300 uppercase tracking-wider">{m.messageLabel} *</label>
                      <textarea 
                        required
                        rows={3}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="..."
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-warm-stone dark:border-zinc-800 rounded-xl px-4 py-3 font-semibold text-sm text-brand-charcoal dark:text-zinc-100 focus:outline-none focus:border-rust resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-brand-charcoal dark:bg-zinc-100 text-white dark:text-zinc-900 font-extrabold text-sm rounded-xl transition-all cursor-pointer hover:bg-rust dark:hover:bg-rust dark:hover:text-white flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? m.submittingBtn : m.submitBtn}
                    </button>
                  </form>
                )}

                {/* PRIVACY POLICY MODAL */}
                {activeModal === 'privacy' && (
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-gray-600 dark:text-zinc-300">
                      {m.privacyHeading}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                      {m.privacyIntro}
                    </p>

                    <div className="space-y-3.5 border-t border-warm-stone/20 dark:border-zinc-800 pt-4">
                      {m.privacyPoints.map((pt, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-zinc-850 flex items-center justify-center shrink-0 mt-0.5">
                            <Lock className="h-4 w-4 text-rust" />
                          </div>
                          <div>
                            <p className="font-bold text-sm text-brand-charcoal dark:text-white">{pt.title}</p>
                            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">{pt.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* REGIONAL SELECTION MODAL */}
                {activeModal === 'regional' && (
                  <div className="space-y-4">
                    <p className="text-xs text-gray-500 dark:text-zinc-400">
                      {m.regionalHeading}
                    </p>

                    <div className="grid grid-cols-1 gap-3 border-t border-warm-stone/20 dark:border-zinc-800 pt-4">
                      {/* Delhi */}
                      <button
                        onClick={() => selectCityFromFooter('Delhi')}
                        className="flex items-center justify-between p-4 bg-gray-50 hover:bg-orange-50/50 dark:bg-zinc-950 dark:hover:bg-zinc-850 border border-warm-stone/45 dark:border-zinc-800 rounded-2xl cursor-pointer text-left transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-rust shrink-0" />
                          <div>
                            <p className="font-extrabold text-sm text-brand-charcoal dark:text-white">{m.cities.Delhi}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">{m.cityDescs.Delhi}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </button>

                      {/* Mumbai */}
                      <button
                        onClick={() => selectCityFromFooter('Mumbai')}
                        className="flex items-center justify-between p-4 bg-gray-50 hover:bg-orange-50/50 dark:bg-zinc-950 dark:hover:bg-zinc-850 border border-warm-stone/45 dark:border-zinc-800 rounded-2xl cursor-pointer text-left transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <Building className="h-5 w-5 text-rust shrink-0" />
                          <div>
                            <p className="font-extrabold text-sm text-brand-charcoal dark:text-white">{m.cities.Mumbai}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">{m.cityDescs.Mumbai}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </button>

                      {/* Bangalore */}
                      <button
                        onClick={() => selectCityFromFooter('Bangalore')}
                        className="flex items-center justify-between p-4 bg-gray-50 hover:bg-orange-50/50 dark:bg-zinc-950 dark:hover:bg-zinc-850 border border-warm-stone/45 dark:border-zinc-800 rounded-2xl cursor-pointer text-left transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-rust shrink-0" />
                          <div>
                            <p className="font-extrabold text-sm text-brand-charcoal dark:text-white">{m.cities.Bangalore}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">{m.cityDescs.Bangalore}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </button>

                      {/* All */}
                      <button
                        onClick={() => selectCityFromFooter('All')}
                        className="flex items-center justify-between p-4 bg-gray-50 hover:bg-orange-50/50 dark:bg-zinc-950 dark:hover:bg-zinc-850 border border-warm-stone/45 dark:border-zinc-800 rounded-2xl cursor-pointer text-left transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-rust shrink-0" />
                          <div>
                            <p className="font-extrabold text-sm text-brand-charcoal dark:text-white">{m.cities.All}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">{m.cityDescs.All}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </button>
                    </div>
                  </div>
                )}

                {/* SHARE MODAL */}
                {activeModal === 'share' && (
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-gray-600 dark:text-zinc-300">
                      {m.shareHeading}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                      {m.shareIntro}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-warm-stone/20 dark:border-zinc-800 pt-4">
                      {/* Copy Link */}
                      <button
                        onClick={executeCopyLink}
                        className="flex items-center justify-center gap-2.5 p-4 bg-gray-50 dark:bg-zinc-950 border border-warm-stone/45 dark:border-zinc-800 rounded-2xl font-bold text-sm text-brand-charcoal dark:text-zinc-100 hover:bg-orange-50/50 dark:hover:bg-zinc-850 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-5 w-5 text-green-500" />
                            <span className="text-green-500">{language === 'en' ? 'Copied!' : 'कॉपी हो गया!'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-5 w-5 text-rust animate-pulse" />
                            <span>{m.copyLink}</span>
                          </>
                        )}
                      </button>

                      {/* WhatsApp */}
                      <button
                        onClick={handleWhatsAppShare}
                        className="flex items-center justify-center gap-2.5 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl font-bold text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100/50 transition-colors cursor-pointer"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span>{m.shareWA}</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer */}
              <div className="flex justify-center items-center py-4 bg-gray-50 dark:bg-zinc-900/60 border-t border-warm-stone/10 dark:border-zinc-800/80 gap-1 text-[11px] font-bold text-gray-400 select-none uppercase tracking-widest">
                <span>{t.appName} App</span>
                <Heart className="h-3 w-3 text-rust fill-rust" />
                <span>Made for India</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
