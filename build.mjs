import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const STATIC_ASSETS = [
  'index.html',
  'manifest.json',
  '59EC2F78-CADD-451C-8A11-7000DF006FBC.png',
  'IMG_2700.jpeg',
  'IMG_4238.jpeg',
  'IMG_5502.jpeg',
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of STATIC_ASSETS) {
  const src = path.join(__dirname, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
  }
}

console.log('Static build ready in dist/');
