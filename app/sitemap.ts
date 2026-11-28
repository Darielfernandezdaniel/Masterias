import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import { services } from '@/app/utils/services/ourServices'

export const dynamic = "force-static";
const API_URL = process.env.NEXT_PUBLIC_API_URL

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. FUNCIÓN QUE RASTREA RUTAS ESTÁTICAS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function getStaticRoutes(): string[] {
  const appDir = path.join(process.cwd(), 'app')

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

  return ['', ...scanDir(appDir)]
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

  const staticRoutes: MetadataRoute.Sitemap = getStaticRoutes().map(route => ({
    url: `${API_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))

  const articles = await getAllArticles()
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article: any) => ({
    url: `${API_URL}/bloq/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const serviceRoutes: MetadataRoute.Sitemap = [
    ...services.Frontend,
    ...services.Backend
  ].map((service) => ({
    url: `${API_URL}/webServices/${service.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...articleRoutes, ...serviceRoutes]
}