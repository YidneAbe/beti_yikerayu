import React from 'react';
import { Listing } from '../types';
import { useLanguage } from './LanguageContext';
import { MapPin, ShieldCheck, Star } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  compact?: boolean;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, compact }) => {
  const { t, language } = useLanguage();

  const title = listing.title[language] || listing.title['en'];
  const description = listing.description[language] || listing.description['en'];

  if (compact) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex h-32 group">
        <div className="w-32 h-full overflow-hidden flex-shrink-0">
          <img
            src={listing.images[0] || `https://picsum.photos/seed/${listing.id}/400/300`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-3 flex flex-col justify-between flex-1 min-w-0">
          <div>
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{title}</h3>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-gray-500">
              <MapPin className="w-3 h-3 text-orange-500" />
              <span className="truncate">{listing.location.subCity || listing.location.region}</span>
            </div>
          </div>
          <div className="flex justify-between items-end">
            <div className="text-orange-600 font-bold text-sm">
              {listing.price.toLocaleString()} ETB
            </div>
            <div className="flex bg-green-50 px-1.5 py-0.5 rounded text-[8px] font-bold text-green-600 items-center gap-0.5">
              <ShieldCheck className="w-2 h-2" />
              {t('listing.verified')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={listing.images[0] || `https://picsum.photos/seed/${listing.id}/400/300`}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-orange-600 flex items-center gap-1 shadow-sm">
          <ShieldCheck className="w-3 h-3" />
          {t('listing.verified')}
        </div>
        <div className="absolute bottom-3 right-3 bg-orange-600 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-md">
          {listing.price.toLocaleString()} ETB
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-gray-900 line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 text-xs font-medium text-gray-500">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            4.8 (12)
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="w-3 h-3 text-orange-500" />
          {listing.location.region}, {listing.location.subCity ? `${listing.location.subCity}, ` : ''}{listing.location.woreda}
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 min-h-[2.5rem]">
          {description}
        </p>

        <div className="pt-3 border-t border-gray-50 grid grid-cols-2 gap-2">
          <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
            {t('listing.deposit')}
            <div className="text-xs text-gray-700 font-bold">{listing.deposit.toLocaleString()} ETB</div>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
            {t('listing.commission')}
            <div className="text-xs text-gray-700 font-bold">{listing.commission.toLocaleString()} ETB</div>
          </div>
        </div>
      </div>
    </div>
  );
};
