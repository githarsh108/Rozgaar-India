/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TopNavBar from './components/TopNavBar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ListingsView from './components/ListingsView';
import JobDetailView from './components/JobDetailView';
import PostJobView from './components/PostJobView';
import NotificationToast from './components/NotificationToast';

import { 
  getStoredJobs, 
  getBookmarks, 
  toggleBookmark, 
  getApplications, 
  applyToJob, 
  initDB 
} from './data';
import { CategoryType, Job, Language, ViewType } from './types';

export default function App() {
  // Initialize Database on load
  useEffect(() => {
    initDB();
  }, []);

  // Main State
  const [jobs, setJobs] = useState<Job[]>(() => getStoredJobs());
  const [currentView, setView] = useState<ViewType>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('rozgaar-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Handle dark mode changes dynamically
  useEffect(() => {
    localStorage.setItem('rozgaar-theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Filter state synchronized globally so search/category clicks from home correctly prefill lists
  const [selectedCity, setSelectedCity] = useState<'Delhi' | 'Mumbai' | 'Bangalore' | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Bookmarks & Applications Tracking
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => getBookmarks());
  const [appliedIds, setAppliedIds] = useState<string[]>(() => getApplications());

  // Toast State
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
    visible: boolean;
  }>({
    message: '',
    type: 'info',
    visible: false,
  });

  const triggerToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, visible: true });
  };

  const handleToggleBookmark = (id: string) => {
    toggleBookmark(id);
    setBookmarkedIds(getBookmarks());
  };

  const handleApplyJob = (id: string) => {
    applyToJob(id);
    setAppliedIds(getApplications());
  };

  const reloadJobs = () => {
    setJobs(getStoredJobs());
  };

  // Scroll to top on screen transitions to ensure excellent UX
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedJob]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-charcoal flex flex-col font-sans transition-colors duration-300">
      
      {/* Universal Top Navigation Header */}
      <TopNavBar
        currentView={currentView}
        setView={setView}
        language={language}
        setLanguage={setLanguage}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main View Shell with Smooth Motion transitions */}
      <div className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              <HomeView
                language={language}
                jobs={jobs}
                setView={setView}
                setSelectedJob={setSelectedJob}
                setSelectedCity={setSelectedCity}
                setSelectedCategory={setSelectedCategory}
                setSearchQuery={setSearchQuery}
                bookmarkedIds={bookmarkedIds}
                toggleBookmarkStatus={handleToggleBookmark}
              />
            </motion.div>
          )}

          {currentView === 'listings' && (
            <motion.div
              key="listings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              <ListingsView
                language={language}
                jobs={jobs}
                setView={setView}
                setSelectedJob={setSelectedJob}
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                bookmarkedIds={bookmarkedIds}
                toggleBookmarkStatus={handleToggleBookmark}
                appliedIds={appliedIds}
                applyJobStatus={handleApplyJob}
                triggerToast={triggerToast}
              />
            </motion.div>
          )}

          {currentView === 'detail' && selectedJob && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              <JobDetailView
                language={language}
                job={selectedJob}
                allJobs={jobs}
                setView={setView}
                setSelectedJob={setSelectedJob}
                bookmarkedIds={bookmarkedIds}
                toggleBookmarkStatus={handleToggleBookmark}
                appliedIds={appliedIds}
                applyJobStatus={handleApplyJob}
                triggerToast={triggerToast}
              />
            </motion.div>
          )}

          {currentView === 'post-job' && (
            <motion.div
              key="post-job"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              <PostJobView
                language={language}
                setView={setView}
                setSelectedCity={setSelectedCity}
                setSelectedCategory={setSelectedCategory}
                triggerToast={triggerToast}
                onJobAdded={reloadJobs}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Universal Footer */}
      <Footer 
        language={language} 
        setLanguage={setLanguage}
        setView={setView} 
        setSelectedCity={setSelectedCity}
        setSelectedCategory={setSelectedCategory}
        setSearchQuery={setSearchQuery}
        triggerToast={triggerToast} 
      />

      {/* Notification Toast Alert */}
      <NotificationToast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </div>
  );
}
