import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import ResultDisplay from './ResultDisplay';
import CopyButton from './CopyButton';
import { encrypt, downloadImage } from '../services/api';

function EncryptSection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [error, setError] = useState(null);
  const [characterCount, setCharacterCount] = useState(0);
  const [publicKey, setPublicKey] = useState(null);
  const [privateKey, setPrivateKey] = useState(null);

  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];

  const handleImageSelect = (file) => {
    if (!file) return;
    if (!allowedTypes.includes(file.type)) {
      setError('Only PNG, JPG, and JPEG images are allowed');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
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

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
    setCharacterCount(e.target.value.length);
  };

  const handleEncrypt = async () => {
    setIsEncrypting(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('message', message);
      const result = await encrypt(formData);
      setDownloadUrl(result.encryptedImagePath);
      setPublicKey(result.publicKey);
      setPrivateKey(result.privateKey);
    } catch (err) {
      setError(err.message);
    }
    setIsEncrypting(false);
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
        aria-label="Upload image file"
        onClick={() => document.getElementById('encrypt-image-input').click()}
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
              className="mt-2 text-security-accent underline font-medium hover:text-security-success"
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
              Upload Image
            </p>
            <p className="text-base text-gray-300">Click or drag image here</p>
            <p className="text-xs text-gray-400">
              Supported: PNG, JPG, JPEG | Max size: 10MB
            </p>
          </>
        )}
        <input
          id="encrypt-image-input"
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          style={{ display: 'none' }}
          onChange={(e) => handleImageSelect(e.target.files[0])}
        />
      </div>
      <div>
        <label
          className="block mb-2 font-semibold text-security-accent text-lg flex items-center gap-2"
          htmlFor="secret-message"
        >
          <span className="inline-block w-5 h-5 bg-security-accent rounded-full"></span>
          Secret Message
        </label>
        <textarea
          id="secret-message"
          className="w-full min-h-32 border border-security-border bg-security-surface text-security-accent rounded-xl px-4 py-3 focus:ring-2 focus:ring-security-accent focus:border-transparent text-base shadow-security"
          maxLength={500}
          value={message}
          onChange={handleMessageChange}
          placeholder="Type your secret message"
        />
        <div className="text-right text-sm text-security-accent mt-1">
          Characters: {characterCount}/500
        </div>
      </div>
      {error && (
        <div className="bg-security-error border border-security-error text-white px-4 py-3 rounded-xl shadow-security">
          {error}
        </div>
      )}
      <button
        className={`w-full px-8 py-3 rounded-xl font-bold shadow-security transition-all duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-black flex items-center justify-center gap-2 ${
          selectedImage && message.length > 0 && message.length <= 500
            ? 'bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
            : 'bg-gray-200 text-gray-800 border-gray-300 cursor-not-allowed'
        }`}
        onClick={handleEncrypt}
        disabled={
          !(selectedImage && message.length > 0 && message.length <= 500) ||
          isEncrypting
        }
      >
        <span className="inline-block w-5 h-5 bg-security-accent rounded-full"></span>
        Encrypt Message
      </button>
      {isEncrypting && (
        <ProgressBar message="Encrypting your message..." progress={60} />
      )}
      {privateKey && downloadUrl && (
        <div className="space-y-4 mt-8">
          <div className="bg-security-success border border-security-accent text-security-surface px-4 py-3 rounded-xl shadow-security flex items-center gap-2">
            <span className="inline-block w-6 h-6 bg-security-accent rounded-full mr-2"></span>
            Encryption Successful!
          </div>
          <ResultDisplay
            label="🔑 Private Key"
            content={privateKey}
            type="key"
          />
          <div className="bg-security-info border border-security-accent text-white px-4 py-3 rounded-xl shadow-security flex items-center gap-2">
            <span className="inline-block w-5 h-5 bg-security-accent rounded-full mr-2"></span>
            Save this key! You'll need the private key to decrypt the message.
          </div>
          <button
            className="w-full px-8 py-3 rounded-xl font-bold shadow-security transition-all duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-black flex items-center justify-center gap-2 bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success"
            onClick={() => downloadImage(downloadUrl)}
          >
            <span className="inline-block w-5 h-5 bg-security-accent rounded-full"></span>
            Download Encrypted Image
          </button>
        </div>
      )}
    </div>
  );
}

export default EncryptSection;
