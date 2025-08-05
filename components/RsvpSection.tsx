
import React, { useState } from 'react';
import { generateWeddingWish } from '../services/geminiService';
import { AnimatedSection } from './AnimatedSection';
import { CoupleNames } from '../types';
import { SparklesIcon, LoadingSpinner } from './icons';

interface RsvpSectionProps {
  coupleNames: CoupleNames;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({ coupleNames }) => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | ''>('');
  const [message, setMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleGenerateWish = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const wish = await generateWeddingWish(coupleNames.groom, coupleNames.bride);
      setMessage(wish);
    } catch (err) {
      setError('Maaf, terjadi kesalahan saat membuat ucapan. Silakan coba lagi.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && attendance) {
      console.log({ name, attendance, message });
      setIsSubmitted(true);
    } else {
      alert("Mohon isi nama dan konfirmasi kehadiran Anda.");
    }
  };

  if (isSubmitted) {
    return (
      <AnimatedSection className="py-20 md:py-28">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-4xl md:text-5xl mb-4 gold-gradient-text">Terima Kasih!</h2>
          <p className="text-lg text-gray-300">Konfirmasi Anda telah kami terima. Kami tidak sabar untuk bertemu dengan Anda!</p>
        </div>
      </AnimatedSection>
    );
  }

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-2xl">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl mb-4 gold-gradient-text">Konfirmasi Kehadiran</h2>
          <p className="text-center text-gray-400 mb-12">Mohon konfirmasi kehadiran Anda untuk membantu kami mempersiapkan segalanya.</p>
        </AnimatedSection>
        <AnimatedSection>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama Anda</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/20 rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#c38e67] focus:border-[#c38e67] transition"
                placeholder="Tuliskan nama lengkap Anda"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Apakah Anda akan hadir?</label>
              <div className="flex space-x-4">
                <button type="button" onClick={() => setAttendance('yes')} className={`flex-1 py-3 rounded-lg transition ${attendance === 'yes' ? 'gold-gradient-bg text-white shadow-lg' : 'bg-white/5 border border-white/20'}`}>Hadir</button>
                <button type="button" onClick={() => setAttendance('no')} className={`flex-1 py-3 rounded-lg transition ${attendance === 'no' ? 'gold-gradient-bg text-white shadow-lg' : 'bg-white/5 border border-white/20'}`}>Tidak Hadir</button>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Kirim Ucapan & Doa</label>
              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/5 border border-white/20 rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#c38e67] focus:border-[#c38e67] transition"
                  placeholder={`Tuliskan ucapan dan doa terbaik Anda untuk ${coupleNames.groom} & ${coupleNames.bride}...`}
                />
                <button
                  type="button"
                  onClick={handleGenerateWish}
                  disabled={isGenerating}
                  className="absolute bottom-3 right-3 flex items-center px-3 py-1.5 text-xs bg-white/10 text-white rounded-full hover:bg-white/20 transition-all disabled:opacity-50 disabled:cursor-wait"
                >
                  {isGenerating ? (
                    <LoadingSpinner className="w-4 h-4 mr-1" />
                  ) : (
                    <SparklesIcon className="w-4 h-4 mr-1 gold-gradient-text" />
                  )}
                  Buatkan Ucapan
                </button>
              </div>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
              <p className="text-xs text-gray-500 mt-2">*Ucapan Anda akan ditampilkan secara publik.</p>
            </div>
            <div>
              <button
                type="submit"
                className="w-full gold-gradient-bg text-white font-bold py-4 px-6 rounded-lg hover:opacity-90 transition-opacity transform hover:scale-105 duration-300"
              >
                Kirim Konfirmasi
              </button>
            </div>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
};
