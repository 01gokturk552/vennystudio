import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Statistics } from '@/components/Statistics';
import { Partners } from '@/components/Partners';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Services />
      <About />
      <Projects />
      <Statistics />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
}
