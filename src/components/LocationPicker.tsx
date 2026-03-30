import React, { useState, useEffect } from 'react';
import { ETHIOPIAN_REGIONS, ADDIS_ABABA_SUB_CITIES } from '../constants';
import { useLanguage } from './LanguageContext';

interface LocationPickerProps {
  onLocationChange: (location: { region: string; subCity?: string; woreda: string }) => void;
  initialLocation?: { region: string; subCity?: string; woreda: string };
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ onLocationChange, initialLocation }) => {
  const { t } = useLanguage();
  const [region, setRegion] = useState(initialLocation?.region || '');
  const [subCity, setSubCity] = useState(initialLocation?.subCity || '');
  const [woreda, setWoreda] = useState(initialLocation?.woreda || '');

  const isAddisAbaba = region === 'Addis Ababa';

  useEffect(() => {
    onLocationChange({ region, subCity: isAddisAbaba ? subCity : undefined, woreda });
  }, [region, subCity, woreda]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('location.region')}</label>
        <select
          value={region}
          onChange={(e) => {
            setRegion(e.target.value);
            setSubCity('');
            setWoreda('');
          }}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        >
          <option value="">{t('location.select_region')}</option>
          {ETHIOPIAN_REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {isAddisAbaba && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('location.subcity')}</label>
          <select
            value={subCity}
            onChange={(e) => {
              setSubCity(e.target.value);
              setWoreda('');
            }}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="">{t('location.select_subcity')}</option>
            {Object.keys(ADDIS_ABABA_SUB_CITIES).map((sc) => (
              <option key={sc} value={sc}>{sc}</option>
            ))}
          </select>
        </div>
      )}

      {(region && (!isAddisAbaba || subCity)) && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('location.woreda')}</label>
          {isAddisAbaba ? (
            <select
              value={woreda}
              onChange={(e) => setWoreda(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="">{t('location.select_woreda')}</option>
              {ADDIS_ABABA_SUB_CITIES[subCity]?.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={woreda}
              onChange={(e) => setWoreda(e.target.value)}
              placeholder={t('location.woreda_placeholder')}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          )}
        </div>
      )}
    </div>
  );
};
