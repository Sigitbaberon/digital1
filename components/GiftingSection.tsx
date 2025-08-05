
import React, { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { GiftAccount } from '../types';
import { GiftIcon, CopyIcon, CheckIcon } from './icons';

const useCopyToClipboard = (): [(text: string) => void, string | null] => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setTimeout(() => setCopiedText(null), 2000); // Reset after 2 seconds
    } catch (error) {
      console.warn('Copy failed', error);
      setCopiedText(null);
    }
  };

  return [copy, copiedText];
};


const GiftCard: React.FC<{ account: GiftAccount }> = ({ account }) => {
    const [copy, copiedText] = useCopyToClipboard();
    const isCopied = copiedText === account.accountNumber;

    return (
        <div className="bg-white/5 p-6 rounded-xl shadow-lg border border-white/10 text-center flex flex-col items-center">
            <h4 className="font-bold text-xl text-white mb-1">{account.name}</h4>
            <p className="text-sm text-gray-400 mb-4">{account.type}</p>
            <p className="font-serif text-3xl gold-gradient-text my-4">{account.accountNumber}</p>
            <p className="text-gray-300 mb-6">a/n {account.accountHolder}</p>
            <button
                onClick={() => copy(account.accountNumber)}
                className="flex items-center justify-center w-full px-4 py-2 bg-transparent border border-[#c38e67] text-[#c38e67] rounded-full hover:bg-[#c38e67] hover:text-white transition-all duration-300 font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
                disabled={isCopied}
            >
                {isCopied ? <CheckIcon className="w-5 h-5 mr-2" /> : <CopyIcon className="w-5 h-5 mr-2" />}
                {isCopied ? 'Berhasil Disalin' : 'Salin Nomor'}
            </button>
        </div>
    )
}

interface GiftingSectionProps {
    giftAccounts: GiftAccount[];
}

export const GiftingSection: React.FC<GiftingSectionProps> = ({ giftAccounts }) => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-4xl">
        <AnimatedSection>
            <div className="text-center mb-12">
                <div className="flex items-center justify-center w-24 h-24 rounded-full gold-gradient-bg mx-auto mb-6 shadow-lg">
                    <GiftIcon className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-center font-serif text-4xl md:text-5xl gold-gradient-text">Kirim Hadiah</h2>
                <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                    Doa restu Anda adalah hadiah terindah bagi kami. Namun jika Anda ingin memberikan tanda kasih, kami telah menyediakan fitur di bawah ini untuk kemudahan Anda.
                </p>
            </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftAccounts.map((account, index) => (
              <GiftCard key={index} account={account} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
