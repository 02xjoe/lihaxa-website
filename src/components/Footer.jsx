import { Link } from 'react-router-dom';
import { trackNavClick } from '../utils/analytics';

const WHATSAPP_URL =
  'https://wa.me/2348000000000?text=Hi%20ALLI%2C%20I%20need%20health%20guidance';

export default function Footer() {
  return (
    <footer style={{
      background:  '#0B0F1F',
      borderTop:   '1px solid rgba(255,255,255,0.06)',
      padding:     '3rem 1.5rem',
    }}>
      <div style={{
        maxWidth:      '1200px',
        margin:        '0 auto',
        display:       'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap:           '2.5rem',
      }}>

        {/* Brand */}
        <div>
          <Link
            to="/"
            style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '0.75rem' }}
            onClick={() => trackNavClick('footer-logo')}
          >
            <span className="font-display" style={{
              fontSize: '1.5rem', fontWeight: 700,
              color: '#fff', letterSpacing: '-0.03em',
            }}>Liha</span>
            <span className="font-display" style={{
              fontSize: '1.5rem', fontWeight: 700,
              color: '#0080FF', letterSpacing: '-0.03em',
            }}>xa</span>
          </Link>
          <p style={{
            fontSize:   '0.85rem',
            color:      '#475569',
            lineHeight: 1.7,
            maxWidth:   '220px',
          }}>
            Smarter, accessible healthcare — right inside WhatsApp.
          </p>
        </div>

        {/* Product */}
        <div>
          <p style={{
            fontSize:     '0.75rem',
            fontWeight:   700,
            color:        '#64748B',
            letterSpacing:'0.08em',
            textTransform:'uppercase',
            marginBottom: '1rem',
          }}>Product</p>
          {[
            { label: 'How It Works', href: '/#how-it-works' },
            { label: 'Why Lihaxa',   href: '/#why-lihaxa'   },
            { label: 'About',        href: '/#about'         },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => trackNavClick(`footer-${label}`)}
              style={{
                display:        'block',
                color:          '#94A3B8',
                fontSize:       '0.875rem',
                textDecoration: 'none',
                marginBottom:   '0.6rem',
                transition:     'color 0.15s',
              }}
              onMouseEnter={e => (e.target.style.color = '#fff')}
              onMouseLeave={e => (e.target.style.color = '#94A3B8')}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div>
          <p style={{
            fontSize:     '0.75rem',
            fontWeight:   700,
            color:        '#64748B',
            letterSpacing:'0.08em',
            textTransform:'uppercase',
            marginBottom: '1rem',
          }}>Contact</p>
          <a
            href="mailto:enquiries@lihaxa.com"
            style={{
              display:        'block',
              color:          '#94A3B8',
              fontSize:       '0.875rem',
              textDecoration: 'none',
              marginBottom:   '0.6rem',
              transition:     'color 0.15s',
            }}
            onMouseEnter={e => (e.target.style.color = '#fff')}
            onMouseLeave={e => (e.target.style.color = '#94A3B8')}
          >
            enquiries@lihaxa.com
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display:       'inline-flex',
              alignItems:    'center',
              gap:           '0.4rem',
              marginTop:     '0.5rem',
              padding:       '0.5rem 1rem',
              borderRadius:  '100px',
              background:    '#25D36622',
              color:         '#25D366',
              fontSize:      '0.82rem',
              fontWeight:    600,
              textDecoration:'none',
              transition:    'background 0.2s',
              border:        '1px solid #25D36633',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#25D36633')}
            onMouseLeave={e => (e.currentTarget.style.background = '#25D36622')}
            onClick={() => trackNavClick('footer-chat-alli')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with ALLI
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth:      '1200px',
        margin:        '2.5rem auto 0',
        paddingTop:    '1.5rem',
        borderTop:     '1px solid rgba(255,255,255,0.06)',
        display:       'flex',
        flexWrap:      'wrap',
        justifyContent:'space-between',
        alignItems:    'center',
        gap:           '0.75rem',
      }}>
        <p style={{ fontSize: '0.8rem', color: '#475569', margin: 0 }}>
          © {new Date().getFullYear()} Lihaxa. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link
            to="/privacy"
            onClick={() => trackNavClick('footer-privacy')}
            style={{ fontSize: '0.8rem', color: '#475569', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.target.style.color = '#94A3B8')}
            onMouseLeave={e => (e.target.style.color = '#475569')}
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            onClick={() => trackNavClick('footer-terms')}
            style={{ fontSize: '0.8rem', color: '#475569', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.target.style.color = '#94A3B8')}
            onMouseLeave={e => (e.target.style.color = '#475569')}
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}