
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CoupleProfile } from '../types';

interface MeetTheCoupleSectionProps {
  coupleDetails: {
    groom: CoupleProfile;
    bride: CoupleProfile;
  };
}

const CoupleCard: React.FC<{ profile: CoupleProfile }> = ({ profile }) => (
    <div className="flex flex-col items-center text-center">
        <div className="relative w-48 h-48 md:w-64 md:h-64 mb-6">
            <div className="absolute inset-0 rounded-full gold-gradient-bg transform rotate-6 transition-transform duration-500 hover:rotate-0"></div>
            <img
                src={profile.imageUrl}
                alt={profile.name}
                className="relative w-full h-full object-cover rounded-full border-4 border-[#1a1a1a] shadow-2xl"
            />
        </div>
        <h3 className="font-display text-4xl md:text-5xl gold-gradient-text">{profile.name}</h3>
        <p className="font-serif text-lg text-white mt-2 mb-1">{profile.fullName}</p>
        <p className="text-gray-400 text-sm">{profile.parents}</p>
    </div>
);

export const MeetTheCoupleSection: React.FC<MeetTheCoupleSectionProps> = ({ coupleDetails }) => {
  return (
    <section className="py-20 md:py-28 bg-[#212121]">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl mb-16 gold-gradient-text">Mempelai yang Berbahagia</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-16 md:gap-8 items-start max-w-5xl mx-auto">
          <AnimatedSection className="flex justify-center">
            <CoupleCard profile={coupleDetails.groom} />
          </AnimatedSection>
           <AnimatedSection className="flex justify-center">
            <CoupleCard profile={coupleDetails.bride} />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
