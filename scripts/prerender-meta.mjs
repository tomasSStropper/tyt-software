// Después de `vite build`: escribe un HTML por ruta con SU título, descripción
// y URL canónica, y un 404.html que no se indexa.
//
// Por qué: el sitio es una SPA y todas las rutas servían el index.html de la
// portada. Google recibía /arenadesk con el título y la canónica de «/», o
// sea, como un duplicado de la portada; y una dirección inexistente respondía
// 200 en vez de 404. React sigue corrigiendo los metadatos al cargar
// (usePageMeta); esto hace que el HTML inicial ya llegue bien.
//
// Cada ruta sale dos veces: /ruta/index.html para Vercel (vercel.json) y
// /ruta.html para Cloudflare Pages, que sirve /ruta sin redirigir a /ruta/.
//
// Si se agrega una ruta en src/App.tsx, se agrega acá, en vercel.json
// (rewrites) y en public/sitemap.xml. Las páginas de nicho solo necesitan
// su entrada en src/content/niches.json, el rewrite y el sitemap.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ORIGIN = 'https://www.tytsoftware.com'

/** El título de un documento legal es su primer encabezado, igual que en LegalPage. */
function legalTitle(id) {
  const source = readFileSync(join(root, 'src', 'content', 'legal', `${id}.md`), 'utf8')
  const heading = /^#\s+(.+)$/m.exec(source)
  if (!heading) throw new Error(`El documento legal ${id} no tiene título.`)
  return `${heading[1].trim()} | TyT`
}

/** Valor de un atributo HTML. */
const attr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Texto para HTML: los textos de niches.json son texto plano. */
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Páginas de nicho: metadatos y contenido de arranque salen de
 * src/content/niches.json, el mismo archivo que usa la página. Lo que lee
 * quien no ejecuta JavaScript es un resumen con sus mismas palabras.
 */
const NICHES = JSON.parse(readFileSync(join(root, 'src', 'content', 'niches.json'), 'utf8')).map((n) => ({
  path: n.path,
  title: n.metaTitle,
  description: n.metaDescription,
  body: `
        <p>TyT Software &amp; Solutions — San Vito, Costa Rica</p>
        <h1>${esc(n.title)}</h1>
        <p>${esc(n.sub)}</p>

        <h2>${esc(n.problemsTitle)}</h2>
        <ul>
${n.problems.map((p) => `          <li>${esc(p.name)}. ${esc(p.desc)}</li>`).join('\n')}
        </ul>

        <h2>Qué entregamos</h2>
        <ul>
${n.deliverables.map((d) => `          <li>${esc(d)}</li>`).join('\n')}
        </ul>

        <h2>Un proyecto nuestro</h2>
        <p>${n.project.url ? `<a href="${attr(n.project.url)}">${esc(n.project.name)}</a>` : esc(n.project.name)} — ${esc(n.project.desc)}</p>

        <h2>Preguntas frecuentes</h2>
        <dl>
${n.faq.map((f) => `          <dt>${esc(f.q)}</dt>\n          <dd>${esc(f.a)}</dd>`).join('\n')}
        </dl>

        <h2>Contacto</h2>
        <ul>
          <li><a href="https://agenda.tytsoftware.com/?utm_source=tytsoftware&amp;utm_medium=nicho">Agendar una llamada</a></li>
          <li><a href="/">Volver al inicio</a></li>
        </ul>
      `,
  ld: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: n.title.replace(/\.$/, ''),
        description: n.metaDescription,
        url: ORIGIN + n.path,
        serviceType: 'Diseño y desarrollo de sitios web',
        areaServed: { '@type': 'Country', name: 'Costa Rica' },
        provider: { '@id': `${ORIGIN}/#negocio` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: n.footerLabel, item: ORIGIN + n.path },
        ],
      },
    ],
  },
}))

/**
 * Página de los anuncios de Meta: sus textos salen de src/content/sistema.json,
 * el mismo archivo que usa la página.
 */
const S = JSON.parse(readFileSync(join(root, 'src', 'content', 'sistema.json'), 'utf8'))
const SYSTEM = {
  path: S.path,
  title: S.metaTitle,
  description: S.metaDescription,
  body: `
        <p>TyT Software &amp; Solutions — San Vito, Costa Rica</p>
        <h1>${esc(S.title)}</h1>
        <p>${esc(S.sub)}</p>
        <p><a href="https://agenda.tytsoftware.com/?utm_source=tytsoftware&amp;utm_medium=sistema">Agendá una llamada sin costo</a></p>

        <h2>${esc(S.problemsTitle)}</h2>
        <ul>
${S.problems.map((p) => `          <li>${esc(p.name)}. ${esc(p.desc)}</li>`).join('\n')}
        </ul>

        <h2>${esc(S.solutionTitle)}</h2>
        <ul>
${S.solution.map((p) => `          <li>${esc(p.name)}. ${esc(p.desc)}</li>`).join('\n')}
${S.human.map((h) => `          <li>${esc(h)}</li>`).join('\n')}
        </ul>

        <h2>${esc(S.pricesTitle)}</h2>
        <ul>
${S.prices.map((p) => `          <li>${esc(p.name)}: ${esc(p.price)}. ${esc(p.desc)}</li>`).join('\n')}
        </ul>
        <p>${esc(S.pricesNote)}</p>

        <h2>Preguntas frecuentes</h2>
        <dl>
${S.faq.map((f) => `          <dt>${esc(f.q)}</dt>\n          <dd>${esc(f.a)}</dd>`).join('\n')}
        </dl>

        <p><a href="/privacidad">Privacidad</a> · <a href="/condiciones-agenda">Condiciones</a></p>
      `,
}

/**
 * Páginas de los TikTok de TyT (D-083): sus textos salen de
 * src/content/captacion.json, el mismo archivo que usa la página.
 */
const CAPTURE = JSON.parse(readFileSync(join(root, 'src', 'content', 'captacion.json'), 'utf8')).map((c) => ({
  path: c.path,
  title: c.metaTitle,
  description: c.metaDescription,
  body: `
        <p>TyT Software &amp; Solutions · Costa Rica</p>
        <h1>${esc(c.title)}</h1>
        <p>${esc(c.sub)}</p>

        <h2>${esc(c.pointsTitle)}</h2>
        <ul>
${c.points.map((p) => `          <li>${esc(p.name)}. ${esc(p.desc)}</li>`).join('\n')}
        </ul>
${c.fact ? `        <p>${esc(c.fact)} Fuente: ${esc(c.factSource)}.</p>\n` : ''}
        <p>${esc(c.formTitle)} Activa JavaScript para dejarnos tus datos, o escríbenos a <a href="mailto:tomas@tytsoftware.com">tomas@tytsoftware.com</a>.</p>
        <p><a href="/privacidad">Privacidad</a></p>
      `,
}))

// Mismos textos (en español) que cada página le pasa a usePageMeta.
const ROUTES = [
  ...NICHES,
  SYSTEM,
  ...CAPTURE,
  {
    path: '/arenadesk',
    title: 'ArenaDesk — Software white-label para academias | TyT',
    description:
      'ArenaDesk: software de gestión white-label para gimnasios y academias deportivas, con IA integrada. Un producto de TyT Software & Solutions.',
  },
  {
    path: '/privacidad-agenda',
    title: legalTitle('privacidad-agenda'),
    description:
      'Política de Privacidad de TyT Agenda: qué datos se recopilan al solicitar una reunión con TyT Software & Solutions, para qué se usan y cómo ejercer sus derechos (Ley 8968).',
  },
  {
    path: '/condiciones-agenda',
    title: legalTitle('condiciones-agenda'),
    description:
      'Condiciones del Servicio de TyT Agenda: cómo funcionan las solicitudes de reunión con TyT Software & Solutions.',
  },
  {
    path: '/privacidad-redes',
    title: legalTitle('privacidad-redes'),
    description:
      'Política de Privacidad de TyT en redes sociales: qué datos recibe TyT por WhatsApp y sus cuentas de redes, para qué los usa y cómo borrarlos (Ley 8968).',
  },
  {
    path: '/condiciones-redes',
    title: legalTitle('condiciones-redes'),
    description:
      'Condiciones de uso de TyT en redes sociales: cómo TyT publica en sus cuentas y responde a quien le escribe.',
  },
]

// Borrador sin validar: fuera de los buscadores y del sitemap.
ROUTES.push({
  path: '/privacidad',
  title: 'Política de Privacidad del sitio de TyT | TyT',
  description: 'Borrador pendiente de validación legal.',
  noindex: true,
})

const NOT_FOUND = {
  title: 'Página no encontrada | TyT',
  description: 'Esta página no existe.',
}

/** Cambia el atributo `name` de la etiqueta que calza con `selector`. Falla si no la encuentra. */
function setAttr(html, selector, name, value) {
  const tag = new RegExp(`<(?:meta|link)\\b[^>]*${selector}[^>]*>`, 'i')
  const found = tag.exec(html)
  if (!found) throw new Error(`No se encontró la etiqueta ${selector} en index.html.`)
  const updated = found[0].replace(new RegExp(`(\\b${name}=")[^"]*(")`), `$1${attr(value)}$2`)
  if (updated === found[0] && !found[0].includes(`${name}="${attr(value)}"`)) {
    throw new Error(`La etiqueta ${selector} no tiene el atributo ${name}.`)
  }
  return html.replace(found[0], updated)
}

/** Reemplaza el contenido de arranque (div.prerender) por el propio de la ruta. */
function setBody(html, body) {
  const block = /(<div class="prerender">)[\s\S]*?(<\/div>\s*<\/div>\s*<\/body>)/
  if (!block.test(html)) throw new Error('No se encontró el bloque prerender en index.html.')
  return html.replace(block, (_, open, close) => `${open}${body}${close}`)
}

function addJsonLd(html, data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return html.replace('</head>', `  <script type="application/ld+json">${json}</script>\n  </head>`)
}

function render(base, { title, description, url, body, ld, noindex = false }) {
  let html = base.replace(/<title>[^<]*<\/title>/i, `<title>${attr(title)}</title>`)
  html = setAttr(html, 'name="description"', 'content', description)
  html = setAttr(html, 'property="og:title"', 'content', title)
  html = setAttr(html, 'property="og:description"', 'content', description)
  html = setAttr(html, 'name="twitter:title"', 'content', title)
  html = setAttr(html, 'name="twitter:description"', 'content', description)
  if (url) {
    html = setAttr(html, 'rel="canonical"', 'href', url)
    html = setAttr(html, 'property="og:url"', 'content', url)
  }
  if (noindex) html = setAttr(html, 'name="robots"', 'content', 'noindex, follow')
  if (body) html = setBody(html, body)
  if (ld) html = addJsonLd(html, ld)
  return html
}

const base = readFileSync(join(dist, 'index.html'), 'utf8')

for (const route of ROUTES) {
  const dir = join(dist, route.path)
  const html = render(base, { ...route, url: ORIGIN + route.path })
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  writeFileSync(`${dir}.html`, html)
}
writeFileSync(join(dist, '404.html'), render(base, { ...NOT_FOUND, noindex: true }))

mkdirSync(join(dist, 'diagnostico'), { recursive: true })
writeFileSync(
  join(dist, 'diagnostico', 'index.html'),
  render(base, {
    title: 'Diagnóstico de tu sitio | TyT',
    description: 'Diagnóstico privado de TyT Software & Solutions.',
    noindex: true,
    body: '<p>Diagnóstico privado de TyT Software &amp; Solutions. Activá JavaScript para verlo.</p>',
  }).replace('content="noindex, follow"', 'content="noindex, nofollow, noarchive"'),
)

mkdirSync(join(dist, 'propuesta'), { recursive: true })
writeFileSync(
  join(dist, 'propuesta', 'index.html'),
  render(base, {
    title: 'Tu propuesta | TyT',
    description: 'Propuesta privada de TyT Software & Solutions.',
    noindex: true,
    body: '<p>Propuesta privada de TyT Software &amp; Solutions. Activá JavaScript para verla.</p>',
  }).replace('content="noindex, follow"', 'content="noindex, nofollow, noarchive"'),
)

mkdirSync(join(dist, 'baja'), { recursive: true })
writeFileSync(
  join(dist, 'baja', 'index.html'),
  render(base, {
    title: 'No me escriban más | TyT',
    description: 'Dejar de recibir correos de TyT Software & Solutions.',
    noindex: true,
    body: '<p>Dejar de recibir correos de TyT Software &amp; Solutions. Activá JavaScript para verlo.</p>',
  }).replace('content="noindex, follow"', 'content="noindex, nofollow, noarchive"'),
)

mkdirSync(join(dist, 'muestra'), { recursive: true })
writeFileSync(
  join(dist, 'muestra', 'index.html'),
  render(base, {
    title: 'Muestra de tu sitio | TyT',
    description: 'Muestra privada de TyT Software & Solutions.',
    noindex: true,
    body: '<p>Muestra privada de TyT Software &amp; Solutions. Activá JavaScript para verla.</p>',
  }).replace('content="noindex, follow"', 'content="noindex, nofollow, noarchive"'),
)

console.log(`Metadatos por ruta: ${ROUTES.map((r) => r.path).join(', ')}, /diagnostico, /propuesta, /baja, /muestra y 404.html`)
