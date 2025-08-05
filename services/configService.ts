import pako from 'pako';
import { AppConfig, CoupleProfile, EventDetails, GiftAccount, StoryEntry } from '../types';

// Default data is now stored here instead of constants.ts
const defaultMusicUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";

const defaultCoupleDetails: { groom: CoupleProfile; bride: CoupleProfile } = {
  groom: {
    name: 'Aditya',
    fullName: 'Aditya Putra Pratama',
    parents: 'Putra dari Bapak H. Surya Pratama & Ibu Hj. Indah Permata',
    imageUrl: 'https://images.unsplash.com/photo-1599948058230-78792b552282?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  bride: {
    name: 'Citra',
    fullName: 'Citra Kirana Dewi',
    parents: 'Putri dari Bapak Ir. Budi Santoso & Ibu Dra. Anisa Wijaya',
    imageUrl: 'https://images.unsplash.com/photo-1604178524413-d3d508537604?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  }
};

const defaultEventDetails: { ceremony: EventDetails; reception: EventDetails } = {
  ceremony: {
    title: 'Akad Nikah',
    time: 'Sabtu, 16 Agustus 2025 | 09:00 WIB',
    venue: 'Masjid Istiqlal',
    address: 'Jl. Taman Wijaya Kusuma, Ps. Baru, Kecamatan Sawah Besar, Kota Jakarta Pusat',
    mapLink: 'https://maps.app.goo.gl/u2s98BqgrGBCv2127',
  },
  reception: {
    title: 'Resepsi Pernikahan',
    time: 'Sabtu, 16 Agustus 2025 | 19:00 WIB',
    venue: 'Grand Ballroom, Hotel Indonesia Kempinski',
    address: 'Jl. M.H. Thamrin No.1, Menteng, Kec. Menteng, Kota Jakarta Pusat',
    mapLink: 'https://maps.app.goo.gl/nN41F8bjQvN5wZUg8',
  },
};

const defaultStoryTimeline: StoryEntry[] = [
  { year: '2021', title: 'Pertemuan Pertama', description: 'Kami bertemu untuk pertama kalinya di sebuah acara komunitas, sebuah pertemuan tak terduga yang menjadi awal dari segalanya.' },
  { year: '2022', title: 'Kencan Pertama', description: 'Momen canggung namun manis di sebuah kedai kopi, di mana kami berbagi cerita dan tawa hingga lupa waktu.' },
  { year: '2024', title: 'Lamaran Romantis', description: 'Di bawah langit senja di tepi pantai, sebuah pertanyaan diajukan dan sebuah jawaban "Ya" mengubah hidup kami selamanya.' },
  { year: '2025', title: 'Menuju Hari Bahagia', description: 'Dengan restu keluarga dan dukungan sahabat, kami melangkah bersama menuju babak baru dalam hidup kami.' },
];

const defaultGalleryImages: string[] = [
  "https://picsum.photos/seed/wedding1/600/800", "https://picsum.photos/seed/wedding2/800/600", "https://picsum.photos/seed/wedding3/600/900",
  "https://picsum.photos/seed/wedding4/700/800", "https://picsum.photos/seed/wedding5/800/700", "https://picsum.photos/seed/wedding6/600/700",
  "https://picsum.photos/seed/wedding7/900/600", "https://picsum.photos/seed/wedding8/800/800",
];

const defaultGiftAccounts: GiftAccount[] = [
  { type: 'Bank', name: 'Bank Central Asia (BCA)', accountNumber: '1234567890', accountHolder: 'Aditya Putra Pratama' },
  { type: 'Bank', name: 'Bank Mandiri', accountNumber: '0987654321', accountHolder: 'Citra Kirana Dewi' },
  { type: 'E-Wallet', name: 'GoPay / Dana', accountNumber: '081234567890', accountHolder: 'Aditya Putra Pratama' }
];


// --- Key Shortening Logic ---
const keyMap: { [key: string]: string } = {
  gn: 'guestName', cd: 'coupleDetails', ed: 'eventDetails', st: 'storyTimeline',
  gi: 'galleryImages', ga: 'giftAccounts', mu: 'musicUrl', ci: 'coverImage', hi: 'heroImage',
  g: 'groom', b: 'bride',
  n: 'name', fn: 'fullName', p: 'parents', iu: 'imageUrl',
  ce: 'ceremony', re: 'reception',
  t: 'title', ti: 'time', v: 'venue', a: 'address', ml: 'mapLink',
  y: 'year', d: 'description',
  ty: 'type', an: 'accountNumber', ah: 'accountHolder',
};

const reverseKeyMap = Object.entries(keyMap).reduce((acc, [short, long]) => ({ ...acc, [long]: short }), {});

const transformKeys = (obj: any, map: { [key: string]: string }): any => {
    if (Array.isArray(obj)) {
        return obj.map(item => transformKeys(item, map));
    }
    if (obj !== null && typeof obj === 'object') {
        return Object.keys(obj).reduce((acc, key) => {
            const newKey = map[key] || key;
            acc[newKey] = transformKeys(obj[key], map);
            return acc;
        }, {} as any);
    }
    return obj;
};

// --- Main Service Functions ---

export const getConfigFromUrl = (compressedData: string): AppConfig => {
    try {
        const decodedData = atob(decodeURIComponent(compressedData));
        const charData = decodedData.split('').map(c => c.charCodeAt(0));
        const byteArray = new Uint8Array(charData);
        const decompressed = pako.inflate(byteArray, { to: 'string' });
        const shortKeyConfig = JSON.parse(decompressed);
        return transformKeys(shortKeyConfig, keyMap);
    } catch (e) {
        console.error("Invalid config data in URL, falling back to default.", e);
        // Fallback for old or uncompressed links if any exist
        try {
            const jsonString = atob(compressedData);
            const parsedConfig = JSON.parse(jsonString) as AppConfig;
            // Check if it's an old config (long keys) or a new one that failed decompression
            if ('coupleDetails' in parsedConfig) {
              return parsedConfig;
            }
            return transformKeys(parsedConfig, keyMap);
        } catch (e2) {
             return getDefaultConfig();
        }
    }
};

export const generateShareableUrl = (config: AppConfig): string => {
    const shortKeyConfig = transformKeys(config, reverseKeyMap);
    const jsonString = JSON.stringify(shortKeyConfig);
    const compressed = pako.deflate(jsonString);
    const base64Config = btoa(String.fromCharCode.apply(null, compressed as any));
    
    const url = new URL(window.location.origin + window.location.pathname);
    url.search = `?c=${encodeURIComponent(base64Config)}`;
    return url.toString();
};

export const getDefaultConfig = (): AppConfig => ({
    guestName: 'Nama Tamu',
    coupleDetails: defaultCoupleDetails,
    eventDetails: defaultEventDetails,
    storyTimeline: defaultStoryTimeline,
    galleryImages: defaultGalleryImages,
    giftAccounts: defaultGiftAccounts,
    musicUrl: defaultMusicUrl,
    coverImage: 'https://images.unsplash.com/photo-1529634816489-1979371e4129?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    heroImage: 'https://images.unsplash.com/photo-1523438943993-12a1435d2531?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
});