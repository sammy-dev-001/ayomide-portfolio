import { useState, useEffect, useRef, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Works from './components/Works';
import Stack from './components/Stack';
import Proof from './components/Proof';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import GuitarEasterEgg from './components/GuitarEasterEgg';
import Toast from './components/ui/Toast';
import { PERSONAL } from './data/portfolio';

function PortfolioApp() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [guitarOpen, setGuitarOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard
      .writeText(PERSONAL.email)
      .then(() => showToast('Email copied to clipboard'))
      .catch(() => showToast(`Copy failed: ${PERSONAL.email}`));
  }, [showToast]);

  const openProject = useCallback((project) => {
    setActiveProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K and layered Escape)
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
        return;
      }

      if (e.key === 'Escape') {
        if (cmdOpen) {
          setCmdOpen(false);
        } else if (guitarOpen) {
          setGuitarOpen(false);
        } else if (activeProject) {
          closeProject();
        } else if (mobileNavOpen) {
          setMobileNavOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [cmdOpen, guitarOpen, activeProject, mobileNavOpen, closeProject]);

  // Single centralized scroll-lock source across all overlays and drawers
  useEffect(() => {
    const hasOverlay = cmdOpen || guitarOpen || Boolean(activeProject) || mobileNavOpen;
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cmdOpen, guitarOpen, activeProject, mobileNavOpen]);

  // Clean up pending toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <>
      <div className="relative min-h-screen bg-canvas text-ink transition-colors duration-300">
        <TopBar
          onCmdOpen={() => setCmdOpen(true)}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />
        <main id="main-content">
          <Hero
            onCopyEmail={copyEmail}
            onCmdOpen={() => setCmdOpen(true)}
          />
          <Works onProjectOpen={openProject} />
          <Stack />
          <Proof onGuitarOpen={() => setGuitarOpen(true)} />
          <Contact onCopyEmail={copyEmail} showToast={showToast} />
        </main>
        <Footer onCopyEmail={copyEmail} />
      </div>

      {/* Overlays */}
      <CaseStudyDrawer
        project={activeProject}
        onClose={closeProject}
        onGuitarOpen={() => {
          closeProject();
          setGuitarOpen(true);
        }}
      />
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCopyEmail={copyEmail}
        onGuitarOpen={() => {
          setCmdOpen(false);
          setGuitarOpen(true);
        }}
        onProjectOpen={(p) => {
          setCmdOpen(false);
          openProject(p);
        }}
      />
      <GuitarEasterEgg
        isOpen={guitarOpen}
        onClose={() => setGuitarOpen(false)}
      />
      {toast && <Toast message={toast} />}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
