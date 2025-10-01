import React from 'react';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';

const Embassies: React.FC = () => {
  const { t } = useTranslation();
  const offices = (t('embassies.links', { returnObjects: true }) as { name: string; url: string }[]) || [];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead title={t('embassies.seo.title')} description={t('embassies.seo.description')} keywords={t('embassies.seo.keywords')} type="article" />

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('embassies.title')}</h1>
        <p className="text-gray-600 mb-6">{t('embassies.intro')}</p>

        <ul className="list-disc pl-6 space-y-3">
          {offices.map(o => (
            <li key={o.url}>
              <a className="text-blue-700 hover:underline" href={o.url} target="_blank" rel="noopener noreferrer">{o.name}</a>
            </li>
          ))}
        </ul>

        <p className="text-gray-600 mt-8">{t('embassies.tip')}</p>
      </div>
    </div>
  );
};

export default Embassies;
