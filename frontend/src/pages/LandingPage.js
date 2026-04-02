import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { PainPoints } from '@/components/landing/PainPoints';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { DualAudience } from '@/components/landing/DualAudience';
import { Features } from '@/components/landing/Features';
import { VisualStorytelling } from '@/components/landing/VisualStorytelling';
import { WaitlistForm } from '@/components/landing/WaitlistForm';
import { ProviderForm } from '@/components/landing/ProviderForm';
import { FAQ } from '@/components/landing/FAQ';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-body">
      <Navbar />
      <Hero />
      <PainPoints />
      <HowItWorks />
      <DualAudience />
      <Features />
      <VisualStorytelling />
      <WaitlistForm />
      <ProviderForm />
      <FAQ />
      <Footer />
    </div>
  );
}
