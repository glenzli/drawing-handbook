const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

const agent = new https.Agent({ family: 4 });
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

async function searchWikiArt(query) {
  const url = `https://www.wikiart.org/en/search/${encodeURIComponent(query)}/1?json=2`;
  return new Promise((resolve) => {
    https.get(url, { agent, timeout: 20000, headers: { 'User-Agent': USER_AGENT } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { 
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].image) {
            resolve(parsed[0].image);
          } else {
            resolve(null);
          }
        } catch(e) { resolve(null); }
      });
    }).on('error', () => resolve(null));
  });
}

function cleanFilenameForSearch(filename) {
  let searchName = decodeURIComponent(filename).replace(/\.(jpg|jpeg|png|gif|svg)$/i, '');
  searchName = searchName.replace(/^\d+px-/, '');
  // Remove "Google Art Project"
  searchName = searchName.replace(/Google Art Project/gi, '');
  searchName = searchName.replace(/edited/gi, '');
  searchName = searchName.replace(/HD/gi, '');
  searchName = searchName.replace(/detail/gi, '');
  searchName = searchName.replace(/partial/gi, '');
  // Extract artist and title (often separated by " - ")
  searchName = searchName.replace(/[-_]/g, ' ').replace(/[^\w\s\u00C0-\u024F\u4E00-\u9FA5]/g, ' ');
  return searchName.trim().split(/\s+/).slice(0, 6).join(' ');
}

async function run() {
  let replacedCount = 0;

  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Find all wsrv.nl URLs
    const matches = content.match(/https:\/\/wsrv\.nl\/\?url=[^\s"']+/g) || [];
    let fileChanged = false;

    for (const wsrvUrl of matches) {
      let originalUrl = decodeURIComponent(wsrvUrl.replace('https://wsrv.nl/?url=', ''));
      let filename = originalUrl.split('/').pop();
      let searchName = cleanFilenameForSearch(filename);
      
      console.log(`Searching WikiArt for: "${searchName}"`);
      const wikiArtUrl = await searchWikiArt(searchName);
      
      if (wikiArtUrl) {
        console.log(`  -> Found: ${wikiArtUrl}`);
        // Ensure the URL is https
        let finalUrl = wikiArtUrl.startsWith('http') ? wikiArtUrl : 'https://www.wikiart.org' + wikiArtUrl;
        content = content.replace(wsrvUrl, finalUrl);
        fileChanged = true;
        replacedCount++;
      } else {
        console.log(`  -> Not found on WikiArt.`);
        // Try even shorter search term (first 3 words)
        const shorter = searchName.split(' ').slice(0, 3).join(' ');
        if (shorter.length > 3) {
            console.log(`  -> Fallback search: "${shorter}"`);
            const fallbackUrl = await searchWikiArt(shorter);
            if (fallbackUrl) {
                console.log(`    -> Found: ${fallbackUrl}`);
                let finalUrl = fallbackUrl.startsWith('http') ? fallbackUrl : 'https://www.wikiart.org' + fallbackUrl;
                content = content.replace(wsrvUrl, finalUrl);
                fileChanged = true;
                replacedCount++;
            }
        }
      }
      // delay
      await new Promise(r => setTimeout(r, 800));
    }

    if (fileChanged) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }

  console.log(`WikiArt API successfully replaced ${replacedCount} hallucinated URLs!`);
}

run();
