import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

if (!existsSync(dist)) {
  throw new Error('dist folder was not created by Vite.');
}

const copyIntoDist = (file) => {
  const source = join(root, file);
  if (existsSync(source)) {
    copyFileSync(source, join(dist, file));
  }
};

copyFileSync(join(dist, 'index.dev.html'), join(dist, 'index.html'));

[
  'items.html',
  'cart.html',
  'star21-logo-YkFXWVDn-removebg-preview.png',
  'Image_generation_07_12_1158_03-removebg-preview.png',
  '2.png',
  '3.png',
  '4.png',
  '5.png',
  '6-1.png',
  '7.png',
  '8.png',
].forEach(copyIntoDist);

mkdirSync(join(dist, 'assets'), { recursive: true });
