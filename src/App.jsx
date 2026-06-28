import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import WhySection from './components/WhySection';
import Outcomes from './components/Outcomes';
import CurriculumTimeline from './components/CurriculumTimeline';
import LearnGrid from './components/LearnGrid';
import ExperienceSection from './components/ExperienceSection';
import StatsSection from './components/StatsSection';
import Testimonials from './components/Testimonials';
import Roadmap from './components/Roadmap';
import PricingSection from './components/PricingSection';
import FAQs from './components/FAQs';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ScrollTopButton from './components/ScrollTopButton';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 48);
      setProgress(docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-900">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-slate-200/50">
        <div className="h-full rounded-full bg-brand" style={{ width: `${progress}%` }} />
      </div>
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <TrustedBy />
        <WhySection />
        <Outcomes />
        <CurriculumTimeline />
        <LearnGrid />
        <ExperienceSection />
        <StatsSection />
        <Testimonials />
        <Roadmap />
        <PricingSection />
        <FAQs />
        <FinalCTA />
      </main>
      <Footer />
      <ScrollTopButton />
      <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-40 mx-auto max-w-7xl items-center justify-between gap-4 rounded-t-3xl border border-slate-200 bg-white/96 px-5 py-4 shadow-soft sm:hidden">
        <div>
          <p className="text-sm font-semibold text-slate-900">Secure your seat</p>
          <p className="text-xs text-slate-500">Limited premium enrollment</p>
        </div>
        <a href="#pricing" className="inline-flex items-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-deep">
          Enroll
        </a>
      </div>
    </div>
  );
}

export default App;
