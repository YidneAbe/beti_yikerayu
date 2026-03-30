import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ListingCard } from './components/ListingCard';
import { ListingForm } from './components/ListingForm';
import { ListingMap } from './components/ListingMap';
import { SearchFilters, FilterState } from './components/SearchFilters';
import { Listing } from './types';
import { Plus, X, AlertTriangle, SearchX, Map as MapIcon, List as ListIcon } from 'lucide-react';
import { isFirebaseReady, db, handleFirestoreError, OperationType } from './firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const MOCK_LISTINGS: Listing[] = [
  // ... (same mock data as before)
  {
    id: '1',
    promoterId: 'p1',
    title: {
      en: 'Luxury 3 Bedroom Apartment in Bole',
      am: 'በቦሌ የሚገኝ ዘመናዊ ባለ 3 መኝታ ቤት አፓርታማ',
      om: 'Apartimantii qananii kutaa 3 Bole keessatti',
      ti: 'ኣብ ቦሌ ዝርከብ ዘመናዊ ባለ 3 መኝታ ቤት ኣፓርታማ'
    },
    description: {
      en: 'Spacious apartment with modern amenities, close to Bole Airport and shopping malls.',
      am: 'ለቦሌ አውሮፕላን ማረፊያ እና ለገበያ ማዕከላት ቅርብ የሆነ ዘመናዊ መገልገያዎች ያሉት ሰፊ አፓርታማ።',
      om: 'Apartimantii bal’aa meeshaalee amayyaa qabu, buufata xiyyaaraa Bolee fi giddugalawwan gabaatti dhiyoo dha.',
      ti: 'ንቦሌ መዕርፎ ነፈርትን ንመሸጥ ማእከላትን ቀረባ ዝኾነ ዘመናዊ መሳለጥያታት ዘለዎ ሰፊሕ ኣፓርታማ።'
    },
    price: 45000,
    deposit: 90000,
    commission: 15000,
    currency: 'ETB',
    location: {
      region: 'Addis Ababa',
      subCity: 'Bole',
      woreda: 'Woreda 3',
      lat: 8.98,
      lng: 38.79
    },
    propertyType: 'Apartment',
    amenities: ['Wifi', 'Parking', 'Security'],
    images: ['https://picsum.photos/seed/bole1/800/600'],
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    promoterId: 'p2',
    title: {
      en: 'Cozy Studio in Kazanchis',
      am: 'በካዛንቺስ የሚገኝ ምቹ ስቱዲዮ',
      om: 'Studioo mijataa Kazanchis keessatti',
      ti: 'ኣብ ካዛንቺስ ዝርከብ ምቹእ ስቱዲዮ'
    },
    description: {
      en: 'Perfect for professionals, fully furnished and secure.',
      am: 'ለባለሙያዎች ተስማሚ፣ ሙሉ በሙሉ የተሟላ እና ደህንነቱ የተጠበቀ።',
      om: 'Ogeessotaaf mijataa, guutummaatti meeshaan kan guutamee fi amansiisaa dha.',
      ti: 'ንሰብ ሞያ ዝምችእ፣ ምሉእ ብምሉእ ዝተማልአን ውሑስን።'
    },
    price: 18000,
    deposit: 36000,
    commission: 5000,
    currency: 'ETB',
    location: {
      region: 'Addis Ababa',
      subCity: 'Kirkos',
      woreda: 'Woreda 5',
      lat: 9.02,
      lng: 38.76
    },
    propertyType: 'Studio',
    amenities: ['Furnished', 'Security'],
    images: ['https://picsum.photos/seed/kazanchis/800/600'],
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    promoterId: 'p3',
    title: {
      en: 'Family House in Bahir Dar',
      am: 'በባህር ዳር የሚገኝ የቤተሰብ ቤት',
      om: 'Mana maatii Baahir Daar keessatti',
      ti: 'ኣብ ባሕር ዳር ዝርከብ ናይ ስድራቤት ቤት'
    },
    description: {
      en: 'Beautiful house near Lake Tana with a large garden.',
      am: 'ጣና ሐይቅ አጠገብ የሚገኝ ትልቅ የአትክልት ስፍራ ያለው ውብ ቤት።',
      om: 'Mana bareedaa haroo Xaanaa biratti argamu, iddoo biqiltuu bal’aa qabu.',
      ti: 'ኣብ ጥቓ ቀላይ ጣና ዝርከብ ዓቢ ናይ ኣሕምልቲ ቦታ ዘለዎ ጽቡቕ ቤት።'
    },
    price: 25000,
    deposit: 50000,
    commission: 10000,
    currency: 'ETB',
    location: {
      region: 'Amhara',
      woreda: 'Bahir Dar Zuria',
      lat: 11.59,
      lng: 37.39
    },
    propertyType: 'House',
    amenities: ['Garden', 'Parking'],
    images: ['https://picsum.photos/seed/bahirdar/800/600'],
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    promoterId: 'p1',
    title: {
      en: 'Modern Villa in Old Airport',
      am: 'በኦልድ ኤርፖርት የሚገኝ ዘመናዊ ቪላ',
      om: 'Viillaa ammayyaa Old Airport keessatti',
      ti: 'ኣብ ኦልድ ኤርፖርት ዝርከብ ዘመናዊ ቪላ'
    },
    description: {
      en: 'Spacious villa with a large garden and high security.',
      am: 'ትልቅ የአትክልት ስፍራ እና ከፍተኛ ጥበቃ ያለው ሰፊ ቪላ።',
      om: 'Viillaa bal’aa iddoo biqiltuu bal’aa fi nageenya ol-aanaa qabu.',
      ti: 'ዓቢ ናይ ኣሕምልቲ ቦታን ልዑል ሓለዋን ዘለዎ ሰፊሕ ቪላ።'
    },
    price: 85000,
    deposit: 170000,
    commission: 25000,
    currency: 'ETB',
    location: {
      region: 'Addis Ababa',
      subCity: 'Lideta',
      woreda: 'Woreda 1',
      lat: 9.00,
      lng: 38.73
    },
    propertyType: 'House',
    amenities: ['Garden', 'Security', 'Parking'],
    images: ['https://picsum.photos/seed/oldairport/800/600'],
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '5',
    promoterId: 'p2',
    title: {
      en: 'Apartment near CMC',
      am: 'ሲኤምሲ አጠገብ የሚገኝ አፓርታማ',
      om: 'Apartimantii CMC biratti argamu',
      ti: 'ጥቓ ሲኤምሲ ዝርከብ ኣፓርታማ'
    },
    description: {
      en: 'Quiet neighborhood, perfect for families.',
      am: 'ለቤተሰቦች ተስማሚ የሆነ ጸጥ ያለ ሰፈር።',
      om: 'Naannoo cal-jedhaa, maatiiwwaniif mijataa dha.',
      ti: 'ንሰድራቤታት ዝምችእ ጸጥ ዝበለ ከባቢ።'
    },
    price: 32000,
    deposit: 64000,
    commission: 10000,
    currency: 'ETB',
    location: {
      region: 'Addis Ababa',
      subCity: 'Yeka',
      woreda: 'Woreda 8',
      lat: 9.02,
      lng: 38.83
    },
    propertyType: 'Apartment',
    amenities: ['Wifi', 'Security'],
    images: ['https://picsum.photos/seed/cmc/800/600'],
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

function Marketplace() {
  const { t, language } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mapBounds, setMapBounds] = useState<google.maps.LatLngBounds | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    propertyType: 'all',
    minPrice: 0,
    maxPrice: 0,
    status: 'all',
    sortBy: 'newest',
    region: '',
    subCity: '',
    woreda: ''
  });

  useEffect(() => {
    if (!isFirebaseReady || !db) return;

    const q = query(collection(db, 'listings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedListings = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Listing[];
      
      if (fetchedListings.length > 0) {
        setListings(fetchedListings);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'listings');
    });

    return () => unsubscribe();
  }, []);

  const baseFilteredListings = listings
    .filter(listing => {
      const searchLower = filters.search.toLowerCase();
      const titleMatch = listing.title[language]?.toLowerCase().includes(searchLower) || 
                        listing.title.en.toLowerCase().includes(searchLower);
      
      const typeMatch = filters.propertyType === 'all' || listing.propertyType === filters.propertyType;
      const statusMatch = filters.status === 'all' || listing.status === filters.status;
      const minPriceMatch = !filters.minPrice || listing.price >= filters.minPrice;
      const maxPriceMatch = !filters.maxPrice || listing.price <= filters.maxPrice;

      // Location filters
      const regionMatch = !filters.region || listing.location.region === filters.region;
      const subCityMatch = !filters.subCity || listing.location.subCity === filters.subCity;
      const woredaMatch = !filters.woreda || listing.location.woreda.toLowerCase().includes(filters.woreda.toLowerCase());

      return titleMatch && typeMatch && statusMatch && minPriceMatch && maxPriceMatch && regionMatch && subCityMatch && woredaMatch;
    });

  const filteredListings = baseFilteredListings
    .filter(listing => {
      // Map bounds filtering only applies in map view
      if (viewMode !== 'map') return true;
      
      const boundsMatch = !mapBounds || mapBounds.contains({
        lat: listing.location.lat,
        lng: listing.location.lng
      });

      return boundsMatch;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price_low') return a.price - b.price;
      if (filters.sortBy === 'price_high') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {!isFirebaseReady && (
        <div className="bg-orange-100 border-b border-orange-200 py-2 px-4 flex items-center justify-center gap-2 text-orange-800 text-sm font-medium">
          <AlertTriangle className="w-4 h-4" />
          Firebase is not configured. Using mock data for demonstration.
        </div>
      )}

      {!showForm ? (
        <>
          <Hero />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <SearchFilters filters={filters} onFilterChange={setFilters} />

            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {t('nav.listings')} 
                  <span className="ml-2 text-sm font-normal text-gray-500">({filteredListings.length})</span>
                </h2>
                
                <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                      viewMode === 'list' 
                        ? 'bg-orange-600 text-white shadow-md' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <ListIcon className="w-4 h-4" />
                    {t('map.list')}
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                      viewMode === 'map' 
                        ? 'bg-orange-600 text-white shadow-md' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <MapIcon className="w-4 h-4" />
                    {t('map.view')}
                  </button>
                </div>
              </div>

              <button 
                onClick={() => setShowForm(true)}
                className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700 transition-colors flex items-center gap-2 shadow-md"
              >
                <Plus className="w-5 h-5" />
                {t('listing.post')}
              </button>
            </div>

            {viewMode === 'map' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[700px]">
                <div className="lg:col-span-2 h-full">
                  <ListingMap 
                    listings={baseFilteredListings.filter(l => l.status === 'active')} 
                    onBoundsChange={setMapBounds}
                    onListingSelect={setSelectedListing}
                    selectedListing={selectedListing}
                  />
                </div>
                <div className="h-full overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                  {filteredListings.length > 0 ? (
                    filteredListings.map(listing => (
                      <div 
                        key={listing.id} 
                        onClick={() => setSelectedListing(listing)}
                        className={`cursor-pointer transition-all ${selectedListing?.id === listing.id ? 'ring-2 ring-orange-500 rounded-2xl' : ''}`}
                      >
                        <ListingCard listing={listing} compact />
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
                      <SearchX className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-sm font-medium">{t('map.no_listings')}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                {filteredListings.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredListings.map(listing => (
                      <ListingCard key={listing.id} listing={listing} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <SearchX className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No listings found</h3>
                    <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                    <button 
                      onClick={() => setFilters({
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
                      className="mt-4 text-orange-600 font-bold hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </>
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8 flex justify-between items-center">
            <button 
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700 flex items-center gap-2 font-medium"
            >
              <X className="w-5 h-5" />
              {t('common.cancel')}
            </button>
          </div>
          <ListingForm />
        </main>
      )}

      <footer className="bg-white border-t border-gray-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Marketplace />
    </LanguageProvider>
  );
}
