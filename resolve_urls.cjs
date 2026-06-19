const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

// Extract all wikimedia urls
const urls = new Set();
files.forEach(file => {
  const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
  const matches = content.match(/https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|en)\/[^\s"']+/g);
  if (matches) {
    matches.forEach(u => urls.add(u));
  }
});

const urlList = Array.from(urls);
console.log(`Found ${urlList.length} unique wikimedia URLs.`);

// Parse filename from URL
const fileNames = urlList.map(u => {
  const parts = u.split('/');
  const last = parts[parts.length - 1];
  return decodeURIComponent(last).replace(/_/g, ' ');
});

const uniqueFileNames = [...new Set(fileNames)];
console.log(`Extracting ${uniqueFileNames.length} unique filenames to query.`);

// Agent options (force IPv4)
const agent = new https.Agent({ family: 4 });

async function queryBatch(titles) {
  const titleStr = titles.map(t => `File:${t}`).join('|');
  const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titleStr)}&prop=imageinfo&iiprop=url&format=json`;
  
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 30000 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch(e) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null))
      .on('timeout', () => resolve(null));
  });
}

async function run() {
  const resolvedMap = {};
  
  // Batch size 20
  for (let i = 0; i < uniqueFileNames.length; i += 20) {
    const batch = uniqueFileNames.slice(i, i + 20);
    console.log(`Querying batch ${i/20 + 1}...`);
    const res = await queryBatch(batch);
    if (res && res.query && res.query.pages) {
      for (const key in res.query.pages) {
        const page = res.query.pages[key];
        if (page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
          const originalTitle = page.title.replace('File:', '');
          resolvedMap[originalTitle] = page.imageinfo[0].url;
        }
      }
    }
  }

  console.log(`Resolved ${Object.keys(resolvedMap).length} valid URLs out of ${uniqueFileNames.length}`);
  
  // Now replace in files
  let replacedCount = 0;
  files.forEach(file => {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let changed = false;

    Object.keys(resolvedMap).forEach(title => {
      // Create a regex to match the old URL that has this title (roughly)
      // Since the old URL has the filename encoded, it's safer to just replace any wikimedia URL containing the encoded filename
      const titleRegex = new RegExp(`https:\\/\\/upload\\.wikimedia\\.org\\/wikipedia\\/(commons|en)\\/[^\\s"']+(?:${encodeURIComponent(title.replace(/ /g, '_'))}|${encodeURIComponent(title)}|${title.replace(/ /g, '_')})[^\\s"']*`, 'gi');
      
      content = content.replace(titleRegex, (match) => {
        if (match !== resolvedMap[title]) {
          changed = true;
          replacedCount++;
          return resolvedMap[title];
        }
        return match;
      });
    });

    if (changed) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  });

  console.log(`Replaced ${replacedCount} URLs in source files.`);
}

run();
