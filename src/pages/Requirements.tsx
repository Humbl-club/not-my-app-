import React from 'react';
import { HeaderPro } from '@/components/HeaderPro';
import { FooterPro } from '@/components/FooterPro';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  XCircle, 
  Info, 
  FileText, 
  Camera, 
  CreditCard,
  Globe,
  Clock,
  Shield,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Requirements = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Countries from i18n
  const gccCountries = (t('requirements.eligibleCountries.countries.gcc', { returnObjects: true }) as string[]) || [];
  const januaryCountries = (t('requirements.eligibleCountries.countries.january', { returnObjects: true }) as string[]) || [];
  const europeanCountries = (t('requirements.eligibleCountries.countries.european', { returnObjects: true }) as string[]) || [];

  const requirements = ((t('requirements.requirements', { returnObjects: true }) as any[]) || []).map((r, idx) => ({
    icon: idx === 0 ? <FileText className="w-6 h-6" /> : idx === 1 ? <Camera className="w-6 h-6" /> : idx === 2 ? <CreditCard className="w-6 h-6" /> : <Info className="w-6 h-6" />,
    title: r.title,
    items: r.items
  }));

  const whoNeeds = (t('requirements.whoNeeds.items', { returnObjects: true }) as string[]) || [];
  const whoDoesntNeed = (t('requirements.whoDoesntNeed.items', { returnObjects: true }) as string[]) || [];

  return (
    <div className="min-h-screen bg-white">
      <HeaderPro />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">{t('requirements.hero.title')}</h1>
            <p className="text-xl text-gray-600">{t('requirements.hero.subtitle')}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Who Needs ETA */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-6 h-6" />
                  {t('requirements.whoNeeds.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {whoNeeds.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <XCircle className="w-6 h-6" />
                  {t("requirements.whoDoesntNeed.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {whoDoesntNeed.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Requirements Grid */}
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('requirements.whatYouNeed')}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {requirements.map((req, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="p-3 bg-blue-100 rounded-lg w-fit mb-3">
                    <div className="text-blue-600">{req.icon}</div>
                  </div>
                  <CardTitle className="text-lg">{req.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {req.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Eligible Countries */}
          <Card className="mb-12">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-6 h-6 text-blue-600" />
                  {t('requirements.eligibleCountries.title')}
                </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800 flex items-start gap-2">
                  <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{t('requirements.eligibleCountries.rolloutInfo')}</span>
                </p>
              </div>

              {/* Already Required */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">{t('requirements.eligibleCountries.alreadyRequired')}</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {gccCountries.map((country, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Required from January 8, 2025 */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">{t('requirements.eligibleCountries.requiredJan')}</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {januaryCountries.map((country, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">{t('requirements.eligibleCountries.plusOthers')}</p>
              </div>

              {/* Required from April 2, 2025 */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-3">{t('requirements.eligibleCountries.requiredApr')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {europeanCountries.map((country, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-purple-50 rounded">
                      <CheckCircle className="w-4 h-4 text-purple-600" />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
                <p className="text-sm text-red-800 flex items-start gap-2">
                  <XCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{t('requirements.eligibleCountries.notEligible')}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Important Information */}
          <Card className="border-yellow-200 bg-yellow-50 mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-800">
                <AlertCircle className="w-6 h-6" />
                {t('requirements.important.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-700">
                {(t('requirements.important.items', { returnObjects: true }) as string[]).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Process Timeline */}
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('requirements.process.title')}</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {(t('requirements.process.steps', { returnObjects: true }) as any[]).map((s, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">{i + 1}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.description}</p>
            </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('requirements.cta.title')}</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">{t('requirements.cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/application')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                {t('requirements.cta.start')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/track')}
                className="px-8 py-6 text-lg font-semibold rounded-xl border-2"
              >
                {t('requirements.cta.track')}
              </Button>
            </div>
            
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <span>{t('requirements.cta.badges.ssl')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span>{t('requirements.cta.badges.save')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-600" />
                <span>{t('requirements.cta.badges.multi')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterPro />
    </div>
  );
};

export default Requirements;
