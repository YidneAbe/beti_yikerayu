import React, { useState, useCallback, useRef } from 'react';
import { useLanguage } from './LanguageContext';
import { LocationPicker } from './LocationPicker';
import { Listing, ListingStatus } from '../types';
import { Camera, CreditCard, CheckCircle2, Wifi, Car, Shield, Droplets, Zap, Sofa, Layout, ArrowUpCircle, X, Plus, Loader2 } from 'lucide-react';
import { isFirebaseReady, db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const AMENITIES = [
  { id: 'wifi', icon: Wifi, label: 'amenity.wifi' },
  { id: 'parking', icon: Car, label: 'amenity.parking' },
  { id: 'security', icon: Shield, label: 'amenity.security' },
  { id: 'water', icon: Droplets, label: 'amenity.water' },
  { id: 'electricity', icon: Zap, label: 'amenity.electricity' },
  { id: 'furnished', icon: Sofa, label: 'amenity.furnished' },
  { id: 'balcony', icon: Layout, label: 'amenity.balcony' },
  { id: 'elevator', icon: ArrowUpCircle, label: 'amenity.elevator' },
];

export const ListingForm: React.FC = () => {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<Partial<Listing>>({
    title: { en: '', am: '', om: '', ti: '' },
    description: { en: '', am: '', om: '', ti: '' },
    price: 0,
    deposit: 0,
    commission: 0,
    location: { region: '', woreda: '', lat: 9.03, lng: 38.74 },
    images: [],
    propertyType: 'Apartment',
    amenities: [],
    status: 'draft' as ListingStatus
  });

  const handleLocationChange = useCallback((loc: { region: string; subCity?: string; woreda: string }) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location!,
        region: loc.region,
        subCity: loc.subCity,
        woreda: loc.woreda
      }
    }));
  }, []);

  const handleAddressDetailsChange = (val: string) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location!,
        addressDetails: val
      }
    }));
  };

  const updateTitle = (lang: string, val: string) => {
    setFormData(prev => ({
      ...prev,
      title: { ...prev.title!, [lang]: val }
    }));
  };

  const updateDescription = (lang: string, val: string) => {
    setFormData(prev => ({
      ...prev,
      description: { ...prev.description!, [lang]: val }
    }));
  };

  const toggleAmenity = (id: string) => {
    setFormData(prev => {
      const current = prev.amenities || [];
      const updated = current.includes(id)
        ? current.filter(a => a !== id)
        : [...current, id];
      return { ...prev, amenities: updated };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages = Array.from(files as FileList).map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...(prev.images || []), ...newImages]
    }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    if (isFirebaseReady && db) {
      setIsSubmitting(true);
      try {
        await addDoc(collection(db, 'listings'), {
          ...formData,
          promoterId: auth?.currentUser?.uid || 'anonymous',
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        setIsSubmitted(true);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'listings');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-orange-600 p-6 text-white flex justify-between items-center">
        <h2 className="text-2xl font-bold">{t('nav.post')}</h2>
        <div className="flex gap-2">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`w-3 h-3 rounded-full ${step >= s ? 'bg-white' : 'bg-orange-400'}`}
            />
          ))}
        </div>
      </div>

      <div className="p-8">
        {isSubmitted ? (
          <div className="space-y-8 text-center py-12">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-gray-900">{t('form.success')}</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                {t('form.success_desc')}
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg"
            >
              {t('nav.home')}
            </button>
          </div>
        ) : (
          <>
            {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-bold text-gray-900 border-b pb-2">{t('form.basic_info')}</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.title_en')}</label>
                  <input
                    type="text"
                    value={formData.title?.en}
                    onChange={(e) => updateTitle('en', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g. Modern 2 Bedroom Apartment"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.title_am')}</label>
                  <input
                    type="text"
                    value={formData.title?.am}
                    onChange={(e) => updateTitle('am', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                    placeholder="ለምሳሌ፡ ዘመናዊ ባለ 2 መኝታ ቤት አፓርታማ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.title_om')}</label>
                  <input
                    type="text"
                    value={formData.title?.om}
                    onChange={(e) => updateTitle('om', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                    placeholder="fkn. Apartmentii kutaa 2 ammayyaa"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.title_ti')}</label>
                  <input
                    type="text"
                    value={formData.title?.ti}
                    onChange={(e) => updateTitle('ti', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                    placeholder="ንኣብነት፡ ዘመናዊ ባለ 2 መኝታ ቤት ኣፓርታማ"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-gray-900 border-b pb-2">{t('form.location')}</h3>
                <LocationPicker 
                  onLocationChange={handleLocationChange} 
                  initialLocation={formData.location}
                />
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.address_details')}</label>
                  <textarea
                    value={formData.location?.addressDetails || ''}
                    onChange={(e) => handleAddressDetailsChange(e.target.value)}
                    rows={5}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"
                    placeholder={t('form.address_placeholder')}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('listing.price')}</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('listing.deposit')}</label>
                <input
                  type="number"
                  value={formData.deposit}
                  onChange={(e) => setFormData(prev => ({ ...prev, deposit: Number(e.target.value) }))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('listing.commission')}</label>
                <input
                  type="number"
                  value={formData.commission}
                  onChange={(e) => setFormData(prev => ({ ...prev, commission: Number(e.target.value) }))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
            >
              {t('form.next_media')}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-bold text-gray-900 border-b pb-2">{t('form.media_amenities')}</h3>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">{t('form.upload_images')}</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {formData.images?.map((url, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-100 shadow-sm">
                    <img src={url} alt={`Upload ${index}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {(formData.images?.length || 0) < 8 && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:bg-gray-100 hover:border-orange-300 hover:text-orange-500 transition-all group"
                  >
                    <Camera className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase">{t('form.upload')}</span>
                  </button>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                multiple
                accept="image/*"
                className="hidden"
              />
              <p className="text-[10px] text-gray-400 font-medium italic">
                * You can upload up to 8 high-quality images of your property.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">{t('form.amenities')}</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {AMENITIES.map(amenity => {
                  const Icon = amenity.icon;
                  const isSelected = formData.amenities?.includes(amenity.id);
                  return (
                    <button
                      key={amenity.id}
                      onClick={() => toggleAmenity(amenity.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                        isSelected 
                          ? 'border-orange-500 bg-orange-50 text-orange-600' 
                          : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-orange-600' : 'text-gray-400'}`} />
                      <span className="text-[10px] font-bold text-center leading-tight">{t(amenity.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">{t('form.descriptions')}</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.desc_en')}</label>
                <textarea
                  value={formData.description?.en}
                  onChange={(e) => updateDescription('en', e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder={t('form.desc_placeholder_en')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.desc_am')}</label>
                <textarea
                  value={formData.description?.am}
                  onChange={(e) => updateDescription('am', e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder={t('form.desc_placeholder_am')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.desc_om')}</label>
                <textarea
                  value={formData.description?.om}
                  onChange={(e) => updateDescription('om', e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder={t('form.desc_placeholder_om')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.desc_ti')}</label>
                <textarea
                  value={formData.description?.ti}
                  onChange={(e) => updateDescription('ti', e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder={t('form.desc_placeholder_ti')}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                {t('form.back')}
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
              >
                {t('form.next_payment')}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 text-center py-8">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('listing.payment')}</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                {t('listing.payment_desc')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <button className="p-4 border-2 border-gray-100 rounded-2xl hover:border-orange-500 transition-all group">
                <img src="https://picsum.photos/seed/telebirr/100/100" alt="Telebirr" className="w-12 h-12 mx-auto mb-2 rounded-lg grayscale group-hover:grayscale-0" />
                <span className="font-bold text-gray-700">Telebirr</span>
              </button>
              <button className="p-4 border-2 border-gray-100 rounded-2xl hover:border-orange-500 transition-all group">
                <img src="https://picsum.photos/seed/cbe/100/100" alt="CBE Birr" className="w-12 h-12 mx-auto mb-2 rounded-lg grayscale group-hover:grayscale-0" />
                <span className="font-bold text-gray-700">CBE Birr</span>
              </button>
            </div>

            <div className="pt-8 flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                {t('form.back')}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
                {t('form.submit')}
              </button>
            </div>
          </div>
        )}
      </>
    )}
  </div>
</div>
);
};
