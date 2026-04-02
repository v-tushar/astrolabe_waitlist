import { useEffect, useRef, useState } from 'react';
import { Globe, BookOpen, Users, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Globe,
    number: '01',
    title: 'Choose your destination',
    description: 'Explore countries and discover where you belong.',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Understand requirements',
    description: 'Get visa details, costs, and timelines instantly.',
  },
  {
    icon: Users,
    number: '03',
    title: 'Match with trusted providers',
    description: 'Connect with vetted lawyers and consultants.',
  },
  {
    icon: ArrowRight,
    number: '04',
    title: 'Move with clarity',
    description: 'Track every step with your personalized plan.',
  },
];

export const HowItWorks = () => {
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
      id="how-it-works"
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-badge mb-4 inline-block">How It Works</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
            Astrolabe turns global relocation into a guided journey.
          </h2>
          <p className="font-body text-base text-white/55 max-w-2xl mx-auto">
            From planning and paperwork to expert connections, every step is structured and simplified.
          </p>
        </div>

        {/* Steps - horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  data-testid={`how-step-${i}`}
                  className="relative text-center"
                >
                  <div className="glass-card liquid-glass p-6 h-full">
                    {/* Step number + icon */}
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-5">
                      <Icon size={22} className="text-[rgb(45,196,170)]" />
                    </div>
                    <div className="font-body text-xs text-white/30 tracking-widest uppercase mb-2">
                      Step {step.number}
                    </div>
                    <h3 className="font-heading italic text-lg text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-white/55">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
