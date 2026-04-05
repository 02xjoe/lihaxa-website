import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { trackCTAClick, trackNavClick } from '../utils/analytics';

const WHATSAPP_URL =
  'https://wa.me/2348000000000?text=Hi%20ALLI%2C%20I%20need%20health%20guidance';

const navLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Why Lihaxa',   href: '/#why-lihaxa'   },
  { label: 'About',        href: '/#about'         },
];

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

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
            <div style={{
              width: '34px', height: '34px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #0080FF 0%, #28BD66 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{
                fontFamily: '"Fraunces", Georgia, serif',
                fontSize: '1.1rem', fontWeight: 800,
                color: '#fff', lineHeight: 1,
              }}>L</span>
            </div>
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
                href={href}
                onClick={() => trackNavClick(label)}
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
              onClick={() => trackCTAClick('Navbar — Chat with ALLI')}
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
              Chat with ALLI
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
              onClick={() => trackCTAClick('Mobile Nav — Chat with ALLI')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.75rem 1.4rem', borderRadius: '100px',
                background: '#25D366', color: '#fff',
                fontWeight: 700, fontSize: '0.9rem',
                textDecoration: 'none', alignSelf: 'flex-start',
                boxShadow: '0 2px 12px rgba(37,211,102,0.3)',
              }}
            >
              <WaIcon />
              Chat with ALLI
            </a>
          </div>
        )}
      </header>
    </>
  );
}