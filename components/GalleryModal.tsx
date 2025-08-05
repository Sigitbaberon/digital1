
import React from 'react';

interface GalleryModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, imageUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
    >
      <div
        className={`relative transform transition-all duration-300 ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image
      >
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 md:top-2 md:right-2 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center text-2xl z-10"
          aria-label="Close"
        >
          &times;
        </button>
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Enlarged view"
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        )}
      </div>
    </div>
  );
};
