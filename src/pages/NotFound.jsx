import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const WHATSAPP_URL =
  'https://wa.me/447587428085?text=Hi%20Ally%2C%20I%20need%20health%20guidance';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Lihaxa</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section
        style={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 1.5rem',
          background: '#F8FAFF',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '560px' }}
        >
          <p
            style={{
              marginBottom: '0.75rem',
              color: '#0080FF',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Error 404
          </p>
          <h1
            style={{
              marginBottom: '1rem',
              color: '#0B0F1F',
              fontFamily: '"Fraunces", Georgia, serif',
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              lineHeight: 1.15,
            }}
          >
            We couldn’t find that page.
          </h1>
          <p
            style={{
              marginBottom: '2rem',
              color: '#64748B',
              fontSize: '1rem',
              lineHeight: 1.7,
            }}
          >
            The link may be outdated, or the page may have moved. You can head
            back home or chat with Ally on WhatsApp.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.75rem',
            }}
          >
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '48px',
                padding: '0.75rem 1.5rem',
                borderRadius: '100px',
                background: '#0080FF',
                color: '#fff',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Back to home
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '48px',
                padding: '0.75rem 1.5rem',
                border: '1px solid #25D366',
                borderRadius: '100px',
                color: '#128C4A',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Chat with Ally on WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
