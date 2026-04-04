import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, UserCheck, Wallet, Stethoscope, CheckCircle, TrendingUp } from 'lucide-react';
import { observeSection } from '../utils/analytics';

const patientBenefits = [
  {
    icon: Clock,
    color: '#0080FF',
    bg:    '#EEF5FF',
    title: 'Response in minutes',
    desc:  'ALLI triages your symptoms instantly and connects you to the right doctor — no waiting rooms.',
  },
  {
    icon: UserCheck,
    color: '#28BD66',
    bg:    '#EDFBF4',
    title: 'Verified professionals',
    desc:  'Every doctor on Lihaxa is licensed, vetted, and practicing. No guesswork.',
  },
  {
    icon: Wallet,
    color: '#0080FF',
    bg:    '#EEF5FF',
    title: 'Transparent pricing',
    desc:  'Affordable consultations with no hidden fees. Pay only for what you get.',
  },
];

const doctorBenefits = [
  {
    icon: Stethoscope,
    color: '#28BD66',
    bg:    '#EDFBF4',
    title: 'Practice from anywhere',
    desc:  'Set your own hours. See patients remotely through a simple, familiar interface.',
  },
  {
    icon: CheckCircle,
    color: '#0080FF',
    bg:    '#EEF5FF',
    title: 'AI-triaged patients',
    desc:  'ALLI pre-screens every patient so you arrive in the consultation ready to help.',
  },
  {
    icon: TrendingUp,
    color: '#28BD66',
    bg:    '#EDFBF4',
    title: 'Fair, reliable pay',
    desc:  'Competitive consultation fees paid directly to your wallet. Clear terms, always.',
  },
];

function BenefitCard({ benefit, delay }) {
  const Icon = benefit.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, boxShadow: '0 12px 36px rgba(0,0,0,0.1)' }}
      style={{
        background:   '#fff',
        border:       '1px solid #E2E8F3',
        borderRadius: '20px',
        padding:      '1.75rem',
        transition:   'box-shadow 0.25s ease',
        cursor:       'default',
      }}
    >
      <div style={{
        width:          '44px',
        height:         '44px',
        borderRadius:   '12px',
        background:     benefit.bg,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        marginBottom:   '1rem',
      }}>
        <Icon size={20} color={benefit.color} strokeWidth={2} />
      </div>
      <h3 style={{
        fontSize:      '1rem',
        fontWeight:    700,
        color:         '#0B0F1F',
        marginBottom:  '0.5rem',
        letterSpacing: '-0.01em',
      }}>
        {benefit.title}
      </h3>
      <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.7 }}>
        {benefit.desc}
      </p>
    </motion.div>
  );
}

export default function WhyLihaxa() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'why_lihaxa'), []);

  return (
    <section
      id="why-lihaxa"
      ref={sectionRef}
      className="section"
      style={{ background: '#F8FAFF' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <p style={{
            fontSize:     '0.8rem',
            fontWeight:   700,
            color:        '#0080FF',
            letterSpacing:'0.1em',
            textTransform:'uppercase',
            marginBottom: '0.75rem',
          }}>
            Why Lihaxa
          </p>
          <h2
            className="font-display"
            style={{
              fontSize:      'clamp(2rem, 4vw, 3rem)',
              fontWeight:    700,
              color:         '#0B0F1F',
              letterSpacing: '-0.03em',
              lineHeight:    1.2,
              maxWidth:      '520px',
            }}
          >
            Healthcare built for{' '}
            <span style={{ color: '#28BD66' }}>real life</span>.
          </h2>
        </motion.div>

        {/* Two column: Patients | Doctors */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 520px), 1fr))',
          gap:                 '3rem',
        }}>
          {/* For Patients */}
          <div>
            <div style={{
              display:     'flex',
              alignItems:  'center',
              gap:         '0.75rem',
              marginBottom:'1.75rem',
            }}>
              <span style={{
                width:          '36px',
                height:         '36px',
                borderRadius:   '10px',
                background:     '#EDFBF4',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontSize:       '1.1rem',
              }}>🧑‍⚕️</span>
              <h3 style={{
                fontSize:   '1.1rem',
                fontWeight: 700,
                color:      '#0B0F1F',
              }}>
                For Patients
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {patientBenefits.map((b, i) => (
                <BenefitCard key={i} benefit={b} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* For Doctors */}
          <div>
            <div style={{
              display:     'flex',
              alignItems:  'center',
              gap:         '0.75rem',
              marginBottom:'1.75rem',
            }}>
              <span style={{
                width:          '36px',
                height:         '36px',
                borderRadius:   '10px',
                background:     '#EEF5FF',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontSize:       '1.1rem',
              }}>👨‍⚕️</span>
              <h3 style={{
                fontSize:   '1.1rem',
                fontWeight: 700,
                color:      '#0B0F1F',
              }}>
                For Doctors
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {doctorBenefits.map((b, i) => (
                <BenefitCard key={i} benefit={b} delay={i * 0.1 + 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}