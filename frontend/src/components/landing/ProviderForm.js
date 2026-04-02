import { useState, useEffect, useRef } from 'react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const SERVICE_TYPE_OPTIONS = [
  { value: '', label: 'Select service type...' },
  { value: 'Immigration Lawyer', label: 'Immigration Lawyer' },
  { value: 'Paralegal', label: 'Paralegal' },
  { value: 'Real Estate Agent', label: 'Real Estate Agent' },
  { value: 'Relocation Consultant', label: 'Relocation Consultant' },
  { value: 'Tax Advisor', label: 'Tax Advisor' },
  { value: 'Other', label: 'Other' },
];

export const ProviderForm = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    company: '',
    service_type: '',
    countries_covered: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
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

    if (!formData.full_name.trim() || !formData.company.trim() || !formData.service_type || !formData.countries_covered.trim() || !formData.email.trim()) {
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
      const res = await fetch(`${BACKEND_URL}/api/waitlist/provider`, {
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
      id="providers"
      ref={sectionRef}
      className={`reveal-section py-20 sm:py-24 lg:py-28 bg-black ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="section-badge mb-4 inline-block">Partner With Astrolabe</span>
          <h2 className="font-heading italic text-3xl sm:text-4xl text-white tracking-[-0.02em] leading-tight mb-3">
            Join the trusted relocation network
          </h2>
          <p className="font-body text-base text-white/55">
            Lawyers, consultants, real estate experts, tax advisors, and relocation professionals can apply here.
          </p>
        </div>

        <div className="glass-card liquid-glass p-6 sm:p-8">
          {status === 'success' ? (
            <div data-testid="provider-success-message" className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-[rgba(64,156,255,0.1)] border border-[rgba(64,156,255,0.2)] flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[rgb(64,156,255)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading italic text-2xl text-white mb-2">Application received!</h3>
              <p className="font-body text-sm text-white/55">We'll be in touch within 48 hours.</p>
            </div>
          ) : (
            <form data-testid="provider-waitlist-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Full Name *</label>
                <input
                  data-testid="form-field-provider-full-name"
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
                <label className="block font-body text-sm text-white/70 mb-1.5">Company *</label>
                <input
                  data-testid="form-field-provider-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="Your company name"
                  required
                />
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Service Type *</label>
                <select
                  data-testid="form-field-provider-service-type"
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleChange}
                  className="glass-select w-full px-4 py-3 rounded-xl font-body text-sm"
                  required
                >
                  {SERVICE_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} style={{ background: '#111', color: '#fff' }}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Countries Covered *</label>
                <input
                  data-testid="form-field-provider-countries"
                  type="text"
                  name="countries_covered"
                  value={formData.countries_covered}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="Which countries do you operate in?"
                  required
                />
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Email *</label>
                <input
                  data-testid="form-field-provider-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="you@email.com"
                  required
                />
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Phone (optional)</label>
                <input
                  data-testid="form-field-provider-phone"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm"
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div>
                <label className="block font-body text-sm text-white/70 mb-1.5">Message (optional)</label>
                <textarea
                  data-testid="form-field-provider-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="glass-input w-full px-4 py-3 rounded-xl font-body text-sm resize-none"
                  rows={3}
                  placeholder="Tell us about your practice"
                />
              </div>

              {status === 'error' && (
                <p data-testid="provider-error-message" className="font-body text-sm text-red-400">
                  {errorMsg}
                </p>
              )}

              <button
                data-testid="provider-waitlist-submit-button"
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-7 py-3.5 rounded-full bg-white text-black font-body font-semibold text-sm hover:bg-white/90 transition-colors duration-200 cursor-pointer border-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Applying...' : 'Apply as a Provider'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
