import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadedPhoto = 'C:/Users/shrey/.gemini/antigravity-ide/brain/82fa6cf6-0789-47d3-9062-0423c80f39dc/media__1784612180272.jpg';
const targetPhoto = path.resolve(__dirname, 'public/shreya.jpg');

try {
  if (fs.existsSync(uploadedPhoto)) {
    fs.copyFileSync(uploadedPhoto, targetPhoto);
  }
} catch (e) {
  console.error('Photo copy error:', e);
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    fs: {
      allow: ['.', 'C:/Users/shrey/.gemini/antigravity-ide/brain/82fa6cf6-0789-47d3-9062-0423c80f39dc']
    }
  }
});
