import React, { useState } from 'react';
import { getDefaultConfig, generateShareableUrl } from '../services/configService';
import { AppConfig, StoryEntry, GiftAccount } from '../types';
import { CopyIcon, CheckIcon } from './icons';

const InputField: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; type?: string }> = ({ label, value, onChange, placeholder, type = 'text' }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-white/5 border border-white/20 rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#c38e67] focus:border-[#c38e67] transition" />
    </div>
);

const TextAreaField: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder?: string, rows?: number }> = ({ label, value, onChange, placeholder, rows=3 }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <textarea rows={rows} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-white/5 border border-white/20 rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#c38e67] focus:border-[#c38e67] transition" />
    </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white/5 p-6 md:p-8 rounded-xl shadow-2xl backdrop-blur-lg border border-white/10 mb-8">
        <h2 className="font-serif text-3xl mb-6 gold-gradient-text border-b border-white/10 pb-4">{title}</h2>
        <div className="space-y-6">{children}</div>
    </div>
);

const RemoveButton: React.FC<{onClick: () => void}> = ({onClick}) => (
    <button type="button" onClick={onClick} className="mt-2 text-sm text-red-400 hover:text-red-300 transition">Hapus</button>
);


export const ConfigurationBuilder: React.FC = () => {
    const [config, setConfig] = useState<AppConfig>(getDefaultConfig());
    const [generatedUrl, setGeneratedUrl] = useState('');
    const [isCopied, setIsCopied] = useState(false);

    const handleGenerateClick = () => {
        const url = generateShareableUrl(config);
        setGeneratedUrl(url);
    };

    const handleCopyClick = () => {
        navigator.clipboard.writeText(generatedUrl);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };
    
    const handleDynamicChange = <T,>(
        list: T[],
        setter: (list: T[]) => void,
        index: number,
        key: keyof T,
        value: any
    ) => {
        const newList = [...list];
        newList[index] = { ...newList[index], [key]: value };
        setter(newList);
    };
    
    const handleAddItem = <T,>(list: T[], setter: (list: T[]) => void, newItem: T) => {
        setter([...list, newItem]);
    };

    const handleRemoveItem = <T,>(list: T[], setter: (list: T[]) => void, index: number) => {
        setter(list.filter((_, i) => i !== index));
    };


    return (
        <div className="min-h-screen bg-[#1a1a1a] text-[#e0e0e0] p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-12">
                    <h1 className="font-display text-5xl md:text-7xl gold-gradient-text">Wedding Invitation Builder</h1>
                    <p className="text-gray-400 mt-4">Isi detail di bawah ini untuk membuat undangan pernikahan personal Anda.</p>
                </header>

                <main>
                    <Section title="Detail Umum">
                        <InputField label="Nama Tamu (untuk template)" value={config.guestName} onChange={e => setConfig({...config, guestName: e.target.value})} placeholder="Contoh: Budi & Keluarga" />
                        <InputField label="URL Musik Latar (.mp3)" value={config.musicUrl} onChange={e => setConfig({...config, musicUrl: e.target.value})} />
                        <InputField label="URL Gambar Sampul (Cover)" value={config.coverImage} onChange={e => setConfig({...config, coverImage: e.target.value})} />
                        <InputField label="URL Gambar Utama (Hero)" value={config.heroImage} onChange={e => setConfig({...config, heroImage: e.target.value})} />
                    </Section>

                    {/* --- Couple Details --- */}
                    <Section title="Mempelai Pria">
                        <InputField label="Nama Panggilan" value={config.coupleDetails.groom.name} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, groom: {...prev.coupleDetails.groom, name: e.target.value}} }))} />
                        <InputField label="Nama Lengkap" value={config.coupleDetails.groom.fullName} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, groom: {...prev.coupleDetails.groom, fullName: e.target.value}} }))} />
                        <InputField label="Orang Tua" value={config.coupleDetails.groom.parents} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, groom: {...prev.coupleDetails.groom, parents: e.target.value}} }))} placeholder="Putra dari Bapak ... & Ibu ..."/>
                        <InputField label="URL Foto Mempelai Pria" value={config.coupleDetails.groom.imageUrl} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, groom: {...prev.coupleDetails.groom, imageUrl: e.target.value}} }))} />
                    </Section>

                     <Section title="Mempelai Wanita">
                        <InputField label="Nama Panggilan" value={config.coupleDetails.bride.name} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, bride: {...prev.coupleDetails.bride, name: e.target.value}} }))} />
                        <InputField label="Nama Lengkap" value={config.coupleDetails.bride.fullName} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, bride: {...prev.coupleDetails.bride, fullName: e.target.value}} }))} />
                        <InputField label="Orang Tua" value={config.coupleDetails.bride.parents} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, bride: {...prev.coupleDetails.bride, parents: e.target.value}} }))} placeholder="Putri dari Bapak ... & Ibu ..."/>
                        <InputField label="URL Foto Mempelai Wanita" value={config.coupleDetails.bride.imageUrl} onChange={e => setConfig(prev => ({...prev, coupleDetails: {...prev.coupleDetails, bride: {...prev.coupleDetails.bride, imageUrl: e.target.value}} }))} />
                    </Section>
                    
                     {/* --- Event Details --- */}
                    <Section title="Akad Nikah">
                         <InputField label="Waktu & Tanggal" value={config.eventDetails.ceremony.time} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, ceremony: {...prev.eventDetails.ceremony, time: e.target.value}} }))} placeholder="Sabtu, 16 Agustus 2025 | 09:00 WIB" />
                         <InputField label="Tempat" value={config.eventDetails.ceremony.venue} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, ceremony: {...prev.eventDetails.ceremony, venue: e.target.value}} }))} />
                         <InputField label="Alamat" value={config.eventDetails.ceremony.address} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, ceremony: {...prev.eventDetails.ceremony, address: e.target.value}} }))} />
                         <InputField label="Link Google Maps" value={config.eventDetails.ceremony.mapLink} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, ceremony: {...prev.eventDetails.ceremony, mapLink: e.target.value}} }))} />
                    </Section>
                    
                    <Section title="Resepsi">
                         <InputField label="Waktu & Tanggal" value={config.eventDetails.reception.time} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, reception: {...prev.eventDetails.reception, time: e.target.value}} }))} placeholder="Sabtu, 16 Agustus 2025 | 19:00 WIB" />
                         <InputField label="Tempat" value={config.eventDetails.reception.venue} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, reception: {...prev.eventDetails.reception, venue: e.target.value}} }))} />
                         <InputField label="Alamat" value={config.eventDetails.reception.address} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, reception: {...prev.eventDetails.reception, address: e.target.value}} }))} />
                         <InputField label="Link Google Maps" value={config.eventDetails.reception.mapLink} onChange={e => setConfig(prev => ({...prev, eventDetails: {...prev.eventDetails, reception: {...prev.eventDetails.reception, mapLink: e.target.value}} }))} />
                    </Section>

                    <Section title="Galeri">
                        <TextAreaField label="URL Gambar Galeri (satu URL per baris)" value={config.galleryImages.join('\n')} onChange={e => setConfig({...config, galleryImages: e.target.value.split('\n').filter(url => url.trim() !== '')})} />
                    </Section>

                    {/* --- Dynamic Story Section --- */}
                    <Section title="Kisah Kami">
                        {config.storyTimeline.map((story, index) => (
                            <div key={index} className="p-4 border border-white/10 rounded-lg space-y-4">
                                <InputField label="Tahun" value={story.year} onChange={e => handleDynamicChange(config.storyTimeline, list => setConfig({...config, storyTimeline: list}), index, 'year', e.target.value)} />
                                <InputField label="Judul" value={story.title} onChange={e => handleDynamicChange(config.storyTimeline, list => setConfig({...config, storyTimeline: list}), index, 'title', e.target.value)} />
                                <TextAreaField label="Deskripsi" value={story.description} onChange={e => handleDynamicChange(config.storyTimeline, list => setConfig({...config, storyTimeline: list}), index, 'description', e.target.value)} />
                                <RemoveButton onClick={() => handleRemoveItem(config.storyTimeline, list => setConfig({...config, storyTimeline: list}), index)} />
                            </div>
                        ))}
                        <button type="button" onClick={() => handleAddItem(config.storyTimeline, list => setConfig({...config, storyTimeline: list}), {year: '', title: '', description: ''})} className="w-full border-2 border-dashed border-white/20 text-white/50 py-3 rounded-lg hover:bg-white/5 hover:text-white transition">Tambah Entri Kisah</button>
                    </Section>
                    
                    {/* --- Dynamic Gifting Section --- */}
                    <Section title="Kirim Hadiah">
                         {config.giftAccounts.map((account, index) => (
                            <div key={index} className="p-4 border border-white/10 rounded-lg space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Tipe Akun</label>
                                    <select value={account.type} onChange={e => handleDynamicChange(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), index, 'type', e.target.value as GiftAccount['type'])} className="w-full bg-white/5 border border-white/20 rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#c38e67] focus:border-[#c38e67] transition">
                                        <option value="Bank">Bank</option>
                                        <option value="E-Wallet">E-Wallet</option>
                                    </select>
                                </div>
                                <InputField label="Nama Bank / E-Wallet" value={account.name} onChange={e => handleDynamicChange(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), index, 'name', e.target.value)} />
                                <InputField label="Nomor Rekening / Telepon" value={account.accountNumber} onChange={e => handleDynamicChange(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), index, 'accountNumber', e.target.value)} />
                                <InputField label="Atas Nama" value={account.accountHolder} onChange={e => handleDynamicChange(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), index, 'accountHolder', e.target.value)} />
                                <RemoveButton onClick={() => handleRemoveItem(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), index)} />
                            </div>
                         ))}
                         <button type="button" onClick={() => handleAddItem(config.giftAccounts, list => setConfig({...config, giftAccounts: list}), {type: 'Bank', name: '', accountNumber: '', accountHolder: ''} as GiftAccount)} className="w-full border-2 border-dashed border-white/20 text-white/50 py-3 rounded-lg hover:bg-white/5 hover:text-white transition">Tambah Akun Hadiah</button>
                    </Section>

                    <div className="mt-12 text-center">
                        <button onClick={handleGenerateClick} className="w-full max-w-sm gold-gradient-bg text-white font-bold py-4 px-6 rounded-lg hover:opacity-90 transition-opacity transform hover:scale-105 duration-300">
                            Buat Link Undangan
                        </button>
                    </div>

                    {generatedUrl && (
                        <div className="mt-12 p-6 bg-white/10 rounded-lg">
                            <p className="text-lg font-semibold mb-2 text-white">Link Undangan Anda Sudah Siap!</p>
                            <p className="text-gray-300 mb-4">Link ini telah dioptimalkan agar jauh lebih pendek. Bagikan link ini kepada para tamu Anda.
                            <br/>
                            <span className="font-semibold text-gray-200">Tips:</span> Buka link di jendela samaran (incognito) untuk melihat pratinjau bersih seperti yang akan dilihat tamu.</p>
                            <div className="flex items-center bg-black/20 p-2 rounded-lg">
                                <input type="text" readOnly value={generatedUrl} className="w-full bg-transparent text-gray-300 p-2 border-none focus:ring-0" />
                                <button onClick={handleCopyClick} className="flex items-center px-4 py-2 bg-[#c38e67] text-white rounded-md ml-2 flex-shrink-0">
                                    {isCopied ? <CheckIcon className="w-5 h-5 mr-2"/> : <CopyIcon className="w-5 h-5 mr-2"/>}
                                    {isCopied ? 'Disalin!' : 'Salin'}
                                </button>
                            </div>
                        </div>
                    )}
                </main>

                 <footer className="text-center mt-20 text-gray-500 text-sm">
                    <p>Powered by a dynamic and reusable wedding invitation template.</p>
                </footer>
            </div>
        </div>
    );
};