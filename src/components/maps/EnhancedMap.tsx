
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, Navigation, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Location {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  type: 'notary' | 'bank' | 'police' | 'court';
}

interface EnhancedMapProps {
  locations?: Location[];
  onLocationSelect?: (location: Location) => void;
  height?: string;
}

const EnhancedMap: React.FC<EnhancedMapProps> = ({ 
  locations = [], 
  onLocationSelect,
  height = '400px'
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = 'pk.YOUR_MAPBOX_PUBLIC_TOKEN';
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-74.5, 40],
      zoom: 12
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    
    // Add geolocate control
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true
      },
      trackUserLocation: true,
      showUserHeading: true
    });
    
    map.current.addControl(geolocate, 'top-right');

    // Add markers for locations
    locations.forEach(location => {
      const marker = new mapboxgl.Marker({
        color: getMarkerColor(location.type)
      })
        .setLngLat([location.lng, location.lat])
        .setPopup(
          new mapboxgl.Popup().setHTML(`
            <div class="p-2">
              <h3 class="font-semibold">${location.name}</h3>
              <p class="text-sm text-gray-600">${location.address}</p>
              <button class="mt-2 text-blue-600 text-sm hover:underline" onclick="selectLocation('${location.id}')">
                Seleccionar ubicación
              </button>
            </div>
          `)
        )
        .addTo(map.current!);
    });

    // Make selectLocation function global for popup buttons
    (window as any).selectLocation = (locationId: string) => {
      const location = locations.find(l => l.id === locationId);
      if (location && onLocationSelect) {
        onLocationSelect(location);
      }
    };

    return () => {
      map.current?.remove();
    };
  }, [locations, onLocationSelect]);

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'notary': return '#3B82F6';
      case 'bank': return '#10B981';
      case 'police': return '#EF4444';
      case 'court': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  const searchLocation = async () => {
    if (!searchQuery || !map.current) return;

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery)}.json?access_token=${mapboxgl.accessToken}&limit=1`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        map.current.flyTo({
          center: [lng, lat],
          zoom: 15
        });

        // Add temporary marker for search result
        new mapboxgl.Marker({ color: '#FF0000' })
          .setLngLat([lng, lat])
          .addTo(map.current);
      }
    } catch (error) {
      console.error('Error searching location:', error);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation([longitude, latitude]);
        
        if (map.current) {
          map.current.flyTo({
            center: [longitude, latitude],
            zoom: 15
          });
        }
      });
    }
  };

  return (
    <div className="relative">
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <div className="flex bg-white rounded-lg shadow-md">
          <Input
            placeholder="Buscar ubicación..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-none shadow-none"
            onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
          />
          <Button
            onClick={searchLocation}
            variant="ghost"
            size="sm"
            className="px-3"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
        <Button
          onClick={getCurrentLocation}
          variant="outline"
          size="sm"
          className="bg-white"
        >
          <Navigation className="w-4 h-4" />
        </Button>
      </div>
      
      <div 
        ref={mapContainer} 
        style={{ height }}
        className="w-full rounded-lg"
      />
    </div>
  );
};

export default EnhancedMap;
