import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  ArrowRight,
  Sparkles,
  Check,
  Play,
  BookOpen,
  Sun,
  Moon,
} from 'lucide-react';
import { useLearningProgress } from '../context/useLearningProgress';
import { useTheme } from '../context/themeState';
import { CLASSES_LIST } from '../data/curriculumData';
import type { ClassId } from '../types';
import { VidyaPathLogo } from '../components/common/VidyaPathLogo';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    loginStudent,
    loadSupervisorDemoProfile,
    isLoggedIn,
    studentName: currentName,
    selectedClass: currentClass,
  } = useLearningProgress();
  const { theme, toggleTheme } = useTheme();

  const [name, setName] = useState(isLoggedIn && currentName ? currentName : '');
  const [chosenClass, setChosenClass] = useState<ClassId>(currentClass || '10');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentChosenClassInfo =
    CLASSES_LIST.find((c) => c.id === chosenClass) || CLASSES_LIST[2];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!username.trim() || !password || (isCreatingAccount && !name.trim())) {
      setError(isCreatingAccount ? 'Enter your name, username and password.' : 'Enter your username and password.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await loginStudent(name.trim(), chosenClass, { username: username.trim(), password, createAccount: isCreatingAccount });
      navigate('/dashboard');
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : '';
      setError(!isCreatingAccount && /incorrect/i.test(message)
        ? 'Incorrect username or password. Check your details and try again.'
        : message || (isCreatingAccount ? 'Could not create your account. Please try again.' : 'Sign in failed. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSupervisorDemo = () => {
    loadSupervisorDemoProfile();
    navigate('/class/10');
  };

  return (
    <div className="min-h-dvh lg:h-dvh w-full lg:overflow-hidden bg-transparent grid grid-cols-1 lg:grid-cols-12">
      {/* =========================================================================
          LEFT SIDE: MODERN PRODUCT SHOWCASE (DESKTOP SPLIT VIEW)
          ========================================================================= */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 h-full bg-neutral-950/45 backdrop-blur-2xl border-r border-white/10 text-white p-6 sm:p-8 lg:p-10 flex-col justify-between overflow-hidden relative">
        {/* Top: Brand Header */}
        <div className="flex items-center justify-between relative z-10 shrink-0">
          <VidyaPathLogo size="md" variant="light" />
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-medium text-[11px] tracking-wide">Classes 8-12</span>
          </div>
        </div>

        {/* Middle: Clear Value Pitch & Compact Sleek Roadmap Card */}
        <div className="space-y-4 my-auto py-2 relative z-10">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Master every chapter, <span className="text-neutral-400">one step at a time.</span>
            </h1>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
              A distraction-free learning roadmap for school students. Curated concept lessons, formula notes, and chapter tests in sequential order.
            </p>
          </div>

          {/* Interactive Preview Card: Liquid Glass Roadmap Card */}
          <div className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/12 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_50px_rgba(0,0,0,0.45)] space-y-3 max-w-md">
            <div className="flex items-center justify-between pb-2.5 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white text-black flex items-center justify-center font-bold text-xs">
                  10
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">
                    Class 10 • Mathematics
                  </span>
                  <span className="text-[10px] text-neutral-400">Chapter 1: Real Numbers</span>
                </div>
              </div>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-200 border border-neutral-700 uppercase tracking-wider">
                Roadmap
              </span>
            </div>

            {/* Step Milestone Items */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span className="font-medium text-neutral-200 text-[11px]">1. Fundamental Theorem of Arithmetic</span>
                </div>
                <span className="text-[9px] text-neutral-400 font-mono">Completed</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-neutral-800 border border-neutral-700 text-xs font-semibold text-white">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-xs">
                    <Play className="w-2 h-2 fill-current ml-0.5" />
                  </div>
                  <span className="text-[11px]">2. Revisiting Irrational Numbers</span>
                </div>
                <span className="text-[9px] text-black font-bold bg-white px-1.5 py-0.5 rounded">
                  Current
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-neutral-950/60 border border-neutral-800/60 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border border-neutral-700 text-neutral-400 flex items-center justify-center shrink-0">
                    <BookOpen className="w-2 h-2 text-neutral-400" />
                  </div>
                  <span className="text-[11px]">3. Chapter Self-Check & MCQs</span>
                </div>
                <span className="text-[9px] text-neutral-500">Up next</span>
              </div>
            </div>
          </div>

          {/* 3 Value Highlights */}
          <div className="grid grid-cols-3 gap-2 max-w-md">
            <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-center">
              <span className="block text-xs font-bold text-white">100% Free</span>
              <span className="text-[10px] text-neutral-400">No paywalls</span>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-center">
              <span className="block text-xs font-bold text-white">Zero Feeds</span>
              <span className="text-[10px] text-neutral-400">No distractions</span>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-center">
              <span className="block text-xs font-bold text-white">NCERT Order</span>
              <span className="text-[10px] text-neutral-400">Board aligned</span>
            </div>
          </div>
        </div>

        {/* Bottom: Standards & Privacy Notice */}
        <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500 font-medium relative z-10 shrink-0">
          <span>CBSE & State Board Curricula</span>
          <span>Open School Initiative</span>
        </div>
      </div>

      {/* =========================================================================
          RIGHT SIDE: STUDENT SIGN IN FORM (FULL HEIGHT ON DESKTOP, SCROLLABLE ON MOBILE)
          ========================================================================= */}
      <div className="lg:col-span-7 xl:col-span-7 min-h-dvh lg:min-h-0 lg:h-full flex flex-col justify-center items-center px-5 py-8 sm:p-12 lg:p-16 bg-neutral-900/40 backdrop-blur-xl overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
          {/* Brand Logo & Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <VidyaPathLogo size="md" variant="dark" hideTaglineOnMobile />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="p-2 rounded-xl bg-neutral-950/60 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
                  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  title={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-500" />}
                </button>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30">
                  Student Portal
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {isCreatingAccount ? 'Create your VidyaPath account' : 'Welcome back'}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400">
                {isCreatingAccount ? 'Create an account to keep your study progress across devices.' : 'Sign in to continue where you left off.'}
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-1">
              {[false, true].map((creating) => (
                <button key={String(creating)} type="button" disabled={isSubmitting} onClick={() => { setIsCreatingAccount(creating); setError(''); }} className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${isCreatingAccount === creating ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white'}`}>
                  {creating ? 'Create account' : 'Sign in'}
                </button>
              ))}
            </div>
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold animate-fade-in">
                {error}
              </div>
            )}

            {/* Student display name */}
            {isCreatingAccount && <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="block text-xs font-bold uppercase tracking-wider text-neutral-200"
              >
                Your Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full pl-10 pr-4 py-3 bg-neutral-800/40 border border-neutral-800 rounded-xl text-sm font-semibold text-white placeholder:text-neutral-500 placeholder:font-normal focus:bg-neutral-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
              </div>
            </div>}

            <div className="space-y-1.5">
              <label htmlFor="student-username" className="block text-xs font-bold uppercase tracking-wider text-neutral-200">Username</label>
              <input id="student-username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} minLength={3} maxLength={30} required className="w-full px-4 py-3 bg-neutral-800/40 border border-neutral-800 rounded-xl text-sm font-semibold text-white focus:bg-neutral-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600" placeholder="Choose a username" />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="student-password" className="block text-xs font-bold uppercase tracking-wider text-neutral-200">Password</label>
              <input id="student-password" type="password" autoComplete={isCreatingAccount ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isCreatingAccount ? 10 : 1} maxLength={128} required className="w-full px-4 py-3 bg-neutral-800/40 border border-neutral-800 rounded-xl text-sm font-semibold text-white focus:bg-neutral-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600" placeholder={isCreatingAccount ? 'At least 10 characters' : 'Your password'} />
            </div>

            {/* 2. Compact 5-Button Class Selector */}
            {isCreatingAccount && <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-200">
                  Select Your Class
                </label>
                <span className="text-[11px] font-semibold text-blue-400">
                  Filtered to Class {chosenClass}
                </span>
              </div>

              {/* 5-Button Grid */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {CLASSES_LIST.map((cls) => {
                  const isSelected = chosenClass === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setChosenClass(cls.id)}
                      className={`py-3 px-1 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-center ${
                        isSelected
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm ring-2 ring-blue-500/30'
                          : 'bg-neutral-800/40 hover:bg-neutral-800 border-neutral-800 text-neutral-200 hover:border-neutral-700'
                      }`}
                    >
                      <span className="text-base sm:text-lg font-extrabold leading-none">
                        {cls.id}
                      </span>
                      <span
                        className={`text-[10px] mt-1 font-semibold uppercase tracking-wider ${
                          isSelected ? 'text-blue-100' : 'text-neutral-400'
                        }`}
                      >
                        Class
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Class Dynamic Summary Pill */}
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-white">
                    {currentChosenClassInfo.name}
                  </span>
                  <span className="text-neutral-500">•</span>
                  <span className="font-semibold text-blue-400">
                    {currentChosenClassInfo.badge}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-blue-400 bg-neutral-900 px-2.5 py-0.5 rounded-lg border border-blue-500/30">
                  {currentChosenClassInfo.subjectsCount} Subjects
                </span>
              </div>
            </div>}

            {/* 3. Primary CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md hover:shadow-lg shadow-blue-600/25 active:scale-98 cursor-pointer mt-2"
            >
              <span>{isSubmitting ? (isCreatingAccount ? 'Creating account…' : 'Signing in…') : isCreatingAccount ? `Create Class ${chosenClass} Account` : 'Sign In to VidyaPath'}</span>
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
            <div className="relative flex items-center py-1" aria-hidden="true">
              <div className="flex-1 border-t border-neutral-800" />
              <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">or</span>
              <div className="flex-1 border-t border-neutral-800" />
            </div>
            <button
              type="button"
              onClick={() => setError('')}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 bg-neutral-800/40 hover:bg-neutral-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-colors border border-neutral-800 disabled:opacity-60"
            >
              <svg aria-hidden="true" viewBox="0 0 48 48" className="w-5 h-5">
                <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
                <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
                <path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z" />
                <path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.9-5.9A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z" />
              </svg>
              Continue with Google
            </button>
          </form>

          {/* 4. Supervisor Quick Demo Shortcut */}
          <div className="pt-2 border-t border-neutral-800 text-center">
            <button
              type="button"
              onClick={handleSupervisorDemo}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-blue-400 bg-neutral-800/40 hover:bg-blue-500/10 border border-neutral-800 px-3.5 py-2 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span>Quick Sign-In: Aarav Sharma (Class 10)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
