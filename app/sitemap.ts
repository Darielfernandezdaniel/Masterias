import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import { services } from '@/app/utils/services/ourServices'

export const dynamic = "force-static";
const API_URL = process.env.NEXT_PUBLIC_API_URL
const SITE_URL = 'https://masterias.com'
const LANGS = ['es', 'en']

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. FUNCIÓN QUE RASTREA RUTAS ESTÁTICAS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function getStaticRoutes(): string[] {
  const langDir = path.join(process.cwd(), 'app', '[lang]')

  function scanDir(dir: string, base = ''): string[] {
    const routes: string[] = []

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const name = entry.name
      if (name.startsWith('_')) continue
      if (name.startsWith('(')) continue
      if (name.startsWith('[')) continue

      const fullPath = path.join(dir, name)
      const routePath = `${base}/${name}`

      const hasPage = fs.readdirSync(fullPath).some(f => f.startsWith('page.'))
      if (hasPage) routes.push(routePath)

      routes.push(...scanDir(fullPath, routePath))
    }

    return routes
  }

  if (!fs.existsSync(langDir)) return ['']
  return ['', ...scanDir(langDir)]
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. FUNCIÓN QUE TRAE TODOS LOS ARTÍCULOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function getAllArticles() {
  const articles = []
  let page = 1

  while (true) {
    const res = await fetch(
      `${API_URL}/articles?page=${page}&limit=100`,
      { next: { revalidate: 3600 } }
    )

    if (!res.ok) break

    const json = await res.json()
    articles.push(...json.data)

    if (page >= json.lastPage) break
    page++
  }

  return articles
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. EL SITEMAP EN SÍ
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  const routes = getStaticRoutes()
  const articles = await getAllArticles()
  const allServices = [...services.Frontend, ...services.Backend]

  const staticRoutes: MetadataRoute.Sitemap = LANGS.flatMap(lang =>
    routes.map(route => ({
      url: `${SITE_URL}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    }))
  )

  const articleRoutes: MetadataRoute.Sitemap = LANGS.flatMap(lang =>
    articles.map((article: any) => ({
      url: `${SITE_URL}/${lang}/bloq/${article.slug}`,
      lastModified: new Date(article.updatedAt ?? article.createdAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))
  )

  const serviceRoutes: MetadataRoute.Sitemap = LANGS.flatMap(lang =>
    allServices.map((service) => ({
      url: `${SITE_URL}/${lang}/webServices/${service.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
  )

  return [...staticRoutes, ...articleRoutes, ...serviceRoutes]
}