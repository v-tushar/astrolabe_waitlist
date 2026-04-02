import { useEffect, useRef, useState } from 'react';
import { UserCheck, Briefcase } from 'lucide-react';

export const DualAudience = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* For Relocators */}
          <div
            id="for-relocators"
            data-testid="audience-relocators-panel"
            className="glass-card liquid-glass p-8 sm:p-10 flex flex-col"
          >
            <div className="w-12 h-12 rounded-2xl bg-[rgba(45,196,170,0.08)] border border-[rgba(45,196,170,0.15)] flex items-center justify-center mb-6">
              <UserCheck size={24} className="text-[rgb(45,196,170)]" />
            </div>
            <h3 className="font-heading italic text-2xl sm:text-3xl text-white mb-3">
              For people moving abroad
            </h3>
            <p className="font-body text-base text-white/60 leading-relaxed mb-8 flex-1">
              Explore countries, understand what you need, and join the waitlist
              for a smarter relocation experience.
            </p>
            <button
              data-testid="audience-relocators-cta-button"
              onClick={() => scrollTo('waitlist')}
              className="self-start px-7 py-3 rounded-full bg-white text-black font-body font-semibold text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
            >
              Join Waitlist
            </button>
          </div>

          {/* For Providers */}
          <div
            id="for-providers"
            data-testid="audience-providers-panel"
            className="glass-card liquid-glass p-8 sm:p-10 flex flex-col"
          >
            <div className="w-12 h-12 rounded-2xl bg-[rgba(64,156,255,0.08)] border border-[rgba(64,156,255,0.15)] flex items-center justify-center mb-6">
              <Briefcase size={24} className="text-[rgb(64,156,255)]" />
            </div>
            <h3 className="font-heading italic text-2xl sm:text-3xl text-white mb-3">
              For lawyers, consultants, and relocation experts
            </h3>
            <p className="font-body text-base text-white/60 leading-relaxed mb-8 flex-1">
              Get discovered by high-intent international clients and become part
              of the Astrolabe network.
            </p>
            <button
              data-testid="audience-providers-cta-button"
              onClick={() => scrollTo('providers')}
              className="self-start px-7 py-3 rounded-full glass-button text-white/90 font-body font-medium text-sm cursor-pointer"
            >
              List Your Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
