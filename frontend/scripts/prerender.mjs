// Last build step. Draws every page into its HTML file, so visitors and search engines see the
// content at once, then writes the files a host needs: headers, sitemap and robots.
import { createHash } from 'node:crypto'
import { access, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

// Change this when the site gets its own domain.
const site = (process.env.SITE_URL || 'https://akilistack-solutions.pages.dev').replace(/\/$/, '')

const { render, services, faqs, contact } = await import(pathToFileURL(resolve('.ssr/entry-server.js')))
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

const slugs = services.map((s) => s.slug)
const pageCode = (slug) => slug === '404' ? ['src/NotFound.svelte'] : slug ? ['src/ServicePage.svelte', `src/stories/${slug}.js`] : ['src/App.svelte']

// Everything a set of source files needs in the browser, following their imports.
function assets(keys) {
  const js = new Set(); const css = new Set(); const seen = new Set()
  const visit = (key) => {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    if (!chunk) throw new Error(`Not in the build: ${key}`)
    chunk.imports?.forEach(visit)
    chunk.css?.forEach((f) => css.add(f))
    if (chunk.file.endsWith('.js')) js.add(chunk.file)
  }
  keys.forEach(visit)
  return { js: [...js], css: [...css] }
}

// The picture shown when a link is sent on WhatsApp, LinkedIn and the like. Each service has its own.
const picture = (slug) => `${site}/${slug ? `share/${slug}` : 'share'}.jpg`
await Promise.all(slugs.map((s) => access(`dist/share/${s}.jpg`))) // stop the build if one is missing

const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
const organisation = {
  '@type': 'ProfessionalService', '@id': `${site}/#company`, name: 'Akilistack Solutions', url: `${site}/`,
  logo: `${site}/icon-512.png`, image: `${site}/share.jpg`, email: contact.email, telephone: contact.phone.replace(/ /g, ''),
  slogan: 'Smart thinking, secure solutions.', address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' }, areaServed: 'KE'
}
const facts = (slug) => {
  const service = services.find((s) => s.slug === slug)
  return { '@context': 'https://schema.org', '@graph': service
    ? [{ '@type': 'Service', name: service.title, description: service.desc, url: `${site}/${slug}/`, image: picture(slug), provider: { '@id': `${site}/#company` }, areaServed: 'KE' }, organisation]
    : [organisation, { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] }
}
// Fetch a page's HTML as the pointer settles on its link, so it opens at once.
const speculation = json({ prefetch: [{ where: { href_matches: '/*' }, eagerness: 'moderate' }] })

const inline = new Set()
for (const slug of ['', ...slugs, '404']) {
  const file = slug === '404' ? 'dist/404.html' : `dist/${slug ? `${slug}/` : ''}index.html`
  const mine = assets(pageCode(slug))
  let html = await readFile(file, 'utf8')
  const later = slug === '404' ? { js: [], css: [] } : assets(['', ...slugs].filter((s) => s !== slug).flatMap(pageCode))
  const link = (rel, extra = '') => (f) => html.includes(`"/${f}"`) ? '' : `<link rel="${rel}"${extra} href="/${f}">`
  const head = [
    // No font or photo preloads: measured, they hold up the styles and double the time to first paint.
    ...mine.css.map(link('stylesheet', ' crossorigin')),
    ...mine.js.map(link('modulepreload', ' crossorigin')),
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">'
  ]
  if (slug !== '404') {
    const url = `${site}/${slug ? `${slug}/` : ''}`
    head.push(`<link rel="canonical" href="${url}">`, `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${picture(slug)}">`, '<meta property="og:image:type" content="image/jpeg">', '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${(slug ? `${services.find((s) => s.slug === slug).title}, from Akilistack Solutions.` : 'Akilistack Solutions. If you can imagine it, we can build it.').replace(/&/g, '&amp;')}">`, '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${json(facts(slug))}</script>`, `<script type="speculationrules">${speculation}</script>`,
      // The rest of the site's code, fetched when this page is idle.
      ...[...later.css, ...later.js].filter((f) => !mine.css.includes(f) && !mine.js.includes(f)).map(link('prefetch')))
  }
  if (!html.includes('<div id="app"></div>')) throw new Error(`No place to draw in ${file}`)
  html = html.replace('</head>', () => `${head.filter(Boolean).join('\n    ')}\n  </head>`)
    .replace('<div id="app"></div>', () => `<div id="app">${render(slug)}</div>`)
  for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]+?)<\/script>/g)) {
    if (!attrs.includes('ld+json')) inline.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
  await writeFile(file, html)
}

const policy = [
  "default-src 'self'", `script-src 'self' ${[...inline].join(' ')}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:",
  "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", "form-action 'self'"
].join('; ')
await writeFile('dist/_headers', `/*
  Content-Security-Policy: ${policy}
  Strict-Transport-Security: max-age=31536000
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/tool-logos/*
  Cache-Control: public, max-age=604800

/sounds/*
  Cache-Control: public, max-age=604800

/*.webp
  Cache-Control: public, max-age=604800
`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...slugs].map((s) => `  <url><loc>${site}/${s ? `${s}/` : ''}</loc></url>`).join('\n')}\n</urlset>\n`)
await rm('dist/.vite', { recursive: true })
await rm('.ssr', { recursive: true })
console.log(`Drew ${slugs.length + 2} pages for ${site}`)
