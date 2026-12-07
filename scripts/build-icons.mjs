// Draws the browser-tab icon and the phone home-screen icon: two interlocked wedding rings in the
// letter's greens on its mint paper (the first ring passes over the second at the bottom). No text, so it renders the same on any machine.
// Run: npm run icons:build
import sharp from 'sharp';

const RINGS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <circle cx="9" cy="13" r="5.6" stroke="#2F6B5C" stroke-width="1.9"/>
  <circle cx="15" cy="11" r="5.6" stroke="#4F8F7A" stroke-width="1.9"/>
  <path d="M14.26 14.92 A5.6 5.6 0 0 1 12.21 17.59" stroke="#2F6B5C" stroke-width="1.9"/>
</svg>`;

const rings = (size) =>
  sharp(Buffer.from(RINGS), { density: 600 }).resize(size, size).png().toBuffer();
const onPaper = async (size, pad) =>
  sharp({ create: { width: size, height: size, channels: 4, background: '#F2F8F4' } }).composite([
    { input: await rings(size - pad * 2), gravity: 'centre' },
  ]);

await (await onPaper(180, 30)).png().toFile('public/apple-touch-icon.png');
await (await onPaper(64, 6)).png().toFile('public/favicon.png');
console.log('apple-touch-icon.png, favicon.png');
