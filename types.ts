
export interface EventDetails {
  title: string;
  time: string;
  venue: string;
  address: string;
  mapLink: string;
}

export interface StoryEntry {
  year: string;
  title: string;
  description: string;
}

export interface CoupleNames {
  bride: string;
  groom: string;
}

export interface CoupleProfile {
  name: string;
  fullName: string;
  parents: string;
  imageUrl: string;
}

export interface GiftAccount {
  type: 'Bank' | 'E-Wallet';
  name: string;
  accountNumber: string;
  accountHolder: string;
}

// New type for the entire application configuration
export interface AppConfig {
    guestName: string;
    coupleDetails: {
        groom: CoupleProfile;
        bride: CoupleProfile;
    };
    eventDetails: {
        ceremony: EventDetails;
        reception: EventDetails;
    };
    storyTimeline: StoryEntry[];
    galleryImages: string[];
    giftAccounts: GiftAccount[];
    musicUrl: string;
    coverImage: string;
    heroImage: string;
}
