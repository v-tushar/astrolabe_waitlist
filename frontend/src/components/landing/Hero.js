import { useEffect, useRef, useState, useCallback } from 'react';

const PARTICLES_COUNT = 120;
const STATS = [
  { value: 63, label: 'Visa Programs' },
  { value: 21, label: 'Countries' },
  { value: 43, label: 'Government Sources' },
];

const floatingLabels = [
  { text: 'Visa', top: '15%', left: '-12%', delay: '0s' },
  { text: 'Housing', top: '60%', left: '-15%', delay: '0.8s' },
  { text: 'Legal', top: '8%', right: '-10%', delay: '1.2s' },
  { text: 'Insurance', top: '55%', right: '-14%', delay: '0.4s' },
  { text: 'Community', top: '82%', left: '10%', delay: '1.6s' },
];

export const Hero = () => {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState(STATS.map(() => 0));
  const [countStarted, setCountStarted] = useState(false);

  // Word-by-word reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Count-up animation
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

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [countStarted]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [animateCounters]);

  const headline = 'Move anywhere in the world — without the confusion';
  const words = headline.split(' ');

  // Generate particles
  const particles = Array.from({ length: PARTICLES_COUNT }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: [1, 1.5, 2][i % 3],
    duration: `${6 + Math.random() * 8}s`,
    delay: `${Math.random() * 5}s`,
    opacity: 0.1 + Math.random() * 0.25,
  }));

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20 pb-16"
    >
      {/* Atmospheric gradient */}
      <div className="absolute inset-0 polar-route-gradient opacity-60 pointer-events-none" />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex mb-6">
              <span className="section-badge">
                AI-powered international relocation
              </span>
            </div>

            {/* Headline with word-by-word reveal */}
            <h1
              className={`word-reveal font-heading italic text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.02em] leading-[1.1] mb-6 ${isVisible ? 'is-visible' : ''}`}
            >
              {words.map((word, i) => (
                <span key={i} className="mr-[0.3em]">
                  {word}
                </span>
              ))}
            </h1>

            {/* Subheading */}
            <p className="font-body text-base md:text-lg text-white/65 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Astrolabe helps you navigate visas, housing, and trusted relocation
              experts in one seamless platform.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <button
                data-testid="hero-join-waitlist-button"
                onClick={() => scrollTo('waitlist')}
                className="px-7 py-3.5 rounded-full bg-white text-black font-body font-semibold text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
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
            <p className="font-body text-sm text-white/45 mb-8">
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
                  <div className="stat-number font-heading italic text-3xl sm:text-4xl text-white">
                    {counters[i]}
                  </div>
                  <div className="font-body text-sm text-white/50 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Globe */}
          <div className="flex-shrink-0 relative">
            <div className="globe-container">
              <div className="globe">
                <div className="globe-grid" />
                {/* Horizontal lines */}
                <div
                  className="absolute w-full border-t border-white/[0.04]"
                  style={{ top: '30%' }}
                />
                <div
                  className="absolute w-full border-t border-white/[0.04]"
                  style={{ top: '50%' }}
                />
                <div
                  className="absolute w-full border-t border-white/[0.04]"
                  style={{ top: '70%' }}
                />
                {/* City dots */}
                <div className="city-dot" style={{ top: '30%', left: '25%' }} />
                <div className="city-dot" style={{ top: '40%', left: '55%' }} />
                <div className="city-dot" style={{ top: '55%', left: '35%' }} />
                <div className="city-dot" style={{ top: '35%', left: '70%' }} />
                <div className="city-dot" style={{ top: '60%', left: '65%' }} />
              </div>

              {/* Route arcs SVG */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 380 380"
              >
                <path
                  d="M95,114 Q190,60 266,152"
                  fill="none"
                  stroke="rgba(45,196,170,0.3)"
                  strokeWidth="1.5"
                  strokeDasharray="300"
                  style={{ animation: 'routeDash 4s linear infinite' }}
                />
                <path
                  d="M133,190 Q200,120 247,228"
                  fill="none"
                  stroke="rgba(64,156,255,0.25)"
                  strokeWidth="1.5"
                  strokeDasharray="300"
                  style={{ animation: 'routeDash 5s linear infinite', animationDelay: '1s' }}
                />
              </svg>

              {/* Floating labels */}
              {floatingLabels.map((label) => (
                <div
                  key={label.text}
                  className="floating-label hidden lg:block"
                  style={{
                    top: label.top,
                    left: label.left,
                    right: label.right,
                    animationDelay: label.delay,
                  }}
                >
                  {label.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
