import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  BookOpen,
  LayoutDashboard,
  LogOut,
  Check,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { useLearningProgress } from '../../context/useLearningProgress';
import { CLASSES_LIST } from '../../data/curriculumData';
import type { ClassId } from '../../types';

export const ProfileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    studentName,
    selectedClass,
    setSelectedClass,
    isLoggedIn,
    logoutStudent,
    getClassProgress,
  } = useLearningProgress();

  const currentClassInfo =
    CLASSES_LIST.find((c) => c.id === selectedClass) || CLASSES_LIST[2];
  const classProgress = getClassProgress(selectedClass);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Generate initials from student name
  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return (name.slice(0, 2) || 'VP').toUpperCase();
  };

  const handleClassChange = (newClassId: ClassId) => {
    setSelectedClass(newClassId);
    setIsOpen(false);

    // If currently on a class or subject page, navigate to the newly selected class
    if (location.pathname.startsWith('/class')) {
      navigate(`/class/${newClassId}`);
    } else if (location.pathname.startsWith('/learn')) {
      navigate(`/class/${newClassId}`);
    }
  };

  const handleSignOut = () => {
    logoutStudent();
    setIsOpen(false);
    navigate('/login');
  };

  if (!isLoggedIn) {
    return (
      <button
        onClick={() => navigate('/login')}
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
      >
        <GraduationCap className="w-4 h-4" />
        <span>Student Sign In</span>
      </button>
    );
  }

  const firstName = studentName.split(' ')[0] || 'Student';

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-white/12 bg-white/[0.05] backdrop-blur-md hover:bg-blue-500/15 text-neutral-100 text-xs font-semibold shadow-2xs hover:border-blue-400/40 transition-all cursor-pointer group active:scale-98"
      >
        {/* Avatar with initials & active status dot */}
        <div className="relative">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-[11px] shadow-xs">
            {getInitials(studentName)}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-blue-600 ring-2 ring-neutral-900" />
        </div>

        {/* Student name & active class pill */}
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-bold text-white leading-tight max-w-[110px] truncate">
            {firstName}
          </span>
          <span className="text-[10px] font-semibold text-blue-400">
            Class {selectedClass}
          </span>
        </div>

        <ChevronDown
          className={`w-3.5 h-3.5 text-neutral-500 group-hover:text-blue-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-blue-400' : ''
          }`}
        />
      </button>

      {/* Profile Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl bg-neutral-950/75 backdrop-blur-2xl border border-white/15 surface-float z-50 overflow-hidden animate-fade-in divide-y divide-white/10">
          {/* 1. Header with Student Identity & Progress */}
          <div className="p-4 bg-white/[0.03]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                  {getInitials(studentName)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-white text-sm truncate" title={studentName}>
                    {studentName}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/20 text-blue-300">
                      Class {selectedClass}
                    </span>
                    <span className="text-[11px] text-neutral-400 truncate">
                      {currentClassInfo.badge}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enrolled Class Progress */}
            <div className="mt-3.5 pt-3 border-t border-neutral-800 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-neutral-300">
                <span className="font-medium">Class {selectedClass} Mastery</span>
                <span className="font-bold text-white">{classProgress.percentage}%</span>
              </div>
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(3, classProgress.percentage))}%` }}
                />
              </div>
            </div>
          </div>

          {/* 2. CHANGE CLASS SELECTOR */}
          <div className="p-3.5 space-y-2.5 bg-neutral-900">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                Change Enrolled Class
              </span>
              <span className="text-[10px] font-semibold text-blue-400">
                Switches all visible content
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {CLASSES_LIST.map((cls) => {
                const isSelected = cls.id === selectedClass;
                return (
                  <button
                    key={cls.id}
                    onClick={() => handleClassChange(cls.id)}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl text-center border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-500/10 border-blue-600 text-blue-200 font-bold shadow-2xs ring-1 ring-blue-500/30'
                        : 'border-neutral-800 bg-neutral-900 hover:bg-neutral-800/40 text-neutral-200 hover:border-neutral-700'
                    }`}
                    title={`${cls.name} (${cls.badge})`}
                  >
                    <span className="text-xs font-bold leading-none">{cls.id}</span>
                    <span className="text-[9px] text-neutral-500 mt-1 uppercase font-medium">
                      Class
                    </span>
                    {isSelected && (
                      <Check className="w-3 h-3 text-blue-400 mt-0.5 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Navigation Shortcuts */}
          <div className="p-2 space-y-0.5">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate(`/class/${selectedClass}`);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-200 hover:text-blue-400 hover:bg-blue-500/10 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-blue-400" />
                <span>Class {selectedClass} Curriculum Roadmaps</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/dashboard');
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-200 hover:text-blue-400 hover:bg-blue-500/10 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className="w-4 h-4 text-blue-400" />
                <span>My Learning Dashboard</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/login');
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-200 hover:text-blue-400 hover:bg-blue-500/10 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Switch Student / Re-Login</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
            </button>
          </div>

          {/* 4. Sign Out */}
          <div className="p-2 bg-neutral-800/40">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
