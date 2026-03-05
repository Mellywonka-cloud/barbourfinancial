import fs from 'fs';
import https from 'https';
import http from 'http';

const url = 'https://barbourfinancial.com/graph.2010.0128.jpg';
const outputPath = '/vercel/share/v0-project/public/images/comparison-graph.jpg';

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      // Follow redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        console.log(`Redirecting to: ${response.headers.location}`);
        download(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed: HTTP ${response.statusCode}`));
        return;
      }

      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        const stats = fs.statSync(dest);
        console.log(`Downloaded successfully: ${stats.size} bytes`);
        resolve();
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

try {
  await download(url, outputPath);
  console.log(`Saved to: ${outputPath}`);
} catch (err) {
  console.error('Download failed:', err.message);
}
