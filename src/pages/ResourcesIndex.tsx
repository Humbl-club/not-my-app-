import React from 'react';
import { resources } from '@/content/resources';
import { SEOHead } from '@/components/SEOHead';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ResourcesIndex: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': t('resourcesIndex.seo.ldName'),
    'description': t('resourcesIndex.seo.ldDescription'),
    'hasPart': resources.map((r) => ({
      '@type': 'Article',
      'headline': r.title,
      'url': `https://etagateway.uk/resources/${r.slug}`,
      'datePublished': r.datePublished,
      'dateModified': r.lastModified,
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead title={t('resourcesIndex.seo.title')} description={t('resourcesIndex.seo.description')} keywords={t('resourcesIndex.seo.keywords')} image={t('resourcesIndex.seo.image')} type="collection" jsonLd={jsonLd} />

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t('resourcesIndex.title')}</h1>
          <p className="text-gray-600 mb-8 max-w-3xl">{t('resourcesIndex.intro')}</p>

          <div className="grid gap-6 md:grid-cols-2">
            {resources.map((r) => (
              <Card key={r.slug} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <img src={r.heroImage} alt={r.heroAlt} className="w-full h-40 object-cover rounded" loading="lazy" />
                  <CardTitle className="mt-4 text-xl">{r.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{r.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{r.readingTime}</span>
                    <span>{new Date(r.lastModified).toLocaleDateString('en-GB')}</span>
                  </div>
                  <div className="mt-4">
                    <Button onClick={() => navigate(`/resources/${r.slug}`)}>{t('resourcesIndex.button')}</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesIndex;
