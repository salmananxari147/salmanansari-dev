import { readFileSync, writeFileSync } from 'node:fs';

const filePath = 'src/data/projects.js';
let content = readFileSync(filePath, 'utf8');

const targetFunction = `function project(entry) {
  const isCustomImage = entry.slug === 'junaid-brothers-ecommerce' || entry.slug === 'it-help-desk';
  const imgPath = isCustomImage ? \`/assets/projects/\${entry.slug}.png\` : \`/assets/projects/\${entry.slug}.svg\`;
  return {
    live: '',
    github: '',
    thumbnail: imgPath,
    screenshots: [imgPath],
    featured: true,
    ...entry,
  };
}`;

content = content.replace(/function project\(entry\) \{[\s\S]*?featured: true,[\s\S]*?\.\.\.entry,[\s\S]*?\};?\s*\}/, targetFunction);

writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated projects.js');
