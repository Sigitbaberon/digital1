
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CoupleNames } from '../types';

interface FooterProps {
    coupleNames: CoupleNames;
}

export const Footer: React.FC<FooterProps> = ({ coupleNames }) => {
  return (
    <footer className="py-20 bg-[#212121] text-center">
      <AnimatedSection>
        <p className="text-gray-400 mb-6 max-w-3xl mx-auto leading-relaxed">
          Tiada yang dapat kami ungkapkan selain rasa terima kasih dari hati yang tulus atas kehadiran dan doa restu Bapak/Ibu/Saudara/i.
          <br />
          Semoga hari istimewa yang kami bagikan ini menjadi kenangan manis bagi kita semua.
        </p>
        <h3 className="font-serif text-5xl gold-gradient-text mt-8">
          {coupleNames.groom} & {coupleNames.bride}
        </h3>
        <p className="text-sm text-gray-500 mt-16">© {new Date().getFullYear()} | The Wedding of {coupleNames.groom} & {coupleNames.bride}</p>
      </AnimatedSection>
    </footer>
  );
};
