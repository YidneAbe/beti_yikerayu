import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { Listing } from '../types';
import { useLanguage } from './LanguageContext';
import { MapPin, Navigation, Info } from 'lucide-react';

interface ListingMapProps {
  listings: Listing[];
  onBoundsChange?: (bounds: google.maps.LatLngBounds | null) => void;
  onListingSelect?: (listing: Listing | null) => void;
  selectedListing?: Listing | null;
}

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 9.03,
  lng: 38.74
};

type Library = "places" | "drawing" | "geometry" | "visualization";
const libraries: Library[] = ["places"];

export const ListingMap: React.FC<ListingMapProps> = ({ 
  listings, 
  onBoundsChange, 
  onListingSelect,
  selectedListing: externalSelectedListing
}) => {
  const { t, language } = useLanguage();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries
  });

  useEffect(() => {
    if (externalSelectedListing) {
      setSelectedListing(externalSelectedListing);
      if (mapRef.current) {
        mapRef.current.panTo({
          lat: externalSelectedListing.location.lat,
          lng: externalSelectedListing.location.lng
        });
      }
    }
  }, [externalSelectedListing]);

  useEffect(() => {
    if (isLoaded && mapRef.current && listings.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      listings.forEach(listing => {
        bounds.extend({
          lat: listing.location.lat,
          lng: listing.location.lng
        });
      });
      mapRef.current.fitBounds(bounds);
    }
  }, [isLoaded, listings]);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const onUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  const handleIdle = () => {
    if (mapRef.current && onBoundsChange) {
      onBoundsChange(mapRef.current.getBounds() || null);
    }
  };

  if (loadError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-3xl border-2 border-dashed border-gray-200 p-8 text-center">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <MapPin className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Map Loading Error</h3>
        <p className="text-gray-500 max-w-xs">
          There was an error loading Google Maps. Please check your API key configuration.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-3xl animate-pulse">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-500 font-medium">Loading Map...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative rounded-3xl overflow-hidden shadow-inner bg-gray-200 border border-gray-200">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        onIdle={handleIdle}
        options={{
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }]
            }
          ],
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true
        }}
      >
        {listings.map(listing => (
          <Marker
            key={listing.id}
            position={{
              lat: listing.location.lat,
              lng: listing.location.lng
            }}
            onClick={() => {
              setSelectedListing(listing);
              onListingSelect?.(listing);
            }}
            icon={{
              path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
              fillColor: "#ea580c",
              fillOpacity: 1,
              strokeWeight: 1,
              strokeColor: "#ffffff",
              scale: 1.5,
              anchor: new google.maps.Point(12, 22)
            }}
          />
        ))}

        {selectedListing && (
          <InfoWindow
            position={{
              lat: selectedListing.location.lat,
              lng: selectedListing.location.lng
            }}
            onCloseClick={() => {
              setSelectedListing(null);
              onListingSelect?.(null);
            }}
          >
            <div className="p-2 max-w-[200px]">
              <img 
                src={selectedListing.images[0]} 
                alt={selectedListing.title[language]} 
                className="w-full h-24 object-cover rounded-lg mb-2"
                referrerPolicy="no-referrer"
              />
              <h4 className="font-bold text-gray-900 text-sm line-clamp-1">
                {selectedListing.title[language] || selectedListing.title.en}
              </h4>
              <p className="text-orange-600 font-bold text-sm mt-1">
                {selectedListing.price.toLocaleString()} {selectedListing.currency}
              </p>
              <div className="flex items-center gap-1 text-gray-500 text-[10px] mt-1">
                <Navigation className="w-3 h-3" />
                <span>{selectedListing.location.subCity || selectedListing.location.region}</span>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
      
      <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700">
        <Info className="w-4 h-4 text-orange-600" />
        {t('map.search_area')}
      </div>
    </div>
  );
};
