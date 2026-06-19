const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const downloadsDir = path.join(__dirname, 'public', 'images', 'downloads');

if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true });
}

const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

const agent = new https.Agent({ family: 4 });
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function queryApi(params) {
  const query = new URLSearchParams({ ...params, format: 'json' }).toString();
  const url = `https://commons.wikimedia.org/w/api.php?${query}`;
  
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 30000, headers: { 'User-Agent': USER_AGENT } }, (res) => {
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

async function downloadImage(url, filename) {
  const dest = path.join(downloadsDir, filename);
  if (fs.existsSync(dest)) {
    return true; 
  }
  
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 20000, headers: { 'User-Agent': USER_AGENT } }, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve(true);
        });
      } else if (res.statusCode === 301 || res.statusCode === 302) {
        // Handle redirect
        downloadImage(res.headers.location, filename).then(resolve);
      } else {
        console.log(`Failed to download ${url} - Status: ${res.statusCode}`);
        resolve(false);
      }
    }).on('error', () => {
      fs.unlink(dest, () => {});
      resolve(false);
    }).on('timeout', () => {
      fs.unlink(dest, () => {});
      resolve(false);
    });
  });
}

async function run() {
  const urlMapping = {};
  const fileContentMap = {};

  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    fileContentMap[file] = content;
    const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g);
    if (matches) {
      matches.forEach(u => { urlMapping[u] = null; });
    }
  }

  const uniqueUrls = Object.keys(urlMapping);
  console.log(`Found ${uniqueUrls.length} wsrv.nl URLs to fix.`);

  const concurrency = 5;
  let successCount = 0;
  let failCount = 0;

  const delay = ms => new Promise(res => setTimeout(res, ms));

  for (let i = 0; i < uniqueUrls.length; i += concurrency) {
    const batch = uniqueUrls.slice(i, i + concurrency);
    console.log(`Processing batch ${Math.floor(i/concurrency) + 1} / ${Math.ceil(uniqueUrls.length/concurrency)}...`);
    
    await Promise.all(batch.map(async (wsrvUrl) => {
      // Decode original filename
      let originalUrl = decodeURIComponent(wsrvUrl.replace('https://wsrv.nl/?url=', ''));
      let filename = originalUrl.split('/').pop();
      filename = decodeURIComponent(filename).replace(/_/g, ' ');

      // Query true API URL
      const infoRes = await queryApi({ action: 'query', titles: `File:${filename}`, prop: 'imageinfo', iiprop: 'url' });
      let realUrl = originalUrl;
      let found = false;

      if (infoRes && infoRes.query && infoRes.query.pages) {
        const pages = Object.values(infoRes.query.pages);
        if (pages[0] && !pages[0].missing && pages[0].imageinfo) {
          realUrl = pages[0].imageinfo[0].url;
          found = true;
        }
      }

      if (!found) {
        // Fallback search
        const searchName = filename.replace(/\.(jpg|jpeg|png|gif|svg)$/i, '').slice(0, 30);
        const searchRes = await queryApi({ action: 'query', list: 'search', srsearch: searchName, srnamespace: '6' });
        if (searchRes && searchRes.query && searchRes.query.search && searchRes.query.search.length > 0) {
          const topTitle = searchRes.query.search[0].title;
          const topInfo = await queryApi({ action: 'query', titles: topTitle, prop: 'imageinfo', iiprop: 'url' });
          if (topInfo && topInfo.query && topInfo.query.pages) {
            const topPages = Object.values(topInfo.query.pages);
            if (topPages[0] && topPages[0].imageinfo) {
              realUrl = topPages[0].imageinfo[0].url;
            }
          }
        }
      }

      // Download via corsproxy.io to bypass 429 and Wikipedia IP blocks
      const safeLocalName = filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
      if (!realUrl.startsWith('http')) {
        realUrl = 'https://' + realUrl;
      }
      const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(realUrl)}`;
      const success = await downloadImage(proxyUrl, safeLocalName);
      
      if (success) {
        urlMapping[wsrvUrl] = `/images/downloads/${safeLocalName}`;
        successCount++;
      } else {
        failCount++;
      }
      
      await delay(1000);
    }));
  }

  console.log(`Download complete: ${successCount} successful, ${failCount} failed.`);

  let replacedCount = 0;
  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fileContentMap[file];
    let changed = false;

    Object.keys(urlMapping).forEach(wsrvUrl => {
      const localPath = urlMapping[wsrvUrl];
      if (localPath && content.includes(wsrvUrl)) {
        content = content.replace(new RegExp(wsrvUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), localPath);
        changed = true;
        replacedCount++;
      }
    });

    if (changed) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }

  console.log(`Replaced ${replacedCount} references in source files.`);
}

run();
