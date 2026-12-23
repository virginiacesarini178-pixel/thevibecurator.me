import { useEffect } from "react";
import Lenis from "lenis";
import { Routes, Route, useLocation } from "react-router-dom";
import { isPublishedPath } from "@/lib/pageMeta";
import { usePageMeta } from "@/lib/usePageMeta";
import { setLenis, scrollToTop } from "@/lib/scroll";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import CaseStudyPage from "@/pages/CaseStudyPage";
import JournalPage from "@/pages/JournalPage";
import ArticlePage from "@/pages/ArticlePage";
import { PrivacyPolicy, CookiePolicy } from "@/pages/Policies";
import NotFound from "@/pages/NotFound";

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) scrollToTop();
  }, [pathname, hash]);
  return null;
};

function App() {
  const { pathname } = useLocation();
  usePageMeta(pathname);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.35, smoothWheel: true });
    setLenis(lenis);
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <div className="bg-ink min-h-screen" data-testid="app-root">
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollManager />
      <CustomCursor />
      <Navbar />
      {isPublishedPath(pathname) ? (
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/concepts/:slug" element={<CaseStudyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      ) : <NotFound />}
      <Footer />
    </div>
  );
}

export default App;
