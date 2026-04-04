import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions — Lihaxa</title>
        <meta name="description" content="Lihaxa's Terms and Conditions govern your use of our telemedicine and digital health platform." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://lihaxa.com/terms" />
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
            }}>Terms & Conditions</h1>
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
              By accessing or using Lihaxa — including our website (lihaxa.com) and WhatsApp-based
              AI health companion (ALLI) — you agree to be bound by these Terms & Conditions.
              Please read them carefully before using our services.
            </p>

            <h2>1. Description of Service</h2>
            <p>Lihaxa provides:</p>
            <ul>
              <li>AI-powered health guidance and triage via WhatsApp (ALLI)</li>
              <li>Connection to verified, licensed healthcare professionals</li>
              <li>Digital wallet and payment services for consultations</li>
              <li>Informational health content via our website</li>
            </ul>

            <h2>2. Eligibility</h2>
            <p>
              You must be at least 18 years old to use Lihaxa independently. Users under 18 may
              use the platform with the explicit consent and supervision of a parent or legal guardian.
            </p>

            <h2>3. Medical Disclaimer</h2>
            <p>
              Lihaxa and ALLI are <strong>not licensed medical providers</strong> and do not provide
              medical advice, diagnosis, or treatment. All AI-generated responses are informational
              only. Always consult a qualified healthcare professional before making medical decisions.
              In an emergency, contact your local emergency services immediately.
            </p>

            <h2>4. User Responsibilities</h2>
            <ul>
              <li>Provide accurate, truthful information about your health</li>
              <li>Use the platform for lawful purposes only</li>
              <li>Not attempt to misuse, reverse-engineer, or circumvent the platform</li>
              <li>Maintain the confidentiality of your account and wallet credentials</li>
            </ul>

            <h2>5. Doctor Consultations</h2>
            <p>
              Doctors on Lihaxa are independent, licensed professionals. Lihaxa facilitates the
              connection but is not liable for the medical advice or treatment decisions made by
              doctors during consultations. All doctors are verified at the time of onboarding.
            </p>

            <h2>6. Orders and Fulfilment</h2>
            <p>
              Orders for medication, tests, or related services are fulfilled by independent
              third-party pharmacies and laboratories. Lihaxa does not store, handle, or dispense
              medications. Fulfilment timelines and quality are the responsibility of the respective
              third-party providers.
            </p>

            <h2>7. Payments and Wallet</h2>
            <p>
              Payments are processed via your Lihaxa digital wallet, powered by Wema Bank VAS
              infrastructure. Refund eligibility is determined on a case-by-case basis in
              accordance with our refund policy and the terms of the relevant service provider.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Lihaxa is not liable for:</p>
            <ul>
              <li>Medical outcomes arising from ALLI guidance or doctor consultations</li>
              <li>Errors, delays, or omissions by third-party providers</li>
              <li>Service interruptions, technical failures, or data loss</li>
              <li>Any indirect, incidental, or consequential damages</li>
            </ul>

            <h2>9. Account Suspension and Termination</h2>
            <p>
              We reserve the right to suspend or terminate your access if you violate these terms,
              engage in fraudulent activity, or misuse the platform in any way. Wallet funds will
              be handled in accordance with applicable regulations.
            </p>

            <h2>10. Intellectual Property</h2>
            <p>
              All content, branding, technology, and intellectual property on Lihaxa — including
              ALLI — belong exclusively to Lihaxa. You may not copy, reproduce, or distribute
              any part of the platform without prior written consent.
            </p>

            <h2>11. Privacy</h2>
            <p>
              Your use of Lihaxa is also governed by our{' '}
              <Link to="/privacy" style={{ color: '#0080FF' }}>Privacy Policy</Link>,
              which is incorporated into these terms by reference.
            </p>

            <h2>12. Updates to These Terms</h2>
            <p>
              We may update these terms periodically. Continued use of Lihaxa following any update
              constitutes your acceptance of the revised terms. Significant changes will be
              communicated where reasonably possible.
            </p>

            <h2>13. Governing Law</h2>
            <p>
              These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes
              arising from the use of Lihaxa shall be subject to the jurisdiction of Nigerian courts,
              unless otherwise required by applicable law.
            </p>

            <h2>14. Contact</h2>
            <p>
              For any questions about these terms:<br />
              Email: <a href="mailto:support@lihaxa.com">support@lihaxa.com</a><br />
              Website: <a href="https://lihaxa.com">lihaxa.com</a>
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}