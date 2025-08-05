import React, { useState, useEffect, useRef } from 'react';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { InvitationSection } from './components/InvitationSection';
import { EventSection } from './components/EventSection';
import { OurStorySection } from './components/OurStorySection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';
import { GalleryModal } from './components/GalleryModal';
import { InvitationCover } from './components/InvitationCover';
import { MeetTheCoupleSection } from './components/MeetTheCoupleSection';
import { GiftingSection } from './components/GiftingSection';
import { MusicPlayer } from './components/MusicPlayer';
import { getConfigFromUrl } from './services/configService';
import { AppConfig } from './types';
import { LoadingSpinner } from './components/icons';

interface AppProps {
  configData: string;
}

const App: React.FC<AppProps> = ({ configData }) => {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    try {
      const decodedConfig = getConfigFromUrl(configData);
      setConfig(decodedConfig);
    } catch (error) {
      console.error("Failed to parse config data:", error);
      // Handle error, maybe show an error message or redirect
    }
  }, [configData]);

  useEffect(() => {
    if (!isInvitationOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isInvitationOpen]);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    if (audioRef.current) {
        audioRef.current.play().catch(error => console.log("Audio autoplay was prevented.", error));
    }
  };

  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedImage(null), 300);
  };

  if (!config) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center text-center text-white bg-[#1a1a1a]">
        <LoadingSpinner className="w-12 h-12 mb-4" />
        <p>Memuat undangan...</p>
      </div>
    );
  }

  const { coupleDetails, eventDetails, storyTimeline, galleryImages, musicUrl, guestName } = config;
  const weddingDate = new Date(eventDetails.ceremony.time.split(' | ')[0]);
  const coupleNames = { bride: coupleDetails.bride.name, groom: coupleDetails.groom.name };

  if (!isInvitationOpen) {
    return (
      <InvitationCover
        coupleNames={coupleNames}
        onOpen={handleOpenInvitation}
        guestName={guestName || "Tamu Undangan"}
        coverImage={config.coverImage}
      />
    );
  }

  return (
    <div className="bg-[#1a1a1a] text-[#e0e0e0]">
      <main>
        <HeroSection coupleNames={coupleNames} weddingDate={weddingDate} heroImage={config.heroImage} />
        <CountdownSection targetDate={weddingDate} />
        <InvitationSection coupleDetails={coupleDetails} />
        <MeetTheCoupleSection coupleDetails={coupleDetails} />
        <EventSection eventDetails={eventDetails} />
        <OurStorySection storyTimeline={storyTimeline} />
        <GallerySection images={galleryImages} onImageClick={openModal} />
        <GiftingSection giftAccounts={config.giftAccounts} />
        <RsvpSection coupleNames={coupleNames} />
        <Footer coupleNames={coupleNames} />
      </main>
      <GalleryModal
        isOpen={isModalOpen}
        imageUrl={selectedImage}
        onClose={closeModal}
      />
      <MusicPlayer audioRef={audioRef} musicUrl={musicUrl} />
    </div>
  );
};

export default App;
