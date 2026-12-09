import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackCTAClick, observeSection } from '../utils/analytics';
import { WHATSAPP_URL } from '../constants';
import WaIcon from './WaIcon';

export default function CTA() {
  const sectionRef = useRef(null);
  useEffect(() => observeSection(sectionRef.current, 'cta'), []);

  return (
    <section ref={sectionRef}
      style={{ padding: '6rem 1.5rem', background: '#0B0F1F', position: 'relative', overflow: 'hidden' }}>

      {/* Orbs */}
      <div aria-hidden style={{ position: 'absolute', top: '-200px', left: '-200px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,128,255,0.2) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-200px', right: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(40,189,102,0.15) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          style={{ fontSize: '0.8rem', fontWeight: 700, color: '#28BD66', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Get started today
        </motion.p>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.1 }}
          style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1.5rem' }}>
          Your health can't{' '}
          <span style={{ background: 'linear-gradient(90deg, #0080FF, #28BD66)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            wait
          </span>.
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.75, marginBottom: '2.5rem' }}>
          Start a free conversation with Ally on WhatsApp. No account, no app, no waiting room — just real health guidance whenever you need it.
        </motion.p>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          style={{ display: 'flex', justifyContent: 'center' }}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTAClick('CTA Section — Chat with Ally')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              padding: '1rem 2.25rem', borderRadius: '100px',
              background: '#25D366', color: '#fff',
              fontWeight: 700, fontSize: '1rem',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1EBE5A'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(37,211,102,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)'; }}
          >
            <WaIcon size={18} />
            Chat with Ally — it's free
          </a>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: '#94A3B8' }}>
          Available on any phone with WhatsApp. No registration required.
        </motion.p>
      </div>
    </section>
  );
}
