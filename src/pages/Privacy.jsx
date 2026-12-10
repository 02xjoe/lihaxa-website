import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const sections = [
  {
    title: '1. Information We Collect',
    subsections: [
      {
        subtitle: 'Personal Information',
        items: ['Full name', 'Phone number (including WhatsApp)', 'Email address (if provided)'],
      },
      {
        subtitle: 'Health Information',
        items: ['Symptoms and medical concerns shared with Ally', 'Consultation responses and AI-generated guidance'],
      },
      {
        subtitle: 'Transaction Information',
        items: ['Payment details (processed via secure third-party providers)', 'Wallet balances and transaction history'],
      },
      {
        subtitle: 'Technical Data',
        items: ['IP address, device type, browser type', 'Usage logs and analytics via Google Analytics'],
      },
    ],
  },
  {
    title: '2. How We Use Your Information',
    items: [
      'Provide chatbot consultations and AI health guidance via Ally',
      'Connect you with verified doctors, pharmacies, or labs',
      'Process payments and manage your digital wallet',
      'Improve our services and personalise your experience',
      'Comply with applicable legal obligations',
      'Analyse website usage and performance via analytics tools',
    ],
  },
  {
    title: '3. Sharing of Information',
    body: 'We do not sell your personal data. We may share your information with:',
    items: [
      'Licensed doctors and healthcare professionals facilitating your consultation',
      'Pharmacies and laboratories fulfilling your orders',
      'Payment processors and banking partners',
      'Service providers who support the operation of our platform',
    ],
    note: 'All third parties are bound by confidentiality obligations.',
  },
  {
    title: '4. Data Security',
    body: 'We implement appropriate technical and organisational measures to protect your data against unauthorised access, loss, or misuse. Health information is treated with the highest level of care. However, no internet-based system is 100% secure.',
  },
  {
    title: '5. Data Retention',
    body: 'We retain your data only as long as necessary to provide our services and comply with legal obligations. You may request deletion of your data at any time.',
  },
  {
    title: '6. Analytics',
    body: 'We use Google Analytics 4 (GA4) to understand how visitors use our website. GA4 collects anonymised usage data including pages visited, session duration, and click events.',
  },
  {
    title: '7. Your Rights',
    items: [
      'Request access to the personal data we hold about you',
      'Request correction or deletion of your data',
      'Withdraw consent to data processing at any time',
      'Lodge a complaint with a relevant data protection authority',
    ],
    note: 'To exercise any of these rights, contact: hello@lihaxa.com',
  },
    {
    title: '8. Medical Disclaimer',
    body: 'Lihaxa is a digital health platform providing access to virtual telemedicine consultations with licensed doctors. While our AI triage companion, Ally, securely processes your initial screening data for informational guidance, it does not issue medical diagnoses. All official clinical assessments and prescriptions are handled strictly by human healthcare professionals.',
    },
    {
    title: '9. Third-Party Services',
    body: 'Our platform may integrate with third-party services including WhatsApp and payment providers. We are not responsible for the privacy practices of those third parties.',
  },
  {
    title: '10. Updates to This Policy',
    body: 'We may update this policy from time to time. Continued use of Lihaxa following any changes constitutes acceptance of the updated policy.',
  },
  {
    title: '11. Contact',
    contact: true,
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
        background: '#fff',
        border: '1px solid #E2E8F3',
        borderRadius: '16px',
        padding: '1.75rem',
        marginBottom: '1rem',
      }}
    >
      <h2 style={{
        fontFamily: '"Fraunces", Georgia, serif',
        fontSize: '1.1rem', fontWeight: 700,
        color: '#0B0F1F', marginBottom: '1rem',
        letterSpacing: '-0.01em',
        textAlign: 'center',
      }}>
        {section.title}
      </h2>

      {section.body && (
        <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.8, marginBottom: section.items ? '1rem' : 0, textAlign: 'center' }}>
          {section.body}
        </p>
      )}

      {section.subsections && section.subsections.map((sub, i) => (
        <div key={i} style={{ marginBottom: '1rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B0F1F', marginBottom: '0.5rem' }}>
            {sub.subtitle}
          </p>
          <ul style={{ paddingLeft: 0, margin: 0, listStyle: 'none' }}>
            {sub.items.map((item, j) => (
              <li key={j} style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.8, marginBottom: '0.2rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {section.items && !section.subsections && (
        <ul style={{ paddingLeft: 0, margin: 0, listStyle: 'none' }}>
          {section.items.map((item, i) => (
            <li key={i} style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.8, marginBottom: '0.25rem', textAlign: 'center' }}>
              {item}
            </li>
          ))}
        </ul>
      )}

      {section.note && (
        <p style={{
          marginTop: '0.85rem',
          fontSize: '0.82rem', color: '#64748B',
          fontStyle: 'italic',
          textAlign: 'center',
        }}>
          {section.note}
        </p>
      )}

      {section.contact && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'center' }}>
          <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.8 }}>
            Email:{' '}
            <a href="mailto:hello@lihaxa.com" style={{ color: '#0080FF', textDecoration: 'none', fontWeight: 600 }}>
              hello@lihaxa.com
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
    </motion.div>
  );
}

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — Lihaxa</title>
        <meta name="description" content="Lihaxa's Privacy Policy explains how we collect, use, and protect your personal and health information." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://lihaxa.com/privacy" />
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
              background: 'linear-gradient(135deg, #0080FF 0%, #28BD66 100%)',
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
              background: 'rgba(255,255,255,0.08)', pointerEvents: 'none',
            }} />
            <div aria-hidden style={{
              position: 'absolute', bottom: '-40px', left: '30%',
              width: '160px', height: '160px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', pointerEvents: 'none',
            }} />

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(255,255,255,0.15)', borderRadius: '100px',
              padding: '0.3rem 0.85rem', marginBottom: '1rem',
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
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
              Privacy Policy
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.75)', margin: 0 }}>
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
              Lihaxa respects your privacy and is committed to protecting your personal and health-related information.
              This policy explains how we collect, use, disclose, and safeguard your information when you use our services,
              including our website and WhatsApp-based AI companion <strong>Ally</strong>.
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
