import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — Lihaxa</title>
        <meta name="description" content="Lihaxa's Privacy Policy explains how we collect, use, and protect your personal and health information." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://lihaxa.com/privacy" />
      </Helmet>

      <section style={{
        minHeight:   '100vh',
        paddingTop:  '7rem',
        paddingBottom:'5rem',
        paddingLeft: '1.5rem',
        paddingRight:'1.5rem',
        background:  '#F8FAFF',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '760px', margin: '0 auto' }}
        >
          <Link
            to="/"
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              gap:            '0.4rem',
              color:          '#0080FF',
              textDecoration: 'none',
              fontSize:       '0.875rem',
              fontWeight:     600,
              marginBottom:   '2rem',
            }}
          >
            <ArrowLeft size={15} /> Back to home
          </Link>

          {/* Header */}
          <div style={{
            background:   '#fff',
            border:       '1px solid #E2E8F3',
            borderRadius: '24px',
            padding:      '2.5rem',
            marginBottom: '2rem',
          }}>
            <p style={{
              fontSize:     '0.75rem',
              fontWeight:   700,
              color:        '#0080FF',
              letterSpacing:'0.1em',
              textTransform:'uppercase',
              marginBottom: '0.5rem',
            }}>Legal</p>
            <h1 className="font-display" style={{
              fontSize:      '2.5rem',
              fontWeight:    800,
              color:         '#0B0F1F',
              letterSpacing: '-0.03em',
              marginBottom:  '0.5rem',
            }}>Privacy Policy</h1>
            <p style={{ color: '#94A3B8', fontSize: '0.875rem' }}>
              Effective Date: March 2026
            </p>
          </div>

          {/* Content */}
          <div style={{
            background:   '#fff',
            border:       '1px solid #E2E8F3',
            borderRadius: '24px',
            padding:      '2.5rem',
          }}
          className="prose-legal"
          >
            <p>
              Lihaxa ("we", "us", or "our") respects your privacy and is committed to protecting your
              personal and health-related information. This Privacy Policy explains how we collect,
              use, disclose, and safeguard your information when you use our services, including our
              website and WhatsApp-based chatbot (ALLY).
            </p>

            <h2>1. Information We Collect</h2>

            <h3>a. Personal Information</h3>
            <ul>
              <li>Full name</li>
              <li>Phone number (including WhatsApp)</li>
              <li>Email address (if provided)</li>
            </ul>

            <h3>b. Health Information</h3>
            <ul>
              <li>Symptoms and medical concerns you share with ALLY</li>
              <li>Consultation responses and AI-generated guidance</li>
            </ul>

            <h3>c. Transaction Information</h3>
            <ul>
              <li>Payment details (processed via secure third-party providers)</li>
              <li>Wallet balances and transaction history</li>
            </ul>

            <h3>d. Technical Data</h3>
            <ul>
              <li>IP address, device type, browser type</li>
              <li>Usage logs and analytics (via Google Analytics)</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>Provide chatbot consultations and AI health guidance via ALLY</li>
              <li>Connect you with verified doctors, pharmacies, or labs</li>
              <li>Process payments and manage your digital wallet</li>
              <li>Improve our services and personalise your experience</li>
              <li>Comply with applicable legal obligations</li>
              <li>Analyse website usage and performance (via analytics tools)</li>
            </ul>

            <h2>3. Sharing of Information</h2>
            <p>
              We do <strong>not sell your personal data</strong>. We may share your information with:
            </p>
            <ul>
              <li>Licensed doctors and healthcare professionals facilitating your consultation</li>
              <li>Pharmacies and laboratories fulfilling your orders</li>
              <li>Payment processors and banking partners (e.g. Wema Bank)</li>
              <li>Service providers who support the operation of our platform</li>
            </ul>
            <p>All third parties are bound by confidentiality obligations.</p>

            <h2>4. Data Security</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your data
              against unauthorised access, loss, or misuse. Health information is treated with the
              highest level of care. However, no internet-based system is 100% secure.
            </p>

            <h2>5. Data Retention</h2>
            <p>
              We retain your data only as long as necessary to provide our services and comply with
              legal obligations. You may request deletion of your data at any time.
            </p>

            <h2>6. Analytics</h2>
            <p>
              We use Google Analytics 4 (GA4) to understand how visitors use our website. GA4 collects
              anonymised usage data including pages visited, session duration, and click events. You can
              opt out via the{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                Google Analytics Opt-out Add-on
              </a>.
            </p>

            <h2>7. Your Rights</h2>
            <ul>
              <li>Request access to the personal data we hold about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Withdraw consent to data processing at any time</li>
              <li>Lodge a complaint with a relevant data protection authority</li>
            </ul>
            <p>To exercise any of these rights, contact us at: <a href="mailto:enquiries@lihaxa.com">enquiries@lihaxa.com</a></p>

            <h2>8. Medical Disclaimer</h2>
            <p>
              ALLY by Lihaxa provides informational health guidance only and does not replace
              professional medical advice, diagnosis, or treatment. Always consult a licensed
              healthcare provider for medical decisions.
            </p>

            <h2>9. Third-Party Services</h2>
            <p>
              Our platform may integrate with third-party services (e.g. WhatsApp, payment providers).
              We are not responsible for the privacy practices of those third parties. Please review
              their respective privacy policies.
            </p>

            <h2>10. Updates to This Policy</h2>
            <p>
              We may update this policy from time to time. Continued use of Lihaxa following any
              changes constitutes acceptance of the updated policy. Significant changes will be
              communicated via WhatsApp or email where possible.
            </p>

            <h2>11. Contact</h2>
            <p>
              Email: <a href="mailto:enquiries@lihaxa.com">enquiries@lihaxa.com</a><br />
              Website: <a href="https://lihaxa.com">lihaxa.com</a>
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}