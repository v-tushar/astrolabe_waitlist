import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const faqData = [
  {
    question: 'What is Astrolabe?',
    answer: 'Astrolabe is an all-in-one platform that simplifies international relocation — combining visa intelligence, market data, legal connections, and job opportunities in one place.',
  },
  {
    question: 'Who is it for?',
    answer: 'Anyone planning to move abroad — digital nomads, families, retirees, students, and professionals. Also for service providers who work with international movers.',
  },
  {
    question: 'When are you launching?',
    answer: 'We are launching on April 19th, 2025. Join the waitlist to be first in.',
  },
  {
    question: 'What kinds of providers can join?',
    answer: 'Immigration lawyers, paralegals, real estate agents, relocation consultants, tax advisors, and any professional who works with people moving internationally.',
  },
  {
    question: 'Is Astrolabe available globally?',
    answer: 'Our initial launch covers 21 countries across Europe and Asia, with rapid expansion planned for Latin America, the Middle East, and beyond.',
  },
  {
    question: 'How do I join early?',
    answer: 'Fill out the waitlist form above. We will notify you on launch day with full access instructions.',
  },
];

export const FAQ = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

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

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      id="faqs"
      ref={sectionRef}
      data-testid="faq"
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="section-badge mb-4 inline-block">FAQs</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl text-white tracking-[-0.02em] leading-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqData.map((item, i) => (
            <div
              key={i}
              data-testid={`faq-item-${i}`}
              className="faq-item"
            >
              <button
                className="faq-trigger"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`text-white/40 transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className={`faq-content ${openIndex === i ? 'is-open' : ''}`}>
                <div className="faq-content-inner">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
