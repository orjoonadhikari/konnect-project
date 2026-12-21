import { useState } from 'react';

type LayerMode = 'all' | 'underground' | 'aerial' | 'endpoints';

const LAYER_OPTIONS: { id: LayerMode; label: string; caption: string }[] = [
  {
    id: 'all',
    label: 'All Layers',
    caption: 'Complete optical path from Central Office/Hub through underground vaults and aerial ADSS spans to FTTP, FTTB, and FTTH endpoints.',
  },
  {
    id: 'underground',
    label: 'Underground Duct',
    caption: 'HDPE-ducted armored feeder cables routed through fiber vaults directly to FTTP high-rises and FTTB commercial premises.',
  },
  {
    id: 'aerial',
    label: 'Aerial ADSS',
    caption: 'Utility-pole self-supporting ADSS spans, weatherproof splice closures, and microwave/backhaul tower interconnects serving FTTH districts.',
  },
  {
    id: 'endpoints',
    label: 'Endpoints',
    caption: 'Fiber to the Premises (FTTP), Fiber to the Building (FTTB), and Fiber to the Home (FTTH) customer drop terminations.',
  },
];

export function FttxDiagram({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const [layer, setLayer] = useState<LayerMode>('all');
  const activeMeta = LAYER_OPTIONS.find((opt) => opt.id === layer) ?? LAYER_OPTIONS[0];

  const isDark = theme === 'dark';
  const undergroundOpacity = layer === 'all' || layer === 'underground' ? 1 : 0.22;
  const aerialOpacity = layer === 'all' || layer === 'aerial' ? 1 : 0.22;
  const endpointOpacity = layer === 'all' || layer === 'endpoints' ? 1 : 0.35;

  // Theme-matched isometric architectural palette
  const palette = isDark
    ? {
        bg: '#070C17',
        gridStroke: '#1e293b',
        parcelFill: '#102124',
        parcelStroke: '#1f4448',
        road: '#172032',
        roadDash: '#475569',
        vaultFill: '#1e293b',
        vaultStroke: '#60a5fa',
        tower1Left: '#1a273d',
        tower1Right: '#111c2e',
        tower1Top: '#263854',
        tower2Left: '#1e2d45',
        tower2Right: '#131f33',
        tower2Top: '#2c4161',
        tower3Left: '#19253b',
        tower3Right: '#0f1828',
        tower3Top: '#243752',
        towerStroke: '#334155',
        towerWindow: '#3b82f6',
        towerWindowAlt: '#60a5fa',
        houseLeft: '#1e293b',
        houseRight: '#0f172a',
        houseStroke: '#475569',
        houseRoof: '#7f1d1d',
        houseRoofEdge: '#ef4444',
        houseRoofDark: '#450a0a',
        houseWin: '#38bdf8',
        pole: '#94a3b8',
        fttbLeft: '#1e293b',
        fttbRight: '#0f172a',
        fttbTop: '#27364d',
        fttbCapLeft: '#334155',
        fttbCapRight: '#1e293b',
        fttbCapTop: '#475569',
        calloutBg: '#0f172a',
        calloutStroke: '#334155',
        calloutText: '#cbd5e1',
        calloutStrong: '#f1f5f9',
        labelText: '#f8fafc',
        leaderStroke: '#64748b',
        hubBaseLeft: '#1e3a5f',
        hubBaseRight: '#132642',
        hubRoofA: '#1e3a5f',
        hubRoofB: '#0f2340',
        hubCapTop: '#0f172a',
      }
    : {
        bg: '#F8FAFC',
        gridStroke: '#CBD5E1',
        parcelFill: '#DCFCE7',
        parcelStroke: '#86EFAC',
        road: '#334155',
        roadDash: '#E2E8F0',
        vaultFill: '#E2E8F0',
        vaultStroke: '#1D4ED8',
        tower1Left: '#CBD5E1',
        tower1Right: '#94A3B8',
        tower1Top: '#E2E8F0',
        tower2Left: '#D6DEE8',
        tower2Right: '#A3B1C2',
        tower2Top: '#EEF2F6',
        tower3Left: '#CBD5E1',
        tower3Right: '#9AA8BA',
        tower3Top: '#E5EBF2',
        towerStroke: '#475569',
        towerWindow: '#1D4ED8',
        towerWindowAlt: '#2563EB',
        houseLeft: '#F1E8D8',
        houseRight: '#D6CBB8',
        houseStroke: '#64748B',
        houseRoof: '#991B1B',
        houseRoofEdge: '#DC2626',
        houseRoofDark: '#7F1D1D',
        houseWin: '#60A5FA',
        pole: '#334155',
        fttbLeft: '#E2E8F0',
        fttbRight: '#B8C4D2',
        fttbTop: '#F1F5F9',
        fttbCapLeft: '#CBD5E1',
        fttbCapRight: '#94A3B8',
        fttbCapTop: '#E2E8F0',
        calloutBg: '#FFFFFF',
        calloutStroke: '#94A3B8',
        calloutText: '#334155',
        calloutStrong: '#0F172A',
        labelText: '#0F172A',
        leaderStroke: '#475569',
        hubBaseLeft: '#93C5FD',
        hubBaseRight: '#60A5FA',
        hubRoofA: '#DBEAFE',
        hubRoofB: '#BFDBFE',
        hubCapTop: '#FFFFFF',
      };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A101E] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0D1526]">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="FTTx architecture layer filter">
          {LAYER_OPTIONS.map((opt) => {
            const active = layer === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLayer(opt.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-red-600 text-white'
                    : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-600 dark:text-slate-400 shrink-0">
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="inline-block w-4 h-0.5 bg-blue-600 dark:bg-blue-500 rounded-full" aria-hidden="true" />
            Fiber Backbone
          </span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="inline-block w-4 h-0.5 bg-red-600 dark:bg-red-500 rounded-full" aria-hidden="true" />
            Active Optical Signal
          </span>
        </div>
      </div>

      {/* Isometric Theme-Aware SVG Architecture Diagram */}
      <div className="relative w-full bg-slate-50 dark:bg-[#070C17] px-2 sm:px-6 pt-6 pb-4 transition-colors duration-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="60 35 675 450"
          role="img"
          aria-label="Animated isometric FTTx fiber optic network diagram showing signal flow from Central Office to FTTP, FTTB, and FTTH endpoints"
          className="w-full h-auto block max-h-[500px] mx-auto"
        >
          <defs>
            <filter id="fiberGlow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="2.8" />
            </filter>
            <radialGradient id="signalPulse">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.38" stopColor="#ef4444" />
              <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hubRoof" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.hubRoofA} />
              <stop offset="100%" stopColor={palette.hubRoofB} />
            </linearGradient>
            <pattern id="isoGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke={palette.gridStroke} strokeWidth="0.6" opacity={isDark ? '0.4' : '0.45'} />
            </pattern>
          </defs>

          {/* Blueprint grid backdrop */}
          <rect x="60" y="35" width="675" height="450" fill={palette.bg} />
          <rect x="60" y="35" width="675" height="450" fill="url(#isoGrid)" />

          {/* Residential FTTH land parcels */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            <polygon points="543.4,188.0 622.2,233.5 531.2,286.0 452.4,240.5" fill={palette.parcelFill} stroke={palette.parcelStroke} strokeWidth="1" strokeLinejoin="round" />
            <polygon points="628.2,237.0 725.2,293.0 634.3,345.5 537.3,289.5" fill={palette.parcelFill} stroke={palette.parcelStroke} strokeWidth="1" strokeLinejoin="round" />
          </g>

          {/* Road corridor */}
          <path d="M434.2,307.0 L494.9,314.0 L555.5,335.0 L630.7,375.6" stroke={palette.road} strokeWidth="30" fill="none" strokeLinejoin="round" />
          <path d="M434.2,307.0 L494.9,314.0 L555.5,335.0 L630.7,375.6" stroke={palette.roadDash} strokeWidth="1.3" strokeDasharray="9 8" fill="none" />

          {/* Underground fiber conduits & vault paths */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={undergroundOpacity}>
            {[
              '410.0,335.0 270.6,254.5',
              '325.1,223.0 228.1,279.0',
              '325.1,223.0 319.1,219.5',
              '276.6,251.0 270.6,247.5',
              '228.1,279.0 222.1,275.5',
              '410.0,335.0 288.8,405.0 276.6,398.0',
            ].map((pts, idx) => (
              <g key={`ug-${idx}`}>
                <polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={isDark ? '0.28' : '0.2'} filter="url(#fiberGlow)" />
                <polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={pts} fill="none" stroke="#93C5FD" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}

            {/* Fiber vault manhole */}
            <polygon points="313.0,267.8 332.4,279.0 313.0,290.2 293.6,279.0" fill={palette.vaultFill} stroke={palette.vaultStroke} strokeWidth="0.9" strokeLinejoin="round" />
            <polyline points="313.0,272.0 313.0,286.0" fill="none" stroke={palette.leaderStroke} strokeWidth="0.9" />
          </g>

          {/* Aerial fiber backbone spans */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            {[
              '410.0,335.0 397.9,328.0 507.0,265.0 451.2,232.8',
              '410.0,335.0 507.0,279.0 507.0,216.0 616.1,279.0',
            ].map((pts, idx) => (
              <g key={`ar-${idx}`}>
                <polyline points={pts} fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={isDark ? '0.25' : '0.2'} filter="url(#fiberGlow)" />
                <polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={pts} fill="none" stroke="#93C5FD" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </g>

          {/* FTTP High-rise Towers */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            {/* Tower 1 */}
            <polygon points="264.5,209.0 300.9,230.0 300.9,97.0 264.5,76.0" fill={palette.tower1Left} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="337.3,209.0 300.9,230.0 300.9,97.0 337.3,76.0" fill={palette.tower1Right} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="300.9,55.0 337.3,76.0 300.9,97.0 264.5,76.0" fill={palette.tower1Top} stroke={palette.towerStroke} strokeWidth="0.8" />
            {[195.7, 182.4, 169.1, 155.8, 142.5, 129.2, 115.9, 102.6, 89.3].map((y) => (
              <g key={`t1-${y}`} stroke={palette.towerWindow} strokeWidth="1" opacity="0.55">
                <line x1="264.5" y1={y} x2="300.9" y2={y + 21} />
                <line x1="300.9" y1={y + 21} x2="337.3" y2={y} />
              </g>
            ))}
            <polygon points="281.5,76.0 300.9,87.2 300.9,77.4 281.5,66.2" fill={palette.tower2Left} stroke={palette.towerStroke} strokeWidth="0.7" />
            <polygon points="320.3,76.0 300.9,87.2 300.9,77.4 320.3,66.2" fill={palette.tower2Right} stroke={palette.towerStroke} strokeWidth="0.7" />
            <polygon points="300.9,55.0 320.3,66.2 300.9,77.4 281.5,66.2" fill={palette.tower2Top} stroke={palette.towerStroke} strokeWidth="0.7" />

            {/* Tower 2 */}
            <polygon points="216.0,237.0 252.4,258.0 252.4,139.0 216.0,118.0" fill={palette.tower2Left} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="288.8,237.0 252.4,258.0 252.4,139.0 288.8,118.0" fill={palette.tower2Right} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="252.4,97.0 288.8,118.0 252.4,139.0 216.0,118.0" fill={palette.tower2Top} stroke={palette.towerStroke} strokeWidth="0.8" />
            {[223.8, 210.6, 197.3, 184.1, 170.9, 157.7, 144.4, 131.2].map((y) => (
              <g key={`t2-${y}`} stroke={palette.towerWindowAlt} strokeWidth="1" opacity="0.48">
                <line x1="216.0" y1={y} x2="252.4" y2={y + 21} />
                <line x1="252.4" y1={y + 21} x2="288.8" y2={y} />
              </g>
            ))}

            {/* Tower 3 */}
            <polygon points="167.5,265.0 203.9,286.0 203.9,181.0 167.5,160.0" fill={palette.tower3Left} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="240.3,265.0 203.9,286.0 203.9,181.0 240.3,160.0" fill={palette.tower3Right} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="203.9,139.0 240.3,160.0 203.9,181.0 167.5,160.0" fill={palette.tower3Top} stroke={palette.towerStroke} strokeWidth="0.8" />
            {[251.9, 238.8, 225.6, 212.5, 199.4, 186.2, 173.1].map((y) => (
              <g key={`t3-${y}`} stroke={palette.towerWindow} strokeWidth="1" opacity="0.45">
                <line x1="167.5" y1={y} x2="203.9" y2={y + 21} />
                <line x1="203.9" y1={y + 21} x2="240.3" y2={y} />
              </g>
            ))}
          </g>

          {/* Wireless / Backhaul Mast */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            <polygon points="436.7,230.0 446.4,235.6 446.4,228.6 436.7,223.0" fill={palette.fttbCapLeft} stroke={palette.leaderStroke} strokeWidth="0.7" />
            <polygon points="456.1,230.0 446.4,235.6 446.4,228.6 456.1,223.0" fill={palette.fttbCapRight} stroke={palette.leaderStroke} strokeWidth="0.7" />
            <polygon points="446.4,217.4 456.1,223.0 446.4,228.6 436.7,223.0" fill={palette.fttbCapTop} stroke={palette.leaderStroke} strokeWidth="0.7" />
            <polyline points="446.4,223.0 446.4,132.0" fill="none" stroke={palette.pole} strokeWidth="3" strokeLinecap="round" />
            <polygon points="439.1,152.3 442.7,154.4 442.7,133.4 439.1,131.3" fill="#e2e8f0" stroke="#334155" strokeWidth="0.6" />
            <polygon points="446.4,156.5 450.0,158.6 450.0,137.6 446.4,135.5" fill="#cbd5e1" stroke="#334155" strokeWidth="0.6" />
            <path className="fttx-wave" style={{ animationDelay: '0s' }} d="M434.4,148.4 Q446.4,135.2 458.4,148.4" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
            <path className="fttx-wave" style={{ animationDelay: '0.35s' }} d="M426.4,150.0 Q446.4,128.0 466.4,150.0" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
            <path className="fttx-wave" style={{ animationDelay: '0.7s' }} d="M418.4,151.6 Q446.4,120.8 474.4,151.6" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* FTTH Residential Houses */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            <polygon points="502.1,237.0 548.2,263.6 548.2,232.8 502.1,206.2" fill={palette.houseLeft} stroke={palette.houseStroke} strokeWidth="0.8" />
            <polygon points="587.0,241.2 548.2,263.6 548.2,232.8 587.0,210.4" fill={palette.houseRight} stroke={palette.houseStroke} strokeWidth="0.8" />
            <polygon points="502.1,206.2 548.2,232.8 567.6,196.4 521.5,169.8" fill={palette.houseRoof} stroke={palette.houseRoofEdge} strokeWidth="0.5" />
            <polygon points="587.0,210.4 548.2,232.8 567.6,196.4" fill={palette.houseRoofDark} stroke={palette.houseRoof} strokeWidth="0.6" />
            <polygon points="508.2,227.9 517.9,233.5 517.9,218.1 508.2,212.5" fill={palette.houseWin} opacity="0.72" />
            <polygon points="525.2,237.7 534.9,243.3 534.9,227.9 525.2,222.3" fill={palette.houseWin} opacity="0.72" />

            <polygon points="589.4,287.4 635.5,314.0 635.5,283.2 589.4,256.6" fill={palette.houseLeft} stroke={palette.houseStroke} strokeWidth="0.8" />
            <polygon points="674.3,291.6 635.5,314.0 635.5,283.2 674.3,260.8" fill={palette.houseRight} stroke={palette.houseStroke} strokeWidth="0.8" />
            <polygon points="589.4,256.6 635.5,283.2 654.9,246.8 608.8,220.2" fill={palette.houseRoof} stroke={palette.houseRoofEdge} strokeWidth="0.5" />
            <polygon points="674.3,260.8 635.5,283.2 654.9,246.8" fill={palette.houseRoofDark} stroke={palette.houseRoof} strokeWidth="0.6" />
            <polygon points="595.5,278.3 605.2,283.9 605.2,268.5 595.5,262.9" fill={palette.houseWin} opacity="0.72" />
            <polygon points="612.5,288.1 622.2,293.7 622.2,278.3 612.5,272.7" fill={palette.houseWin} opacity="0.72" />
          </g>

          {/* Aerial Utility Poles & Drop Lines */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            <polyline points="507.0,279.0 507.0,211.8" fill="none" stroke={palette.pole} strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="500.9,212.5 513.1,219.5" fill="none" stroke={palette.pole} strokeWidth="2" strokeLinecap="round" />
            <polyline points="567.6,314.0 567.6,246.8" fill="none" stroke={palette.pole} strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="561.6,247.5 573.7,254.5" fill="none" stroke={palette.pole} strokeWidth="2" strokeLinecap="round" />
            <polyline points="616.1,342.0 616.1,274.8" fill="none" stroke={palette.pole} strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="610.1,275.5 622.2,282.5" fill="none" stroke={palette.pole} strokeWidth="2" strokeLinecap="round" />
            <polyline points="567.6,251.0 605.2,272.7" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
            <polyline points="507.0,216.0 543.4,237.0" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
            <polygon points="502.1,238.4 509.4,242.6 509.4,231.4 502.1,227.2" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.8" />
            <polygon points="515.5,239.1 509.4,242.6 509.4,231.4 515.5,227.9" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="0.8" />
          </g>

          {/* Central Office / Hub (Konnect Head Office) */}
          <g>
            <polygon points="349.4,335.0 410.0,370.0 410.0,339.2 349.4,304.2" fill={palette.hubBaseLeft} stroke="#3b82f6" strokeWidth="0.8" />
            <polygon points="470.6,335.0 410.0,370.0 410.0,339.2 470.6,304.2" fill={palette.hubBaseRight} stroke="#3b82f6" strokeWidth="0.8" />
            <polygon points="410.0,264.3 470.6,299.3 410.0,334.3 349.4,299.3" fill="url(#hubRoof)" stroke="#3b82f6" strokeWidth="0.9" />
            <polygon points="349.4,299.3 390.6,323.1 390.6,286.7 349.4,262.9" fill="#2563eb" stroke="#93c5fd" strokeWidth="0.7" />
            <polygon points="451.2,288.1 390.6,323.1 390.6,286.7 451.2,251.7" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.7" />
            <polygon points="410.0,223.7 451.2,247.5 390.6,282.5 349.4,258.7" fill={palette.hubCapTop} stroke="#3b82f6" strokeWidth="0.9" />
            <g transform="matrix(.72 .42 -.72 .42 410 245)">
              <path d="M-8 -7 L-17 0 L-8 7 L-4 4 L-10 0 L-4 -4 Z" fill="#087BC4" />
              <path d="M8 7 L17 0 L8 -7 L4 -4 L10 0 L4 4 Z" fill="#CC0000" />
            </g>
            <ellipse className="fttx-ring" style={{ animationDelay: '0s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
            <ellipse className="fttx-ring" style={{ animationDelay: '0.9s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
            <ellipse className="fttx-ring" style={{ animationDelay: '1.8s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
          </g>

          {/* FTTB Commercial Building */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            <polygon points="179.6,384.0 240.3,419.0 240.3,382.6 179.6,347.6" fill={palette.fttbLeft} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="288.8,391.0 240.3,419.0 240.3,382.6 288.8,354.6" fill={palette.fttbRight} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="228.1,319.6 288.8,354.6 240.3,382.6 179.6,347.6" fill={palette.fttbTop} stroke={palette.towerStroke} strokeWidth="0.8" />
            <polygon points="179.6,384.0 216.0,405.0 216.0,368.6 179.6,347.6" fill="#2563eb" opacity="0.68" stroke="#60a5fa" strokeWidth="0.6" />
            <polygon points="196.6,332.2 245.1,360.2 245.1,343.4 196.6,315.4" fill={palette.fttbCapLeft} stroke={palette.leaderStroke} strokeWidth="0.7" />
            <polygon points="269.4,346.2 245.1,360.2 245.1,343.4 269.4,329.4" fill={palette.fttbCapRight} stroke={palette.leaderStroke} strokeWidth="0.7" />
            <polygon points="220.9,301.4 269.4,329.4 245.1,343.4 196.6,315.4" fill={palette.fttbCapTop} stroke={palette.leaderStroke} strokeWidth="0.7" />
          </g>

          {/* Animated Optical Signal Pulses */}
          <g opacity={undergroundOpacity} style={{ transition: 'opacity 250ms ease' }}>
            <path className="fttx-flow" d="M410.0,335.0 L270.6,254.5" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 12" />
            {[0, 0.77, 1.53].map((begin) => (
              <circle key={`p1-${begin}`} r="5" fill="url(#signalPulse)">
                <animateMotion dur="2.3s" begin={`${begin}s`} repeatCount="indefinite" path="M410.0,335.0 L270.6,254.5" />
              </circle>
            ))}
            <path className="fttx-flow" d="M410.0,335.0 L288.8,405.0 L276.6,398.0" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 12" />
            {[0, 0.73, 1.47].map((begin) => (
              <circle key={`p2-${begin}`} r="5" fill="url(#signalPulse)">
                <animateMotion dur="2.2s" begin={`${begin}s`} repeatCount="indefinite" path="M410.0,335.0 L288.8,405.0 L276.6,398.0" />
              </circle>
            ))}
          </g>

          <g opacity={aerialOpacity} style={{ transition: 'opacity 250ms ease' }}>
            <path className="fttx-flow" d="M410.0,335.0 L397.9,328.0 L507.0,265.0 L451.2,232.8" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 12" />
            {[0, 0.97, 1.95].map((begin) => (
              <circle key={`p3-${begin}`} r="5" fill="url(#signalPulse)">
                <animateMotion dur="2.92s" begin={`${begin}s`} repeatCount="indefinite" path="M410.0,335.0 L397.9,328.0 L507.0,265.0 L451.2,232.8" />
              </circle>
            ))}
            <path className="fttx-flow" d="M410.0,335.0 L507.0,279.0 L507.0,216.0 L616.1,279.0" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 12" />
            {[0, 1.43, 2.87].map((begin) => (
              <circle key={`p4-${begin}`} r="5" fill="url(#signalPulse)">
                <animateMotion dur="4.3s" begin={`${begin}s`} repeatCount="indefinite" path="M410.0,335.0 L507.0,279.0 L507.0,216.0 L616.1,279.0" />
              </circle>
            ))}
          </g>

          {/* Architectural callout labels */}
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="13.5" fill={palette.labelText}>
            <text x="112" y="232" opacity={endpointOpacity}>FTTP</text>
            <text x="96" y="346" opacity={endpointOpacity}>FTTB</text>
            <text x="642" y="218" opacity={endpointOpacity}>FTTH</text>
          </g>

          <g fontFamily="Public Sans, sans-serif" fontSize="10.5" fill={palette.calloutText}>
            <line x1="214" y1="274" x2="294.8" y2="268.5" stroke={palette.leaderStroke} strokeWidth="1" opacity={undergroundOpacity} />
            <circle cx="294.8" cy="268.5" r="2.2" fill="#2563eb" opacity={undergroundOpacity} />
            <rect x="96" y="264" width="118" height="22" rx="4" fill={palette.calloutBg} stroke={palette.calloutStroke} opacity={undergroundOpacity} />
            <text x="106" y="279" opacity={undergroundOpacity}>Underground cable</text>

            <line x1="302" y1="304" x2="313" y2="279" stroke={palette.leaderStroke} strokeWidth="1" opacity={undergroundOpacity} />
            <circle cx="313" cy="279" r="2.2" fill="#2563eb" opacity={undergroundOpacity} />
            <rect x="228" y="302" width="76" height="22" rx="4" fill={palette.calloutBg} stroke={palette.calloutStroke} opacity={undergroundOpacity} />
            <text x="239" y="317" opacity={undergroundOpacity}>Fiber vault</text>

            <line x1="395" y1="385" x2="395" y2="352" stroke={palette.leaderStroke} strokeWidth="1" />
            <circle cx="395" cy="352" r="2.4" fill="#ef4444" />
            <rect x="336" y="385" width="128" height="24" rx="4" fill={palette.calloutBg} stroke={palette.calloutStroke} />
            <text x="348" y="401" fontWeight="600" fill={palette.calloutStrong}>Central Office / Hub</text>

            <line x1="372" y1="158" x2="505.8" y2="227.9" stroke={palette.leaderStroke} strokeWidth="1" opacity={aerialOpacity} />
            <circle cx="505.8" cy="227.9" r="2.2" fill="#2563eb" opacity={aerialOpacity} />
            <rect x="288" y="146" width="84" height="22" rx="4" fill={palette.calloutBg} stroke={palette.calloutStroke} opacity={aerialOpacity} />
            <text x="299" y="161" opacity={aerialOpacity}>Fiber Splitter</text>
          </g>
        </svg>
      </div>

      {/* Caption bar */}
      <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0D1526] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
        <p className="max-w-3xl leading-relaxed">{activeMeta.caption}</p>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
          Survey · Design · Splicing · ODN
        </span>
      </div>
    </div>
  );
}
