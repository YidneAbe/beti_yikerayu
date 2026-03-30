import React from 'react';
import { useLanguage } from './LanguageContext';
import { Search, MapPin, ShieldCheck, CreditCard } from 'lucide-react';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative bg-orange-50 overflow-hidden py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={t('search.placeholder')}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm"
                />
              </div>
              <button className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg">
                {t('search.button')}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-medium text-gray-500">{t('hero.feature_location')}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-medium text-gray-500">{t('hero.feature_verified')}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <CreditCard className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-medium text-gray-500">{t('hero.feature_payments')}</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-300 rounded-full blur-3xl opacity-30"></div>
            <img
              src="https://picsum.photos/seed/ethiopia-home/800/600"
              alt={t('hero.image_alt')}
              className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px] border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
