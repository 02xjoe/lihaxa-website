import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { observeSection } from '../utils/analytics';

const trustPoints = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0080FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    bg: '#EEF5FF',
    title: 'CBN Licensed',
    desc: 'Your wallet is powered by Rubies — a regulated Nigerian bank supervised by the Central Bank of Nigeria.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    bg: '#EDFBF4',
    title: 'Bank-grade Security',
    desc: '256-bit encryption protects every transaction. Your funds and data are as safe as any Nigerian bank.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0080FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    bg: '#EEF5FF',
    title: 'Instant Payments',
    desc: 'Fund your Lihaxa wallet from any Nigerian bank and pay for consultations instantly — no delays.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 1 21 5 17 9"/>
        <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
        <polyline points="7 23 3 19 7 15"/>
        <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
      </svg>
    ),
    bg: '#EDFBF4',
    title: 'Refunds to Wallet',
    desc: 'Any refund or credit is returned directly to your Lihaxa wallet balance — available for your next consultation.',
  },
];

export default function WalletTrust() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'wallet_trust'), []);

  return (
    <>
      <style>{`
        .wallet-trust-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        .wallet-powered-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .wallet-trust-grid { grid-template-columns: 1fr !important; }
          .wallet-powered-row { justify-content: center; text-align: center; }
          .wallet-trust-card {
            flex-direction: column;
            align-items: center !important;
            text-align: center;
          }
          .wallet-trust-icon { margin: 0 auto; }
          .wallet-trust-copy { width: 100%; }
          .wallet-disclaimer { justify-content: center; text-align: center; }
        }
      `}</style>

      <section
        ref={sectionRef}
        style={{ padding: '6rem 1.5rem', background: '#fff' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '1rem' }}
          >
            <p style={{
              fontSize: '0.8rem', fontWeight: 700, color: '#0080FF',
              letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem',
            }}>
              Lihaxa Pay
            </p>
            <h2 style={{
              fontFamily: '"Fraunces", Georgia, serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700, color: '#0B0F1F',
              letterSpacing: '-0.03em', lineHeight: 1.2,
              marginBottom: '1.25rem', maxWidth: '600px',
            }}>
              Your wallet. Your money.{' '}
              <span style={{ color: '#0080FF' }}>Always safe.</span>
            </h2>
            <p style={{
              fontSize: '1rem', color: '#475569',
              lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem',
            }}>
              Paying for healthcare on Lihaxa is simple and secure.
              Fund your wallet from any Nigerian bank and use it across
              all consultations. Every naira is held in a regulated account — not a startup ledger.
            </p>
          </motion.div>

          {/* Powered by Rubies badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ marginBottom: '3rem' }}
          >
            <div className="wallet-powered-row">
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                background: '#F8FAFF', border: '1px solid #E2E8F3',
                borderRadius: '100px', padding: '0.5rem 1.25rem 0.5rem 0.5rem',
              }}>
                {/* Rubies logo */}
                <img
                  src="/rubies.jpg"
                  alt="Rubies Bank"
                  style={{
                    width: '36px', height: '36px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#94A3B8', display: 'block', lineHeight: 1 }}>
                    Wallet powered by
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0B0F1F', letterSpacing: '-0.01em' }}>
                    Rubies Bank
                  </span>
                </div>
              </div>

              {/* Divider */}
              <span style={{ color: '#CBD5E1', fontSize: '0.8rem' }}>·</span>

              {/* CBN badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#EDFBF4', border: '1px solid #28BD6640',
                borderRadius: '100px', padding: '0.5rem 1rem',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#28BD66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1a7a45' }}>
                  CBN Licensed &amp; Regulated
                </span>
              </div>

              {/* NDIC badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#EEF5FF', border: '1px solid #0080FF30',
                borderRadius: '100px', padding: '0.5rem 1rem',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0080FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0055AA' }}>
                  NDIC Insured Deposits
                </span>
              </div>
            </div>
          </motion.div>

          {/* Trust cards grid */}
          <div className="wallet-trust-grid">
            {trustPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="wallet-trust-card"
                style={{
                  background: '#F8FAFF',
                  border: '1px solid #E2E8F3',
                  borderRadius: '20px',
                  padding: '1.75rem',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                }}
              >
                <div className="wallet-trust-icon" style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: point.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {point.icon}
                </div>
                <div className="wallet-trust-copy">
                  <h3 style={{
                    fontSize: '0.95rem', fontWeight: 700,
                    color: '#0B0F1F', marginBottom: '0.4rem',
                    letterSpacing: '-0.01em',
                  }}>
                    {point.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.7 }}>
                    {point.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom note */}
          <motion.p
            className="wallet-disclaimer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            style={{
              marginTop: '2rem',
              fontSize: '0.8rem',
              color: '#94A3B8',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              flexWrap: 'wrap',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Lihaxa wallets are non-withdrawable. Any refund or unused credit is returned to your wallet balance for future consultations.
          </motion.p>

        </div>
      </section>
    </>
  );
}
