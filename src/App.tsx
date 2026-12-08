import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { TransitionProvider } from './context/TransitionContext';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { JourneyPage } from './pages/JourneyPage';
import { GuestbookPage } from './pages/GuestbookPage';
import { ContactPage } from './pages/ContactPage';
import type { ProjectItem } from './data/portfolio';

function AnimatedRoutes({
  onOpenCaseStudy,
  onNotify,
}: {
  onOpenCaseStudy: (p: ProjectItem) => void;
  onNotify: (msg: string) => void;
}) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage onOpenCaseStudy={onOpenCaseStudy} />
            </PageTransition>
          }
        />
        <Route
          path="/projetos"
          element={
            <PageTransition>
              <ProjectsPage onOpenCaseStudy={onOpenCaseStudy} />
            </PageTransition>
          }
        />
        <Route
          path="/sobre"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/trajetoria"
          element={
            <PageTransition>
              <JourneyPage />
            </PageTransition>
          }
        />
        <Route
          path="/recados"
          element={
            <PageTransition>
              <GuestbookPage onNotify={onNotify} />
            </PageTransition>
          }
        />
        <Route
          path="/contato"
          element={
            <PageTransition>
              <ContactPage onNotify={onNotify} />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <HomePage onOpenCaseStudy={onOpenCaseStudy} />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  return (
    <ThemeProvider>
      <TransitionProvider>
        <BrowserRouter>
          <div className="relative min-h-screen">
            <AmbientBackground />
            <Navbar />
            <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-6">
              <AnimatedRoutes onOpenCaseStudy={setSelectedProject} onNotify={notify} />
            </main>
            <Footer />
            <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
            <Toast message={toast} />
          </div>
        </BrowserRouter>
      </TransitionProvider>
    </ThemeProvider>
  );
}

export default App;
