import React from 'react';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';

const Insurance: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-white">
      <SEOHead title={t('insurance.seo.title')} description={t('insurance.seo.description')} keywords={t('insurance.seo.keywords')} type="article" />

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('insurance.title')}</h1>
        <p className="text-gray-600 mb-6">{t('insurance.intro')}</p>

        <ul className="list-disc pl-6 space-y-3 text-gray-700">
          {(t('insurance.list', { returnObjects: true }) as string[]).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <p className="text-gray-600 mt-6">{t('insurance.footer')}</p>
      </div>
    </div>
  );
};

export default Insurance;
