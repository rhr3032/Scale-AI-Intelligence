import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

// SEO Metadata - Customize these for your brand
const siteConfig = {
  name: "Scale",
  description: "AI-powered marketing platform that generates campaigns, analyzes performance, and automates your workflow. Transform your marketing with intelligent automation.",
  url: "https://your-domain.com", // Replace with your actual domain
  ogImage: "/og-image.jpg",
  keywords: [
    "AI marketing",
    "marketing automation",
    "campaign generator",
    "AI copywriting",
    "marketing analytics",
    "content generation",
    "marketing AI tool",
    "automated marketing",
    "AI campaigns",
    "marketing platform"
  ],
}

export const metadata: Metadata = {
  // Basic Meta
  title: {
    default: `${siteConfig.name} - AI Marketing Platform`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  
  // Robots & Indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - AI Marketing Platform`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - AI Marketing Platform`,
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - AI Marketing Platform`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@yourhandle', // Replace with your Twitter handle
  },
  
  // Additional Meta
  applicationName: siteConfig.name,
  referrer: 'origin-when-cross-origin',
  generator: 'Next.js',
  
  // Verification (add your verification codes)
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  
  // Alternate Languages (for international SEO)
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-US': `${siteConfig.url}/en-US`,
      // Add more languages as needed
    },
  },
  
  // Icons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: [
      { url: '/apple-icon.png' },
      { url: '/apple-icon-180x180.png', sizes: '180x180' },
    ],
  },
  
  // Manifest
  manifest: '/manifest.json',
  
  // Category
  category: 'technology',
}

// Viewport Configuration
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

// JSON-LD Structured Data for SEO/AEO/GEO
function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      // Organization
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/logo.png`,
        },
        sameAs: [
          'https://twitter.com/yourhandle',
          'https://linkedin.com/company/yourcompany',
          'https://github.com/yourcompany',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'support@your-domain.com',
        },
      },
      // Website
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          '@id': `${siteConfig.url}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      // SoftwareApplication (for AI tools)
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteConfig.url}/#software`,
        name: siteConfig.name,
        description: siteConfig.description,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: 'Free tier available',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          ratingCount: '2847',
          bestRating: '5',
          worstRating: '1',
        },
        featureList: [
          'AI Campaign Generation',
          'Marketing Automation',
          'Performance Analytics',
          'Multi-channel Publishing',
          'Content Optimization',
          'A/B Testing',
        ],
      },
      // FAQPage for AEO (Answer Engine Optimization)
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Scale AI Marketing Platform?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Scale is an AI-powered marketing platform that automatically generates campaigns, analyzes performance metrics, and automates your entire marketing workflow to help businesses grow faster.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does AI marketing automation work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our AI analyzes your business goals and target audience, then automatically generates optimized marketing content, schedules campaigns across channels, and continuously improves based on performance data.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a free trial available?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, Scale offers a 14-day free trial with full access to all features. No credit card required to start.',
            },
          },
          {
            '@type': 'Question',
            name: 'What marketing channels does Scale support?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Scale supports all major marketing channels including email, social media (Facebook, Instagram, LinkedIn, Twitter), Google Ads, content marketing, and SMS campaigns.',
            },
          },
        ],
      },
      // BreadcrumbList for navigation
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteConfig.url}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteConfig.url,
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://stream.mux.com" />
        
        {/* DNS Prefetch for third-party services */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        
        {/* JSON-LD Structured Data */}
        <JsonLd />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} font-body antialiased bg-black text-[#f0f0ee]`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
