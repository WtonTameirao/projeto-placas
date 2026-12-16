import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Benefits } from '@/components/sections/Benefits';
import { Product } from '@/components/sections/Product';
import { Segments } from '@/components/sections/Segments';
import { Offer } from '@/components/sections/Offer';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';
import { WhatsAppFloat } from '@/components/sections/WhatsAppFloat';
import { Footer } from '@/components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-primary-dark font-sans antialiased">
      <Navbar />
      <WhatsAppFloat />

      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <Product />
        <Segments />
        <Offer />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}