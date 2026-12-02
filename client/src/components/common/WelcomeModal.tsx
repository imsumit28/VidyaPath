import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  FileText,
  Flame,
  X,
} from 'lucide-react';
import { useLearningProgress } from '../../context/useLearningProgress';
import { CURRICULUM_DATA } from '../../data/curriculumData';
import { VidyaPathLogo } from './VidyaPathLogo';

export const WelcomeModal: React.FC = () => {
  const {
    showWelcomeModal,
    dismissWelcomeModal,
    studentName,
    selectedClass,
    effectiveStreak,
  } = useLearningProgress();
  const navigate = useNavigate();

  useEffect(() => {
    if (!showWelcomeModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissWelcomeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showWelcomeModal, dismissWelcomeModal]);

  if (!showWelcomeModal) return null;

  const firstName = studentName.trim().split(/\s+/)[0] || 'there';
  const subjectCount = (CURRICULUM_DATA[selectedClass] || []).length;

  const handleGo = (path: string) => {
    dismissWelcomeModal();
    navigate(path);
  };

  const quickLinks = [
    {
      title: `Class ${selectedClass} subjects`,
      detail: `${subjectCount} subjects with NCERT notes and reference books`,
      href: `/class/${selectedClass}`,
      icon: BookOpen,
    },
    {
      title: 'Board PYQs & mock tests',
      detail: 'Timed papers that flag the topics you miss',
      href: `/exam-papers/${selectedClass}`,
      icon: FileText,
    },
    {
      title: '7-day study planner',
      detail: 'Daily schedule built around your weak subjects',
      href: '/dashboard',
      icon: Calendar,
    },
  ];

  const streakText =
    effectiveStreak.currentStreak > 0
      ? `${effectiveStreak.currentStreak}-day study streak`
      : '0-day streak · finish a lesson today';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={dismissWelcomeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to VidyaPath"
    >
      <div
        className="w-full max-w-[520px] rounded-2xl border border-white/14 bg-neutral-950/82 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 space-y-5">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3">
            <VidyaPathLogo size="sm" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-neutral-400">
                Class {selectedClass}
              </span>
              <button
                type="button"
                onClick={dismissWelcomeModal}
                className="w-7 h-7 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.07] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close welcome dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Direct editorial heading */}
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              Welcome, {firstName}.
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Your Class {selectedClass} syllabus, practice papers, and daily planner are set up. Pick where to start.
            </p>
          </div>

          {/* Unified minimal navigation list */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] divide-y divide-white/[0.07] overflow-hidden">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleGo(item.href)}
                  className="group w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-neutral-100 group-hover:text-white truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-neutral-400 truncate">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean single-line footer */}
        <div className="px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400 whitespace-nowrap">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{streakText}</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={dismissWelcomeModal}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              Dismiss
            </button>
            <button
              type="button"
              onClick={() => handleGo(`/class/${selectedClass}`)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Open Class {selectedClass}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
