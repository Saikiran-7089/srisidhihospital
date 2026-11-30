import { useCallback, useEffect, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { HOSPITAL_IMAGES } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  HOSPITAL_LOCATION,
  buildDirectionsUrl,
  formatCoordinates,
  getMapApiKey,
} from '../utils/mapUtils';
import { ResilientImage } from './ResilientImage';

function MapActionFooter({
  directionsUrl,
}: {
  directionsUrl: string;
}) {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <div className="px-3.5 py-2.5 bg-surface-container-low/75 border-t border-surface-container-highest flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-4 rounded-full bg-primary text-on-primary inline-flex items-center justify-center gap-1.5 text-xs font-bold shadow-sm hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            directions
          </span>
          <span>{c.getDirections}</span>
        </a>
        <a
          href={HOSPITAL_LOCATION.shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-3.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant/50 inline-flex items-center justify-center gap-1.5 text-xs font-semibold hover:border-primary/40 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className="material-symbols-outlined text-[15px] text-secondary" aria-hidden="true">
            open_in_new
          </span>
          <span>{c.mapUi.openInMaps}</span>
        </a>
      </div>
      <span className="text-[11px] font-medium text-on-surface-variant tabular-nums hidden sm:inline">
        {formatCoordinates(HOSPITAL_LOCATION.coordinates)}
      </span>
    </div>
  );
}

function MapFallbackCard({
  directionsUrl,
  showNotice,
}: {
  directionsUrl: string;
  showNotice: boolean;
}) {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <div
      data-testid="hospital-map-fallback"
      className="w-full rounded-2xl shadow-sm overflow-hidden bg-surface-container border border-surface-container-highest flex flex-col"
    >
      <div className="w-full h-[260px] sm:h-[280px] lg:flex-1 lg:min-h-[280px] relative overflow-hidden">
        <ResilientImage
          src={HOSPITAL_IMAGES.map}
          alt={c.mapAlt}
          className="w-full h-full object-cover"
          fallbackIcon="map"
          fallbackLabel={c.mapFallback}
        />
        {showNotice && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-on-background/80 to-transparent p-3.5">
            <p className="text-xs text-surface/95 bg-on-background/60 backdrop-blur-sm rounded-xl px-3 py-2 max-w-md leading-relaxed">
              {c.mapUi.fallbackNotice}
            </p>
          </div>
        )}
      </div>
      <MapActionFooter directionsUrl={directionsUrl} />
    </div>
  );
}

interface HospitalMapViewportProps {
  directionsUrl: string;
}

function HospitalMapViewport({ directionsUrl }: HospitalMapViewportProps) {
  const { t } = useLanguage();
  const c = t.contact;
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  const handleRecenter = useCallback(() => {
    if (map) {
      map.panTo(HOSPITAL_LOCATION.coordinates);
      map.setZoom(HOSPITAL_LOCATION.defaultZoom);
    }
  }, [map]);

  const handleToggleDetails = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return <MapFallbackCard directionsUrl={directionsUrl} showNotice />;
  }

  return (
    <div
      data-testid="hospital-google-map"
      role="region"
      aria-label={c.mapUi.regionAria}
      className="w-full rounded-2xl shadow-sm overflow-hidden bg-surface-container border border-surface-container-highest flex flex-col"
    >
      {/* Explicitly sized map canvas container (CF2) so Google attribution & controls stay 100% unobstructed */}
      <div className="w-full h-[270px] sm:h-[295px] lg:flex-1 lg:min-h-[295px] relative">
        {loadingStatus === APILoadingStatus.LOADING && (
          <div
            aria-live="polite"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface-container/90 text-on-surface-variant"
          >
            <span
              className="material-symbols-outlined text-3xl text-primary animate-pulse"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="text-xs font-medium">{c.mapUi.loadingLabel}</span>
          </div>
        )}

        <GoogleMap
          defaultCenter={HOSPITAL_LOCATION.coordinates}
          defaultZoom={HOSPITAL_LOCATION.defaultZoom}
          mapId={HOSPITAL_LOCATION.mapId}
          internalUsageAttributionIds={[...HOSPITAL_LOCATION.usageAttributionIds]}
          gestureHandling="cooperative"
          streetViewControl={false}
          mapTypeControl={false}
          fullscreenControl={false}
          cameraControl={false}
          zoomControl={true}
          className="w-full h-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={HOSPITAL_LOCATION.coordinates}
            title={c.mapUi.markerTitle}
            onClick={handleToggleDetails}
          >
            <Pin
              background="#8D3B00"
              borderColor="#FFF8F5"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={250}
              headerContent={
                <span className="font-sans text-[13px] font-bold text-secondary leading-snug pr-1">
                  {c.hospitalName}
                </span>
              }
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="font-sans text-on-surface pb-0.5">
                <p className="text-[11px] font-semibold text-primary">
                  {c.mapUi.open247Label}
                </p>
                <p className="text-[11.5px] text-on-surface-variant mt-1 leading-relaxed">
                  {c.address}
                </p>
                <div className="mt-2">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary text-on-primary text-[11px] font-bold hover:bg-primary/90 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      directions
                    </span>
                    <span>{c.getDirections}</span>
                  </a>
                </div>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {/* Top-right compact map controls */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleRecenter}
            aria-label={c.mapUi.recenterAria}
            title={c.mapUi.recenterAria}
            className="w-9 h-9 rounded-full bg-surface-container-lowest/95 text-secondary shadow-md border border-outline-variant/40 flex items-center justify-center hover:bg-surface-container-lowest hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              my_location
            </span>
          </button>
          <button
            type="button"
            onClick={handleToggleDetails}
            aria-label={c.mapUi.toggleDetailsAria}
            aria-expanded={infoOpen}
            title={c.mapUi.toggleDetailsAria}
            className={`w-9 h-9 rounded-full shadow-md border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              infoOpen
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest/95 text-secondary border-outline-variant/40 hover:bg-surface-container-lowest hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              info
            </span>
          </button>
        </div>
      </div>

      {/* Integrated unobstructed footer bar with Get Directions & Open in Maps */}
      <MapActionFooter directionsUrl={directionsUrl} />
    </div>
  );
}

export function HospitalLocationMap() {
  const { language } = useLanguage();
  const [initialLanguage] = useState(language);
  const [quotaReached, setQuotaReached] = useState(false);

  const apiKey = getMapApiKey(import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  const directionsUrl = buildDirectionsUrl(HOSPITAL_LOCATION.coordinates);

  useEffect(() => {
    const handleQuota = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  if (!apiKey || quotaReached) {
    return <MapFallbackCard directionsUrl={directionsUrl} showNotice={quotaReached} />;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language={initialLanguage}
      region={HOSPITAL_LOCATION.region}
      libraries={['marker']}
    >
      <HospitalMapViewport directionsUrl={directionsUrl} />
    </APIProvider>
  );
}
