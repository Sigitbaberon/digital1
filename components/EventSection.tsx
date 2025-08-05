
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { EventDetails } from '../types';
import { RingIcon, GlassIcon, MapPinIcon } from './icons';

const EventCard: React.FC<{ details: EventDetails; icon: React.ReactNode }> = ({ details, icon }) => (
  <div className="bg-white/5 p-8 rounded-xl shadow-2xl backdrop-blur-lg border border-white/10 w-full transform hover:scale-105 transition-transform duration-300">
    <div className="flex items-center justify-center w-20 h-20 rounded-full gold-gradient-bg mx-auto mb-6 shadow-lg">
      {icon}
    </div>
    <h3 className="font-serif text-3xl md:text-4xl text-center mb-4 gold-gradient-text">{details.title}</h3>
    <p className="text-center text-gray-300 mb-6 font-semibold">{details.time}</p>
    <p className="text-center font-bold text-lg text-white">{details.venue}</p>
    <p className="text-center text-gray-400 mt-1 mb-6">{details.address}</p>
    <a
      href={details.mapLink}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center max-w-xs mx-auto px-6 py-3 bg-transparent border-2 border-[#c38e67] text-[#c38e67] rounded-full hover:bg-[#c38e67] hover:text-white transition-all duration-300 font-semibold"
    >
      <MapPinIcon className="w-5 h-5 mr-2" />
      Lihat Peta
    </a>
  </div>
);

interface EventSectionProps {
    eventDetails: {
        ceremony: EventDetails;
        reception: EventDetails;
    };
}

export const EventSection: React.FC<EventSectionProps> = ({ eventDetails }) => {
  return (
    <section className="py-20 md:py-28 bg-[#212121]">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl mb-12 gold-gradient-text">Detail Acara</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <AnimatedSection>
            <EventCard details={eventDetails.ceremony} icon={<RingIcon className="w-10 h-10 text-white" />} />
          </AnimatedSection>
          <AnimatedSection>
            <EventCard details={eventDetails.reception} icon={<GlassIcon className="w-10 h-10 text-white" />} />
          </AnimatedSection>
        </div>
        <AnimatedSection>
            <p className="text-center text-gray-400 max-w-3xl mx-auto mt-16">
                Dengan tidak mengurangi rasa hormat, demi kesehatan dan kenyamanan bersama, kami menghimbau para tamu undangan untuk tetap mematuhi protokol kesehatan yang berlaku.
            </p>
        </AnimatedSection>
      </div>
    </section>
  );
};
