import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { observeSection } from '../utils/analytics';

const stats = [
  { value: '< 5 min', label: 'Average response time' },
  { value: '24/7',    label: 'Always available' },
  { value: '100%',    label: 'Licensed doctors' },
  { value: '₦0',      label: 'App download cost' },
];

export default function About() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'about'), []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section"
      style={{ background: '#F8FAFF' }}
    >
      <div style={{
        maxWidth:  '1200px',
        margin:    '0 auto',
        display:   'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
        gap:       'clamp(2rem, 5vw, 5rem)',
        alignItems:'center',
      }}>

        {/* Left: text */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize:     '0.8rem',
              fontWeight:   700,
              color:        '#0080FF',
              letterSpacing:'0.1em',
              textTransform:'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            Our Mission
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display"
            style={{
              fontSize:      'clamp(2rem, 4vw, 3rem)',
              fontWeight:    700,
              color:         '#0B0F1F',
              letterSpacing: '-0.03em',
              lineHeight:    1.2,
              marginBottom:  '1.5rem',
            }}
          >
            Healthcare should reach{' '}
            <em style={{ fontStyle: 'italic', color: '#28BD66' }}>everyone</em>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize:     '1rem',
              color:        '#475569',
              lineHeight:   1.8,
              marginBottom: '1.25rem',
            }}
          >
            Across Africa, millions of people delay seeking care because it's
            too expensive, too far, or simply takes too long. Lihaxa exists to
            change that.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize:   '1rem',
              color:      '#475569',
              lineHeight: 1.8,
            }}
          >
            By meeting people on WhatsApp — a platform they already know and
            trust — we've eliminated the biggest barrier to care: the first
            step. Lihaxa combines an AI health companion, verified doctors,
            and seamless digital payments into one conversation.
          </motion.p>
        </div>

        {/* Right: stats grid */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1fr',
          gap:                 '1.25rem',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                background:   '#fff',
                border:       '1px solid #E2E8F3',
                borderRadius: '20px',
                padding:      '1.75rem 1.5rem',
                textAlign:    'center',
              }}
            >
              <div
                className="font-display"
                style={{
                  fontSize:      'clamp(1.8rem, 3vw, 2.4rem)',
                  fontWeight:    800,
                  color:         '#0080FF',
                  letterSpacing: '-0.03em',
                  lineHeight:    1,
                  marginBottom:  '0.5rem',
                }}
              >
                {stat.value}
              </div>
              <div style={{
                fontSize:   '0.82rem',
                color:      '#64748B',
                fontWeight: 500,
                lineHeight: 1.4,
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}