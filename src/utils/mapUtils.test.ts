import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOSPITAL_LOCATION,
  buildDirectionsUrl,
  formatCoordinates,
  getMapApiKey,
  isQuotaErrorMessage,
} from './mapUtils';

test('HOSPITAL_LOCATION uses exact Suryapet coordinates and required attribution ID', () => {
  assert.equal(HOSPITAL_LOCATION.coordinates.lat, 17.1481076);
  assert.equal(HOSPITAL_LOCATION.coordinates.lng, 79.6226057);
  assert.equal(HOSPITAL_LOCATION.shareUrl, 'https://maps.app.goo.gl/KBdC8rBDPoXvZuKE6');
  assert.equal(HOSPITAL_LOCATION.mapId, 'DEMO_MAP_ID');
  assert.deepEqual(HOSPITAL_LOCATION.usageAttributionIds, ['gmp_mcp_codeassist_v1_aistudio']);
});

test('getMapApiKey rejects empty and placeholder keys and trims valid keys', () => {
  assert.equal(getMapApiKey(undefined), null);
  assert.equal(getMapApiKey(''), null);
  assert.equal(getMapApiKey('   '), null);
  assert.equal(getMapApiKey('MY_GOOGLE_MAPS_API_KEY'), null);
  assert.equal(getMapApiKey('your_api_key_here'), null);
  assert.equal(getMapApiKey('  AIzaSyDemoValidKey123  '), 'AIzaSyDemoValidKey123');
});

test('buildDirectionsUrl builds a valid Google Maps directions URL for hospital coordinates', () => {
  const url = buildDirectionsUrl(HOSPITAL_LOCATION.coordinates);
  assert.equal(
    url,
    'https://www.google.com/maps/dir/?api=1&destination=17.1481076%2C79.6226057'
  );
});

test('formatCoordinates formats N/E and S/W coordinates cleanly', () => {
  assert.equal(
    formatCoordinates(HOSPITAL_LOCATION.coordinates),
    '17.1481° N, 79.6226° E'
  );
  assert.equal(
    formatCoordinates({ lat: -33.8688, lng: -151.2093 }),
    '33.8688° S, 151.2093° W'
  );
});

test('isQuotaErrorMessage detects OverQuotaMapError and QuotaExceededError without false positives', () => {
  assert.equal(isQuotaErrorMessage('Google Maps JavaScript API error: OverQuotaMapError'), true);
  assert.equal(isQuotaErrorMessage('QuotaExceededError: Daily limit exceeded'), true);
  assert.equal(isQuotaErrorMessage('Network error loading image'), false);
  assert.equal(isQuotaErrorMessage('No places found for query'), false);
});
