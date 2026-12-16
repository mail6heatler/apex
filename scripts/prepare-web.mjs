// Builds the www/ folder the Android app loads: the tracker page plus its
// libraries and fonts copied locally, so the app works without internet.
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';

const www = 'www';
rmSync(www, { recursive: true, force: true });
mkdirSync(`${www}/vendor`, { recursive: true });
mkdirSync(`${www}/fonts`, { recursive: true });

// libraries
cpSync('node_modules/vue/dist/vue.global.prod.js', `${www}/vendor/vue.global.prod.js`);
cpSync('node_modules/gsap/dist/gsap.min.js', `${www}/vendor/gsap.min.js`);
cpSync('node_modules/canvas-confetti/dist/confetti.browser.js', `${www}/vendor/confetti.browser.js`);

// fonts (Bengali + Latin subsets of the weights the page uses)
const FONTS = {
  'anek-bangla': [500, 600, 700, 800],
  'hind-siliguri': [400, 500, 600, 700],
  'baloo-da-2': [600, 700, 800],
};
let fontCss = '';
for (const [name, weights] of Object.entries(FONTS)) {
  const dir = `node_modules/@fontsource/${name}`;
  cpSync(`${dir}/files`, `${www}/fonts/${name}/files`, { recursive: true });
  for (const w of weights) {
    for (const subset of ['bengali', 'latin']) {
      const f = `${dir}/${subset}-${w}.css`;
      if (existsSync(f)) fontCss += readFileSync(f, 'utf8').replaceAll('./files/', `${name}/files/`) + '\n';
    }
  }
}
writeFileSync(`${www}/fonts/fonts.css`, fontCss);

// page
const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
let html = readFileSync('src/index.html', 'utf8');
const swap = (from, to) => {
  if (!html.includes(from)) throw new Error('Not found in page: ' + from);
  html = html.replace(from, to);
};
swap('https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.global.prod.js', 'vendor/vue.global.prod.js');
swap('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js', 'vendor/gsap.min.js');
swap('https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.js', 'vendor/confetti.browser.js');
html = html.replace(/<link[^>]*fonts\.googleapis\.com\/css2[^>]*>/, '<link href="fonts/fonts.css" rel="stylesheet">');
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, '');
// The running build's version, so the app can tell when a release is newer.
html = html.replace('</head>', `<script>window.APEX_VERSION=${JSON.stringify(version)};</script>\n</head>`);
writeFileSync(`${www}/index.html`, html);
console.log('www/ ready');
