/// <reference types="google.maps" />
import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin, Building2, Navigation, ExternalLink, LocateFixed, ShieldCheck } from 'lucide-react';
import { REGIONAL_HUBS, COMPANY_INFO, type RegionalHub } from '../data/companyData';

const NEPAL_CENTER = { lat: 27.65, lng: 84.1 };
const HQ_DEFAULT = { lat: 27.674971363110743, lng: 85.30398949838124 };

const BACKBONE_ROUTES: { id: string; path: [string, string]; kind: 'underground' | 'aerial' }[] = [
  { id: 'hq-ktm', path: ['hq-lalitpur', 'kathmandu'], kind: 'underground' },
  { id: 'hq-bharatpur', path: ['hq-lalitpur', 'bharatpur'], kind: 'underground' },
  { id: 'hq-hetauda', path: ['hq-lalitpur', 'hetauda'], kind: 'underground' },
  { id: 'hetauda-birgunj', path: ['hetauda', 'birgunj'], kind: 'underground' },
  { id: 'hetauda-janakpur', path: ['hetauda', 'janakpur'], kind: 'aerial' },
  { id: 'janakpur-biratnagar', path: ['janakpur', 'biratnagar'], kind: 'aerial' },
  { id: 'biratnagar-dharan', path: ['biratnagar', 'dharan'], kind: 'aerial' },
  { id: 'bharatpur-pokhara', path: ['bharatpur', 'pokhara'], kind: 'aerial' },
  { id: 'bharatpur-butwal', path: ['bharatpur', 'butwal'], kind: 'underground' },
  { id: 'butwal-nepalgunj', path: ['butwal', 'nepalgunj'], kind: 'aerial' },
  { id: 'nepalgunj-dhangadhi', path: ['nepalgunj', 'dhangadhi'], kind: 'aerial' },
];

type HubFilter = 'All' | 'Main Office' | 'Regional Hub';

function BackbonePolylines({
  hubCoords,
  visible,
}: {
  hubCoords: Record<string, { lat: number; lng: number }>;
  visible: boolean;
}) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  useEffect(() => {
    // Dispose any existing polylines before re-drawing
    polylinesRef.current.forEach((line) => line.setMap(null));
    polylinesRef.current = [];

    if (!map || !mapsLib || !visible) return;

    const created: google.maps.Polyline[] = [];
    BACKBONE_ROUTES.forEach((route) => {
      const start = hubCoords[route.path[0]];
      const end = hubCoords[route.path[1]];
      if (!start || !end) return;

      const isUnderground = route.kind === 'underground';
      const line = new mapsLib.Polyline({
        path: [start, end],
        geodesic: true,
        strokeColor: isUnderground ? '#3B82F6' : '#EF4444',
        strokeOpacity: isUnderground ? 0.85 : 0,
        strokeWeight: isUnderground ? 2.8 : 2,
        icons: isUnderground
          ? undefined
          : [
              {
                icon: {
                  path: 'M 0,-1 0,1',
                  strokeOpacity: 0.9,
                  scale: 2.2,
                },
                offset: '0',
                repeat: '12px',
              },
            ],
        map,
      });
      created.push(line);
    });

    polylinesRef.current = created;

    return () => {
      polylinesRef.current.forEach((line) => line.setMap(null));
      polylinesRef.current = [];
    };
  }, [map, mapsLib, hubCoords, visible]);

  return null;
}

function MapCameraController({
  target,
}: {
  target: { center: { lat: number; lng: number }; zoom: number; nonce: number } | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !target) return;
    map.panTo(target.center);
    map.setZoom(target.zoom);
  }, [map, target]);

  return null;
}

function HqPlacesLocator({
  onResolved,
  triggerNonce,
}: {
  onResolved: (pos: { lat: number; lng: number }, formattedAddress?: string) => void;
  triggerNonce: number;
}) {
  const placesLib = useMapsLibrary('places');
  const lastTriggerRef = useRef(0);
  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;

  useEffect(() => {
    if (!placesLib || triggerNonce === 0 || lastTriggerRef.current === triggerNonce) return;
    lastTriggerRef.current = triggerNonce;

    let cancelled = false;
    const locate = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: 'Dhobighat, Lalitpur, Nepal',
          fields: ['id', 'displayName', 'location', 'formattedAddress'],
          region: 'np',
          maxResultCount: 1,
        });
        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          onResolvedRef.current(
            { lat: first.location.lat(), lng: first.location.lng() },
            first.formattedAddress ?? undefined
          );
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    locate();
    return () => {
      cancelled = true;
    };
  }, [placesLib, triggerNonce]);

  return null;
}

export function ServiceMapSection({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();
  const [filter, setFilter] = useState<HubFilter>('All');
  const [selectedHubId, setSelectedHubId] = useState<string>('hq-lalitpur');
  const [showCorridors, setShowCorridors] = useState(true);
  const [viewMode, setViewMode] = useState<'hq' | 'national'>('hq');
  const [hqCoords, setHqCoords] = useState<{ lat: number; lng: number }>(HQ_DEFAULT);
  const [resolvedAddress, setResolvedAddress] = useState<string | null>(null);
  const [locateNonce, setLocateNonce] = useState(0);
  const [cameraTarget, setCameraTarget] = useState<{
    center: { lat: number; lng: number };
    zoom: number;
    nonce: number;
  }>({
    center: HQ_DEFAULT,
    zoom: 15,
    nonce: 1,
  });

  const hubCoordRecord = useMemo(() => {
    const record: Record<string, { lat: number; lng: number }> = {};
    REGIONAL_HUBS.forEach((hub) => {
      record[hub.id] = hub.id === 'hq-lalitpur' ? hqCoords : { lat: hub.lat, lng: hub.lng };
    });
    return record;
  }, [hqCoords]);

  const filteredHubs = REGIONAL_HUBS.filter((hub) => {
    if (filter === 'All') return true;
    if (hub.role === 'Head Office') return true;
    return hub.role === filter;
  });

  const activeHub: RegionalHub | null =
    REGIONAL_HUBS.find((h) => h.id === selectedHubId) ?? null;

  const focusHq = useCallback(() => {
    setViewMode('hq');
    setSelectedHubId('hq-lalitpur');
    setCameraTarget((prev) => ({
      center: hqCoords,
      zoom: 15,
      nonce: prev.nonce + 1,
    }));
  }, [hqCoords]);

  const focusNational = useCallback(() => {
    setViewMode('national');
    setCameraTarget((prev) => ({
      center: NEPAL_CENTER,
      zoom: 7,
      nonce: prev.nonce + 1,
    }));
  }, []);

  const focusHub = useCallback(
    (hub: RegionalHub) => {
      const pos = hub.id === 'hq-lalitpur' ? hqCoords : { lat: hub.lat, lng: hub.lng };
      setSelectedHubId(hub.id);
      setViewMode(hub.id === 'hq-lalitpur' ? 'hq' : 'national');
      setCameraTarget((prev) => ({
        center: pos,
        zoom: hub.id === 'hq-lalitpur' ? 15 : 11,
        nonce: prev.nonce + 1,
      }));
    },
    [hqCoords]
  );

  const handleHqResolved = useCallback(
    (pos: { lat: number; lng: number }, formattedAddress?: string) => {
      setHqCoords(pos);
      if (formattedAddress) setResolvedAddress(formattedAddress);
      setViewMode('hq');
      setSelectedHubId('hq-lalitpur');
      setCameraTarget((prev) => ({
        center: pos,
        zoom: 15,
        nonce: prev.nonce + 1,
      }));
    },
    []
  );

  return (
    <section
      id="coverage-map"
      className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + Primary Map View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
              Interactive Service Map
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
              Head Office in Dhobighat-3, Lalitpur — operating across all 7 provinces
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Explore our Lalitpur head office at Damkal Marg alongside 20 main offices and 55 sub-offices connected through underground and aerial fiber corridors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={focusHq}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                viewMode === 'hq'
                  ? 'bg-red-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-slate-800'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Dhobighat-3 Head Office
            </button>
            <button
              type="button"
              onClick={focusNational}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                viewMode === 'national'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-slate-800'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              All 7 Provinces
            </button>
            <button
              type="button"
              onClick={() => setLocateNonce((n) => n + 1)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              title="Verify Dhobighat, Lalitpur location via Google Maps Places"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              Verify Area
            </button>
          </div>
        </div>

        {/* Map + Office Directory Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Directory Panel */}
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] shadow-sm dark:shadow-none flex flex-col overflow-hidden max-h-[580px] transition-colors">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Operations Network
                </h3>
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showCorridors}
                    onChange={(e) => setShowCorridors(e.target.checked)}
                    className="accent-blue-600 dark:accent-blue-500 rounded"
                  />
                  Fiber routes
                </label>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Filter offices">
                {(['All', 'Main Office', 'Regional Hub'] as HubFilter[]).map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(item)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border border-slate-900 dark:bg-slate-800 dark:text-white dark:border-slate-700'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-200/80 dark:divide-slate-800/70">
              {filteredHubs.map((hub) => {
                const isSelected = hub.id === selectedHubId;
                const isHq = hub.role === 'Head Office';
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => focusHub(hub)}
                    className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                      isSelected
                        ? 'bg-slate-100 dark:bg-slate-800/80'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          isSelected
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {hub.name}
                      </span>
                      <span
                        className={`text-[11px] font-medium shrink-0 ${
                          isHq
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-blue-700 dark:text-blue-400'
                        }`}
                      >
                        {hub.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {hub.province} · {hub.corridorType}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Compact legend & direct directions footer */}
            <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1222] flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-3 h-0.5 bg-blue-600 dark:bg-blue-500 inline-block" aria-hidden="true" />
                  Underground
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-red-600 dark:border-red-500 inline-block" aria-hidden="true" />
                  Aerial
                </span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=27.674971363110743,85.30398949838124"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap"
              >
                Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </aside>

          {/* Right: Live Google Map Canvas */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1120] overflow-hidden relative h-[500px] lg:h-[580px] shadow-sm dark:shadow-none">
            {apiKey ? (
              <APIProvider apiKey={apiKey} language="en" region="NP">
                <GoogleMap
                  key={theme}
                  defaultCenter={cameraTarget.center}
                  defaultZoom={cameraTarget.zoom}
                  mapId="DEMO_MAP_ID"
                  colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
                  gestureHandling="cooperative"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  streetViewControl={false}
                  mapTypeControl={true}
                  fullscreenControl={true}
                  className="w-full h-full"
                >
                  <MapCameraController target={cameraTarget} />
                  <BackbonePolylines hubCoords={hubCoordRecord} visible={showCorridors} />
                  <HqPlacesLocator onResolved={handleHqResolved} triggerNonce={locateNonce} />

                  {filteredHubs.map((hub) => {
                    const isHq = hub.role === 'Head Office';
                    const isSelected = hub.id === selectedHubId;
                    const position = hubCoordRecord[hub.id];

                    return (
                      <AdvancedMarker
                        key={hub.id}
                        position={position}
                        title={hub.name}
                        zIndex={isHq ? 100 : isSelected ? 80 : 10}
                        onClick={() => focusHub(hub)}
                      >
                        {isHq ? (
                          <div className="flex flex-col items-center cursor-pointer -translate-y-1">
                            <div className="px-2.5 py-1 rounded-md bg-slate-950/95 border border-red-500/80 shadow-lg text-[11px] font-semibold text-white whitespace-nowrap mb-1">
                              Konnect Head Office · Dhobighat-3
                            </div>
                            <div className="w-9 h-9 rounded-full bg-red-600 border-2 border-white shadow-xl flex items-center justify-center text-white">
                              <Building2 className="w-4 h-4" />
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform cursor-pointer ${
                              isSelected
                                ? 'bg-red-500 scale-125'
                                : hub.role === 'Main Office'
                                  ? 'bg-blue-500 hover:scale-125'
                                  : 'bg-sky-400 hover:scale-125'
                            }`}
                          />
                        )}
                      </AdvancedMarker>
                    );
                  })}

                  {activeHub && (
                    <InfoWindow
                      position={hubCoordRecord[activeHub.id]}
                      pixelOffset={[0, activeHub.role === 'Head Office' ? -46 : -14]}
                      onCloseClick={() => setSelectedHubId('')}
                    >
                      <div className="text-slate-900 max-w-[240px] p-1">
                        <div className="text-[11px] font-semibold text-red-600 mb-0.5">
                          {activeHub.role} · {activeHub.province}
                        </div>
                        <h4 className="text-sm font-bold text-slate-950 leading-snug">
                          {activeHub.name}
                        </h4>
                        <p className="text-xs text-slate-700 mt-1">
                          {activeHub.id === 'hq-lalitpur' && resolvedAddress
                            ? `${COMPANY_INFO.address} (${resolvedAddress})`
                            : activeHub.address}
                        </p>
                        <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] text-slate-600">
                          {activeHub.capabilities.join(' · ')}
                        </div>
                        {activeHub.role === 'Head Office' && (
                          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-blue-700">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                            <span>ISO 9001 Command &amp; 24×7 NOC</span>
                          </div>
                        )}
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#0F172A] dark:to-[#070B14]">
                <MapPin className="w-10 h-10 text-red-600 dark:text-red-500 mb-3" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Konnect Solutions Head Office
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-5">
                  {COMPANY_INFO.address}. Enable Google Maps to explore the interactive nationwide service map.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=27.674971363110743,85.30398949838124"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-md"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
