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
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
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

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content={SITE.twitter} />

      {/* Performance / icons */}
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="alternate icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <meta name="application-name" content={SITE.name} />

      {/* Structured data — SoftwareApplication */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: SITE.name,
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Web',
            description: SITE.description,
            url: SITE.url,
            publisher: {
              '@type': 'Organization',
              name: SITE.productLine,
              url: SITE.url,
            },
            offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder' },
          }),
        }}
      />
    </Head>
  );
}
