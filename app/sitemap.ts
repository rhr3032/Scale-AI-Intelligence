import { MetadataRoute } from 'next'

// Configure your site URL here
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com'

export default function sitemap(): MetadataRoute.Sitemap {
  // Current date for lastModified
  const now = new Date()
  
  // Static pages - customize based on your routes
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/#features`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/#pricing`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/#testimonials`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Add more pages as your site grows:
    // {
    //   url: `${siteUrl}/blog`,
    //   lastModified: now,
    //   changeFrequency: 'daily',
    //   priority: 0.8,
    // },
    // {
    //   url: `${siteUrl}/docs`,
    //   lastModified: now,
    //   changeFrequency: 'weekly',
    //   priority: 0.8,
    // },
  ]

  return staticPages
}
