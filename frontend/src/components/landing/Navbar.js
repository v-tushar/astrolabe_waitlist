import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'For Relocators', href: '#for-relocators' },
  { label: 'For Providers', href: '#for-providers' },
  { label: 'FAQs', href: '#faqs' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'why', 'how-it-works', 'for-relocators', 'for-providers', 'platform', 'waitlist', 'providers', 'faqs'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  const isActive = (href) => {
    const id = href.replace('#', '');
    return activeSection === id;
  };

  return (
    <>
      <nav
        data-testid="navbar"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-nav rounded-full px-4 sm:px-6 py-3 flex items-center justify-between w-[calc(100%-2rem)] max-w-5xl transition-all duration-300 ${scrolled ? 'glass-nav-scrolled' : ''}`}
      >
        {/* Wordmark */}
        <button
          onClick={() => scrollTo('#hero')}
          className="font-heading italic text-xl sm:text-2xl text-white tracking-tight cursor-pointer bg-transparent border-none"
        >
          Astrolabe
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              data-testid={`navbar-link-${link.href.replace('#', '')}`}
              onClick={() => scrollTo(link.href)}
              className={`relative px-3 py-1.5 text-sm font-body font-medium rounded-full transition-colors duration-200 bg-transparent border-none cursor-pointer ${
                isActive(link.href)
                  ? 'text-white'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[rgb(45,196,170)]" />
              )}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button
          data-testid="navbar-primary-cta-button"
          onClick={() => scrollTo('#waitlist')}
          className="hidden md:inline-flex items-center px-5 py-2 rounded-full bg-white text-black text-sm font-body font-semibold hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none"
        >
          Join Waitlist
        </button>

        {/* Mobile hamburger */}
        <button
          data-testid="navbar-mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-white bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/90 backdrop-blur-xl pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-left px-4 py-3 rounded-xl text-lg font-body bg-transparent border-none cursor-pointer ${
                  isActive(link.href)
                    ? 'text-white bg-white/5'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#waitlist')}
              className="mt-4 px-5 py-3 rounded-full bg-white text-black text-base font-body font-semibold cursor-pointer border-none"
            >
              Join Waitlist
            </button>
            <button
              onClick={() => scrollTo('#providers')}
              className="px-5 py-3 rounded-full glass-button text-white/90 text-base font-body font-medium cursor-pointer"
            >
              List Your Services
            </button>
          </div>
        </div>
      )}
    </>
  );
};
