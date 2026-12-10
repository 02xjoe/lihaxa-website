import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { observeSection } from '../utils/analytics';

const steps = [
  {
    number: '01',
    emoji:  '💬',
    title:  'Tell Ally how you feel',
    desc:   'Open WhatsApp and describe your symptoms to Ally, our AI health companion. No forms, no waiting.',
    accent: '#0080FF',
    bg:     '#EEF5FF',
  },
  {
    number: '02',
    emoji:  '🩺',
    title:  'Get triaged instantly',
    desc:   'Ally asks smart follow-up questions, assesses urgency, and routes you to the right type of care.',
    accent: '#28BD66',
    bg:     '#EDFBF4',
  },
  {
    number: '03',
    emoji:  '👨‍⚕️',
    title:  'Connect to a verified doctor',
    desc:   'Within minutes, a licensed doctor joins your chat. Consult, get a prescription, or get referred.',
    accent: '#0080FF',
    bg:     '#EEF5FF',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'how_it_works'), []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      style={{ padding: '6rem 1.5rem', background: '#fff' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem', textAlign: 'center' }}
        >
          <p style={{
            fontSize:     '0.8rem',
            fontWeight:   700,
            color:        '#0080FF',
            letterSpacing:'0.1em',
            textTransform:'uppercase',
            marginBottom: '0.75rem',
          }}>
            How It Works
          </p>
          <h2
            style={{
              fontFamily:    '"Fraunces", Georgia, serif',
              fontSize:      'clamp(2rem, 4vw, 3rem)',
              fontWeight:    700,
              color:         '#0B0F1F',
              letterSpacing: '-0.03em',
              lineHeight:    1.2,
              marginBottom:  '8px',
            }}
          >
            Three steps to{' '}
            <span style={{ color: '#0080FF' }}>better care</span>.
          </h2>
        </motion.div>

        {/* Steps */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap:                 '2rem',
          position:            'relative',
        }}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position:   'relative',
                background: '#F8FAFF',
                border:     '1px solid #E2E8F3',
                borderRadius:'24px',
                padding:    '2.25rem',
                overflow:   'hidden',
                textAlign:  'left',
              }}
            >
              {/* Step number (background watermark) */}
              <div style={{
                position:   'absolute',
                top:        '-10px',
                right:      '1.25rem',
                fontSize:   '5rem',
                fontWeight: 900,
                color:      step.bg,
                fontFamily: '"Fraunces", Georgia, serif',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}>
                {step.number}
              </div>

              {/* Emoji icon */}
              <div style={{
                width:          '56px',
                height:         '56px',
                borderRadius:   '16px',
                background:     step.bg,
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontSize:       '1.6rem',
                marginBottom:   '1.5rem',
                border:         `1px solid ${step.accent}22`,
              }}>
                {step.emoji}
              </div>

              {/* Step number badge */}
              <div style={{
                display:      'inline-flex',
                alignItems:   'center',
                gap:          '0.4rem',
                background:   step.bg,
                borderRadius: '100px',
                padding:      '0.25rem 0.75rem',
                marginBottom: '1rem',
              }}>
                <span style={{
                  fontSize:   '0.75rem',
                  fontWeight: 800,
                  color:      step.accent,
                  letterSpacing: '0.05em',
                }}>
                  Step {step.number}
                </span>
              </div>

              <h3 style={{
                fontSize:      '1.2rem',
                fontWeight:    700,
                color:         '#0B0F1F',
                letterSpacing: '-0.02em',
                marginBottom:  '0.75rem',
              }}>
                {step.title}
              </h3>
              <p style={{
                fontSize:   '0.9rem',
                color:      '#64748B',
                lineHeight: 1.75,
              }}>
                {step.desc}
              </p>

              {/* Connector arrow — desktop only, not on last */}
              {i < steps.length - 1 && (
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    right:    '-1.1rem',
                    top:      '50%',
                    transform:'translateY(-50%)',
                    fontSize: '1.2rem',
                    color:    '#CBD5E1',
                    zIndex:   10,
                  }}
                  className="step-arrow"
                >
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <style>{`
          @media (max-width: 768px) {
            .step-arrow { display: none; }
          }
        `}</style>
      </div>
    </section>
  );
}
