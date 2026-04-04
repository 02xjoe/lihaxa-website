import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackCTAClick, observeSection } from '../utils/analytics';

const WHATSAPP_URL =
  'https://wa.me/2348000000000?text=Hi%20ALLI%2C%20I%20need%20health%20guidance';

export default function CTA() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'cta'), []);

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        background: '#0B0F1F',
        position:   'relative',
        overflow:   'hidden',
      }}
    >
      {/* Decorative orbs */}
      <div aria-hidden style={{
        position:     'absolute',
        top:          '-200px',
        left:         '-200px',
        width:        '600px',
        height:       '600px',
        borderRadius: '50%',
        background:   'radial-gradient(circle, rgba(0,128,255,0.2) 0%, transparent 65%)',
        pointerEvents:'none',
      }} />
      <div aria-hidden style={{
        position:     'absolute',
        bottom:       '-200px',
        right:        '-100px',
        width:        '500px',
        height:       '500px',
        borderRadius: '50%',
        background:   'radial-gradient(circle, rgba(40,189,102,0.15) 0%, transparent 65%)',
        pointerEvents:'none',
      }} />

      {/* Subtle grid texture */}
      <div aria-hidden style={{
        position:           'absolute',
        inset:              0,
        backgroundImage:    'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize:     '32px 32px',
        pointerEvents:      'none',
      }} />

      <div style={{
        maxWidth:  '700px',
        margin:    '0 auto',
        textAlign: 'center',
        position:  'relative',
        zIndex:    1,
      }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize:     '0.8rem',
            fontWeight:   700,
            color:        '#28BD66',
            letterSpacing:'0.1em',
            textTransform:'uppercase',
            marginBottom: '1rem',
          }}
        >
          Get started today
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display"
          style={{
            fontSize:      'clamp(2.2rem, 5vw, 3.6rem)',
            fontWeight:    800,
            color:         '#fff',
            letterSpacing: '-0.03em',
            lineHeight:    1.15,
            marginBottom:  '1.5rem',
          }}
        >
          Your health can't{' '}
          <span style={{
            background:         'linear-gradient(90deg, #0080FF, #28BD66)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent',
          }}>wait</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize:     '1.05rem',
            color:        '#94A3B8',
            lineHeight:   1.75,
            marginBottom: '2.5rem',
          }}
        >
          Start a free conversation with ALLI on WhatsApp. No account,
          no app, no waiting room — just real health guidance whenever
          you need it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            display:        'flex',
            justifyContent: 'center',
            flexWrap:       'wrap',
            gap:            '0.75rem',
          }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
            style={{ fontSize: '1rem', padding: '1rem 2rem' }}
            onClick={() => trackCTAClick('CTA Section — Chat with ALLI')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with ALLI — it's free
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{
            marginTop:  '1.5rem',
            fontSize:   '0.8rem',
            color:      '#475569',
          }}
        >
          Available on any phone with WhatsApp. No registration required.
        </motion.p>
      </div>
    </section>
  );
}