import { readFileSync, writeFileSync } from 'node:fs';
if (!process.env.URL) throw Error('Provide the primary Netlify site URL.');
const site = new URL(process.env.URL);
if (!site.hostname.endsWith('.netlify.app') || site.protocol !== 'https:') {
  throw Error('Review the counting host and canonical URL before enabling a custom domain.');
}
for (const file of ['index.html','robots.txt','sitemap.xml']) {
  const path = 'site/' + file;
  const page = readFileSync(path, 'utf8').replaceAll('https://spinwherenext.github.io/',site.origin+'/');
  writeFileSync(path,page);
}
