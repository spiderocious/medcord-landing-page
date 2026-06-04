import Head from 'next/head';

import { SITE } from '@/lib/site';

interface SeoProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
}

/**
 * Reusable SEO head. Defaults pull from `lib/site.ts` so the meta tracks the
 * page copy. Includes Twitter / OpenGraph / canonical / robots.
 */
export function Seo({ title, description, canonical, image }: SeoProps = {}) {
  const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  const desc = description ?? SITE.description;
  const url = canonical ?? SITE.url;
  const ogImage = image ?? `${SITE.url}${SITE.ogImage}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta
        name="keywords"
        content="hospital management platform, EMR, electronic medical records, patient management, lab order entry, multi-tenant healthcare software, hospital software, clinical workspace, MedCord"
      />
      <meta name="author" content={SITE.name} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <meta name="theme-color" content="#181613" />
      <meta name="color-scheme" content="light" />
      <meta name="format-detection" content="telephone=no" />

      {/* OpenGraph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${SITE.name} — ${SITE.tagline}`} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_US" />
      {/* Walkthrough recording — surfaced for social video unfurls */}
      <meta property="og:video" content={SITE.demoVideoUrl} />
      <meta property="og:video:secure_url" content={SITE.demoVideoUrl} />
      <meta property="og:video:type" content="video/mp4" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={`${SITE.name} — ${SITE.tagline}`} />
      <meta name="twitter:site" content={SITE.twitter} />

      {/* Performance / icons */}
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="alternate icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <meta name="application-name" content={SITE.name} />

      {/* Structured data — SoftwareApplication (live) + Organization + VideoObject */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${SITE.url}/#organization`,
                name: SITE.productLine,
                url: SITE.url,
                logo: `${SITE.url}/apple-touch-icon.png`,
                sameAs: [`https://twitter.com/${SITE.twitter.replace(/^@/, '')}`],
              },
              {
                '@type': 'WebSite',
                '@id': `${SITE.url}/#website`,
                name: SITE.name,
                url: SITE.url,
                publisher: { '@id': `${SITE.url}/#organization` },
              },
              {
                '@type': 'SoftwareApplication',
                name: SITE.name,
                applicationCategory: 'HealthApplication',
                operatingSystem: 'Web',
                description: SITE.description,
                url: SITE.appUrl,
                offers: { '@type': 'Offer', availability: 'https://schema.org/InStock' },
                publisher: { '@id': `${SITE.url}/#organization` },
              },
              {
                '@type': 'VideoObject',
                name: `${SITE.name} — owner overview walkthrough`,
                description: `A walkthrough of the live ${SITE.name} hospital management platform from the owner's overview.`,
                thumbnailUrl: ogImage,
                contentUrl: SITE.demoVideoUrl,
                uploadDate: '2026-05-02',
                publisher: { '@id': `${SITE.url}/#organization` },
              },
            ],
          }),
        }}
      />
    </Head>
  );
}
