interface Coordinates {
  lat: number;
  lng: number;
}

/** Google's codes for the road map and satellite layers. */
export type MapLayer = 'm' | 'k';

interface MapView extends Coordinates {
  zoom: number;
  layer: MapLayer;
  label?: string;
}

/** A Google Maps page for an iframe. */
export function mapEmbedUrl({ lat, lng, zoom, layer, label }: MapView) {
  const params = new URLSearchParams({
    q: label ? `${lat},${lng} (${label})` : `${lat},${lng}`,
    z: String(zoom),
    t: layer,
    hl: 'en',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${params}`;
}

/** Opens the place in Google Maps, where visitors can get directions. */
export function mapSearchUrl({ lat, lng }: Coordinates) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
