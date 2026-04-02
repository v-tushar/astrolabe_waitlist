import { useEffect, useRef, useState } from 'react';

export const Footer = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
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
      {/* Final CTA */}
      <section
        ref={sectionRef}
        className={`reveal-section py-20 sm:py-28 lg:py-32 bg-black ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
            Your next country starts here.
          </h2>
          <p className="font-body text-base text-white/55 mb-8 max-w-xl mx-auto">
            Relocation doesn't have to feel impossible. Astrolabe is building a better way.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo('waitlist')}
              className="px-8 py-3.5 rounded-full bg-white text-black font-body font-semibold text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
            >
              Join Waitlist
            </button>
            <button
              onClick={() => scrollTo('providers')}
              className="px-8 py-3.5 rounded-full glass-button text-white/90 font-body font-medium text-sm cursor-pointer"
            >
              List Your Services
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-heading italic text-xl text-white">
              Astrolabe
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors">
                Privacy
              </a>
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors">
                Terms
              </a>
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors">
                Contact
              </a>
            </div>
            <p className="font-body text-xs text-white/30">
              © 2025 Astrolabe. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
