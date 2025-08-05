
import React from 'react';
import { ChevronDownIcon } from './icons';
import { CoupleNames } from '../types';

interface HeroSectionProps {
  coupleNames: CoupleNames;
  weddingDate: Date;
  heroImage: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ coupleNames, weddingDate, heroImage }) => {
  const formattedDate = weddingDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section 
      className="h-screen flex flex-col items-center justify-center text-center text-white relative bg-cover bg-center bg-fixed"
      style={{backgroundImage: `url('${heroImage}')`}}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 p-4">
        <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase mb-4">
          Save The Date
        </h2>
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-4">
          <span className="gold-gradient-text">{coupleNames.groom}</span>
          <span className="text-4xl md:text-6xl mx-2 md:mx-4">&</span>
          <span className="gold-gradient-text">{coupleNames.bride}</span>
        </h1>
        <p className="text-xl md:text-2xl tracking-wider">{formattedDate}</p>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-sm uppercase tracking-widest">Scroll Down</span>
        <ChevronDownIcon className="w-8 h-8 mt-2 animate-bounce-slow" />
      </div>
    </section>
  );
};
