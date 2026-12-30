// Renders every route to static HTML so each page has its own <title>, meta tags,
// structured data and crawlable content on GitHub Pages. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const SITE = 'https://www.ukqaai.com'

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, routes, extraRoutes = [] } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const write = (url, outFile) => {
  const { html, head } = render(url)
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, page)
}

for (const r of routes) {
  const out = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path.slice(1), 'index.html')
  write(r.path, out)
  console.log('  prerendered', r.path)
}
for (const r of extraRoutes) {
  write(r.path, path.join(dist, r.path.slice(1), 'index.html'))
  console.log('  prerendered', r.path, '(not in sitemap)')
}
// Old URLs that moved: a static redirect page (GitHub Pages has no server redirects).
const redirects = { '/industries': '/solutions/' }
for (const [from, to] of Object.entries(redirects)) {
  const out = path.join(dist, from.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE}${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved to <a href="${to}">${SITE}${to}</a>.</p></body></html>`)
  console.log('  redirect', from, '->', to)
}
write('/404', path.join(dist, '404.html'))
console.log('  prerendered /404 -> 404.html')

const today = new Date().toISOString().slice(0, 10)
const urls = routes
  .filter((r) => !r.noindex)
  .map((r) => {
    const loc = r.path === '/' ? `${SITE}/` : `${SITE}${r.path}/`
    const video = r.path === '/'
      ? `\n    <video:video>\n      <video:thumbnail_loc>${SITE}/media/ukqaai-promo-poster.jpg</video:thumbnail_loc>\n      <video:title>UKQAAI Technologies — company introduction</video:title>\n      <video:description>A 30-second introduction to UKQAAI Technologies: AI and machine learning, software and SaaS, EdTech, research computing, training and FDPs, HR services, IoT and quantum R&amp;D, and our platforms AcadexMatch and TheSchoolTeacher.</video:description>\n      <video:content_loc>${SITE}/media/ukqaai-promo.mp4</video:content_loc>\n      <video:duration>30</video:duration>\n      <video:publication_date>2026-12-07T12:00:00+05:30</video:publication_date>\n      <video:family_friendly>yes</video:family_friendly>\n    </video:video>`
      : ''
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq ?? 'monthly'}</changefreq>\n    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>${video}\n  </url>`
  })
  .join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`)
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`  sitemap.xml with ${routes.filter((r) => !r.noindex).length} URLs, robots.txt written`)
