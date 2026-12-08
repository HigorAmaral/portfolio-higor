import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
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
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getProjects, type ProjectItem } from './data/portfolio';

function AppShell() {
  const { lang } = useLanguage();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [toast, setToast] = useState<string | null>(null);

  const selectedSlug = searchParams.get('projeto');
  const selectedProject = useMemo(
    () => (selectedSlug ? getProjects(lang).find((p) => p.slug === selectedSlug) ?? null : null),
    [selectedSlug, lang]
  );

  const openCaseStudy = (project: ProjectItem) => {
    const next = new URLSearchParams(searchParams);
    next.set('projeto', project.slug);
    setSearchParams(next, { replace: false });
  };

  const closeCaseStudy = () => {
    if (!searchParams.has('projeto')) return;
    const next = new URLSearchParams(searchParams);
    next.delete('projeto');
    setSearchParams(next, { replace: true });
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />
      <main className="relative z-10 w-full px-4 pb-16 sm:px-8 lg:px-12">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage onOpenCaseStudy={openCaseStudy} />
                </PageTransition>
              }
            />
            <Route
              path="/projetos"
              element={
                <PageTransition>
                  <ProjectsPage onOpenCaseStudy={openCaseStudy} />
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
                  <GuestbookPage onNotify={notify} />
                </PageTransition>
              }
            />
            <Route
              path="/contato"
              element={
                <PageTransition>
                  <ContactPage onNotify={notify} />
                </PageTransition>
              }
            />
            <Route
              path="/admin"
              element={
                <PageTransition>
                  <AdminPage onNotify={notify} />
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition>
                  <NotFoundPage />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <CaseStudyModal project={selectedProject} onClose={closeCaseStudy} onNotify={notify} />
      <Toast message={toast} />
      <Analytics />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
