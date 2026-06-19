const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

const agent = new https.Agent({ family: 4 });

async function queryApi(params) {
  const query = new URLSearchParams({ ...params, format: 'json' }).toString();
  const url = `https://commons.wikimedia.org/w/api.php?${query}`;
  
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
  const urlMapping = {};
  
  // 1. Gather all URLs
  for (const file of files) {
    const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
    const matches = content.match(/https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|en)\/[^\s"']+/g);
    if (matches) {
      matches.forEach(u => { urlMapping[u] = null; });
    }
  }

  const uniqueUrls = Object.keys(urlMapping);
  console.log(`Found ${uniqueUrls.length} unique wikimedia URLs.`);

  // 2. Resolve each URL
  // To avoid hitting API rate limits or taking forever, we will do it with concurrency = 10
  const concurrency = 10;
  for (let i = 0; i < uniqueUrls.length; i += concurrency) {
    const batch = uniqueUrls.slice(i, i + concurrency);
    console.log(`Processing batch ${Math.floor(i/concurrency) + 1} / ${Math.ceil(uniqueUrls.length/concurrency)}...`);
    
    await Promise.all(batch.map(async (u) => {
      // Extract filename from URL. Handle thumb URLs (e.g. .../thumb/x/y/Filename.jpg/800px-Filename.jpg)
      let filename = '';
      if (u.includes('/thumb/')) {
        const parts = u.split('/');
        // Usually the filename is the one before the last, e.g. .../Filename.jpg/800px-Filename.jpg
        filename = decodeURIComponent(parts[parts.length - 2]);
      } else {
        filename = decodeURIComponent(u.split('/').pop());
      }
      filename = filename.replace(/_/g, ' ');

      // Query if exists
      const infoRes = await queryApi({ action: 'query', titles: `File:${filename}`, prop: 'imageinfo', iiprop: 'url' });
      
      let finalUrl = u; // fallback to original
      let found = false;

      if (infoRes && infoRes.query && infoRes.query.pages) {
        const pages = Object.values(infoRes.query.pages);
        if (pages[0] && !pages[0].missing && pages[0].imageinfo) {
          // File exists! Get the canonical URL
          finalUrl = pages[0].imageinfo[0].url;
          found = true;
        }
      }

      // If missing, search for it
      if (!found) {
        // use a simplified search term without extension
        const searchName = filename.replace(/\.(jpg|jpeg|png|gif|svg)$/i, '').slice(0, 30);
        const searchRes = await queryApi({ action: 'query', list: 'search', srsearch: searchName, srnamespace: '6' });
        
        if (searchRes && searchRes.query && searchRes.query.search && searchRes.query.search.length > 0) {
          const topTitle = searchRes.query.search[0].title;
          const topInfo = await queryApi({ action: 'query', titles: topTitle, prop: 'imageinfo', iiprop: 'url' });
          if (topInfo && topInfo.query && topInfo.query.pages) {
            const topPages = Object.values(topInfo.query.pages);
            if (topPages[0] && topPages[0].imageinfo) {
              finalUrl = topPages[0].imageinfo[0].url;
            }
          }
        }
      }

      // Construct proxy URL
      const proxyUrl = `https://wsrv.nl/?url=${encodeURIComponent(finalUrl.replace(/^https?:\/\//, ''))}`;
      urlMapping[u] = proxyUrl;
    }));
  }

  // 3. Replace in files
  let replacedCount = 0;
  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let changed = false;

    Object.keys(urlMapping).forEach(originalUrl => {
      const newUrl = urlMapping[originalUrl];
      if (newUrl && content.includes(originalUrl)) {
        // Safe replace
        content = content.replace(new RegExp(originalUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newUrl);
        changed = true;
        replacedCount++;
      }
    });

    if (changed) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }

  console.log(`Successfully replaced ${replacedCount} URLs with wsrv.nl proxy URLs.`);
}

run();
