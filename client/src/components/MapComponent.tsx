import React, { useState, useCallback, useRef } from "react";
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer, Autocomplete } from "@react-google-maps/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { MapPin, Navigation, Truck } from "lucide-react";

const containerStyle = {
  width: "100%",
  height: "400px"
};

// Default center - Jizzakh, Uzbekistan
const defaultCenter = {
  lat: 40.1154,
  lng: 67.8422
};

const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = ["places"];

interface MapComponentProps {
  onLocationSelect?: (location: { lat: number; lng: number; address: string }) => void;
  pickupLocation?: { lat: number; lng: number; address: string };
  deliveryLocation?: { lat: number; lng: number; address: string };
  showRoute?: boolean;
  userType?: "customer" | "driver";
  nearbyTrucks?: Array<{ id: number; lat: number; lng: number; driverName: string; isOnline: boolean }>;
  currentLocation?: { lat: number; lng: number };
}

export default function MapComponent({
  onLocationSelect,
  pickupLocation,
  deliveryLocation,
  showRoute = false,
  userType = "customer",
  nearbyTrucks = [],
  currentLocation
}: MapComponentProps) {
  const { t } = useLanguage();
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false);
  
  const pickupAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const deliveryAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const onMapClick = useCallback((event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      
      // Reverse geocoding to get address
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const address = results[0].formatted_address;
          const location = { lat, lng, address };
          setSelectedLocation(location);
          onLocationSelect?.(location);
        }
      });
    }
  }, [onLocationSelect]);

  const calculateRoute = useCallback(async () => {
    if (!pickupLocation || !deliveryLocation || !map) return;

    setIsCalculatingRoute(true);
    const directionsService = new google.maps.DirectionsService();

    try {
      const result = await directionsService.route({
        origin: pickupLocation,
        destination: deliveryLocation,
        travelMode: google.maps.TravelMode.DRIVING,
      });

      setDirectionsResponse(result);
    } catch (error) {
      console.error("Error calculating route:", error);
    } finally {
      setIsCalculatingRoute(false);
    }
  }, [pickupLocation, deliveryLocation, map]);

  const onPickupPlaceSelect = () => {
    if (pickupAutocompleteRef.current) {
      const place = pickupAutocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
          address: place.formatted_address || place.name || ""
        };
        onLocationSelect?.(location);
      }
    }
  };

  const onDeliveryPlaceSelect = () => {
    if (deliveryAutocompleteRef.current) {
      const place = deliveryAutocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
          address: place.formatted_address || place.name || ""
        };
        onLocationSelect?.(location);
      }
    }
  };

  React.useEffect(() => {
    if (showRoute && pickupLocation && deliveryLocation) {
      calculateRoute();
    }
  }, [showRoute, pickupLocation, deliveryLocation, calculateRoute]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
        <div className="text-center">
          <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600">{t("map.loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Controls for Customer */}
      {userType === "customer" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              <MapPin className="inline w-4 h-4 mr-1" />
              {t("order.pickupLocation")}
            </label>
            <Autocomplete
              onLoad={(autocomplete) => {
                pickupAutocompleteRef.current = autocomplete;
              }}
              onPlaceChanged={onPickupPlaceSelect}
            >
              <Input
                placeholder={t("map.searchPickupLocation")}
                className="w-full"
              />
            </Autocomplete>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              <Navigation className="inline w-4 h-4 mr-1" />
              {t("order.deliveryLocation")}
            </label>
            <Autocomplete
              onLoad={(autocomplete) => {
                deliveryAutocompleteRef.current = autocomplete;
              }}
              onPlaceChanged={onDeliveryPlaceSelect}
            >
              <Input
                placeholder={t("map.searchDeliveryLocation")}
                className="w-full"
              />
            </Autocomplete>
          </div>
        </div>
      )}

      {/* Map */}
      <div className="relative">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={currentLocation || pickupLocation || defaultCenter}
          zoom={currentLocation ? 15 : 12}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onClick={onMapClick}
          options={{
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        >
          {/* Pickup Location Marker */}
          {pickupLocation && (
            <Marker
              position={pickupLocation}
              icon={{
                url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
                  <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="15" r="12" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                    <text x="15" y="19" text-anchor="middle" fill="white" font-size="12" font-weight="bold">P</text>
                  </svg>
                `),
                scaledSize: new google.maps.Size(30, 30),
              }}
              title={t("order.pickupLocation")}
            />
          )}

          {/* Delivery Location Marker */}
          {deliveryLocation && (
            <Marker
              position={deliveryLocation}
              icon={{
                url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
                  <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="15" r="12" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                    <text x="15" y="19" text-anchor="middle" fill="white" font-size="12" font-weight="bold">D</text>
                  </svg>
                `),
                scaledSize: new google.maps.Size(30, 30),
              }}
              title={t("order.deliveryLocation")}
            />
          )}

          {/* Nearby Trucks for Customer View */}
          {userType === "customer" && nearbyTrucks.map((truck) => (
            <Marker
              key={truck.id}
              position={{ lat: truck.lat, lng: truck.lng }}
              icon={{
                url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
                  <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="15" r="12" fill="${truck.isOnline ? '#ff6b35' : '#9ca3af'}" stroke="#fff" stroke-width="2"/>
                    <text x="15" y="19" text-anchor="middle" fill="white" font-size="10" font-weight="bold">🚛</text>
                  </svg>
                `),
                scaledSize: new google.maps.Size(30, 30),
              }}
              title={`${truck.driverName} - ${truck.isOnline ? t("driver.online") : t("driver.offline")}`}
            />
          ))}

          {/* Current Location Marker */}
          {currentLocation && (
            <Marker
              position={currentLocation}
              icon={{
                url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
                  <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                    <circle cx="10" cy="10" r="3" fill="#fff"/>
                  </svg>
                `),
                scaledSize: new google.maps.Size(20, 20),
              }}
              title={t("map.currentLocation")}
            />
          )}

          {/* Selected Location Marker */}
          {selectedLocation && (
            <Marker
              position={selectedLocation}
              title={selectedLocation.address}
            />
          )}

          {/* Route Directions */}
          {directionsResponse && (
            <DirectionsRenderer
              directions={directionsResponse}
              options={{
                suppressMarkers: true,
                polylineOptions: {
                  strokeColor: "#ff6b35",
                  strokeWeight: 4,
                  strokeOpacity: 0.8,
                },
              }}
            />
          )}
        </GoogleMap>

        {/* Loading Overlay */}
        {isCalculatingRoute && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
            <div className="bg-white p-4 rounded-lg">
              <p className="text-center">{t("map.calculatingRoute")}</p>
            </div>
          </div>
        )}
      </div>

      {/* Route Information */}
      {showRoute && directionsResponse && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{t("map.routeInfo")}</h3>
              <p className="text-sm text-gray-600">
                {t("map.distance")}: {directionsResponse.routes[0]?.legs[0]?.distance?.text}
              </p>
              <p className="text-sm text-gray-600">
                {t("map.duration")}: {directionsResponse.routes[0]?.legs[0]?.duration?.text}
              </p>
            </div>
            <Button
              onClick={calculateRoute}
              disabled={isCalculatingRoute}
              className="bg-primary-color hover:bg-primary-dark"
            >
              <Navigation className="w-4 h-4 mr-2" />
              {t("map.recalculateRoute")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}