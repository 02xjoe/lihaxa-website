import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import { trackEvent } from './utils/analytics';
import { WHATSAPP_URL } from './constants';

function PageTracker() {
  const location = useLocation();
  useEffect(() => {
    trackEvent('page_view', {
      page_path: location.pathname,
      page_title: document.title,
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return null;
}

function ChatRedirect() {
  useEffect(() => {
    window.location.replace(WHATSAPP_URL);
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
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
