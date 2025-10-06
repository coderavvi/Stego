import React, { useState } from 'react';
import ModeSelector from './ModeSelector';
import HowToUseCard from './HowToUseCard';
import EncryptSection from './EncryptSection';
import DecryptSection from './DecryptSection';
import { KeyRound, ImageDown, Unlock, BadgeCheck } from 'lucide-react';

function Home() {
  const [mode, setMode] = useState('encrypt');

  return (
    <div className="min-h-screen w-screen bg-security-gradient overflow-x-hidden flex flex-col font-security">
      <header className="w-full py-8 px-4 flex flex-col items-center justify-center bg-security-surface/80 border-b border-security-border mb-8 shadow-security backdrop-blur-lg rounded-b-2xl">
        <div className="flex items-center gap-4 mb-2">
          <BadgeCheck className="w-10 h-10 text-security-accent" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-security-accent tracking-tight drop-shadow">
            Stego
          </h1>
        </div>
        <p className="text-lg text-security-accent font-medium text-center max-w-2xl">
          A professional steganography tool for securely hiding and extracting
          messages in images.
        </p>
      </header>
      <main className="w-full px-[12%] flex flex-col gap-10">
        <section className="w-full bg-security-surface/90 rounded-2xl shadow-security p-10 mb-8 border border-security-border backdrop-blur-lg">
          <ModeSelector mode={mode} onModeChange={setMode} />
        </section>
        <section className="w-full">
          <HowToUseCard mode={mode} />
        </section>
        <section className="w-full bg-security-surface/90 rounded-2xl shadow-security p-10 border border-security-border backdrop-blur-lg">
          {mode === 'encrypt' ? <EncryptSection /> : <DecryptSection />}
        </section>
      </main>
      <footer className="w-full text-center text-security-border text-xs mt-12 pb-6 border-t border-security-border bg-security-surface/80 backdrop-blur-lg rounded-t-2xl shadow-security">
        &copy; {new Date().getFullYear()}{' '}
        <span className="font-bold text-security-accent">Stego</span>. All rights
        reserved.
      </footer>
    </div>
  );
}

export default Home;
