const fs = require('fs');
const https = require('https');
const http = require('http');

const dir = './src/components/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
const links = new Set();

files.forEach(f => {
  const content = fs.readFileSync(dir + f, 'utf8');
  const matches = content.match(/src="(https?:\/\/[^"]+)"/g);
  if (matches) {
    matches.forEach(m => {
      const url = m.slice(5, -1);
      if (url.includes('wikimedia') || url.includes('wikipedia')) links.add(url);
    });
  }
});

console.log(`Checking ${links.size} links...`);

const checkUrl = (url) => {
  return new Promise((resolve) => {
    const req = (url.startsWith('https') ? https : http).get(url, (res) => {
      if (res.statusCode >= 400) {
        console.log(`BROKEN [${res.statusCode}]: ${url}`);
      }
      resolve();
    }).on('error', (err) => {
      console.log(`ERROR [${err.message}]: ${url}`);
      resolve();
    });
    req.setTimeout(5000, () => {
      req.abort();
      console.log(`TIMEOUT: ${url}`);
      resolve();
    });
  });
};

(async () => {
  const promises = Array.from(links).map(url => checkUrl(url));
  await Promise.all(promises);
  console.log('Done checking.');
})();
