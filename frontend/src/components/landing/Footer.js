import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section
        ref={sectionRef}
        className={`reveal-section py-40 bg-black ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-black italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
            Your next country starts here.
          </h2>
          <p className="font-body text-base text-white/50 mb-8 max-w-xl mx-auto font-light">
            Relocation doesn't have to feel impossible. Astrolabe is building a better way.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo('waitlist')}
              className="px-8 py-3.5 rounded-full bg-white text-black font-body font-medium text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
            >
              Join Waitlist
            </button>
            <button
              onClick={() => scrollTo('providers')}
              className="px-8 py-3.5 rounded-full glass-button text-white/90 font-body font-normal text-sm cursor-pointer"
            >
              List Your Services
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-heading font-bold italic text-xl text-white">Astrolabe</div>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="font-body text-sm text-white/35 hover:text-white/60 transition-colors">Privacy</Link>
              <Link to="/terms" className="font-body text-sm text-white/35 hover:text-white/60 transition-colors">Terms</Link>
              <a href="mailto:tusharvantaram1@gmail.com" className="font-body text-sm text-white/35 hover:text-white/60 transition-colors">Contact</a>
            </div>
            <p className="font-body text-xs text-white/25">© 2025 Astrolabe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
