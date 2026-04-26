import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-white font-body">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition-colors mb-12">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <h1 className="font-heading font-black italic text-4xl sm:text-5xl text-white tracking-[-0.02em] leading-tight mb-4">
          Terms of Service
        </h1>
        <p className="font-body text-sm text-white/40 mb-12">Last updated: April 19, 2025</p>

        <div className="space-y-10 font-body text-[15px] text-white/60 leading-relaxed font-light">
          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the Astrolabe website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">2. Description of Service</h2>
            <p>Astrolabe is an AI-powered international relocation platform that helps individuals plan and execute moves abroad, and connects them with trusted service providers including immigration lawyers, relocation consultants, real estate agents, and tax advisors.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">3. Waitlist &amp; Pre-Launch</h2>
            <p>Astrolabe is currently in pre-launch. By joining our waitlist, you are expressing interest in our platform. Joining the waitlist does not guarantee access, specific features, or any particular launch timeline.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">4. Service Provider Applications</h2>
            <p>Service providers who apply through our platform are subject to a review process. Submitting an application does not guarantee acceptance into the Astrolabe network. We reserve the right to approve or decline any application at our discretion.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">5. User Conduct</h2>
            <p>You agree to provide accurate and truthful information when using our forms and services. You agree not to misuse our platform, submit fraudulent information, or attempt to interfere with the operation of our services.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">6. Intellectual Property</h2>
            <p>All content on the Astrolabe website, including text, graphics, logos, design, and software, is the property of Astrolabe and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">7. Disclaimer</h2>
            <p>Astrolabe provides information and tools to assist with relocation planning. We do not provide legal, financial, or immigration advice. Always consult qualified professionals for decisions related to visas, immigration, tax, and legal matters.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">8. Limitation of Liability</h2>
            <p>Astrolabe shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services, even if we have been advised of the possibility of such damages.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">9. Changes to Terms</h2>
            <p>We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to this page. Your continued use of our services constitutes acceptance of the modified terms.</p>
          </section>

          <section>
            <h2 className="font-heading font-bold italic text-xl text-white mb-3">10. Contact</h2>
            <p>For questions about these Terms of Service, please contact us at <a href="mailto:tusharvantaram1@gmail.com" className="text-[#4488ff] hover:underline">tusharvantaram1@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
