import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { trackCTAClick, trackNavClick } from '../utils/analytics';
import { WHATSAPP_URL } from '../constants';
import WaIcon from './WaIcon';

const navLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Why Lihaxa',   href: '/#why-lihaxa'   },
  { label: 'About',        href: '/#about'         },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <>
      <style>{`
        .nav-desktop { display: flex !important; }
        .nav-burger  { display: none !important; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-burger  { display: flex !important; }
        }
      `}</style>

      <header style={{
        position:       'fixed',
        top: 0, left: 0, right: 0,
        zIndex:         1000,
        background:     scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.0)',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow:      scrolled ? '0 1px 0 rgba(11,15,31,0.07)' : 'none',
        transition:     'background 0.3s, box-shadow 0.3s',
      }}>
        <div style={{
          maxWidth:       '1200px',
          margin:         '0 auto',
          padding:        '0 1.5rem',
          height:         '68px',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
        }}>

          {/* Logo */}
          <Link
            to="/"
            onClick={() => trackNavClick('logo')}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
           <img src="/lihaxa-logo.png" alt="Lihaxa" width={128} height={128} style={{ height: '32px', width: 'auto' }} />
            <span style={{
              fontFamily: '"Fraunces", Georgia, serif',
              fontSize: '1.45rem', fontWeight: 700,
              color: '#0080FF', letterSpacing: '-0.03em', lineHeight: 1,
            }}>Lihaxa</span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-desktop" style={{ alignItems: 'center', gap: '2rem' }}>
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}                onClick={() => trackNavClick(label)}
                style={{
                  color: '#475569', fontWeight: 500,
                  fontSize: '0.88rem', textDecoration: 'none',
                  transition: 'color 0.15s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.target.style.color = '#0080FF')}
                onMouseLeave={e => (e.target.style.color = '#475569')}
              >
                {label}
              </a>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCTAClick('Navbar — Chat with Ally')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                padding: '0.6rem 1.25rem', borderRadius: '100px',
                background: '#25D366', color: '#fff',
                fontWeight: 700, fontSize: '0.85rem',
                textDecoration: 'none', whiteSpace: 'nowrap',
                border: 'none', cursor: 'pointer',
                boxShadow: '0 2px 12px rgba(37,211,102,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s, background 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background  = '#1EBE5A';
                e.currentTarget.style.transform   = 'translateY(-1px)';
                e.currentTarget.style.boxShadow   = '0 6px 20px rgba(37,211,102,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background  = '#25D366';
                e.currentTarget.style.transform   = 'translateY(0)';
                e.currentTarget.style.boxShadow   = '0 2px 12px rgba(37,211,102,0.3)';
              }}
            >
              <WaIcon />
              Chat with Ally
            </a>
          </nav>

          {/* Mobile burger */}
          <button
            className="nav-burger"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
            style={{
              background: 'none', border: 'none',
              cursor: 'pointer', color: '#0B0F1F',
              padding: '0.25rem', alignItems: 'center',
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid #E2E8F3',
            padding: '1.5rem',
            display: 'flex', flexDirection: 'column', gap: '1.25rem',
            alignItems: 'center',
          }}>
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => trackNavClick(label)}
                style={{
                  color: '#0B0F1F', fontWeight: 600,
                  fontSize: '1rem', textDecoration: 'none',
                }}
              >
                {label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCTAClick('Mobile Nav — Chat with Ally')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.75rem 1.4rem', borderRadius: '100px',
                background: '#25D366', color: '#fff',
                fontWeight: 700, fontSize: '0.9rem',
                textDecoration: 'none', alignSelf: 'center',
                boxShadow: '0 2px 12px rgba(37,211,102,0.3)',
              }}
            >
              <WaIcon />
              Chat with Ally
            </a>
          </div>
        )}
      </header>
    </>
  );
}
