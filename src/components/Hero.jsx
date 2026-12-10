import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { trackCTAClick, observeSection } from '../utils/analytics';
import { WHATSAPP_URL } from '../constants';
import WaIcon from './WaIcon';

const CHAT_MESSAGES = [
  { from: 'user', text: 'I have a headache and slight fever.' },
  { from: 'Ally', text: 'How long have you had these symptoms?' },
  { from: 'user', text: 'About 2 days now.' },
  { from: 'Ally', text: "Based on what you've shared, I'd recommend a consult. Want me to connect you to a verified doctor? 💙" },
];

function ChatBubble({ msg, visible }) {
  const isUser = msg.from === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: '0.6rem' }}
    >
      {!isUser && (
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #0080FF, #28BD66)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginRight: '0.5rem', flexShrink: 0,
          fontSize: '0.65rem', color: '#fff', fontWeight: 700,
        }}>AI</div>
      )}
      <div style={{
        maxWidth: '78%', padding: '0.65rem 0.9rem',
        borderRadius: isUser ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
        background: isUser ? '#0080FF' : '#fff',
        color: isUser ? '#fff' : '#0B0F1F',
        fontSize: '0.82rem', lineHeight: 1.5, textAlign: 'left',
        boxShadow: isUser ? 'none' : '0 1px 6px rgba(0,0,0,0.08)',
      }}>{msg.text}</div>
    </motion.div>
  );
}

function ChatMockup() {
  const [visibleCount, setVisibleCount] = useState(0);
  useEffect(() => {
    const delays = [600, 1500, 2400, 3600];
    const timers = delays.map((delay, i) => setTimeout(() => setVisibleCount(i + 1), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div style={{
      background: '#F0F4F8', borderRadius: '24px', overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,128,255,0.18), 0 2px 8px rgba(0,0,0,0.06)',
      width: '100%', maxWidth: '340px',
      border: '1px solid rgba(255,255,255,0.8)',
    }}>
      <div style={{
        background: '#fff', padding: '0.75rem 1rem 0.6rem',
        borderBottom: '1px solid #E8EDF4',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #0080FF 0%, #28BD66 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 800, fontSize: '0.8rem',
          fontFamily: '"Fraunces", Georgia, serif', flexShrink: 0,
        }}>A</div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0B0F1F' }}>Ally by Lihaxa</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: '#28BD66', fontWeight: 600 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#28BD66', display: 'inline-block' }} />
            Online now
          </div>
        </div>
      </div>

      <div style={{ padding: '1rem', minHeight: '200px' }}>
        {CHAT_MESSAGES.map((msg, i) => (
          <ChatBubble key={i} msg={msg} visible={visibleCount > i} />
        ))}
        {visibleCount === CHAT_MESSAGES.length && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem' }}
          >
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: 'linear-gradient(135deg, #0080FF, #28BD66)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.65rem', color: '#fff', fontWeight: 700,
            }}>A</div>
            <div style={{
              background: '#fff', borderRadius: '14px 14px 14px 4px',
              padding: '0.5rem 0.75rem', display: 'flex', gap: '4px', alignItems: 'center',
              boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
            }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <motion.span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#94A3B8', display: 'inline-block' }}
                  animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d }} />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div style={{
        background: '#fff', borderTop: '1px solid #E8EDF4',
        padding: '0.7rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
      }}>
        <div style={{ flex: 1, background: '#F0F4F8', borderRadius: '100px', padding: '0.5rem 0.9rem', fontSize: '0.8rem', color: '#64748B', textAlign: 'left' }}>Message</div>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'hero'), []);

  return (
    <>
      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2rem, 5vw, 6rem);
          align-items: center;
        }
        .hero-chat-col { display: flex; justify-content: center; align-items: center; }
        .hero-text-col { text-align: left; }
        .hero-cta-row { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-chat-col { order: 2; }
          .hero-text-col { order: 1; }
          .hero-text-col { text-align: center; }
          .hero-cta-row { justify-content: center; }
        }
      `}</style>

      <section ref={sectionRef} style={{
        minHeight: '100vh', paddingTop: '7rem', paddingBottom: '5rem',
        paddingLeft: '1.5rem', paddingRight: '1.5rem',
        background: '#fff', position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center',
      }}>
        {/* Background shapes */}
        <div aria-hidden style={{ position: 'absolute', top: '-200px', right: '-200px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, #EEF5FF 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div aria-hidden style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, #EDFBF4 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="hero-grid">

            {/* Left: text */}
            <div className="hero-text-col">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#EEF5FF', borderRadius: '100px', padding: '0.4rem 1rem', marginBottom: '1.5rem', border: '1px solid #CCE4FF' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#28BD66', display: 'inline-block' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0080FF', letterSpacing: '0.01em' }}>Now live in Nigeria</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', color: '#0B0F1F', marginBottom: '1.5rem' }}>
                Real doctors.{' '}
                <span style={{ color: '#0080FF' }}>Right inside</span>{' '}
                WhatsApp.
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '500px' }}>
                Lihaxa connects you to verified doctors in minutes, powered by our AI health companion{' '}
                <strong style={{ color: '#0B0F1F', fontWeight: 700 }}>Ally</strong>.
                Affordable. Accessible. All through a chat.
              </motion.p>

              {/* CTAs */}
              <motion.div className="hero-cta-row" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                style={{ marginBottom: '0' }}>

                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackCTAClick('Hero — Get Started', 'whatsapp')}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.875rem 1.75rem', borderRadius: '100px',
                    background: '#25D366', color: '#fff',
                    fontWeight: 700, fontSize: '0.95rem',
                    textDecoration: 'none',
                    boxShadow: '0 2px 16px rgba(37,211,102,0.35)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#1EBE5A'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,211,102,0.45)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(37,211,102,0.35)'; }}
                >
                  <WaIcon size={17} />
                  Get started free
                </a>

                <a href="#how-it-works"
                  onClick={() => trackCTAClick('Hero — See how it works', 'anchor')}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.875rem 1.75rem', borderRadius: '100px',
                    background: 'transparent', color: '#0B0F1F',
                    fontWeight: 600, fontSize: '0.95rem',
                    textDecoration: 'none',
                    border: '1.5px solid #E2E8F3',
                    transition: 'background 0.2s ease, border-color 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#F8FAFF'; e.currentTarget.style.borderColor = '#CBD5E1'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#E2E8F3'; }}
                >
                  See how it works
                  <ArrowRight size={16} />
                </a>
              </motion.div>

              {/* Trust + compliance */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                style={{ marginTop: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <p style={{ fontSize: '0.82rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  No app download needed &nbsp;·&nbsp;
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Licensed doctors only &nbsp;·&nbsp;
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Available 24/7
                </p>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  background: '#EDFBF4', border: '1px solid #28BD6640',
                  borderRadius: '100px', padding: '0.4rem 1rem', alignSelf: 'flex-start',
                }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1a7a45' }}>
                    Your data is confidential — secured to HIPAA, GDPR &amp; NDPR standards
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right: chat mockup */}
            <div className="hero-chat-col">
              <motion.div
                initial={{ opacity: 0, x: 40, rotate: 2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ChatMockup />
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
