import React from 'react';
import { Button } from './Button';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="aspect-[4/3] bg-secondary-background border border-accent/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-accent mb-4">V</div>
                <p className="text-secondary-text">Event Image Placeholder</p>
              </div>
            </div>
            {/* Decorative gold corner */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-accent" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-accent" />
          </div>

          {/* Content side */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Venny Studio – Fikirlerin Ötesinde
            </h2>
            <div className="w-24 h-1 bg-accent mb-8" />
            
            <p className="text-secondary-text text-lg leading-relaxed mb-8">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getiren Venny Studio, 
              medya, organizasyon ve reklam alanlarında markalara ve topluluklara değer katmak için var.
            </p>

            <p className="text-secondary-text text-lg leading-relaxed mb-8">
              Her projede mükemmelliği hedefliyor, yenilikçi çözümlerle markaların hikayesini 
              etkileyici bir şekilde anlatıyoruz.
            </p>

            <Button variant="outline" size="md">
              Daha Fazla Bilgi
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
