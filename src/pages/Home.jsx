import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import WhyLihaxa from '../components/WhyLihaxa';
import HowItWorks from '../components/HowItWorks';
import WalletTrust from '../components/WalletTrust';
import About from '../components/About';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Lihaxa — Real Doctors. Right Inside WhatsApp.</title>
        <meta
          name="description"
          content="Lihaxa connects you to verified doctors in minutes through WhatsApp. Powered by ALLI, our AI health companion. Affordable, accessible healthcare for everyone in Africa."
        />
        <meta property="og:title" content="Lihaxa — Real Doctors. Right Inside WhatsApp." />
        <meta
          property="og:description"
          content="Connect with verified doctors in minutes, powered by ALLI. No app needed — just WhatsApp."
        />
        <link rel="canonical" href="https://lihaxa.com/" />
      </Helmet>

      <Hero />
      <WhyLihaxa />
      <HowItWorks />
      <WalletTrust />
      <About />
      <CTA />
    </>
  );
}