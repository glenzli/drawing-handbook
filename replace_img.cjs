const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('Lesson.tsx'));

files.forEach(file => {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  let changed = false;

  if (content.includes('<img ')) {
    // Replace <img ... /> with <ArtworkImage ... />
    content = content.replace(/<img\s/g, '<ArtworkImage ');
    
    // Check if we need to add import
    if (!content.includes('ArtworkImage')) {
      // Find the last import
      const importMatches = [...content.matchAll(/import .*?;/g)];
      if (importMatches.length > 0) {
        const lastMatch = importMatches[importMatches.length - 1];
        const index = lastMatch.index + lastMatch[0].length;
        content = content.slice(0, index) + "\nimport { ArtworkImage } from './ArtworkImage';" + content.slice(index);
      } else {
        content = "import { ArtworkImage } from './ArtworkImage';\n" + content;
      }
    }
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('Updated ' + file);
  }
});
