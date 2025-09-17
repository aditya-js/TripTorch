import { useCallback, useEffect, useState } from "react";

export interface Location {
  latitude: number;
  longitude: number;
  city?: string;
}

export default function useLiveLocation() {
  const storedLocation = localStorage.getItem("userLocation");
  const userLocation = storedLocation ? JSON.parse(storedLocation) : null;
  const [location, setLocation] = useState<Location | null>(userLocation);
  const [error, setError] = useState<string | null>(null);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    const fetchCityName = async (lat: number, long: number) => {
      try {
        // Using OpenStreetMap Nominatim reverse geocoding
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${long}`
        );
        const data = await res.json();
        return (
          data?.address?.city ||
          data?.address?.town ||
          data?.address?.village ||
          ""
        );
      } catch (err) {
        console.error("Error fetching city:", err);
        return "";
      }
    };

    const watcher = navigator.geolocation.watchPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const city = await fetchCityName(lat, lon);
        setLocation({ latitude: lat, longitude: lon, city });
        localStorage.setItem(
          "userLocation",
          JSON.stringify({ latitude: lat, longitude: lon, city })
        );
      },
      (err) => {
        setError(err.message);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watcher);
  }, [location, error]);

  return { getLocation, location, error };
}
