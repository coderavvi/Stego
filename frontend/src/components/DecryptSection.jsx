import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import ResultDisplay from './ResultDisplay';
import CopyButton from './CopyButton';
import { decrypt } from '../services/api';

function DecryptSection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [decryptionKey, setDecryptionKey] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptedMessage, setDecryptedMessage] = useState(null);
  const [error, setError] = useState(null);

  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];

  const handleImageSelect = (file) => {
    if (!file) return;
    if (!allowedTypes.includes(file.type)) {
      setError('Only PNG, JPG, and JPEG images are allowed');
      return;
    }
    setSelectedImage(file);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleImageSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleKeyChange = (e) => {
    setDecryptionKey(e.target.value);
  };

  const handleDecrypt = async () => {
    setIsDecrypting(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('privateKey', decryptionKey);
      const result = await decrypt(formData);
      setDecryptedMessage(result.message);
    } catch (err) {
      setError(err.message);
    }
    setIsDecrypting(false);
  };

  return (
    <div className="space-y-8 font-security">
      <div
        className={`border-2 border-security-border rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 shadow-security bg-security-gradient bg-opacity-90 backdrop-blur-lg ${
          selectedImage
            ? 'border-security-accent bg-security-surface'
            : 'border-security-border hover:border-security-accent hover:bg-security-surface/80'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        role="button"
        tabIndex={0}
        aria-label="Upload encrypted image file"
        onClick={() => document.getElementById('decrypt-image-input').click()}
      >
        {imagePreview ? (
          <>
            <img
              src={imagePreview}
              alt="Preview"
              className="max-w-[180px] max-h-44 object-contain rounded-xl border border-security-accent mx-auto mb-4 shadow-lg"
            />
            <p className="text-security-accent font-semibold flex items-center justify-center gap-2">
              <span className="inline-block w-5 h-5 bg-security-accent rounded-full mr-1"></span>
              Image Selected: {selectedImage.name}
            </p>
            <button
              className="mt-2 text-white underline font-medium hover:text-security-success"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
                setImagePreview(null);
              }}
            >
              Change Image
            </button>
          </>
        ) : (
          <>
            <p className="text-xl font-bold text-security-accent mb-2 flex items-center justify-center gap-2">
              <span className="inline-block w-6 h-6 bg-security-accent rounded-full mr-1"></span>
              Upload Encrypted Image
            </p>
            <p className="text-base text-gray-300">Click or drag image here</p>
            <p className="text-xs text-gray-400">Supported: PNG, JPG, JPEG</p>
          </>
        )}
        <input
          id="decrypt-image-input"
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          style={{ display: 'none' }}
          onChange={(e) => handleImageSelect(e.target.files[0])}
        />
      </div>
      <div>
        <label
          className="block mb-2 font-semibold text-security-accent text-lg flex items-center gap-2"
          htmlFor="decryption-key"
        >
          <span className="inline-block w-5 h-5 bg-security-accent rounded-full"></span>
          Private Key
        </label>
        <textarea
          id="decryption-key"
          className="w-full min-h-16 border border-security-border bg-security-surface text-security-accent rounded-xl px-4 py-3 focus:ring-2 focus:ring-security-accent focus:border-transparent text-base shadow-security"
          value={decryptionKey}
          onChange={handleKeyChange}
          placeholder="Paste your decryption key"
        />
      </div>
      {error && (
        <div className="bg-security-error border border-security-error text-white px-4 py-3 rounded-xl shadow-security">
          {error}
        </div>
      )}
      <button
        className={`w-full px-8 py-3 rounded-xl font-bold shadow-security transition-all duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-black flex items-center justify-center gap-2 ${
          selectedImage && decryptionKey.length > 0
            ? 'bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
            : 'bg-gray-200 text-gray-800 border-gray-300 cursor-not-allowed'
        }`}
        onClick={handleDecrypt}
        disabled={!(selectedImage && decryptionKey.length > 0) || isDecrypting}
      >
        <span className="inline-block w-5 h-5 bg-security-accent rounded-full"></span>
        Decrypt Message
      </button>
      {isDecrypting && (
        <ProgressBar message="Decrypting your message..." progress={60} />
      )}
      {decryptedMessage && (
        <div className="space-y-4 mt-8">
          <div className="bg-security-success border border-security-accent text-security-surface px-4 py-3 rounded-xl shadow-security flex items-center gap-2">
            <span className="inline-block w-6 h-6 bg-security-accent rounded-full mr-2"></span>
            Decryption Successful!
          </div>
          <ResultDisplay
            label="� Hidden Message"
            content={decryptedMessage}
            type="message"
          />
          <button
            className="w-full px-8 py-3 rounded-xl font-bold shadow-security transition-all duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-black flex items-center justify-center gap-2 bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success"
            onClick={() => {
              setSelectedImage(null);
              setImagePreview(null);
              setDecryptionKey('');
              setDecryptedMessage(null);
            }}
          >
            <span className="inline-block w-5 h-5 bg-security-accent rounded-full mr-2"></span>
            Decrypt Another
          </button>
        </div>
      )}
    </div>
  );
}

export default DecryptSection;
