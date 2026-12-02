import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Compass,
  BookOpen,
  FileCheck2,
  LayoutDashboard,
  Info,
  Menu,
  X,
  GraduationCap,
  LogOut,
  Search,
  Flame,
  Sun,
  Moon,
} from 'lucide-react';

import { useLearningProgress } from '../../context/useLearningProgress';
import { useTheme } from '../../context/themeState';
import type { ClassId } from '../../types';
import { VidyaPathLogo } from './VidyaPathLogo';
import { ProfileMenu } from './ProfileMenu';
import { GlobalSearchModal } from './GlobalSearchModal';

export const Navbar: React.FC = () => {
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const mobileMenuOpen = drawerPath === location.pathname;

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setDrawerPath((prev) => {
      const currentlyOpen = prev === location.pathname;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      return shouldOpen ? location.pathname : null;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && mobileMenuOpen) {
        setDrawerPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const {
    selectedClass,
    setSelectedClass,
    studentName,
    isLoggedIn,
    logoutStudent,
    effectiveStreak,
  } = useLearningProgress();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { label: 'Home', mobileLabel: 'Home', path: '/', icon: Compass },
    {
      label: `Class ${selectedClass} Curriculum`,
      mobileLabel: 'Subjects',
      path: `/class/${selectedClass}`,
      icon: BookOpen,
    },
    { label: 'PYQs & Mock Papers', mobileLabel: 'PYQs', path: '/exam-papers', icon: FileCheck2 },
    { label: 'My Learning', mobileLabel: 'Planner', path: '/dashboard', icon: LayoutDashboard },
    { label: 'About', mobileLabel: 'About', path: '/about', icon: Info },
  ];

  const bottomTabs = navLinks.slice(0, 4);

  const classOptions: { id: ClassId; label: string }[] = [
    { id: '8', label: 'Class 8' },
    { id: '9', label: 'Class 9' },
    { id: '10', label: 'Class 10' },
    { id: '11', label: 'Class 11' },
    { id: '12', label: 'Class 12' },
  ];

  const isRouteActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <header className="site-header sticky top-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 shadow-xs">
        {/* Top Utility Strip (hidden on extra-small screens to keep phone viewport open) */}
        <div className="site-utility-bar hidden sm:flex bg-neutral-950 text-slate-300 px-4 py-1.5 text-xs font-medium items-center justify-between">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="utility-label bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase">
                Free Learning
              </span>
              <span className="text-slate-300">
                Structured Step-by-Step Curriculum for School Students (Classes 8–12)
              </span>
            </div>

            <div className="hidden md:flex items-center gap-3 text-[11px] text-neutral-500">
              <span>NCERT &amp; CBSE Aligned</span>
              <span>•</span>
              <span className="text-blue-300 font-medium">100% Free &amp; Open Access</span>
            </div>
          </div>
        </div>

        {/* Main Navbar Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="site-nav-row flex items-center justify-between gap-2 h-14 sm:h-[72px]">
            <Link to="/" className="flex items-center shrink-0 min-w-0">
              <VidyaPathLogo size="md" hideTaglineOnMobile />
            </Link>

            {/* Desktop Navigation Links (1024px+ so tablets never wrap) */}
            <nav className="site-nav-links hidden lg:flex items-center gap-1" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = isRouteActive(link.path);

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`site-nav-link inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                      isActive
                        ? 'bg-blue-500/10 text-blue-400 font-bold'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-800/70'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-neutral-500'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Unified Responsive Actions Toolbar */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-500" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 text-xs font-semibold transition-colors cursor-pointer"
                title="Search curriculum, books & PYQs (Ctrl+K)"
                aria-label="Open global search"
              >
                <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-blue-400" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden xl:inline text-[10px] px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400 border border-neutral-700 font-mono">
                  ⌘K
                </kbd>
              </button>

              {isLoggedIn && (
                <Link
                  to="/dashboard"
                  className={`inline-flex items-center gap-1 px-2 py-1.5 sm:px-2.5 sm:py-2 rounded-xl border text-xs font-bold transition-colors ${
                    effectiveStreak.isActiveToday
                      ? 'bg-orange-500/15 text-orange-300 border-orange-500/35'
                      : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-orange-500/35 hover:text-orange-300'
                  }`}
                  title={`Study Streak: ${effectiveStreak.currentStreak} day${effectiveStreak.currentStreak === 1 ? '' : 's'} (Best: ${effectiveStreak.longestStreak})`}
                >
                  <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>{effectiveStreak.currentStreak}d</span>
                </Link>
              )}

              {isLoggedIn ? (
                <ProfileMenu />
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-xs active:scale-95"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Student Sign In</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="site-mobile-toggle lg:hidden p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Overlay Drawer */}
        {mobileMenuOpen && (
          <div className="site-mobile-menu surface-float lg:hidden border-t border-neutral-800 bg-neutral-900 px-4 pt-3 pb-6 space-y-4 max-h-[calc(100dvh-3.75rem)] overflow-y-auto">
            {isLoggedIn ? (
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-neutral-800">
                <span className="text-xs font-medium text-neutral-400">Active Student</span>
                <span className="text-xs font-bold text-white truncate">
                  {studentName} · Class {selectedClass}
                </span>
              </div>
            ) : (
              <div className="pb-2.5 border-b border-neutral-800">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white text-xs font-bold py-2.5 rounded-xl"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Sign In / Select Class</span>
                </Link>
              </div>
            )}

            {/* Quick Class Switcher */}
            <div className="space-y-2 pb-2.5 border-b border-neutral-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-300">Active Class</span>
                <span className="text-blue-400 font-bold">Class {selectedClass}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {classOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedClass(opt.id)}
                    className={`text-xs py-2 rounded-lg font-bold transition-all cursor-pointer ${
                      selectedClass === opt.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700'
                    }`}
                  >
                    {opt.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Full Navigation Links */}
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = isRouteActive(link.path);

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive
                        ? 'bg-blue-500/10 text-blue-400 font-bold'
                        : 'text-neutral-200 hover:bg-neutral-800/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-neutral-500'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Theme + Sign Out Row */}
            <div className="pt-2 border-t border-neutral-800 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-neutral-800/60 hover:bg-neutral-800 text-xs font-semibold text-neutral-200 border border-neutral-700 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span>White Theme</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-blue-500" />
                    <span>Dark Theme</span>
                  </>
                )}
              </button>

              {isLoggedIn && (
                <button
                  type="button"
                  onClick={() => {
                    logoutStudent();
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-bold py-2.5 px-3 rounded-xl cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        )}

        <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      {/* Sticky Mobile Bottom Tab Bar (< 768px) for 1-thumb phone navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 border-t px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = isRouteActive(tab.path);

            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[10px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-500/15 text-blue-400'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : ''}`} />
                <span className="truncate max-w-full">{tab.mobileLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
