/**
 * 빌드 후 각 페이지를 정적 HTML로 저장한다.
 * - /about, /projects 직접 접속과 검색엔진 수집을 위해 필요
 * - 404.html 은 Vercel이 없는 주소에 404 상태로 응답할 때 사용
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('.ssr');
const { render, pages, notFound, SITE_URL, OG_IMAGE, social } = await import(
  pathToFileURL(path.join(ssr, 'entry-server.js')).href
);

// CSS는 작으므로 HTML에 직접 넣어 렌더링 차단 요청을 없애고, 본문 글꼴은 미리 불러온다
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
  (_, href) => {
    const css = fs.readFileSync(path.join(dist, href), 'utf8');
    const font = css.match(/\/assets\/pretendard-site[^)"']+/)[0];
    return `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin /><style>${css}</style>`;
  }
);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'Brian Ungjun Yeo', inLanguage: 'ko' },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Brian Ungjun Yeo',
      alternateName: '여웅전',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/profile.jpg`,
      jobTitle: 'Web Publisher',
      alumniOf: ['Langara College', 'Emily Carr University of Art + Design'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
      sameAs: [social.github.url, social.linkedin.url]
    }
  ]
};

const head = (route, meta) => {
  const tags = [`<title>${esc(meta.title)}</title>`, `<meta name="description" content="${esc(meta.description)}" />`];
  if (meta.noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ');
  const url = SITE_URL + route;
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Brian Ungjun Yeo" />',
    '<meta property="og:locale" content="ko_KR" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Brian Ungjun Yeo — Web Publisher" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(route === '/' ? [`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`] : [])
  ].join('\n    ');
};

const write = (file, route, meta) => {
  // Emotion이 본문 사이에 넣는 <style>을 head로 모은다 (hydrate 시 Emotion이 하는 일과 동일)
  const styles = new Set();
  const body = render(route).replace(/<style data-emotion="[^"]*">[\s\S]*?<\/style>/g, (s) => {
    styles.add(s);
    return '';
  });
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => head(route, meta))
    .replace('</head>', () => `${[...styles].join('')}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!body || !html.includes(`<div id="root">${body}`) || !html.includes(esc(meta.title))) {
    throw new Error(`prerender 실패: ${route}`);
  }
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered ${route} -> dist/${file} (${(html.length / 1024).toFixed(1)} kB)`);
};

for (const [route, meta] of Object.entries(pages)) {
  write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, route, meta);
}
write('404.html', '/404', notFound);
fs.rmSync(ssr, { recursive: true, force: true });
