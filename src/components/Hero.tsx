import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden"
    >
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
      
      {/* Decorative V symbol */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className="text-[400px] font-bold text-accent tracking-wider">V</div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Venny Studio
          <br />
          <span className="text-accent">Artık Daha Güçlü</span>
        </h1>
        
        <p className="text-lg md:text-xl text-secondary-text max-w-2xl mx-auto mb-12">
          Medya, organizasyon ve reklam dünyasında markanızı bir adım öne taşıyoruz.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
            Projelerimizi Keşfet
          </Button>
          <Button variant="secondary" size="lg" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
            Biz Kimiz?
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};
