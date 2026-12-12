const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..', '..');
const componentsDir = path.join(projectRoot, 'src', 'components');

const files = fs.readdirSync(componentsDir).filter(file => file.endsWith('.tsx'));
const urls = new Set();

for (const file of files) {
  const content = fs.readFileSync(path.join(componentsDir, file), 'utf8');
  const matches = content.matchAll(/\b(?:src|imageSrc)=["'](https?:\/\/[^"']+)["']/g);

  for (const match of matches) {
    urls.add(match[1]);
  }
}

const urlList = [...urls].sort();

function requestUrl(url, method = 'HEAD') {
  return new Promise(resolve => {
    const client = url.startsWith('https:') ? https : http;
    const req = client.request(
      url,
      {
        method,
        timeout: 10000,
        headers: {
          'User-Agent': 'drawing-handbook-image-checker/1.0',
        },
      },
      res => {
        res.resume();
        resolve({
          ok: res.statusCode >= 200 && res.statusCode < 400,
          statusCode: res.statusCode,
          redirectedTo: res.headers.location,
        });
      }
    );

    req.on('timeout', () => {
      req.destroy();
      resolve({ ok: false, error: 'timeout' });
    });

    req.on('error', error => {
      resolve({ ok: false, error: error.message });
    });

    req.end();
  });
}

async function checkUrl(url) {
  const headResult = await requestUrl(url, 'HEAD');

  if (headResult.ok) {
    return headResult;
  }

  // Some IIIF servers (including the Met) reject HEAD with 400 but serve GET.
  if ([400, 403, 405, 501].includes(headResult.statusCode)) {
    return requestUrl(url, 'GET');
  }

  return headResult;
}

async function run() {
  console.log(`Checking ${urlList.length} external image URLs...`);

  const broken = [];
  for (const url of urlList) {
    const result = await checkUrl(url);

    if (!result.ok) {
      broken.push({ url, result });
      const detail = result.statusCode ? `HTTP ${result.statusCode}` : result.error;
      console.log(`BROKEN ${detail}: ${url}`);
    }
  }

  if (broken.length > 0) {
    console.log(`Found ${broken.length} broken or unreachable external image URLs.`);
    process.exitCode = 1;
    return;
  }

  console.log('All external image URLs are reachable.');
}

run();
