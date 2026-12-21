// Run node _landing/build.mjs to update all public locales after editing copy.json.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const copy = JSON.parse(readFileSync('_landing/copy.json','utf8'));
const names = {en:'English',ko:'한국어',ja:'日本語','zh-cn':'简体中文','zh-tw':'繁體中文',es:'Español',pt:'Português',de:'Deutsch',et:'Eesti',fr:'Français'};
const locales = {en:'en-US',ko:'ko',ja:'ja','zh-cn':'zh-Hans','zh-tw':'zh-Hans',es:'es-ES',pt:'pt-BR',de:'de-DE'};
const domain = 'https://mymecorp.xyz';
const path = '/assets/v340/';
const svg = '/myme_Design%20Asset/svg/';
const gallery = [
  ['tailored','night','red','velvet'],
  ['coast','lake','alley','duomo'],
  ['toy','rabbit','cat','figure'],
  ['gallery','garden','classic','moody']
];
const brand = `<a class="brand" href="#top"><img src="/assets/v340/myme-studio.png" width="918" height="160" alt="myme studio"></a>`;
const stores = `<div class="stores">
  <a href="https://apps.apple.com/app/id6759363960"><img src="${svg}apple-store.svg" alt="">App Store</a>
  <a href="https://play.google.com/store/apps/details?id=com.mymecorp.myme"><img src="${svg}google-play.svg" alt="">Google Play</a>
</div>`;
const arrows = (cta,content) => `<div class="controls">
  <button class="prev round" aria-label="${cta[2]}">←</button>${content}<button class="next round" aria-label="${cta[3]}">→</button>
</div>`;
const star = `<svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M26 1Q26 26 51 26Q26 26 26 51Q26 26 1 26Q26 26 26 1Z"/></svg>`;
for(const [lang,label] of Object.entries(names)){
 const {nav,hero,looks,tour,faq,cta,common:c} = copy[lang];
 const shots = locales[lang] || 'en-US';
 const preview = lang === 'en' ? 'share.jpg' : `share-${lang}.jpg`;
 const title = `myme studio — ${hero[0]} ${hero[1]}`;
 const page = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${hero[2]}">
<meta name="theme-color" content="#0e0e10">
<link rel="canonical" href="${domain}/${lang}/">
<link rel="alternate" hreflang="x-default" href="${domain}/">
${Object.keys(names).map(k=>`<link rel="alternate" hreflang="${k}" href="${domain}/${k}/">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:url" content="${domain}/${lang}/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${hero[2]}">
<meta property="og:image" content="${domain}${path}${preview}?best-shot">
<meta property="og:image:alt" content="${hero[4]} · ${looks.slice(0,3).join(' · ')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${domain}${path}${preview}?best-shot">
<link rel="icon" href="/myme_Design%20Asset/favicon/favicon.ico">
<link rel="apple-touch-icon" href="/myme_Design%20Asset/favicon/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="${path}site.css?best-shot">
<script src="${path}site.js" defer></script>
</head>
<body id="top">
<header class="wrap">
  ${brand}
  <nav><a href="#looks">${nav[0]}</a><a href="#studio">${nav[1]}</a><a href="#faq">${nav[2]}</a></nav>
  <div class="actions">
    <label class="language"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>
    ${lang==='zh-tw'?'繁':lang==='zh-cn'?'简':lang.toUpperCase()}<span>⌄</span>
    <select aria-label="${c['lang.select.label']}" id="lang-select">${Object.entries(names).map(([k,v])=>`<option value="${k}"${k===lang?' selected':''}>${v}</option>`).join('')}</select></label>
    <a class="download" href="#download" aria-label="${nav[3]}"><span>${nav[3]}</span> ↓</a>
  </div>
</header>
<main>
<section class="hero wrap">
  <div class="intro">
    <h1>${hero[0]}<br><em>${hero[1]}</em></h1>
    <p>${hero[2]}</p>
  </div>
  <div class="showcase">
    <div class="fan">
      <div class="spark">${star}${star}</div>
      ${[1,2,3].map((n,i)=>`<button class="print" data-place="${['center','left','right'][i]}" aria-pressed="${i===0}">
        <img src="${path}look-${n}.webp" fetchpriority="high" alt="">${looks[i]}</button>`).join('\n')}
    </div>
    ${arrows(cta,`<button id="compare"><img src="${path}look-0.webp" alt="">${hero[4]} <span>↗</span></button>`)}
    <small>${hero[5]}</small>
  </div>
  <div class="try">
    ${stores}
    <button id="play"><span>▶</span> ${hero[3]} <small>9.6 s</small></button>
  </div>
</section>
<section id="looks" class="wrap block">
  <div class="row"><h2 id="mode-heading">${looks[5]}</h2><small>${cta[6]}</small></div>
  <div class="tabs">${[4,0,1,2,3].map(i=>`<button data-group="${i}" aria-pressed="${i===4}">${looks[i]}</button>`).join('')}</div>
  <div class="gallery">
    ${gallery[0].flatMap((_,i)=>gallery.map((g,j)=>`<button data-category="${j}"${i?' hidden':''}><img loading="lazy" src="${path}${g[i]}.webp" alt="${looks[j]} · 0${i+1}"><span>${looks[j]} <b>↗</b></span></button>`)).join('\n')}
  </div>
  ${arrows(cta,'<output>01 / 04</output>')}
</section>
<section id="studio">
  <div class="wrap walkthrough">
    <div class="steps">
      <div class="edition" id="app-preview-heading">${nav[1]}</div>
      <h2>${tour[0]}</h2>
      <div class="step-list">${[1,2,3,5,7,4,6].map((n,i)=>`<button data-image="${path}shots/${shots}-0${n}.webp" aria-pressed="${i===0}"${n===3?' id="hair-detail"':''}><span>0${i+1}</span>${tour[i+1]}</button>`).join('\n')}</div>
    </div>
    <figure>
      <img id="screen" loading="lazy" src="${path}shots/${shots}-01.webp" alt="${tour[1]}">
      ${arrows(cta,'<output>01 / 07</output>')}
    </figure>
  </div>
</section>
<section class="wrap block" id="faq"><h2>${nav[2]}</h2>
  <div>${[0,2,4].map(i=>`<details><summary>${faq[i]}</summary><p>${faq[i+1]}</p></details>`).join('\n')}</div>
</section>
<section id="download" aria-label="${cta[7]}">
  <div class="wrap"><div class="brand"><img src="/assets/v340/myme-studio.png" width="918" height="160" alt="myme studio"></div>
  <h2>${cta[0]}</h2>${stores}<small>${cta[1]}</small></div>
</section>
</main>
<footer class="wrap">
  <div class="row">${brand}<div class="legal"><a href="/privacy/">${c['footer.privacy']}</a><a href="/legal/">${c['footer.terms']}</a><a href="/account-deletion/">${c['footer.deletion']}</a></div></div>
  <p>${c['footer.contact']}</p><p>${c['footer.business']}</p><small>${c['footer.meta']}</small>
</footer>
<dialog id="viewer" aria-label="${cta[6]}">
  <button class="close round" aria-label="${cta[4]}">×</button>
  <div class="pictures"><figure><img src="${path}look-0.webp" alt=""><figcaption>${hero[4]}</figcaption></figure><figure><img alt=""><figcaption></figcaption></figure></div>
  ${arrows(cta,'<output></output>')}
</dialog>
<dialog id="film" aria-label="${hero[3]}">
  <button class="close round" aria-label="${cta[4]}">×</button>
  <video playsinline controls preload="none" src="${path}your-best-shot.mp4"></video>
</dialog>
</body>
</html>
`;
 if (page.includes('undefined')) throw Error(label);
 writeFileSync(lang+'/index.html',page);
 if(lang==='en')writeFileSync('index.html',page);
}
