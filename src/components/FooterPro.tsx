import React from 'react';
import { 
  Shield, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin,
  Instagram,
  Lock,
  CreditCard,
  Globe,
  ChevronRight,
  Award,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export const FooterPro: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const footerLinks = {
    services: [
      { label: t('footer.links.services.ukEta'), path: '/application' },
      { label: t('footer.links.services.track'), path: '/track' },
      { label: t('footer.links.services.group'), path: '/application' },
      { label: t('footer.links.services.requirements'), path: '/requirements' },
      { label: t('footer.links.services.photoGuide'), path: '/photo-guide' }
    ],
    support: [
      { label: t('footer.links.support.help'), path: '/help' },
      { label: t('footer.links.support.contact'), path: '/contact' },
      { label: t('footer.links.support.faq'), path: '/faqs' },
      { label: t('footer.links.support.processing'), path: '/processing' },
      { label: t('footer.links.support.refunds'), path: '/refunds' }
    ],
    company: [
      { label: t('footer.links.company.about'), path: '/about' },
      { label: t('footer.links.company.privacy'), path: '/privacy' },
      { label: t('footer.links.company.terms'), path: '/terms' },
      { label: t('footer.links.company.cookies'), path: '/cookies' },
      { label: t('footer.links.company.security'), path: '/security' }
    ],
    resources: [
      { label: t('footer.links.resources.guide'), path: '/guide' },
      { label: t('footer.links.resources.immigration'), path: '/immigration' },
      { label: t('footer.links.resources.embassies'), path: '/embassies' },
      { label: t('footer.links.resources.insurance'), path: '/insurance' },
      { label: t('footer.links.resources.blog'), path: '/blog' }
    ]
  };

  const certifications = [
    { icon: Shield, label: t('footer.certifications.ssl') },
    { icon: Lock, label: t('footer.certifications.encrypted') },
    { icon: Award, label: t('footer.certifications.iso') },
    { icon: CheckCircle, label: t('footer.certifications.gdpr') }
  ];

  const paymentMethods = [
    t('footer.payments.visa'), t('footer.payments.mastercard'), t('footer.payments.amex'),
    t('footer.payments.paypal'), t('footer.payments.apple'), t('footer.payments.google')
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 lg:p-12 text-white">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{t('footer.newsletter.title')}</h3>
                  <p className="opacity-90">{t('footer.newsletter.subtitle')}</p>
                </div>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder={t('footer.newsletter.placeholder')}
                    className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm placeholder-white/70 text-white border border-white/30 focus:outline-none focus:border-white"
                  />
                  <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                    {t('footer.newsletter.subscribe')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div 
              onClick={() => navigate('/')}
              className="flex items-center gap-3 mb-6 cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">{t('header.logo.short')}</span>
              </div>
              <div>
                <div className="font-bold text-xl text-white">{t('header.logo.title')}</div>
                <div className="text-xs text-gray-400">{t('header.logo.subtitle')}</div>
              </div>
            </div>
            
            <p className="mb-6 text-gray-400 leading-relaxed">{t('footer.tagline')}</p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href={t('footer.contact.telHref')} className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span>{t('footer.contact.phone')}</span>
              </a>
              <a href={t('footer.contact.mailHref')} className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span>{t('footer.contact.email')}</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>{t('footer.contact.availability')}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4 capitalize">{t(`footer.categories.${category}`)}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.path);
                      }}
                      className="flex items-center gap-1 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-12 pt-12 border-t border-gray-800">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Security Badges */}
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.sections.security')}</h4>
              <div className="flex flex-wrap gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <cert.icon className="w-4 h-4 text-green-500" />
                    <span>{cert.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.sections.payments')}</h4>
              <div className="flex flex-wrap gap-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method}
                    className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.sections.languages')}</h4>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" />
                <span className="text-sm">{t('footer.languages.supported')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">{t('footer.bottom.copy', { year: currentYear })}</div>
            <div className="flex items-center gap-6 text-sm">
              <a href="/privacy" className="hover:text-white transition-colors">{t('footer.bottom.privacy')}</a>
              <a href="/terms" className="hover:text-white transition-colors">{t('footer.bottom.terms')}</a>
              <a href="/cookies" className="hover:text-white transition-colors">{t('footer.bottom.cookies')}</a>
              <a href="/sitemap" className="hover:text-white transition-colors">{t('footer.bottom.sitemap')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
