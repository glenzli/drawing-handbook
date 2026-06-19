const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

const agent = new https.Agent({ family: 4 });
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

async function queryApi(params) {
  const query = new URLSearchParams({ ...params, format: 'json' }).toString();
  const url = `https://commons.wikimedia.org/w/api.php?${query}`;
  
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 20000, headers: { 'User-Agent': USER_AGENT } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch(e) { resolve(null); }
      });
    }).on('error', () => resolve(null));
  });
}

async function run() {
  let fileContentMap = {};
  let urlMapping = {};

  for (const file of files) {
    const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
    fileContentMap[file] = content;
    const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g);
    if (matches) {
      matches.forEach(u => { urlMapping[u] = null; });
    }
  }

  const uniqueUrls = Object.keys(urlMapping);
  console.log(`Analyzing ${uniqueUrls.length} potentially broken URLs...`);

  let replacedCount = 0;

  for (const wsrvUrl of uniqueUrls) {
    let originalUrl = decodeURIComponent(wsrvUrl.replace('https://wsrv.nl/?url=', ''));
    let filename = originalUrl.split('/').pop();
    filename = decodeURIComponent(filename).replace(/_/g, ' ');

    // 1. Check if it exists
    const infoRes = await queryApi({ action: 'query', titles: `File:${filename}`, prop: 'imageinfo', iiprop: 'url' });
    let exists = false;
    if (infoRes && infoRes.query && infoRes.query.pages) {
      const pages = Object.values(infoRes.query.pages);
      if (pages[0] && !pages[0].missing) exists = true;
    }

    if (!exists) {
      console.log(`[Hallucinated] ${filename}`);
      // 2. Search for real file
      let searchName = filename.replace(/\.(jpg|jpeg|png|gif|svg)$/i, '');
      // Strip things like "800px-" or "1280px-"
      searchName = searchName.replace(/^\d+px-/, '');
      // Remove special characters, keep alphanumeric and spaces
      searchName = searchName.replace(/[-_]/g, ' ').replace(/[^\w\s\u00C0-\u024F\u4E00-\u9FA5]/g, ' ');
      // Take first 5 words to keep search broad enough
      searchName = searchName.trim().split(/\s+/).slice(0, 5).join(' ');
      
      console.log(`  -> Searching Wikipedia for: "${searchName}"`);
      const searchRes = await queryApi({ action: 'query', list: 'search', srsearch: searchName, srnamespace: '6' });
      
      if (searchRes && searchRes.query && searchRes.query.search && searchRes.query.search.length > 0) {
        const topTitle = searchRes.query.search[0].title;
        console.log(`  -> Found real match: ${topTitle}`);
        
        const topInfo = await queryApi({ action: 'query', titles: topTitle, prop: 'imageinfo', iiprop: 'url' });
        if (topInfo && topInfo.query && topInfo.query.pages) {
          const topPages = Object.values(topInfo.query.pages);
          if (topPages[0] && topPages[0].imageinfo) {
            let realUrl = topPages[0].imageinfo[0].url;
            let newWsrvUrl = `https://wsrv.nl/?url=${realUrl.replace(/^https?:\/\//, '')}`;
            urlMapping[wsrvUrl] = newWsrvUrl;
          }
        }
      } else {
        console.log(`  -> NO MATCH FOUND for ${searchName}`);
      }
    } else {
      // Exists, but maybe the encoding is wrong for wsrv.nl?
      // Re-encode properly without double encoding
      // wsrv.nl actually wants the raw URL without encodeURIComponent if we don't want double encoding issues.
    }
    
    // delay to avoid Wikipedia rate limit on API
    await new Promise(r => setTimeout(r, 500));
  }

  // Write changes
  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fileContentMap[file];
    let changed = false;

    Object.keys(urlMapping).forEach(wsrvUrl => {
      const newUrl = urlMapping[wsrvUrl];
      if (newUrl && content.includes(wsrvUrl)) {
        content = content.replace(new RegExp(wsrvUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newUrl);
        changed = true;
        replacedCount++;
      }
    });

    if (changed) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }

  console.log(`Fixed ${replacedCount} hallucinated URLs!`);
}

run();
