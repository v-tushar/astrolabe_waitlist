import { useState, useEffect, useRef } from 'react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const TIMELINE_OPTIONS = [
  { value: '', label: 'Select timeline...' },
  { value: 'ASAP', label: 'ASAP' },
  { value: '3-6 months', label: '3-6 months' },
  { value: '6-12 months', label: '6-12 months' },
  { value: '1+ year', label: '1+ year' },
];

export const WaitlistForm = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    moving_from: '',
    moving_to: '',
    timeline: '',
    biggest_challenge: '',
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    // Client-side validation
    if (!formData.full_name.trim() || !formData.email.trim() || !formData.moving_from.trim() || !formData.moving_to.trim() || !formData.timeline) {
      setStatus('error');
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(`${BACKEND_URL}/api/waitlist/relocator`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'Something went wrong. Please try again.');
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section
      id="waitlist"
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="section-badge mb-4 inline-block">Get Early Access</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl text-white tracking-[-0.02em] leading-tight mb-3">
            Be first to try Astrolabe
          </h2>
          <p className="font-body text-base text-white/55">
            Join the waitlist and tell us where you want to move. Launching April 19th.
          </p>
        </div>

        <div className="glass-card liquid-glass p-6 sm:p-8">
          {status === 'success' ? (
            <div data-testid="relocator-success-message" className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-[rgba(45,196,170,0.1)] border border-[rgba(45,196,170,0.2)] flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[rgb(45,196,170)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading italic text-2xl text-white mb-2">You're on the list!</h3>
              <p className="font-body text-sm text-white/55">We'll notify you on April 19th.</p>
            </div>
          ) : (
            <form data-testid="relocator-waitlist-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Full Name *</label>
                <input
                  data-testid="form-field-relocator-full-name"
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Email *</label>
                <input
                  data-testid="form-field-relocator-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="you@email.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-sm text-white/70 mb-1.5">Moving From *</label>
                  <input
                    data-testid="form-field-relocator-moving-from"
                    type="text"
                    name="moving_from"
                    value={formData.moving_from}
                    onChange={handleChange}
                    className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                    placeholder="Current city/country"
                    required
                  />
                </div>
                <div>
                  <label className="block font-body text-sm text-white/70 mb-1.5">Moving To *</label>
                  <input
                    data-testid="form-field-relocator-moving-to"
                    type="text"
                    name="moving_to"
                    value={formData.moving_to}
                    onChange={handleChange}
                    className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                    placeholder="Destination city/country"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Timeline *</label>
                <select
                  data-testid="form-field-relocator-timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="glass-select w-full px-4 py-3 rounded-xl font-body text-sm"
                  required
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} style={{ background: '#111', color: '#fff' }}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Biggest Challenge (optional)</label>
                <textarea
                  data-testid="form-field-relocator-challenge"
                  name="biggest_challenge"
                  value={formData.biggest_challenge}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm resize-none"
                  rows={3}
                  placeholder="What worries you most about relocating?"
                />
              </div>

              {status === 'error' && (
                <p data-testid="relocator-error-message" className="font-body text-sm text-red-400">
                  {errorMsg}
                </p>
              )}

              <button
                data-testid="relocator-waitlist-submit-button"
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-7 py-3.5 rounded-full bg-white text-black font-body font-semibold text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
