import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Statistics } from '@/components/Statistics';
import { Partners } from '@/components/Partners';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Navigation />
      <Hero />
      <Services />
      <About />
      <Projects />
      <Statistics />
      <Partners />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
