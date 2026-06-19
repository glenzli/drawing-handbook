const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

let replacedCount = 0;

for (const file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g) || [];
  let fileChanged = false;

  for (const wsrvUrl of matches) {
    let originalUrl = wsrvUrl.replace('https://wsrv.nl/?url=', '');
    
    // Decode until it's fully decoded
    let decodedUrl = decodeURIComponent(originalUrl);
    while (decodedUrl !== decodeURIComponent(decodedUrl)) {
        decodedUrl = decodeURIComponent(decodedUrl);
    }
    
    if (!decodedUrl.startsWith('http')) {
        decodedUrl = 'https://' + decodedUrl;
    }

    // Special hardcoded fixes for famous ones that might 404 on wikipedia
    if (decodedUrl.includes('Meisje_met_de_parel') || decodedUrl.includes('1665_Girl_with_a_Pearl_Earring')) {
        decodedUrl = 'https://uploads2.wikiart.org/images/johannes-vermeer/girl-with-a-pearl-earring-1665.jpg';
    } else if (decodedUrl.includes('Het_melkmeisje')) {
        decodedUrl = 'https://uploads0.wikiart.org/images/johannes-vermeer/the-milkmaid-1658.jpg';
    } else if (decodedUrl.includes('Creaci%C3%B3n_de_Ad%C3%A1m') || decodedUrl.includes('Creación_de_Adám')) {
        decodedUrl = 'https://uploads5.wikiart.org/images/michelangelo/the-creation-of-adam-1510.jpg';
    } else if (decodedUrl.includes('Masaccio') && decodedUrl.includes('trinit')) {
        decodedUrl = 'https://uploads2.wikiart.org/images/masaccio/the-holy-trinity.jpg';
    } else if (decodedUrl.includes('Madonna_Sistina')) {
        decodedUrl = 'https://uploads5.wikiart.org/images/raphael/sistine-madonna-1514.jpg';
    } else if (decodedUrl.includes('Caravaggio_-_La_vocazione')) {
        decodedUrl = 'https://uploads1.wikiart.org/00340/images/caravaggio/the-callinf-of-saint-matthew.jpg';
    } else if (decodedUrl.includes('The_Scream')) {
        decodedUrl = 'https://uploads6.wikiart.org/images/edvard-munch/the-scream-1893(2).jpg';
    } else if (decodedUrl.includes('Mont_Sainte-Victoire')) {
        decodedUrl = 'https://uploads0.wikiart.org/images/paul-cezanne/mont-sainte-victoire-1895.jpg';
    }

    content = content.replace(wsrvUrl, decodedUrl);
    fileChanged = true;
    replacedCount++;
  }

  if (fileChanged) {
    fs.writeFileSync(filePath, content, 'utf-8');
  }
}

console.log(`Replaced ${replacedCount} residual proxy URLs with direct URLs or hardcoded fixes!`);
