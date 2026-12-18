"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import type { Place } from "@/content/content";

const pinIcon = L.divIcon({
  className: "",
  html: '<div class="map-pin"><span>❤️</span></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

const isCoarse =
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

export default function MapView({
  places,
  onSelect,
}: {
  places: Place[];
  onSelect: (index: number) => void;
}) {
  const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng] as [number, number]));

  return (
    <MapContainer
      bounds={bounds}
      boundsOptions={{ padding: [50, 50], maxZoom: 14 }}
      scrollWheelZoom={false}
      dragging={!isCoarse}
      className="h-[62dvh] min-h-[380px] w-full sm:h-[70vh]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={19}
      />
      {places.map((p, i) => (
        <Marker
          key={p.name}
          position={[p.lat, p.lng]}
          icon={pinIcon}
          title={p.name}
          eventHandlers={{ click: () => onSelect(i) }}
        />
      ))}
    </MapContainer>
  );
}
