import { useEffect, useRef, useState } from 'react';
import { Search, Lock, BadgeCheck, ListChecks, Building2, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Visa Guidance',
    description: 'Search 63 verified visa programs with difficulty ratings and official government sources.',
  },
  {
    icon: Lock,
    title: 'Secure Document Vault',
    description: 'Store and organize all critical relocation documents in one encrypted place.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Provider Marketplace',
    description: 'Connect with vetted immigration lawyers, agents, and consultants.',
  },
  {
    icon: ListChecks,
    title: 'Relocation Timeline',
    description: 'Track every step of your move with a structured, personalized checklist.',
  },
  {
    icon: Building2,
    title: 'Housing & Destination Support',
    description: 'Cost of living, safety, healthcare, and salary data for 21 countries.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Matching',
    description: 'Get personalized visa and destination recommendations based on your profile.',
  },
];

export const Features = () => {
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

  return (
    <section
      id="platform"
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-badge mb-4 inline-block">Platform</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.02em] leading-tight">
            Everything you need to relocate — in one intelligent system.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                data-testid={`feature-card-${i}`}
                className="glass-card liquid-glass p-6 sm:p-7"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[rgb(45,196,170)]" />
                </div>
                <h3 className="font-heading italic text-xl text-white mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-sm text-white/55 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
