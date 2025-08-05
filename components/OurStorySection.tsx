
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { StoryEntry } from '../types';

interface OurStorySectionProps {
    storyTimeline: StoryEntry[];
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ storyTimeline }) => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl mb-16 gold-gradient-text">Kisah Kami</h2>
        </AnimatedSection>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-white/10"></div>
          {storyTimeline.map((item, index) => (
            <AnimatedSection key={index}>
              <div className={`flex items-center w-full mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-white/5 p-6 rounded-lg shadow-lg border border-white/10 backdrop-blur-md ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <p className="font-bold gold-gradient-text text-xl">{item.year}</p>
                    <h3 className="font-serif text-2xl my-2 text-white">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#c38e67] rounded-full border-4 border-[#212121]"></div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
