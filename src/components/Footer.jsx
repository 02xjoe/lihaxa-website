import { Link } from 'react-router-dom';
import { trackNavClick, trackCTAClick } from '../utils/analytics';


const WHATSAPP_URL =
  'https://wa.me/447587428085?text=Hi%20Ally%2C%20I%20need%20health%20guidance';

// ── Social icons ──────────────────────────────────────────
const socials = [
  {
    label: 'Twitter / X',
    href: 'https://twitter.com/mylihaxa',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/mylihaxa',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/lihaxa',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/lihaxahealth',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
];

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto 2rem;
        }
        .footer-bottom-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-grid > div { text-align: center; }
          .footer-brand-link { justify-content: center; }
          .footer-tagline { margin-left: auto; margin-right: auto; }
          .footer-socials { justify-content: center; }
          .footer-bottom-inner { flex-direction: column; align-items: center; text-align: center; }
          .footer-legal-links { justify-content: center; flex-wrap: wrap; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <footer style={{
        background:  '#0B0F1F',
        borderTop:   '1px solid rgba(255,255,255,0.06)',
        padding:     '3rem 1.5rem 1.5rem',
      }}>
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="footer-brand-link"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}
              onClick={() => trackNavClick('footer-logo')}
            >             
             <img src="./lihaxa-logo.png" alt="Lihaxa" style={{ height: '32px', width: 'auto' , borderRadius: '8px' }} />   
              <span style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '1.3rem', fontWeight: 700, color: '#0080FF', letterSpacing: '-0.03em' }}>
                Lihaxa
              </span>
            </Link>

            <p className="footer-tagline" style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.7, maxWidth: '220px', marginBottom: '1.25rem' }}>
              Smarter, accessible healthcare — right inside WhatsApp.
            </p>

            {/* Social icons */}
            <div className="footer-socials" style={{ display: 'flex', gap: '0.6rem' }}>
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onClick={() => trackNavClick(`footer-social-${label}`)}
                  style={{
                    width: '34px', height: '34px', borderRadius: '8px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#64748B', textDecoration: 'none',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#64748B'; }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>Product</p>
            {[
              { label: 'How It Works', href: '/#how-it-works' },
              { label: 'Why Lihaxa',   href: '/#why-lihaxa'   },
              { label: 'About',        href: '/#about'         },
            ].map(({ label, href }) => (
              <a key={label} href={href}
                onClick={() => trackNavClick(`footer-${label}`)}
                style={{ display: 'block', color: '#94A3B8', fontSize: '0.875rem', textDecoration: 'none', marginBottom: '0.6rem', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target.style.color = '#fff')}
                onMouseLeave={e => (e.target.style.color = '#94A3B8')}
              >{label}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>Contact</p>
            <a href="mailto:hello@lihaxa.com"
              style={{ display: 'block', color: '#94A3B8', fontSize: '0.875rem', textDecoration: 'none', marginBottom: '1rem', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.target.style.color = '#fff')}
              onMouseLeave={e => (e.target.style.color = '#94A3B8')}
            >
              hello@lihaxa.com
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCTAClick('Footer — Chat with Ally')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                padding: '0.55rem 1rem', borderRadius: '100px',
                background: '#25D36618', color: '#25D366',
                fontSize: '0.82rem', fontWeight: 600,
                textDecoration: 'none',
                border: '1px solid #25D36633',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#25D36628')}
              onMouseLeave={e => (e.currentTarget.style.background = '#25D36618')}
            >
              <WaIcon />
              Chat with Ally
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="footer-bottom-inner">
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', margin: 0 }}>
              © {new Date().getFullYear()} Lihaxa. All rights reserved.
            </p>
            <div className="footer-legal-links" style={{ display: 'flex', gap: '1.5rem' }}>
              <Link to="/privacy"
                onClick={() => trackNavClick('footer-privacy')}
                style={{ fontSize: '0.8rem', color: '#94A3B8', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target.style.color = '#94A3B8')}
                onMouseLeave={e => (e.target.style.color = '#94A3B8')}
              >Privacy Policy</Link>
              <Link to="/terms"
                onClick={() => trackNavClick('footer-terms')}
                style={{ fontSize: '0.8rem', color: '#94A3B8', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target.style.color = '#94A3B8')}
                onMouseLeave={e => (e.target.style.color = '#94A3B8')}
              >Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
