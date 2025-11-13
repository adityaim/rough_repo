"use client";

import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Map as MapIcon, Layers } from "lucide-react";
import { useEventsStore } from "@/stores/events-store";
import { Event } from "@/stores/events-store";
import { EventPopup } from "@/components/map/event-popup";
import { MAP_THEMES, type MapThemeKey } from "@/lib/map-themes";
import "leaflet/dist/leaflet.css";

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom event icon
const createEventIcon = (category: string) => {
  const colors: Record<string, string> = {
    "Music & Concerts": "#E11D48",
    "Arts & Culture": "#7C3AED",
    "Food & Drink": "#EA580C",
    "Sports & Fitness": "#059669",
    Technology: "#0EA5E9",
    "Business & Networking": "#DC2626",
    default: "#007AFF",
  };

  const color = colors[category] || colors.default;

  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 12px;
        font-weight: bold;
      ">
        📍
      </div>
    `,
    className: "custom-event-marker",
    iconSize: [25, 25],
    iconAnchor: [12, 12],
  });
};

interface MapControllerProps {
  center: [number, number];
  zoom: number;
}

function MapController({ center, zoom }: MapControllerProps) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);

  return null;
}

interface InteractiveMapProps {
  className?: string;
  mapTheme?: MapThemeKey;
}

export default function InteractiveMap({
  className,
  mapTheme = "standard",
}: InteractiveMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const { events, fetchEvents, selectEvent, setUserLocation } =
    useEventsStore();

  // Default center (India)
  const defaultCenter: [number, number] = [20.5937, 78.9629];
  const defaultZoom = 5;

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });

          // Fetch events near user's location
          fetchEvents({
            distance: 50, // 50km radius
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          // Fallback to fetching all events
          fetchEvents();
        }
      );
    } else {
      // Fallback to fetching all events
      fetchEvents();
    }
  }, [fetchEvents, setUserLocation]);

  const handleEventClick = (event: Event) => {
    selectEvent(event);
  };

  return (
    <div className={`h-full w-full relative ${className}`}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className="h-full w-full"
        ref={mapRef}
        zoomControl={false}
      >
        <TileLayer
          key={mapTheme}
          attribution={MAP_THEMES[mapTheme].attribution}
          url={MAP_THEMES[mapTheme].url}
        />

        <MapController center={defaultCenter} zoom={defaultZoom} />

        {/* Event Markers */}
        {events.map((event) => (
          <Marker
            key={event.id}
            position={[event.location.lat, event.location.lng]}
            icon={createEventIcon(event.category)}
            eventHandlers={{
              click: () => handleEventClick(event),
            }}
          >
            <Popup>
              <EventPopup event={event} />
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
