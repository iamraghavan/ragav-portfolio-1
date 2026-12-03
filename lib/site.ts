export const site={origin:(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000')).replace(/\/$/,''),name:'Ragav',person:'J.S. Raghavan',title:'Ragav | J.S. Raghavan — Marketing & Development',description:'J.S. Raghavan (Ragav) is a digital marketer and web & Flutter app developer in Nagapattinam, Tamil Nadu. Open to opportunities in Chennai.',github:'https://github.com/iamraghavan'};

// Page metadata with its own canonical URL and link preview. The root layout appends the brand to `title`.
export function pageMetadata({title, description, path, type = 'website'}: {title: string; description: string; path: string; type?: 'website' | 'article'}): import('next').Metadata {
  const url = site.origin + path;
  const shareTitle = title + ' | Ragav — J.S. Raghavan';
  return {title, description, alternates: {canonical: url},
    openGraph: {title: shareTitle, description, url, type, siteName: 'Ragav — J.S. Raghavan', locale: 'en_IN', images: [{url: '/social-card.png', width: 1200, height: 630, alt: 'J.S. Raghavan — Marketing, design and development'}]},
    twitter: {card: 'summary_large_image', title: shareTitle, description, images: ['/social-card.png']}};
}

export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\u003c');
