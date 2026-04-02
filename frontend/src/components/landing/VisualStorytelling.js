import { useEffect, useRef, useState } from 'react';
import { FileCheck2, Route, Home, UserCheck } from 'lucide-react';

const storyCards = [
  { icon: FileCheck2, title: 'Document Checkpoint', desc: 'Passport, visa, ID — all verified' },
  { icon: Route, title: 'Route Planning', desc: 'Flights, logistics, timelines mapped' },
  { icon: Home, title: 'Arrival Setup', desc: 'Housing, utilities, bank accounts ready' },
  { icon: UserCheck, title: 'Provider Match', desc: 'Legal, tax, and relocation experts assigned' },
];

export const VisualStorytelling = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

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

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.5)));
        setScrollY(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-32 bg-black overflow-hidden ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
            The operating system for moving across borders.
          </h2>
          <p className="font-body text-base text-white/55 max-w-2xl mx-auto">
            From complexity to clarity — Astrolabe helps you see the whole path.
          </p>
        </div>

        {/* Floating stacked cards */}
        <div className="relative flex flex-col items-center gap-5">
          {storyCards.map((card, i) => {
            const Icon = card.icon;
            const yOffset = scrollY * (20 + i * 8);
            const rotation = (i - 1.5) * 1.5;

            return (
              <div
                key={card.title}
                className="story-card glass-card liquid-glass p-6 w-full max-w-md"
                style={{
                  transform: `translateY(${-yOffset}px) rotate(${rotation}deg)`,
                  zIndex: storyCards.length - i,
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-[rgb(45,196,170)]" />
                  </div>
                  <div>
                    <h4 className="font-heading italic text-lg text-white">
                      {card.title}
                    </h4>
                    <p className="font-body text-sm text-white/50">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
