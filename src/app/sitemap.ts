import { MetadataRoute } from 'next';
import { PRZYPADKI } from '@/domeny/realizacje/przypadki';
import { BLOG_POSTS } from '@/lib/data';
import { MIASTA, MIASTA_ZE_STRONA_USLUGI, adres_strony_uslugi } from '@/domeny/lokalnie/miasta';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.whiteslope.studio';
  const currentDate = new Date().toISOString().split('T')[0];

  const staticPages: MetadataRoute.Sitemap = [
    // Main pages
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog-o-rozwoju-firmy-w-sieci`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...['/stories', '/youtube'].map((sciezka) => ({
      url: `${baseUrl}${sciezka}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    ...['/en', '/en/contact', '/en/projects', '/pricing/seo', '/en/pricing/seo', '/pricing/ai-integration/chatbot', '/darmowy-projekt', '/planer-marketingowy-2027'].map((sciezka) => ({
      url: `${baseUrl}${sciezka}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    // Pricing by area
    ...['strony', 'automatyzacje', 'marketing'].map((dziedzina) => ({
      url: `${baseUrl}/pricing/kategoria/${dziedzina}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),

    // Pricing by service
    {
      url: `${baseUrl}/pricing/website`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pricing/optimization`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pricing/ai-integration`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pricing/graphics`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pricing/individual`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pricing/email-marketing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/pricing/video-marketing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/pricing/audio-editing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },

    // Legal pages
    {
      url: `${baseUrl}/privacy&cookies/privacyPolicy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy&cookies/cookiesPolicy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.5,
    },

    // AI Integration pages
    {
      url: `${baseUrl}/brief`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Strony miast (ta sama lista co trasy) oraz ich strony uslugi "Strony internetowe"
  const cityPages: MetadataRoute.Sitemap = MIASTA.map((miasto) => ({
    url: `${baseUrl}/${miasto.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: miasto.slug === 'bialystok' ? 1 : 0.5,
  }));

  const cityServicePages: MetadataRoute.Sitemap = MIASTA_ZE_STRONA_USLUGI.map((miasto) => ({
    url: `${baseUrl}${adres_strony_uslugi(miasto.slug)}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  // Generuj strony dla każdego wpisu blogowego
  const blogPostPages: MetadataRoute.Sitemap = BLOG_POSTS.map(post => ({
    url: `${baseUrl}/blog-o-rozwoju-firmy-w-sieci/${post.slug}`,
    lastModified: post.date ?? currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Strona kazdej realizacji w obu jezykach
  const casePages: MetadataRoute.Sitemap = PRZYPADKI.flatMap((przypadek) =>
    ['', '/en'].map((przedrostek) => ({
      url: `${baseUrl}${przedrostek}/projects/${przypadek.slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  );

  return [...staticPages, ...cityPages, ...cityServicePages, ...blogPostPages, ...casePages];
}
