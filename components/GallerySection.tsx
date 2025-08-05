
import React from 'react';
import { AnimatedSection } from './AnimatedSection';

interface GallerySectionProps {
  images: string[];
  onImageClick: (imageUrl: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ images, onImageClick }) => {
  return (
    <section className="py-20 md:py-28 bg-[#212121]">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl mb-12 gold-gradient-text">Momen Bahagia</h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((src, index) => (
              <div key={index} className="overflow-hidden rounded-lg shadow-lg break-inside-avoid">
                <img
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-auto object-cover cursor-pointer transform hover:scale-110 transition-transform duration-500 ease-in-out"
                  onClick={() => onImageClick(src)}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
