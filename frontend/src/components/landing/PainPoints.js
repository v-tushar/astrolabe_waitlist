import { useEffect, useRef, useState } from 'react';
import { FileText, MapPin, ShieldAlert, Layers } from 'lucide-react';

const painPoints = [
  {
    icon: FileText,
    title: 'Visa confusion',
    description: 'Requirements change constantly, and mistakes are expensive.',
  },
  {
    icon: MapPin,
    title: 'Housing uncertainty',
    description: 'Finding trustworthy options abroad is slow, risky, and overwhelming.',
  },
  {
    icon: ShieldAlert,
    title: 'No trusted guidance',
    description: 'People bounce between forums, agents, lawyers, and random websites.',
  },
  {
    icon: Layers,
    title: 'Too many disconnected tools',
    description: 'Documents, timelines, and decisions live everywhere except one place.',
  },
];

export const PainPoints = () => {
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

  return (
    <section
      id="why"
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-badge mb-4 inline-block">Why Astrolabe</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight">
            Relocation is fragmented, stressful, and full of guesswork.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {painPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                data-testid={`pain-point-${point.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="glass-card liquid-glass p-6 sm:p-7"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[rgb(45,196,170)]" />
                </div>
                <h3 className="font-heading italic text-xl text-white mb-2">
                  {point.title}
                </h3>
                <p className="font-body text-sm text-white/60 leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
