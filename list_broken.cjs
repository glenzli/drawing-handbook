const fs = require('fs');
const path = require('path');
const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

let broken = [];
files.forEach(file => {
  const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
  const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g);
  if (matches) {
    matches.forEach(m => {
      if (m.includes('%25')) {
        broken.push({file, url: m});
      }
    });
  }
});
console.log(`Found ${broken.length} potentially broken URLs with %25`);
broken.forEach(b => console.log(b.file, decodeURIComponent(b.url.replace('https://wsrv.nl/?url=', ''))));
