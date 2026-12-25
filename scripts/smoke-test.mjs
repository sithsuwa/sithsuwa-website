#!/usr/bin/env node
/**
 * Automated production & preview HTTP smoke test for the public website.
 * Usage:
 *   npm run smoke
 *   BASE_URL=http://localhost:3001 npm run smoke
 */
const baseUrl = (process.env.BASE_URL || 'https://sithsuwa.com').replace(/\/+$/, '');
const wwwUrl = process.env.WWW_URL || (baseUrl === 'https://sithsuwa.com' ? 'https://www.sithsuwa.com' : '');

const failures = [];

function assert(condition, label, detail = '') {
  if (condition) {
    console.log(`PASS: ${label}`);
  } else {
    const msg = detail ? `${label} (${detail})` : label;
    console.error(`FAIL: ${msg}`);
    failures.push(msg);
  }
}

async function run() {
  console.log(`Running website smoke test against ${baseUrl}`);

  // 1. Homepage + security headers + zero ERP leakage + zero em dashes
  const homeRes = await fetch(`${baseUrl}/`);
  const homeHtml = await homeRes.text();
  assert(homeRes.status === 200, 'GET / returns 200', `got ${homeRes.status}`);
  assert(Boolean(homeRes.headers.get('content-security-policy')), 'GET / sets Content-Security-Policy');
  assert(
    (homeRes.headers.get('x-content-type-options') || '').toLowerCase() === 'nosniff',
    'GET / sets X-Content-Type-Options: nosniff',
  );
  assert(Boolean(homeRes.headers.get('strict-transport-security')), 'GET / sets HSTS');
  assert(!homeHtml.includes('app.sithsuwa.com'), 'GET / has zero private ERP references');
  assert(!homeHtml.includes('\u2014'), 'GET / contains zero em dashes');

  // 2. Shop + SEO service landing routes
  for (const route of ['/shop', '/panchakarma-matara', '/orthopedic-ayurveda', '/katuwana-dispensary']) {
    const res = await fetch(`${baseUrl}${route}`);
    const html = await res.text();
    assert(res.status === 200, `GET ${route} returns 200`, `got ${res.status}`);
    assert(!html.includes('app.sithsuwa.com'), `GET ${route} has zero private ERP references`);
    assert(!html.includes('\u2014'), `GET ${route} contains zero em dashes`);
  }

  // 3. SEO endpoints
  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  const robotsText = await robotsRes.text();
  assert(robotsRes.status === 200, 'GET /robots.txt returns 200', `got ${robotsRes.status}`);
  assert(robotsText.toLowerCase().includes('sitemap'), 'robots.txt references sitemap');

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  assert(sitemapRes.status === 200, 'GET /sitemap.xml returns 200', `got ${sitemapRes.status}`);
  for (const path of ['/shop', '/panchakarma-matara', '/orthopedic-ayurveda', '/katuwana-dispensary']) {
    assert(sitemapXml.includes(path), `sitemap.xml lists ${path}`);
  }

  // 4. Branded 404
  const notFoundRes = await fetch(`${baseUrl}/smoke-test-missing-route-404`);
  assert(notFoundRes.status === 404, 'Unknown route returns 404', `got ${notFoundRes.status}`);

  // 5. www -> apex 308 permanent redirect (production only)
  if (wwwUrl) {
    const redirRes = await fetch(`${wwwUrl}/shop?ref=smoke`, { redirect: 'manual' });
    const location = redirRes.headers.get('location') || '';
    assert(redirRes.status === 308, `GET ${wwwUrl}/shop?ref=smoke returns 308`, `got ${redirRes.status}`);
    assert(
      location === `${baseUrl}/shop?ref=smoke`,
      `www redirect preserves path & query -> ${baseUrl}/shop?ref=smoke`,
      `got ${location}`,
    );
  }

  if (failures.length > 0) {
    console.error(`\nSmoke test failed (${failures.length} check(s)).`);
    process.exit(1);
  }
  console.log('\nAll website smoke checks passed.');
}

run().catch((err) => {
  console.error('Smoke test crashed:', err);
  process.exit(1);
});
