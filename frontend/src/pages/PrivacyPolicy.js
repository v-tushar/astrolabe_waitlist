import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white font-body">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition-colors mb-12">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <h1 className="font-heading font-black italic text-4xl sm:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
          Privacy Policy
        </h1>
        <p className="font-body text-sm text-white/40 mb-12">Last updated: April 19, 2025</p>

        <div className="space-y-10 font-body text-[15px] text-white/60 leading-relaxed font-light">
          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">1. Information We Collect</h2>
            <p>When you join our waitlist or apply as a service provider, we collect the personal information you submit through our forms, including your name, email address, current and intended locations, relocation timeline, company name, service type, phone number, and any additional messages you provide.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Manage our waitlist and notify you about our launch</li>
              <li>Review and respond to service provider applications</li>
              <li>Communicate with you about Astrolabe, including product updates and relevant information</li>
              <li>Improve and develop our platform and services</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">3. Data Storage &amp; Security</h2>
            <p>Your data is stored securely in our database systems. We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">4. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our platform, provided they agree to keep your information confidential.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">5. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information at any time. To exercise these rights, please contact us at <a href="mailto:tusharvantaram1@gmail.com" className="text-[#4488ff] hover:underline">tusharvantaram1@gmail.com</a>.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">6. Cookies</h2>
            <p>Our landing page does not use cookies or third-party tracking technologies.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">7. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">8. Contact</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:tusharvantaram1@gmail.com" className="text-[#4488ff] hover:underline">tusharvantaram1@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
