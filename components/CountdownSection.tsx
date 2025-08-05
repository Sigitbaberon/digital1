
import React, { useState, useEffect } from 'react';
import { AnimatedSection } from './AnimatedSection';

interface CountdownSectionProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (target: Date): TimeLeft => {
  const difference = +target - +new Date();
  let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

const TimeBox: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center bg-white/5 rounded-lg shadow-lg p-4 md:p-8 w-24 h-24 md:w-32 md:h-32 backdrop-blur-sm border border-white/10">
    <span className="font-serif text-4xl md:text-6xl font-bold gold-gradient-text">{value.toString().padStart(2, '0')}</span>
    <span className="text-xs md:text-sm uppercase tracking-widest mt-1 text-gray-300">{label}</span>
  </div>
);

export const CountdownSection: React.FC<CountdownSectionProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <AnimatedSection className="py-20 md:py-28 bg-[#212121]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-4 gold-gradient-text">Menghitung Hari</h2>
        <p className="max-w-2xl mx-auto mb-12 text-gray-400">Kami tidak sabar untuk merayakan hari istimewa kami bersama Anda.</p>
        <div className="flex justify-center space-x-2 sm:space-x-4 md:space-x-8">
          <TimeBox value={timeLeft.days} label="Hari" />
          <TimeBox value={timeLeft.hours} label="Jam" />
          <TimeBox value={timeLeft.minutes} label="Menit" />
          <TimeBox value={timeLeft.seconds} label="Detik" />
        </div>
      </div>
    </AnimatedSection>
  );
};
