import React from 'react';
import { useLanguage } from './LanguageContext';
import { Search, Filter, SlidersHorizontal, MapPin } from 'lucide-react';
import { ListingStatus } from '../types';
import { ETHIOPIAN_REGIONS, ADDIS_ABABA_SUB_CITIES } from '../constants';

export interface FilterState {
  search: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  status: ListingStatus | 'all';
  sortBy: 'newest' | 'price_low' | 'price_high';
  region: string;
  subCity: string;
  woreda: string;
}

interface SearchFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onFilterChange }) => {
  const { t } = useLanguage();

  const propertyTypes = ['Apartment', 'House', 'Studio', 'Office', 'Shop', 'Warehouse'];

  const handleChange = (key: keyof FilterState, value: any) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder={t('filter.search_placeholder')}
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Property Type */}
        <div className="w-full lg:w-48">
          <select
            value={filters.propertyType}
            onChange={(e) => handleChange('propertyType', e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 appearance-none cursor-pointer"
          >
            <option value="all">{t('filter.all')}</option>
            {propertyTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="w-full lg:w-48">
          <select
            value={filters.sortBy}
            onChange={(e) => handleChange('sortBy', e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 appearance-none cursor-pointer"
          >
            <option value="newest">{t('filter.newest')}</option>
            <option value="price_low">{t('filter.price_low')}</option>
            <option value="price_high">{t('filter.price_high')}</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="mt-4 pt-4 border-t border-gray-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Region Filter */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {t('location.region')}
          </label>
          <select
            value={filters.region}
            onChange={(e) => {
              onFilterChange({ 
                ...filters, 
                region: e.target.value,
                subCity: '',
                woreda: ''
              });
            }}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="">{t('filter.all_regions')}</option>
            {ETHIOPIAN_REGIONS.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Sub-City Filter (only for Addis Ababa) */}
        {filters.region === 'Addis Ababa' && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('location.subcity')}</label>
            <select
              value={filters.subCity}
              onChange={(e) => {
                onFilterChange({ 
                  ...filters, 
                  subCity: e.target.value,
                  woreda: ''
                });
              }}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="">{t('filter.all_subcities')}</option>
              {Object.keys(ADDIS_ABABA_SUB_CITIES).map(sc => (
                <option key={sc} value={sc}>{sc}</option>
              ))}
            </select>
          </div>
        )}

        {/* Woreda Filter */}
        {(filters.region && (filters.region !== 'Addis Ababa' || filters.subCity)) && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('location.woreda')}</label>
            {filters.region === 'Addis Ababa' ? (
              <select
                value={filters.woreda}
                onChange={(e) => handleChange('woreda', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="">{t('filter.all_woredas')}</option>
                {ADDIS_ABABA_SUB_CITIES[filters.subCity]?.map(w => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={filters.woreda}
                onChange={(e) => handleChange('woreda', e.target.value)}
                placeholder="Enter Woreda"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
              />
            )}
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('filter.price_min')}</label>
          <input
            type="number"
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', Number(e.target.value))}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="0"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('filter.price_max')}</label>
          <input
            type="number"
            value={filters.maxPrice || ''}
            onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="No limit"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('filter.status')}</label>
          <select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">{t('filter.all')}</option>
            <option value="active">Active</option>
            <option value="rented">Rented</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={() => onFilterChange({
              search: '',
              propertyType: 'all',
              minPrice: 0,
              maxPrice: 0,
              status: 'all',
              sortBy: 'newest',
              region: '',
              subCity: '',
              woreda: ''
            })}
            className="w-full py-2 text-gray-500 font-bold hover:text-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {t('filter.reset')}
          </button>
        </div>
      </div>
    </div>
  );
};
