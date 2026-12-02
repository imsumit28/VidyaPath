import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LearningProgressProvider } from './context/LearningProgressContext';
import { ThemeProvider } from './context/ThemeContext';
import { useLearningProgress } from './context/useLearningProgress';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WelcomeModal } from './components/common/WelcomeModal';
import { LoginPage } from './pages/LoginPage';
import { GlobalStudyChatbot } from './components/learning/GlobalStudyChatbot';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ClassSelectionPage = lazy(() =>
  import('./pages/ClassSelectionPage').then((m) => ({ default: m.ClassSelectionPage })),
);
const SubjectDetailPage = lazy(() =>
  import('./pages/SubjectDetailPage').then((m) => ({ default: m.SubjectDetailPage })),
);
const TopicLearningPage = lazy(() =>
  import('./pages/TopicLearningPage').then((m) => ({ default: m.TopicLearningPage })),
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const ExamPapersPage = lazy(() =>
  import('./pages/ExamPapersPage').then((m) => ({ default: m.ExamPapersPage })),
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

const PageLoadingFallback: React.FC = () => (
  <div className="max-w-6xl mx-auto px-4 py-16 flex items-center justify-center">
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300">
      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
      <span>Loading page...</span>
    </div>
  </div>
);

// Blocks that fade/slide into view as the user scrolls.
const REVEAL_SELECTOR = 'main section, main article, main .rounded-2xl, main form, footer > div';

const ScrollReveal: React.FC = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -8% 0px' },
    );

    const bind = () => {
      let batchIndex = 0;
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (el.dataset.reveal === 'done') return;
        el.dataset.reveal = 'done';
        // Gentle stagger so grids reveal in sequence rather than all at once.
        el.style.setProperty('--reveal-delay', `${(batchIndex++ % 4) * 55}ms`);
        el.classList.add('reveal-init');
        observer.observe(el);
      });
    };

    bind();

    // Lazily-loaded routes and dynamic content mount after this effect runs,
    // so watch for new nodes and reveal them too. Mutation callbacks run before
    // paint, so newly added blocks never flash in already visible.
    const mutationObserver = new MutationObserver(bind);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
};

const AppContent: React.FC = () => {
  const { isLoggedIn, authLoading, selectedClass } = useLearningProgress();

  if (authLoading) return <PageLoadingFallback />;

  // If not logged in, only the login page is visible
  if (!isLoggedIn) {
    return <LoginPage />;
  }

  // After logging in, the full content and navigation are unlocked
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-neutral-100 font-sans antialiased">
      <ScrollReveal />
      <Navbar />
      <WelcomeModal />
      <main className="flex-1">
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Navigate to={`/class/${selectedClass}`} replace />} />
            <Route path="/classes" element={<ClassSelectionPage />} />
            <Route path="/class/:classId" element={<ClassSelectionPage />} />
            <Route path="/class/:classId/:subjectId" element={<SubjectDetailPage />} />
            <Route
              path="/learn/:classId/:subjectId/:chapterId/:topicId"
              element={<TopicLearningPage />}
            />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/exam-papers" element={<ExamPapersPage />} />
            <Route path="/exam-papers/:classId" element={<ExamPapersPage />} />
            <Route path="/quiz/paper/:paperId" element={<QuizPage />} />
            <Route path="/quiz/predictable/:classId/:subjectId" element={<QuizPage />} />
            <Route path="/quiz/:classId/:subjectId/:chapterId" element={<QuizPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <GlobalStudyChatbot />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LearningProgressProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </LearningProgressProvider>
    </ThemeProvider>
  );
};

export default App;
