import React from 'react';
import { KeyRound, ImageDown, Unlock, BadgeCheck } from 'lucide-react';

const steps = {
  encrypt: [
    {
      title: 'Select Encrypt Mode',
      desc: 'Switch to the Encrypt tab to start hiding your message.',
      icon: <KeyRound className="w-6 h-6 text-blue-500" />,
    },
    {
      title: 'Upload Image & Enter Message',
      desc: 'Choose an image and type your secret message to embed.',
      icon: <ImageDown className="w-6 h-6 text-blue-500" />,
    },
    {
      title: 'Encrypt & Generate Key',
      desc: 'Click Encrypt to hide your message and receive a private key.',
      icon: <KeyRound className="w-6 h-6 text-blue-500" />,
    },
    {
      title: 'Download & Save',
      desc: 'Download the encrypted image and copy your private key securely.',
      icon: <ImageDown className="w-6 h-6 text-blue-500" />,
    },
  ],
  decrypt: [
    {
      title: 'Upload Encrypted Image',
      desc: 'Select the image containing the hidden message.',
      icon: <ImageDown className="w-6 h-6 text-purple-500" />,
    },
    {
      title: 'Paste Private Key',
      desc: 'Enter the private key you received during encryption.',
      icon: <KeyRound className="w-6 h-6 text-purple-500" />,
    },
    {
      title: 'Decrypt & Reveal',
      desc: 'Click Decrypt to extract and view your secret message.',
      icon: <Unlock className="w-6 h-6 text-purple-500" />,
    },
    {
      title: 'Read Message',
      desc: 'Your hidden message will be displayed securely.',
      icon: <BadgeCheck className="w-6 h-6 text-purple-500" />,
    },
  ],
};

function HowToUseCard({ mode }) {
  return (
    <div className="bg-security-surface rounded-2xl shadow-security p-8 mb-8 border border-security-border w-full">
      <h3 className="text-3xl font-bold text-security-accent text-left mb-8 tracking-tight">
        How to Use
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {steps[mode].map((step, idx) => (
          <div
            key={step.title}
            className="bg-security-surface/80 rounded-xl border border-security-border shadow-security p-6 flex flex-col items-start hover:shadow-lg transition-shadow duration-200 w-full"
          >
            <div className="flex items-center mb-4">
              <span className="inline-block mr-3">{step.icon}</span>
              <span className="text-lg font-semibold text-security-accent">
                {step.title}
              </span>
            </div>
            <p className="text-security-border text-sm leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowToUseCard;
