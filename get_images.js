import fs from 'fs';

const content = fs.readFileSync('C:/Users/hp/.gemini/antigravity-ide/brain/d2a00d31-0b40-4cf5-ad17-c5c71213a4bf/.system_generated/steps/240/content.md', 'utf8');

const regex = /https:\/\/polished-events\.com\/wp-content\/uploads\/[^\s"'><,\)]+/g;
const matches = Array.from(new Set(content.match(regex) || []));

const validImages = matches.filter(url => {
  return (url.endsWith('.jpg') || url.endsWith('.png') || url.endsWith('.jpeg')) &&
         !url.includes('32x32') && !url.includes('150x150') && !url.includes('192x192');
});

console.log('Found', validImages.length, 'images:');
validImages.forEach(img => console.log(img));
