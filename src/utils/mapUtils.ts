export interface LatLngLiteral {
  lat: number;
  lng: number;
}

/**
 * Exact Suryapet location resolved from the hospital's shared Google Maps link:
 * https://maps.app.goo.gl/KBdC8rBDPoXvZuKE6
 */
export const HOSPITAL_LOCATION = {
  coordinates: {
    lat: 17.1481076,
    lng: 79.6226057,
  } as LatLngLiteral,
  shareUrl: 'https://maps.app.goo.gl/KBdC8rBDPoXvZuKE6',
  defaultZoom: 17,
  mapId: 'DEMO_MAP_ID',
  region: 'IN',
  usageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'] as readonly string[],
} as const;

const PLACEHOLDER_KEY_PATTERNS = [
  'MY_GOOGLE_MAPS_API_KEY',
  'YOUR_API_KEY',
  'REPLACE_ME',
];

/**
 * Normalizes and validates a raw Vite Google Maps API key string.
 * Returns null if missing, blank, or an unconfigured placeholder.
 */
export function getMapApiKey(rawKey: string | undefined | null): string | null {
  if (!rawKey) {
    return null;
  }
  const trimmed = rawKey.trim();
  if (!trimmed) {
    return null;
  }
  const upper = trimmed.toUpperCase();
  if (PLACEHOLDER_KEY_PATTERNS.some((pattern) => upper.includes(pattern))) {
    return null;
  }
  return trimmed;
}

/**
 * Builds a canonical Google Maps turn-by-turn directions URL targeting exact coordinates.
 */
export function buildDirectionsUrl(coords: LatLngLiteral): string {
  const destination = `${coords.lat},${coords.lng}`;
  const params = new URLSearchParams({
    api: '1',
    destination,
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Formats latitude and longitude as a concise human-readable coordinate string.
 */
export function formatCoordinates(coords: LatLngLiteral): string {
  const latDir = coords.lat >= 0 ? 'N' : 'S';
  const lngDir = coords.lng >= 0 ? 'E' : 'W';
  return `${Math.abs(coords.lat).toFixed(4)}° ${latDir}, ${Math.abs(coords.lng).toFixed(4)}° ${lngDir}`;
}

/**
 * Detects Google Maps JavaScript API quota exhaustion signals in console error messages.
 */
export function isQuotaErrorMessage(message: string): boolean {
  return (
    message.includes('OverQuotaMapError') ||
    message.includes('QuotaExceededError')
  );
}
