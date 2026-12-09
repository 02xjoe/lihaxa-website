import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import { trackEvent } from './utils/analytics';

function PageTracker() {
  const location = useLocation();
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      trackEvent('page_view', {
        page_path: location.pathname,
        page_title: document.title,
        page_location: window.location.href,
      });
    });
    window.scrollTo({ top: 0, behavior: 'instant' });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.pathname]);
  return null;
}

function ChatRedirect() {
  useEffect(() => {
    window.location.replace(
      'https://wa.me/447587428085?text=Hi%20Ally%2C%20I%20need%20health%20guidance'
    );
  }, []);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <PageTracker />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/terms"   element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/chat"    element={<ChatRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
