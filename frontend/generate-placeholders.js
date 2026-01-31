// Script to generate placeholder SVG images
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = [
  { name: 'background-pattern.dim_1200x800.png', width: 1200, height: 800, text: 'Background Pattern' },
  { name: 'certificate-gallery.dim_600x400.png', width: 600, height: 400, text: 'Certificate Gallery' },
  { name: 'certificate-template.dim_800x600.png', width: 800, height: 600, text: 'Certificate' },
  { name: 'checklist-interface.dim_600x400.png', width: 600, height: 400, text: 'Checklist' },
  { name: 'chunk-mode-visual.dim_600x400.png', width: 600, height: 400, text: 'Chunk Mode' },
  { name: 'flashcards-stack.dim_600x400.png', width: 600, height: 400, text: 'Flashcards' },
  { name: 'focus-timer-display.dim_400x400.png', width: 400, height: 400, text: 'Focus Timer' },
  { name: 'peer-support-wall.dim_600x400.png', width: 600, height: 400, text: 'Peer Wall' },
  { name: 'progress-dashboard.dim_800x600.png', width: 800, height: 600, text: 'Progress' },
  { name: 'theme-customizer.dim_600x400.png', width: 600, height: 400, text: 'Themes' },
  { name: 'voice-journal-interface.dim_600x400.png', width: 600, height: 400, text: 'Voice Journal' },
  { name: 'welcome-banner.dim_1000x300.png', width: 1000, height: 300, text: 'Welcome to ReadAbility' },
  { name: 'word-simplifier-hero.dim_600x400.png', width: 600, height: 400, text: 'Word Simplifier' },
  { name: 'text-to-speech-icon.dim_200x200.png', width: 200, height: 200, text: '🔊' },
  { name: 'speech-to-text-icon.dim_200x200.png', width: 200, height: 200, text: '🎤' },
  { name: 'reading-buddy-avatar.dim_400x400.png', width: 400, height: 400, text: '📚' },
  { name: 'login-form-interface.dim_600x400.png', width: 600, height: 400, text: 'Login' },
  { name: 'reading-games-hero.dim_600x400.png', width: 600, height: 400, text: 'Reading Games' },
];

function createSVG(width, height, text) {
  const fontSize = text.length > 10 ? 24 : 48;
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgb(59,130,246);stop-opacity:0.5" />
      <stop offset="100%" style="stop-color:rgb(147,51,234);stop-opacity:0.5" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad)"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${fontSize}" fill="#ffffff" text-anchor="middle" dominant-baseline="middle" font-weight="bold">${text}</text>
</svg>`;
}

const outputDir = path.join(__dirname, 'public', 'assets', 'generated');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

images.forEach(img => {
  const svg = createSVG(img.width, img.height, img.text);
  const outputPath = path.join(outputDir, img.name.replace('.png', '.svg'));
  fs.writeFileSync(outputPath, svg);
  console.log(`Created: ${img.name.replace('.png', '.svg')}`);
});

console.log(`\n✅ Created ${images.length} SVG placeholder images`);
