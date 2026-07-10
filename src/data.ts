import { Job } from './types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Driver',
    company: 'Rajesh Singhal (Corporate Executive)',
    city: 'Delhi',
    area: 'South Delhi',
    category: 'Logistics',
    pay: '₹22,000 - 28,000',
    payNum: 25000,
    payType: 'monthly',
    timing: 'Full Time',
    description: 'Reliable professional driver needed for private corporate executive in South Delhi. Must have experience driving automatic SUVs/luxury cars and possess a clean driving record. Knowledge of Delhi-NCR routes is mandatory.',
    responsibilities: [
      'Drive executive safely to and from office, meetings, and personal events.',
      'Maintain vehicle cleanliness, regular servicing schedule, and fuel levels.',
      'Strict adherence to all traffic regulations and safety procedures.'
    ],
    requirements: [
      'Minimum 5+ years of verified driving experience in Delhi-NCR.',
      'Valid Indian commercial or private light-motor-vehicle license.',
      'Excellent track record of punctuality and polite demeanor.'
    ],
    postedAt: 'Posted 2 hours ago',
    postedTimestamp: Date.now() - 2 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: true,
    openings: 1,
    workDays: '6 Days / Week',
    employerRating: 4.9,
    employerReviews: 12,
    whatsappNumber: '9812345678',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuhwOf81CczcvaPkYIv6XljQUUC10aq6iT6N5FN7nB4JdlJ1sDeEu1Oy0OJBd8hft9Pqm5Z46z_upeJ58K7uUWlvDuW5H8BDlpfn7IzE_nN2yT_ZAb6Bd5i2UZlRMSGk4uPeWDw3Lzxdsnmay0qYugifTYadSNPE9tpxkvxong5ie2yKElPMBBjOd7deGWXbWssctSHMCeajDMJVPN2z53BXXtpAigAvu8YA9LLNSv2MG36UNXV9OY34sEp8qK8zb4-5Meun94SYc'
  },
  {
    id: 'job-2',
    title: 'Office Assistant',
    company: 'Kapoor & Associates Law Firm',
    city: 'Delhi',
    area: 'Connaught Place',
    category: 'Logistics',
    pay: '₹15,000 - 18,000',
    payNum: 16500,
    payType: 'monthly',
    timing: '9 AM - 6 PM',
    description: 'Looking for a multi-tasking office assistant for a busy law firm in Connaught Place. Duties include managing client files, managing documents, answering phone calls, running local office tasks, and keeping the office organized. Basic computer knowledge (typing and word processing) is a plus.',
    responsibilities: [
      'Organize, catalog, and retrieve paper and digital case files.',
      'Coordinate dispatches, couriers, and bank visits for official documents.',
      'Assist clients at the front desk with polite communication.'
    ],
    requirements: [
      '12th standard pass or above.',
      'Basic spoken Hindi and conversational English.',
      'Familiarity with smartphones and basic computer entries.'
    ],
    postedAt: 'Posted 5 hours ago',
    postedTimestamp: Date.now() - 5 * 60 * 60 * 1000,
    isActiveNow: false,
    isImmediate: true,
    openings: 2,
    workDays: '6 Days / Week',
    employerRating: 4.6,
    employerReviews: 24,
    whatsappNumber: '9876543210'
  },
  {
    id: 'job-3',
    title: 'Security Guard',
    company: 'Shiva Security Services',
    city: 'Delhi',
    area: 'Gurgaon Sector 45',
    category: 'Security',
    pay: '₹18,000 - 22,000',
    payNum: 20000,
    payType: 'monthly',
    timing: '9 AM - 9 PM',
    description: 'We are looking for a disciplined and reliable Security Guard to join our corporate security team in Gurgaon. You will be responsible for the safety and security of the premises, employees, and visitors. The ideal candidate must be vigilant, have good communication skills, and maintain a professional appearance at all times.',
    responsibilities: [
      'Monitor entrance and exit points of the corporate building.',
      'Perform regular security patrols of the facility.',
      'Verify credentials of visitors and incoming/outgoing vehicles.'
    ],
    requirements: [
      'Minimum 12th Pass certificate or equivalent military/police background.',
      'Valid Aadhar Card, local residency proof, and clear Police Verification.',
      'Prior experience in corporate or gated security is preferred (1-2 years).'
    ],
    postedAt: 'Posted 2 days ago',
    postedTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: true,
    openings: 4,
    workDays: '6 Days / Week',
    employerRating: 4.8,
    employerReviews: 124,
    whatsappNumber: '9999888877',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiOtPVUHFxAOpUOGWFsUfV6blAS1YTf3k3sT-5jrFbs3iydOWqLH9d798SsKFLdu6SjgiHAb2iteQPZOxRZudu9g8qAiq7kAuAk8kdsYA1UmMmx1nHVn9UXSQd_uRYIHT3AYhlExXNqKq31N9Va45gZrV2hfcNGF21FmQINFhc2SZeV4zJVwRvod1Ai8HpJVmzFACuf3VaKUFZnMdY1sXLZSPEfVsZeX_qsCySeE3K_LUdbOzSPa5n92945BVe26aRnivYtrajED8'
  },
  {
    id: 'job-4',
    title: 'Full-time Cook',
    company: 'Sharma Guesthouse Services',
    city: 'Bangalore',
    area: 'Indiranagar',
    category: 'Cooking',
    pay: '₹800/Day',
    payNum: 24000, // 800 * 30 days ~ 24k
    payType: 'daily',
    timing: '8 AM - 6 PM',
    description: 'Need a professional full-time cook for a boutique guesthouse in Indiranagar, Bangalore. The candidate must be skilled in preparing standard North Indian and basic South Indian cuisine. Cleanliness and punctuality are highly valued.',
    responsibilities: [
      'Prepare healthy and delicious breakfast, lunch, and high tea for up to 15 guests.',
      'Manage kitchen inventory, vegetable purchasing, and pantry organization.',
      'Ensure absolute hygienic standard of cooking area and utensils.'
    ],
    requirements: [
      'Proven experience working in guesthouses, residential homes, or local cafes.',
      'Knowledge of local grocery sourcing in Indiranagar.',
      'Healthy physical condition with negative medical check for communicable illness.'
    ],
    postedAt: 'Posted 2 hours ago',
    postedTimestamp: Date.now() - 2 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: false,
    openings: 1,
    workDays: '6 Days / Week',
    employerRating: 4.7,
    employerReviews: 19,
    whatsappNumber: '9123456780'
  },
  {
    id: 'job-5',
    title: 'Delivery Executive',
    company: 'Logix Express Delivery',
    city: 'Mumbai',
    area: 'Powai',
    category: 'Delivery',
    pay: '₹400/Day + Petrol',
    payNum: 15000,
    payType: 'daily',
    timing: '10 AM - 8 PM',
    description: 'Join Mumbai\'s fastest-growing hyper-local parcel delivery network. Deliver lightweight documents, groceries, and e-commerce packets within Powai and surrounding areas. Weekly payouts and flexible rosters are available.',
    responsibilities: [
      'Pickup and timely dispatch of packages within specified radius.',
      'Obtain customer signatures and handle cash-on-delivery transactions securely.',
      'Report route status via smartphone application.'
    ],
    requirements: [
      'Must own a two-wheeler (motorcycle/scooter) in working condition.',
      'Valid driving license and registration certificate (RC).',
      'Android smartphone with active internet connection.'
    ],
    postedAt: 'Posted 1 hour ago',
    postedTimestamp: Date.now() - 1 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: true,
    openings: 15,
    workDays: '6 Days / Week',
    employerRating: 4.4,
    employerReviews: 92,
    whatsappNumber: '9234567891'
  },
  {
    id: 'job-6',
    title: 'Housekeeping Lead',
    company: 'Prime Facility Solutions',
    city: 'Bangalore',
    area: 'Whitefield',
    category: 'Housekeeping',
    pay: '₹22,000/Month',
    payNum: 22000,
    payType: 'monthly',
    timing: '9 AM - 6 PM',
    description: 'Lead a team of 4 housekeeping staff at a premier tech park facility in Whitefield, Bangalore. Ensure high levels of hygiene, cleanliness, and order in corporate towers. Must have supervisor experience.',
    responsibilities: [
      'Supervise daily deep cleaning rosters across corporate offices and common areas.',
      'Maintain cleaning chemical inventory levels and request refills.',
      'Train junior sweepers and housekeeping staff in standard safety protocols.'
    ],
    requirements: [
      '10th Pass standard. Basic reading skills to catalog cleaning labels.',
      'Minimum 2 years of prior supervisor experience in housekeeping.',
      'Strong management skills and high standard of personal presentation.'
    ],
    postedAt: 'Posted 8 hours ago',
    postedTimestamp: Date.now() - 8 * 60 * 60 * 1000,
    isActiveNow: false,
    isImmediate: false,
    openings: 2,
    workDays: '6 Days / Week',
    employerRating: 4.5,
    employerReviews: 48,
    whatsappNumber: '9345678912'
  },
  {
    id: 'job-7',
    title: 'Electrician',
    company: 'Connaught QuickFix Utilities',
    city: 'Delhi',
    area: 'Connaught Place',
    category: 'Construction',
    pay: '₹1,200/Visit',
    payNum: 30000, // assuming multiple visits
    payType: 'visit',
    timing: 'On-Call / Hourly',
    description: 'Looking for a skilled electrician to assist in commercial electrical remodeling and troubleshooting of wiring in Connaught Place shops and heritage buildings. Heavy power tool capability and safety gears are expected.',
    responsibilities: [
      'Diagnose wiring failures, commercial HVAC power connections, and phase distribution.',
      'Install custom modular switches, safety MCBs, and led false-ceiling grids.',
      'Ensure zero hazard levels during hot-wiring operations.'
    ],
    requirements: [
      'ITI Certification in electrical stream or equivalent apprentice experience.',
      '3+ years of commercial shop electrical troubleshooting.',
      'Possess essential self-testing instruments and insulated tools.'
    ],
    postedAt: 'Posted 12 hours ago',
    postedTimestamp: Date.now() - 12 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: true,
    openings: 3,
    workDays: 'Flexible',
    employerRating: 4.7,
    employerReviews: 31,
    whatsappNumber: '9456789012'
  },
  {
    id: 'job-8',
    title: 'Receptionist / Assistant',
    company: 'Metro Clinic Diagnostics',
    city: 'Delhi',
    area: 'Sector 29, Gurgaon',
    category: 'Logistics',
    pay: '₹20,000/Month',
    payNum: 20000,
    payType: 'monthly',
    timing: '9 AM - 6 PM',
    description: 'Required a warm and organized front-desk receptionist for a diagnostic center in Gurgaon. Welcoming patients, entering demographic records, explaining basic medical packages, and managing reports printout/WhatsApp distributions.',
    responsibilities: [
      'Manage incoming phone inquiries, patient queues, and booking schedules.',
      'Organize patient files, medical registers, and billing transactions on computer.',
      'Send digitized medical reports to correct WhatsApp and email IDs.'
    ],
    requirements: [
      'Graduate or 12th pass with basic computer knowledge (Word/Excel/Browser).',
      'Strong spoken skills in Hindi, Punjabi, or English.',
      'Pleasant presentation and friendly client-handling attitude.'
    ],
    postedAt: 'Posted 1 day ago',
    postedTimestamp: Date.now() - 24 * 60 * 60 * 1000,
    isActiveNow: false,
    isImmediate: false,
    openings: 1,
    workDays: '6 Days / Week',
    employerRating: 4.6,
    employerReviews: 42,
    whatsappNumber: '9567890123'
  },
  {
    id: 'job-9',
    title: 'Bouncer (Night Shift)',
    company: 'Apex Security & Bouncer Group',
    city: 'Delhi',
    area: 'Cyber Hub, Gurgaon',
    category: 'Security',
    pay: '₹25,000/Month',
    payNum: 25000,
    payType: 'monthly',
    timing: '8 PM - 4 AM',
    description: 'Professional tall, robust bouncers needed for premium lounges and night clubs located in Cyber Hub Gurgaon. Strictly disciplined crowd control, VIP escorting, and dispute de-escalation are key roles.',
    responsibilities: [
      'Verify IDs at the lounge gates and refuse entry to intoxicants or unauthorized personnel.',
      'Maintain secure and civilized environment on the dance floor.',
      'Escort high-profile VIP guests safely to their transport units.'
    ],
    requirements: [
      'Height 6ft+ and athletic robust build.',
      'Strict clean record with zero local police complaints.',
      'Knowledge of basic English and strong verbal control.'
    ],
    postedAt: 'Posted 2 days ago',
    postedTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    isActiveNow: true,
    isImmediate: true,
    openings: 5,
    workDays: '6 Days / Week',
    employerRating: 4.8,
    employerReviews: 88,
    whatsappNumber: '9678901234'
  },
  {
    id: 'job-10',
    title: 'Society Guard',
    company: 'Shiva Security Services',
    city: 'Delhi',
    area: 'Sector 56, Gurgaon',
    category: 'Security',
    pay: '₹16,000/Month',
    payNum: 16000,
    payType: 'monthly',
    timing: '8 AM - 8 PM',
    description: 'Urgent hiring for security guard at high-rise residential cooperative society in Sector 56 Gurgaon. Checking visitor entry registers and coordinating via intercom with correct apartments.',
    responsibilities: [
      'Register visitors, logistics couriers, and housekeeper check-in/outs.',
      'Perform evening patrol around boundary walls and fire-safety hydrants.',
      'Manage parking layouts and guide heavy delivery trucks.'
    ],
    requirements: [
      '10th pass. Able to read simple visitor cards.',
      'Strict, vigilant posture and energetic disposition.',
      'Willingness to execute rotating shifts if required.'
    ],
    postedAt: 'Posted 3 days ago',
    postedTimestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
    isActiveNow: false,
    isImmediate: true,
    openings: 8,
    workDays: '6 Days / Week',
    employerRating: 4.8,
    employerReviews: 124,
    whatsappNumber: '9999888877'
  }
];

// Initialize local storage database
export function initDB(): void {
  if (typeof window !== 'undefined') {
    if (!localStorage.getItem('rozgaar_jobs')) {
      localStorage.setItem('rozgaar_jobs', JSON.stringify(INITIAL_JOBS));
    }
    if (!localStorage.getItem('rozgaar_bookmarks')) {
      localStorage.setItem('rozgaar_bookmarks', JSON.stringify([]));
    }
    if (!localStorage.getItem('rozgaar_applications')) {
      localStorage.setItem('rozgaar_applications', JSON.stringify([]));
    }
  }
}

// Get all jobs from local storage
export function getStoredJobs(): Job[] {
  initDB();
  if (typeof window !== 'undefined') {
    const jobsStr = localStorage.getItem('rozgaar_jobs');
    return jobsStr ? JSON.parse(jobsStr) : INITIAL_JOBS;
  }
  return INITIAL_JOBS;
}

// Add a new job
export function addJob(job: Omit<Job, 'id' | 'postedAt' | 'postedTimestamp' | 'employerRating' | 'employerReviews'>): Job {
  const jobs = getStoredJobs();
  const newJob: Job = {
    ...job,
    id: `job-${Date.now()}`,
    postedAt: 'Posted just now',
    postedTimestamp: Date.now(),
    employerRating: parseFloat((4.0 + Math.random() * 1.0).toFixed(1)),
    employerReviews: Math.floor(5 + Math.random() * 50)
  };
  
  const updatedJobs = [newJob, ...jobs];
  localStorage.setItem('rozgaar_jobs', JSON.stringify(updatedJobs));
  return newJob;
}

// Bookmarks (Save for Later)
export function getBookmarks(): string[] {
  initDB();
  if (typeof window !== 'undefined') {
    const bookmarksStr = localStorage.getItem('rozgaar_bookmarks');
    return bookmarksStr ? JSON.parse(bookmarksStr) : [];
  }
  return [];
}

export function toggleBookmark(jobId: string): boolean {
  const bookmarks = getBookmarks();
  const idx = bookmarks.indexOf(jobId);
  let isBookmarked = false;
  if (idx > -1) {
    bookmarks.splice(idx, 1);
  } else {
    bookmarks.push(jobId);
    isBookmarked = true;
  }
  localStorage.setItem('rozgaar_bookmarks', JSON.stringify(bookmarks));
  return isBookmarked;
}

export function isJobBookmarked(jobId: string): boolean {
  return getBookmarks().includes(jobId);
}

// Applications Track
export function getApplications(): string[] {
  initDB();
  if (typeof window !== 'undefined') {
    const appStr = localStorage.getItem('rozgaar_applications');
    return appStr ? JSON.parse(appStr) : [];
  }
  return [];
}

export function applyToJob(jobId: string): boolean {
  const apps = getApplications();
  if (!apps.includes(jobId)) {
    apps.push(jobId);
    localStorage.setItem('rozgaar_applications', JSON.stringify(apps));
    return true; // Newly applied
  }
  return false; // Already applied
}

export function hasAppliedToJob(jobId: string): boolean {
  return getApplications().includes(jobId);
}

// English / Hindi Translations dictionary
export const TRANSLATIONS = {
  en: {
    appName: 'Rozgaar',
    findWork: 'Find work in your neighborhood.',
    searchPlaceholder: "Search for 'Cook', 'Driver'...",
    searchBtn: 'Search Jobs',
    trending: 'Trending:',
    browseCategory: 'Browse by Category',
    connectingVerified: 'Connecting verified help with verified opportunities.',
    viewAllCategories: 'View All Categories',
    urgentRequirements: 'Urgent Requirements',
    immediateOpportunities: 'Immediate joining opportunities.',
    hiringForShop: 'Hiring for your shop?',
    postJobToday: 'Post a job today and find the most reliable help in your local area within 24 hours.',
    getStartedFree: 'Get Started Free',
    whyWorkersChoose: 'Why workers choose Rozgaar',
    verifiedEmployers: 'Verified Employers',
    verifiedEmployersDesc: 'Every job poster is manually verified to ensure safety and payment reliability.',
    hyperLocalJobs: 'Hyper-Local Jobs',
    hyperLocalJobsDesc: 'Find work within 5km of your home to save on travel time and costs.',
    directPayment: 'Direct Payment',
    directPaymentDesc: 'No middleman. Negotiate directly and get paid on time, every time.',
    footerTagline: 'Local jobs, trusted people.',
    aboutUs: 'About Us',
    contactSupport: 'Contact Support',
    privacyPolicy: 'Privacy Policy',
    regionalSelection: 'Regional Selection',
    englishHindi: 'English / Hindi',
    postAJob: 'Post a Job',
    availableJobsIn: 'Available Jobs in ',
    showingVerified: 'Showing verified local jobs',
    cityFilter: 'City',
    categoryFilter: 'Category',
    salaryFilter: 'Salary Range',
    moreFilters: 'More Filters',
    applyNow: 'Apply Now',
    applied: 'Applied ✔',
    postedAgo: 'Posted ',
    hoursAgo: ' hours ago',
    dayAgo: ' day ago',
    daysAgo: ' days ago',
    justNow: 'just now',
    backToSearch: 'Back to search',
    jobDescription: 'Job Description',
    responsibilities: 'Responsibilities',
    requirements: 'Requirements',
    location: 'Location',
    employer: 'Employer',
    shiftTime: 'Shift Time',
    workDays: 'Work Days',
    openings: 'Openings',
    vacancies: 'Vacancies',
    contactWhatsapp: 'Contact on WhatsApp',
    saveForLater: 'Save for Later',
    saved: 'Saved ✔',
    similarIn: 'Similar in ',
    findRightHands: 'Find the right hands',
    postReqLessMinute: 'Post your requirement in less than a minute.',
    jobTitle: 'Job Title',
    jobTitlePlaceholder: 'e.g. Professional Driver or Home Cook',
    selectCategory: 'Select a category',
    locationCityArea: 'Location (City/Area)',
    locationPlaceholder: 'e.g. South Delhi',
    monthlyPay: 'Monthly Pay (₹)',
    monthlyPayPlaceholder: 'e.g. 15000',
    whatsappNumber: 'WhatsApp Number',
    whatsappPlaceholder: '10-digit number',
    whatsappNote: 'Candidates will contact you directly on WhatsApp',
    verifiedWorkers: 'Verified Workers',
    fastResponse: 'Fast Response',
    localCommunity: 'Local Community',
    submitPostJob: 'Post Job',
    delhiNcr: 'Delhi - NCR'
  },
  hi: {
    appName: 'रोज़गार',
    findWork: 'अपने पड़ोस में काम खोजें।',
    searchPlaceholder: "'रसोइया', 'ड्राइवर' आदि खोजें...",
    searchBtn: 'नौकरी खोजें',
    trending: 'ट्रेंडिंग:',
    browseCategory: 'श्रेणी के अनुसार खोजें',
    connectingVerified: 'सत्यापित अवसरों के साथ सत्यापित सहायकों को जोड़ना।',
    viewAllCategories: 'सभी श्रेणियां देखें',
    urgentRequirements: 'तत्काल आवश्यकताएं',
    immediateOpportunities: 'दिल्ली-एनसीआर में तुरंत जुड़ने के अवसर।',
    hiringForShop: 'अपनी दुकान के लिए कर्मचारी चाहिए?',
    postJobToday: 'आज ही नौकरी पोस्ट करें और 24 घंटे के भीतर अपने स्थानीय क्षेत्र में सबसे विश्वसनीय सहायक पाएं।',
    getStartedFree: 'मुफ्त में शुरू करें',
    whyWorkersChoose: 'कर्मचारी रोज़गार को क्यों चुनते हैं',
    verifiedEmployers: 'सत्यापित नियोक्ता',
    verifiedEmployersDesc: 'सुरक्षा और भुगतान विश्वसनीयता सुनिश्चित करने के लिए प्रत्येक नियोक्ता को मैन्युअल रूप से सत्यापित किया जाता है।',
    hyperLocalJobs: 'हाइपर-लोकल नौकरियां',
    hyperLocalJobsDesc: 'यात्रा के समय और खर्चों को बचाने के लिए अपने घर के 5 किमी के भीतर काम खोजें।',
    directPayment: 'सीधा भुगतान',
    directPaymentDesc: 'कोई बिचौलिया नहीं। सीधे बातचीत करें और हर बार समय पर भुगतान पाएं।',
    footerTagline: 'स्थानीय नौकरियां, विश्वसनीय लोग।',
    aboutUs: 'हमारे बारे में',
    contactSupport: 'सहायता से संपर्क करें',
    privacyPolicy: 'गोपनीयता नीति',
    regionalSelection: 'क्षेत्रीय चयन',
    englishHindi: 'English / हिंदी',
    postAJob: 'काम पोस्ट करें',
    availableJobsIn: 'उपलब्ध नौकरियां - ',
    showingVerified: 'सत्यापित स्थानीय नौकरियां दिखाई जा रही हैं',
    cityFilter: 'शहर',
    categoryFilter: 'श्रेणी',
    salaryFilter: 'वेतन सीमा',
    moreFilters: 'अधिक फ़िल्टर',
    applyNow: 'आवेदन करें',
    applied: 'आवेदन किया ✔',
    postedAgo: 'पोस्ट किया गया ',
    hoursAgo: ' घंटे पहले',
    dayAgo: ' दिन पहले',
    daysAgo: ' दिन पहले',
    justNow: 'अभी-अभी',
    backToSearch: 'वापस खोज पर जाएं',
    jobDescription: 'काम का विवरण',
    responsibilities: 'जिम्मेदारियां',
    requirements: 'आवश्यकताएं',
    location: 'स्थान',
    employer: 'नियोक्ता',
    shiftTime: 'शिफ्ट का समय',
    workDays: 'काम के दिन',
    openings: 'रिक्तियां',
    vacancies: 'पद',
    contactWhatsapp: 'व्हाट्सएप पर संपर्क करें',
    saveForLater: 'बाद के लिए सहेजें',
    saved: 'सहेजा गया ✔',
    similarIn: 'समान नौकरियां - ',
    findRightHands: 'सही मददगार खोजें',
    postReqLessMinute: 'एक मिनट से भी कम समय में अपनी आवश्यकता पोस्ट करें।',
    jobTitle: 'काम का नाम (शीर्षक)',
    jobTitlePlaceholder: 'जैसे- रसोइया, ड्राइवर या हाउसकीपर',
    selectCategory: 'एक श्रेणी चुनें',
    locationCityArea: 'स्थान (शहर/क्षेत्र)',
    locationPlaceholder: 'जैसे- साकेत, दक्षिण दिल्ली',
    monthlyPay: 'मासिक वेतन (₹)',
    monthlyPayPlaceholder: 'जैसे- 15000',
    whatsappNumber: 'व्हाट्सएप नंबर',
    whatsappPlaceholder: '10 अंकों का नंबर',
    whatsappNote: 'उम्मीदवार व्हाट्सएप पर आपसे सीधे संपर्क करेंगे',
    verifiedWorkers: 'सत्यापित कर्मचारी',
    fastResponse: 'त्वरित जवाब',
    localCommunity: 'स्थानीय समुदाय',
    submitPostJob: 'नौकरी पोस्ट करें',
    delhiNcr: 'दिल्ली - एनसीआर'
  }
};
