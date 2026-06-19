const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const downloadsDir = path.join(__dirname, 'public', 'images', 'downloads');

if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true });
}

const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

// Extract all wsrv.nl proxy URLs (since we already replaced them in the previous step)
const urlMap = {}; 
files.forEach(file => {
  const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
  // Match the full wsrv.nl URL in src="..."
  const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g);
  if (matches) {
    matches.forEach(u => {
      if (!urlMap[u]) {
        // Create a safe local filename based on the decoded original URL
        let original = decodeURIComponent(u.replace('https://wsrv.nl/?url=', ''));
        let name = original.split('/').pop();
        name = decodeURIComponent(name).replace(/[^a-zA-Z0-9.\-_]/g, '_');
        urlMap[u] = name;
      }
    });
  }
});

const urlList = Object.keys(urlMap);
console.log(`Found ${urlList.length} wsrv.nl URLs to download.`);

const agent = new https.Agent({ family: 4 }); 

async function downloadImage(url, filename) {
  const dest = path.join(downloadsDir, filename);
  if (fs.existsSync(dest)) {
    return true; 
  }
  
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 15000 }, (res) => {
      // wsrv.nl returns 200 on success, 404/403 on failure
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve(true);
        });
      } else {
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
  const concurrency = 15;
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < urlList.length; i += concurrency) {
    const batch = urlList.slice(i, i + concurrency);
    console.log(`Downloading batch ${Math.floor(i/concurrency) + 1} (${batch.length} images)...`);
    
    const results = await Promise.all(batch.map(async (u) => {
      const success = await downloadImage(u, urlMap[u]);
      return { url: u, success };
    }));
    
    results.forEach(r => {
      if (r.success) {
        successCount++;
      } else {
        failCount++;
        delete urlMap[r.url];
      }
    });
  }

  console.log(`Download complete: ${successCount} successful, ${failCount} failed.`);

  // Now replace in files
  let replacedCount = 0;
  files.forEach(file => {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let changed = false;

    Object.keys(urlMap).forEach(u => {
      if (content.includes(u)) {
        content = content.replace(new RegExp(u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), `/images/downloads/${urlMap[u]}`);
        changed = true;
        replacedCount++;
      }
    });

    if (changed) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  });

  console.log(`Replaced ${replacedCount} references in source files.`);
}

run();
