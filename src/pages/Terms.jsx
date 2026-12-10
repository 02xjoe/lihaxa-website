import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const sections = [
  {
    title: '1. Description of Service',
    body: 'Lihaxa provides:',
    items: [
      'AI-powered health guidance and triage via WhatsApp (Ally)',
      'Connection to verified, licensed healthcare professionals',
      'Digital wallet and payment services for consultations',
      'Informational health content via our website',
    ],
  },
  {
    title: '2. Eligibility',
    body: 'You must be at least 18 years old to use Lihaxa independently. Users under 18 may use the platform with the explicit consent and supervision of a parent or legal guardian.',
  },
  {
    title: '3. Medical Disclaimer',
    body: 'Lihaxa is a digital health platform providing access to virtual telemedicine consultations with licensed doctors. While our AI triage companion, Ally, securely processes your initial screening data for informational guidance, it does not issue medical diagnoses. All official clinical assessments and prescriptions are handled strictly by human healthcare professionals.',
    highlight: true,
  },
  {
    title: '4. User Responsibilities',
    items: [
      'Provide accurate, truthful information about your health',
      'Use the platform for lawful purposes only',
      'Not attempt to misuse, reverse-engineer, or circumvent the platform',
      'Maintain the confidentiality of your account and wallet credentials',
    ],
  },
  {
    title: '5. Doctor Consultations',
    body: 'Doctors on Lihaxa are independent, licensed professionals. Lihaxa facilitates the connection but is not liable for the medical advice or treatment decisions made by doctors during consultations. All doctors are verified at the time of onboarding.',
  },
  {
    title: '6. Orders and Fulfilment',
    body: 'Orders for medication, tests, or related services are fulfilled by independent third-party pharmacies and laboratories. Lihaxa does not store, handle, or dispense medications.',
  },
  {
    title: '7. Payments and Wallet',
    body: 'Payments are processed via your Lihaxa digital wallet, powered by Rubies Bank. Wallet funds are non-withdrawable. Any refunds or credits are returned to your Lihaxa wallet balance for use on future consultations.',
  },
  {
    title: '8. Limitation of Liability',
    body: 'To the maximum extent permitted by law, Lihaxa is not liable for:',
    items: [
      'Medical outcomes arising from Ally guidance or doctor consultations',
      'Errors, delays, or omissions by third-party providers',
      'Service interruptions, technical failures, or data loss',
      'Any indirect, incidental, or consequential damages',
    ],
  },
  {
    title: '9. Account Suspension and Termination',
    body: 'We reserve the right to suspend or terminate your access if you violate these terms, engage in fraudulent activity, or misuse the platform in any way. Wallet funds will be handled in accordance with applicable regulations.',
  },
  {
    title: '10. Intellectual Property',
    body: 'All content, branding, technology, and intellectual property on Lihaxa — including Ally — belong exclusively to Lihaxa. You may not copy, reproduce, or distribute any part of the platform without prior written consent.',
  },
  {
    title: '11. Privacy',
    body: 'Your use of Lihaxa is also governed by our Privacy Policy, which is incorporated into these terms by reference.',
    privacyLink: true,
  },
  {
    title: '12. Updates to These Terms',
    body: 'We may update these terms periodically. Continued use of Lihaxa following any update constitutes your acceptance of the revised terms.',
  },
  {
    title: '13. Governing Law',
    body: 'These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes arising from the use of Lihaxa shall be subject to the jurisdiction of Nigerian courts, unless otherwise required by applicable law.',
  },
  {
    title: '14. Contact',
    contact: true,
    email: 'hello@lihaxa.com',
  },
];

function SectionCard({ section, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      style={{
        background: section.highlight ? '#FFF8ED' : '#fff',
        border: `1px solid ${section.highlight ? '#F59E0B40' : '#E2E8F3'}`,
        borderRadius: '16px',
        padding: '1.75rem',
        marginBottom: '1rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        {section.highlight && (
          <div style={{ flexShrink: 0, marginTop: '2px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
        )}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <h2 style={{
            fontFamily: '"Fraunces", Georgia, serif',
            fontSize: '1.1rem', fontWeight: 700,
            color: section.highlight ? '#92400E' : '#0B0F1F',
            marginBottom: '0.85rem',
            letterSpacing: '-0.01em',
          }}>
            {section.title}
          </h2>

          {section.body && !section.privacyLink && (
            <p style={{
              fontSize: '0.9rem',
              color: section.highlight ? '#78350F' : '#475569',
              lineHeight: 1.8,
              marginBottom: section.items ? '0.85rem' : 0,
            }}>
              {section.body}
            </p>
          )}

          {section.privacyLink && (
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.8 }}>
              Your use of Lihaxa is also governed by our{' '}
              <Link to="/privacy" style={{ color: '#0080FF', textDecoration: 'none', fontWeight: 600 }}>
                Privacy Policy
              </Link>
              , which is incorporated into these terms by reference.
            </p>
          )}

          {section.items && (
            <ul style={{ paddingLeft: 0, margin: 0, listStyle: 'none' }}>
              {section.items.map((item, i) => (
                <li key={i} style={{
                  fontSize: '0.875rem',
                  color: '#475569', lineHeight: 1.8,
                  marginBottom: '0.25rem',
                }}>
                  {item}
                </li>
              ))}
            </ul>
          )}

          {section.contact && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.8 }}>
                Email:{' '}
                <a href={`mailto:${section.email}`} style={{ color: '#0080FF', textDecoration: 'none', fontWeight: 600 }}>
                  {section.email}
                </a>
              </p>
              <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.8 }}>
                Website:{' '}
                <a href="https://lihaxa.com" style={{ color: '#0080FF', textDecoration: 'none', fontWeight: 600 }}>
                  lihaxa.com
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions — Lihaxa</title>
        <meta name="description" content="Lihaxa's Terms and Conditions govern your use of our telemedicine and digital health platform." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://lihaxa.com/terms" />
      </Helmet>

      <div style={{ minHeight: '100vh', background: '#F8FAFF', paddingTop: '7rem', paddingBottom: '5rem', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>

          {/* Back link */}
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} style={{ textAlign: 'center' }}>
            <Link to="/" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              color: '#0080FF', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 600, marginBottom: '2rem',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back to home
            </Link>
          </motion.div>

          {/* Hero header card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            style={{
              background: 'linear-gradient(135deg, #0B0F1F 0%, #1a2744 100%)',
              borderRadius: '24px',
              padding: '2.5rem',
              marginBottom: '1.5rem',
              position: 'relative',
              overflow: 'hidden',
              textAlign: 'center',
            }}
          >
            <div aria-hidden style={{
              position: 'absolute', top: '-60px', right: '-60px',
              width: '220px', height: '220px', borderRadius: '50%',
              background: 'rgba(0,128,255,0.12)', pointerEvents: 'none',
            }} />
            <div aria-hidden style={{
              position: 'absolute', bottom: '-40px', left: '30%',
              width: '160px', height: '160px', borderRadius: '50%',
              background: 'rgba(40,189,102,0.08)', pointerEvents: 'none',
            }} />

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(255,255,255,0.1)', borderRadius: '100px',
              padding: '0.3rem 0.85rem', marginBottom: '1rem',
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>Legal</span>
            </div>

            <h1 style={{
              fontFamily: '"Fraunces", Georgia, serif',
              fontSize: 'clamp(2rem, 5vw, 2.8rem)',
              fontWeight: 800, color: '#fff',
              letterSpacing: '-0.03em', lineHeight: 1.15,
              marginBottom: '0.75rem',
            }}>
              Terms &amp; Conditions
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', margin: 0 }}>
              Effective Date: March 2026 &nbsp;·&nbsp; Lihaxa Inc.
            </p>
          </motion.div>

          {/* Intro card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              background: '#EEF5FF', border: '1px solid #CCE4FF',
              borderRadius: '16px', padding: '1.25rem 1.75rem',
              marginBottom: '1.5rem',
              textAlign: 'center',
            }}
          >
            <p style={{ fontSize: '0.9rem', color: '#0055AA', lineHeight: 1.8, margin: 0 }}>
              By accessing or using Lihaxa — including our website and WhatsApp-based AI health companion <strong>Ally</strong> — you agree to be bound by these Terms &amp; Conditions. Please read them carefully before using our services.
            </p>
          </motion.div>

          {/* Section cards */}
          {sections.map((section, i) => (
            <SectionCard key={i} section={section} index={i} />
          ))}

        </div>
      </div>
    </>
  );
}
