import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

function ResultDisplay({ label, content, copyable = true, type, icon }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <h3 className="font-bold text-xl text-blue-700">{label}</h3>
      </div>
      <textarea
        readOnly
        value={content}
        onClick={(e) => e.target.select()}
        className={`w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl resize-none cursor-default focus:outline-none text-base font-mono shadow-sm ${
          type === 'key' ? 'text-blue-700' : 'text-purple-700'
        }`}
        rows={type === 'key' ? 2 : 4}
      />
      {copyable && (
        <button
          onClick={handleCopy}
          className={`w-full px-4 py-2 rounded-xl flex items-center justify-center gap-2 font-semibold text-lg transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
          aria-label={copied ? 'Text copied' : 'Copy to clipboard'}
        >
          {copied ? (
            <>
              <Check size={22} /> Copied!
            </>
          ) : (
            <>
              <Copy size={22} /> Copy to Clipboard
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default ResultDisplay;
