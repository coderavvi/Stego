import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

function CopyButton({ text, label = 'Copy', className = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`px-6 py-3 rounded-xl flex items-center gap-2 font-semibold text-lg transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${
        copied
          ? 'bg-green-600 text-white'
          : 'bg-blue-600 hover:bg-blue-700 text-white'
      } ${className}`}
      aria-label={copied ? 'Text copied' : 'Copy to clipboard'}
    >
      {copied ? (
        <>
          <Check size={22} /> Copied!
        </>
      ) : (
        <>
          <Copy size={22} /> {label}
        </>
      )}
    </button>
  );
}

export default CopyButton;
