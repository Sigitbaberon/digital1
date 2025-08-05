
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CoupleProfile } from '../types';

interface InvitationSectionProps {
  coupleDetails: {
    groom: CoupleProfile;
    bride: CoupleProfile;
  };
}

export const InvitationSection: React.FC<InvitationSectionProps> = ({ coupleDetails }) => {
  return (
    <AnimatedSection className="py-20 md:py-28">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <p className="font-serif text-lg md:text-xl mb-6 text-gray-300">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir."
        </p>
        <p className="mb-8 font-semibold gold-gradient-text tracking-wide">(QS. Ar-Rum: 21)</p>
        <p className="text-lg md:text-xl mb-6 text-gray-400 leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
        </p>
        <div className="my-12">
          <h3 className="font-serif text-5xl md:text-7xl gold-gradient-text">{coupleDetails.groom.fullName}</h3>
          <p className="mt-2 text-gray-400">{coupleDetails.groom.parents}</p>
          <div className="text-4xl md:text-6xl font-serif my-6">&</div>
          <h3 className="font-serif text-5xl md:text-7xl gold-gradient-text">{coupleDetails.bride.fullName}</h3>
          <p className="mt-2 text-gray-400">{coupleDetails.bride.parents}</p>
        </div>
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
        </p>
      </div>
    </AnimatedSection>
  );
};
