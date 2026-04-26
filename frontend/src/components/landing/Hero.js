import { useEffect, useRef, useState, useCallback } from 'react';
import { Globe } from '@/components/landing/Globe';

const STATS = [
  { value: 63, label: 'Visa Programs' },
  { value: 21, label: 'Countries' },
  { value: 43, label: 'Government Sources' },
];

export const Hero = () => {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState(STATS.map(() => 0));
  const [countStarted, setCountStarted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 1024);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const animateCounters = useCallback(() => {
    if (countStarted) return;
    setCountStarted(true);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCounters(STATS.map((s) => s.value));
      return;
    }
    const duration = 900;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounters(STATS.map((s) => Math.round(eased * s.value)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [countStarted]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) animateCounters();
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [animateCounters]);

  const headline = 'Move anywhere in the world — without the confusion';
  const words = headline.split(' ');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-black pt-20 pb-16"
    >
      {/* Globe - mobile: behind content with reduced opacity; desktop: right column */}
      {!isDesktop && (
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 scale-[0.7]">
          <div className="w-full h-full">
            <Globe />
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge - plain text, thin border, no emoji */}
            <div className="inline-flex mb-6">
              <span className="section-badge">
                AI-powered international relocation
              </span>
            </div>

            {/* Headline - Playfair Display 900 italic, pure white, no gradient */}
            <h1
              className={`word-reveal font-heading font-black italic text-4xl sm:text-5xl lg:text-7xl text-white tracking-[-0.03em] leading-[0.92] mb-6 ${isVisible ? 'is-visible' : ''}`}
            >
              {words.map((word, i) => (
                <span key={i} className="mr-[0.3em]">
                  {word}
                </span>
              ))}
            </h1>

            {/* Subheading */}
            <p className="font-body text-base md:text-lg text-white/60 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 font-light">
              Astrolabe helps you navigate visas, housing, and trusted relocation
              experts in one seamless platform.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <button
                data-testid="hero-join-waitlist-button"
                onClick={() => scrollTo('waitlist')}
                className="px-7 py-3.5 rounded-full bg-white text-black font-body font-medium text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
              >
                Join the Waitlist
              </button>
              <button
                data-testid="hero-list-services-button"
                onClick={() => scrollTo('providers')}
                className="px-7 py-3.5 rounded-full glass-button text-white/90 font-body font-medium text-sm cursor-pointer"
              >
                List Your Services
              </button>
            </div>

            {/* Trust line */}
            <p className="font-body text-sm text-white/40 mb-8 font-light">
              Built for relocators, digital professionals, families, and trusted
              service providers.
            </p>

            {/* Stats */}
            <div
              ref={statsRef}
              data-testid="hero-stats"
              className="flex flex-wrap gap-6 sm:gap-10 justify-center lg:justify-start"
            >
              {STATS.map((stat, i) => (
                <div key={stat.label} data-testid={`hero-stat-${i}`} className="text-center lg:text-left">
                  <div className="stat-number font-heading font-black italic text-3xl sm:text-4xl text-white">
                    {counters[i]}
                  </div>
                  <div className="font-body text-sm text-white/45 mt-1 font-light">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Three.js Globe - desktop only */}
          {isDesktop && (
            <div className="flex-shrink-0 w-[520px] h-[520px] relative">
              <Globe />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
