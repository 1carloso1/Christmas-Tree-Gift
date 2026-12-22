"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import * as content from "@/content/content";
import type { Place } from "@/content/content";

// CARTO ya no sirve su mapa sin clave (se ve la marca "API KEY REQUIRED").
// - Sin `mapKey` en content.ts: mapa de OpenStreetMap, gratis y sin registro.
// - Con `mapKey` (clave gratis de carto.com/basemaps/apikey): mapa CARTO Voyager.
// Se lee así para que compile aunque content.ts todavía no tenga `mapKey`.
const mapKey = ((content as { mapKey?: string }).mapKey ?? "").trim();

const OSM_LINK = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const tiles = mapKey
  ? {
      url: `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(mapKey)}`,
      attribution: `${OSM_LINK} &copy; <a href="https://carto.com/attributions">CARTO</a>`,
    }
  : {
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution: `${OSM_LINK} contributors`,
    };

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
        attribution={tiles.attribution}
        url={tiles.url}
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
