import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const encrypt = async (formData) => {
  try {
    const response = await api.post('/encode', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Encryption failed');
  }
};

export const decrypt = async (formData) => {
  try {
    const response = await api.post('/decode', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Decryption failed');
  }
};

export const downloadImage = async (imagePath) => {
  try {
    let relativePath = imagePath;
    if (imagePath && !imagePath.startsWith('uploads/encrypted/')) {
      relativePath = `uploads/encrypted/${imagePath}`;
    }
    const response = await axios.get(`${API_BASE_URL}/${relativePath}`, {
      responseType: 'blob',
    });
    if (response.status !== 200) {
      throw new Error('File not found or server error');
    }
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'encrypted-image.png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    alert('Download failed: ' + (error.message || 'Unknown error'));
    throw new Error('Download failed');
  }
};

export default { encrypt, decrypt, downloadImage };
