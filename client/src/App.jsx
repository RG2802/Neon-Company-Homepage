import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import {
  Services, Products, Procurement, WhyProcurement, Documentation, Customs, Quality,
  SupplyChain, Process, Warehousing, Network, WhyNeon,
} from './components/Sections.jsx';
import Reviews from './components/Reviews.jsx';
import Enquiry from './components/Enquiry.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [enquiry, setEnquiry] = useState({ tab: 'quote', prefill: {} });

  // Switch the final enquiry form to a tab (optionally prefilled) and scroll to it.
  const openEnquiry = useCallback((tab, prefill = {}) => {
    setEnquiry({ tab, prefill });
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const onQuote = useCallback((prefill) => openEnquiry('quote', prefill && prefill.category ? prefill : {}), [openEnquiry]);
  const onPartner = useCallback(
    (role, tab = 'partner') => openEnquiry(tab, tab === 'partner' ? { role } : {}),
    [openEnquiry]
  );

  // Reveal-on-scroll. Content is visible by default when JS or IntersectionObserver is unavailable.
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#services">Skip to content</a>
      <Header onQuote={() => onQuote()} />
      <main>
        <Hero onQuote={() => onQuote()} />
        <Services />
        <Products onQuote={onQuote} />
        <Procurement />
        <WhyProcurement />
        <Documentation />
        <Customs />
        <Quality />
        <SupplyChain />
        <Process />
        <Warehousing />
        <Network onPartner={onPartner} />
        <WhyNeon />
        <Reviews />
        <Enquiry tab={enquiry.tab} prefill={enquiry.prefill} onTab={(t) => setEnquiry({ tab: t, prefill: {} })} />
      </main>
      <Footer onQuote={() => onQuote()} />
    </>
  );
}
