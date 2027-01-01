import { useState, useCallback } from 'react';
import { MapPin, Navigation, ExternalLink, Layers, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { REGIONAL_HUBS, type RegionalHub } from '../data/hubs';
import type { Theme } from '../hooks/useTheme';

const HQ_COORDS = { lat: 27.674971363110743, lng: 85.30398949838124 };
const NEPAL_CENTER = { lat: 27.65, lng: 84.1 };

type HubFilter = 'All' | 'Main Office' | 'Regional Hub';
type MapLayer = 'm' | 'k';

function buildEmbedUrl(lat: number, lng: number, zoom: number, mapType: MapLayer, label?: string) {
  const query = label ? `${lat},${lng} (${label})` : `${lat},${lng}`;
  const params = new URLSearchParams({
    q: query,
    z: String(zoom),
    t: mapType,
    hl: 'en',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

export function ServiceMapSection({ theme }: { theme: Theme }) {
  const [filter, setFilter] = useState<HubFilter>('All');
  const [selectedHubId, setSelectedHubId] = useState<string>('hq-lalitpur');
  const [viewMode, setViewMode] = useState<'hq' | 'national'>('hq');
  const [mapType, setMapType] = useState<MapLayer>('m');
  const [mapFocus, setMapFocus] = useState<{
    lat: number;
    lng: number;
    zoom: number;
    label?: string;
  }>({
    lat: HQ_COORDS.lat,
    lng: HQ_COORDS.lng,
    zoom: 16,
    label: 'Konnect Solutions Pvt. Ltd. Head Office',
  });

  const filteredHubs = REGIONAL_HUBS.filter((hub) => {
    if (filter === 'All') return true;
    if (hub.role === 'Head Office') return true;
    return hub.role === filter;
  });

  const activeHub: RegionalHub =
    REGIONAL_HUBS.find((h) => h.id === selectedHubId) ?? REGIONAL_HUBS[0];

  const focusHq = useCallback(() => {
    setViewMode('hq');
    setSelectedHubId('hq-lalitpur');
    setMapFocus({
      lat: HQ_COORDS.lat,
      lng: HQ_COORDS.lng,
      zoom: 16,
      label: 'Konnect Solutions Pvt. Ltd. Head Office',
    });
  }, []);

  const focusNational = useCallback(() => {
    setViewMode('national');
    setMapFocus({
      lat: NEPAL_CENTER.lat,
      lng: NEPAL_CENTER.lng,
      zoom: 7,
      label: 'Nepal',
    });
  }, []);

  const focusHub = useCallback((hub: RegionalHub) => {
    setSelectedHubId(hub.id);
    if (hub.id === 'hq-lalitpur') {
      setViewMode('hq');
      setMapFocus({
        lat: HQ_COORDS.lat,
        lng: HQ_COORDS.lng,
        zoom: 16,
        label: 'Konnect Solutions Pvt. Ltd. Head Office',
      });
    } else {
      setViewMode('national');
      setMapFocus({
        lat: hub.lat,
        lng: hub.lng,
        zoom: 13,
        label: `Konnect Solutions - ${hub.name}`,
      });
    }
  }, []);

  const embedSrc = buildEmbedUrl(
    mapFocus.lat,
    mapFocus.lng,
    mapFocus.zoom,
    mapType,
    viewMode === 'national' && mapFocus.zoom === 7 ? undefined : mapFocus.label
  );

  const directionsHref =
    activeHub.id === 'hq-lalitpur'
      ? `https://www.google.com/maps/search/?api=1&query=${HQ_COORDS.lat},${HQ_COORDS.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${activeHub.lat},${activeHub.lng}`;

  const invertForDark = theme === 'dark' && mapType === 'm';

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
              onClick={() => setMapType((prev) => (prev === 'm' ? 'k' : 'm'))}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={mapType === 'm' ? 'Switch to satellite view' : 'Switch to road map view'}
            >
              <Layers className="w-3.5 h-3.5" />
              {mapType === 'm' ? 'Satellite' : 'Map View'}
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
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {filteredHubs.length} hubs
                </span>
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
                      {hub.province}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected office summary & direct link */}
            <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1222]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <Building2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
                    <span className="truncate">{activeHub.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 truncate">
                    {activeHub.id === 'hq-lalitpur' ? COMPANY_INFO.address : activeHub.address}
                  </p>
                </div>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap shrink-0 mt-0.5"
                >
                  Directions
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                {activeHub.capabilities.join(' · ')}
              </p>
            </div>
          </aside>

          {/* Right: Embedded Google Maps Canvas */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1120] overflow-hidden relative h-[500px] lg:h-[580px] shadow-sm dark:shadow-none flex flex-col">
            <iframe
              key={embedSrc}
              src={embedSrc}
              title={`Konnect Solutions map — ${activeHub.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className={`w-full h-full border-0 transition-all duration-300 ${
                invertForDark ? 'invert-[0.9] hue-rotate-180 contrast-95 brightness-95' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
