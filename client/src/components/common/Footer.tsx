import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { VidyaPathLogo } from './VidyaPathLogo';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950/60 backdrop-blur-xl border-t border-white/10 mt-auto text-neutral-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 md:pb-10 space-y-8">
        {/* Top: Brand & Main Navigation Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
          <div className="space-y-1">
            <VidyaPathLogo size="md" variant="dark" />
            <p className="text-xs text-neutral-400 font-normal">
              Sequential, distraction-free learning roadmaps for school students.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <Link
              to="/classes"
              className="px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 transition-colors"
            >
              Classes 8–12
            </Link>
            <Link
              to="/class/10"
              className="px-3 py-1.5 rounded-full bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors"
            >
              Class 10 Benchmark
            </Link>
            <Link
              to="/dashboard"
              className="px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 transition-colors"
            >
              My Learning
            </Link>
            <Link
              to="/about"
              className="px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 transition-colors"
            >
              About VidyaPath
            </Link>
            <Link
              to="/about#feedback"
              className="px-3 py-1.5 rounded-full bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Feedback</span>
            </Link>
          </div>
        </div>

        {/* Middle: 3 Minimal Apple-style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* 1. Fast Syllabus Jumper */}
          <div className="p-4 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 space-y-2">
            <span className="font-semibold text-white block text-[11px] uppercase tracking-wider text-sky-400">
              Grade Curricula
            </span>
            <div className="flex flex-wrap gap-1.5 font-medium">
              {[8, 9, 10, 11, 12].map((num) => (
                <Link
                  key={num}
                  to={`/class/${num}`}
                  className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-blue-400 hover:border-blue-500/40 transition-all text-xs"
                >
                  Class {num}
                </Link>
              ))}
            </div>
            <p className="text-[11px] text-neutral-400 pt-1">
              Curated textbook chapter order with modular lessons.
            </p>
          </div>

          {/* 2. Educational Purpose */}
          <div className="p-4 rounded-2xl bg-neutral-800/40 border border-neutral-800 space-y-1.5">
            <div className="flex items-center gap-1.5 text-blue-300 font-semibold text-[11px] uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-blue-400" />
              <span>Open Learning</span>
            </div>
            <p className="text-neutral-300 leading-relaxed text-xs">
              Engineered to provide students with free, equal access to structured learning roadmaps without costly coaching subscriptions.
            </p>
          </div>

          {/* 3. Platform Privacy & Storage */}
          <div className="p-4 rounded-2xl bg-neutral-800/40 border border-neutral-800 space-y-1.5">
            <div className="flex items-center gap-1.5 text-neutral-100 font-semibold text-[11px] uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Privacy & Storage</span>
            </div>
            <p className="text-neutral-300 leading-relaxed text-xs">
              Runs client-side using browser LocalStorage. No tracking cookies, no personal ads, and zero paid API dependencies.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Subtle Info */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-3 border-t border-neutral-800">
          <div className="flex items-center gap-2">
            <span>© {CURRENT_YEAR} VidyaPath</span>
            <span>•</span>
            <span>Structured School Learning</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-neutral-400">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Educational Technology Initiative</span>
            </span>
            <Link to="/about" className="hover:text-neutral-300 transition-colors">
              Documentation
            </Link>
            <Link to="/about#feedback" className="hover:text-neutral-300 transition-colors">
              Evaluation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
