
import React from 'react';
import { CoupleNames } from '../types';
import { MailIcon } from './icons';

interface InvitationCoverProps {
  coupleNames: CoupleNames;
  guestName: string;
  onOpen: () => void;
  coverImage: string;
}

export const InvitationCover: React.FC<InvitationCoverProps> = ({ coupleNames, guestName, onOpen, coverImage }) => {
  return (
    <div 
      className="h-screen w-full flex flex-col items-center justify-center text-center text-white relative bg-cover bg-center"
      style={{backgroundImage: `url('${coverImage}')`}}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative z-10 p-6 flex flex-col items-center">
        <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase mb-4">
          The Wedding Of
        </h2>
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl mb-8">
          <span className="gold-gradient-text">{coupleNames.groom}</span>
          <span className="text-4xl md:text-6xl mx-2 md:mx-4">&</span>
          <span className="gold-gradient-text">{coupleNames.bride}</span>
        </h1>
        
        <div className="mt-12 text-lg">
            <p className="mb-2">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
            <p className="font-bold text-2xl tracking-wider">{guestName}</p>
        </div>

        <button 
          onClick={onOpen}
          className="mt-12 flex items-center gap-3 gold-gradient-bg text-white font-bold py-3 px-8 rounded-full hover:opacity-90 transition-all transform hover:scale-105 duration-300 shadow-lg"
        >
          <MailIcon className="w-5 h-5"/>
          Buka Undangan
        </button>
        <p className="mt-4 text-xs text-gray-400">*Mohon aktifkan suara pada perangkat Anda untuk pengalaman terbaik.</p>
      </div>
    </div>
  );
};
