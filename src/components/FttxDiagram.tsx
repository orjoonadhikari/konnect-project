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

export function FttxDiagram() {
  const [layer, setLayer] = useState<LayerMode>('all');
  const activeMeta = LAYER_OPTIONS.find((opt) => opt.id === layer) ?? LAYER_OPTIONS[0];

  const undergroundOpacity = layer === 'all' || layer === 'underground' ? 1 : 0.22;
  const aerialOpacity = layer === 'all' || layer === 'aerial' ? 1 : 0.22;
  const endpointOpacity = layer === 'all' || layer === 'endpoints' ? 1 : 0.35;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0A101E] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-4 border-b border-slate-800/80 bg-[#0D1526]">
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
                    : 'bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400 shrink-0">
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="inline-block w-4 h-0.5 bg-blue-500 rounded-full" aria-hidden="true" />
            Fiber Backbone
          </span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="inline-block w-4 h-0.5 bg-red-500 rounded-full" aria-hidden="true" />
            Active Optical Signal
          </span>
        </div>
      </div>

      {/* Isometric Dark SVG Architecture Diagram */}
      <div className="relative w-full bg-[#070C17] px-2 sm:px-6 pt-6 pb-4">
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
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="100%" stopColor="#0f2340" />
            </linearGradient>
            <pattern id="isoGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1e293b" strokeWidth="0.6" opacity="0.4" />
            </pattern>
          </defs>

          {/* Subtle dark blueprint grid backdrop */}
          <rect x="60" y="35" width="675" height="450" fill="#070C17" />
          <rect x="60" y="35" width="675" height="450" fill="url(#isoGrid)" />

          {/* Residential FTTH land parcels (muted dark architectural green-slate) */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            <polygon points="543.4,188.0 622.2,233.5 531.2,286.0 452.4,240.5" fill="#102124" stroke="#1f4448" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="628.2,237.0 725.2,293.0 634.3,345.5 537.3,289.5" fill="#102124" stroke="#1f4448" strokeWidth="1" strokeLinejoin="round" />
          </g>

          {/* Road corridor */}
          <path d="M434.2,307.0 L494.9,314.0 L555.5,335.0 L630.7,375.6" stroke="#172032" strokeWidth="30" fill="none" strokeLinejoin="round" />
          <path d="M434.2,307.0 L494.9,314.0 L555.5,335.0 L630.7,375.6" stroke="#475569" strokeWidth="1.3" strokeDasharray="9 8" fill="none" />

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
                <polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" filter="url(#fiberGlow)" />
                <polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={pts} fill="none" stroke="#93C5FD" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}

            {/* Fiber vault manhole */}
            <polygon points="313.0,267.8 332.4,279.0 313.0,290.2 293.6,279.0" fill="#1e293b" stroke="#60a5fa" strokeWidth="0.9" strokeLinejoin="round" />
            <polyline points="313.0,272.0 313.0,286.0" fill="none" stroke="#64748b" strokeWidth="0.9" />
          </g>

          {/* Aerial fiber backbone spans */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            {[
              '410.0,335.0 397.9,328.0 507.0,265.0 451.2,232.8',
              '410.0,335.0 507.0,279.0 507.0,216.0 616.1,279.0',
            ].map((pts, idx) => (
              <g key={`ar-${idx}`}>
                <polyline points={pts} fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" filter="url(#fiberGlow)" />
                <polyline points={pts} fill="none" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={pts} fill="none" stroke="#BAE6FD" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </g>

          {/* FTTP High-rise Towers */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            {/* Tower 1 */}
            <polygon points="264.5,209.0 300.9,230.0 300.9,97.0 264.5,76.0" fill="#1a273d" stroke="#334155" strokeWidth="0.8" />
            <polygon points="337.3,209.0 300.9,230.0 300.9,97.0 337.3,76.0" fill="#111c2e" stroke="#334155" strokeWidth="0.8" />
            <polygon points="300.9,55.0 337.3,76.0 300.9,97.0 264.5,76.0" fill="#263854" stroke="#475569" strokeWidth="0.8" />
            {[195.7, 182.4, 169.1, 155.8, 142.5, 129.2, 115.9, 102.6, 89.3].map((y) => (
              <g key={`t1-${y}`} stroke="#3b82f6" strokeWidth="1" opacity="0.55">
                <line x1="264.5" y1={y} x2="300.9" y2={y + 21} />
                <line x1="300.9" y1={y + 21} x2="337.3" y2={y} />
              </g>
            ))}
            <polygon points="281.5,76.0 300.9,87.2 300.9,77.4 281.5,66.2" fill="#22324a" stroke="#475569" strokeWidth="0.7" />
            <polygon points="320.3,76.0 300.9,87.2 300.9,77.4 320.3,66.2" fill="#152136" stroke="#475569" strokeWidth="0.7" />
            <polygon points="300.9,55.0 320.3,66.2 300.9,77.4 281.5,66.2" fill="#334766" stroke="#475569" strokeWidth="0.7" />

            {/* Tower 2 */}
            <polygon points="216.0,237.0 252.4,258.0 252.4,139.0 216.0,118.0" fill="#1e2d45" stroke="#334155" strokeWidth="0.8" />
            <polygon points="288.8,237.0 252.4,258.0 252.4,139.0 288.8,118.0" fill="#131f33" stroke="#334155" strokeWidth="0.8" />
            <polygon points="252.4,97.0 288.8,118.0 252.4,139.0 216.0,118.0" fill="#2c4161" stroke="#475569" strokeWidth="0.8" />
            {[223.8, 210.6, 197.3, 184.1, 170.9, 157.7, 144.4, 131.2].map((y) => (
              <g key={`t2-${y}`} stroke="#60a5fa" strokeWidth="1" opacity="0.48">
                <line x1="216.0" y1={y} x2="252.4" y2={y + 21} />
                <line x1="252.4" y1={y + 21} x2="288.8" y2={y} />
              </g>
            ))}

            {/* Tower 3 */}
            <polygon points="167.5,265.0 203.9,286.0 203.9,181.0 167.5,160.0" fill="#19253b" stroke="#334155" strokeWidth="0.8" />
            <polygon points="240.3,265.0 203.9,286.0 203.9,181.0 240.3,160.0" fill="#0f1828" stroke="#334155" strokeWidth="0.8" />
            <polygon points="203.9,139.0 240.3,160.0 203.9,181.0 167.5,160.0" fill="#243752" stroke="#475569" strokeWidth="0.8" />
            {[251.9, 238.8, 225.6, 212.5, 199.4, 186.2, 173.1].map((y) => (
              <g key={`t3-${y}`} stroke="#3b82f6" strokeWidth="1" opacity="0.45">
                <line x1="167.5" y1={y} x2="203.9" y2={y + 21} />
                <line x1="203.9" y1={y + 21} x2="240.3" y2={y} />
              </g>
            ))}
          </g>

          {/* Wireless / Backhaul Mast */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            <polygon points="436.7,230.0 446.4,235.6 446.4,228.6 436.7,223.0" fill="#334155" stroke="#64748b" strokeWidth="0.7" />
            <polygon points="456.1,230.0 446.4,235.6 446.4,228.6 456.1,223.0" fill="#1e293b" stroke="#64748b" strokeWidth="0.7" />
            <polygon points="446.4,217.4 456.1,223.0 446.4,228.6 436.7,223.0" fill="#475569" stroke="#64748b" strokeWidth="0.7" />
            <polyline points="446.4,223.0 446.4,132.0" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <polygon points="439.1,152.3 442.7,154.4 442.7,133.4 439.1,131.3" fill="#e2e8f0" stroke="#334155" strokeWidth="0.6" />
            <polygon points="446.4,156.5 450.0,158.6 450.0,137.6 446.4,135.5" fill="#cbd5e1" stroke="#334155" strokeWidth="0.6" />
            <path className="fttx-wave" style={{ animationDelay: '0s' }} d="M434.4,148.4 Q446.4,135.2 458.4,148.4" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
            <path className="fttx-wave" style={{ animationDelay: '0.35s' }} d="M426.4,150.0 Q446.4,128.0 466.4,150.0" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
            <path className="fttx-wave" style={{ animationDelay: '0.7s' }} d="M418.4,151.6 Q446.4,120.8 474.4,151.6" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* FTTH Residential Houses */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            {/* House 1 */}
            <polygon points="502.1,237.0 548.2,263.6 548.2,232.8 502.1,206.2" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
            <polygon points="587.0,241.2 548.2,263.6 548.2,232.8 587.0,210.4" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
            <polygon points="502.1,206.2 548.2,232.8 567.6,196.4 521.5,169.8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="0.5" />
            <polygon points="587.0,210.4 548.2,232.8 567.6,196.4" fill="#450a0a" stroke="#7f1d1d" strokeWidth="0.6" />
            <polygon points="508.2,227.9 517.9,233.5 517.9,218.1 508.2,212.5" fill="#38bdf8" opacity="0.65" />
            <polygon points="525.2,237.7 534.9,243.3 534.9,227.9 525.2,222.3" fill="#38bdf8" opacity="0.65" />

            {/* House 2 */}
            <polygon points="589.4,287.4 635.5,314.0 635.5,283.2 589.4,256.6" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
            <polygon points="674.3,291.6 635.5,314.0 635.5,283.2 674.3,260.8" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
            <polygon points="589.4,256.6 635.5,283.2 654.9,246.8 608.8,220.2" fill="#7f1d1d" stroke="#ef4444" strokeWidth="0.5" />
            <polygon points="674.3,260.8 635.5,283.2 654.9,246.8" fill="#450a0a" stroke="#7f1d1d" strokeWidth="0.6" />
            <polygon points="595.5,278.3 605.2,283.9 605.2,268.5 595.5,262.9" fill="#38bdf8" opacity="0.65" />
            <polygon points="612.5,288.1 622.2,293.7 622.2,278.3 612.5,272.7" fill="#38bdf8" opacity="0.65" />
          </g>

          {/* Aerial Utility Poles & Drop Lines */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={aerialOpacity}>
            <polyline points="507.0,279.0 507.0,211.8" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="500.9,212.5 513.1,219.5" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <polyline points="567.6,314.0 567.6,246.8" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="561.6,247.5 573.7,254.5" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <polyline points="616.1,342.0 616.1,274.8" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
            <polyline points="610.1,275.5 622.2,282.5" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <polyline points="567.6,251.0 605.2,272.7" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
            <polyline points="507.0,216.0 543.4,237.0" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
            {/* Fiber Splicer / Distribution Enclosure */}
            <polygon points="502.1,238.4 509.4,242.6 509.4,231.4 502.1,227.2" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.8" />
            <polygon points="515.5,239.1 509.4,242.6 509.4,231.4 515.5,227.9" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="0.8" />
          </g>

          {/* Central Office / Hub (Konnect HQ) */}
          <g>
            <polygon points="349.4,335.0 410.0,370.0 410.0,339.2 349.4,304.2" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="0.8" />
            <polygon points="470.6,335.0 410.0,370.0 410.0,339.2 470.6,304.2" fill="#132642" stroke="#60a5fa" strokeWidth="0.8" />
            <polygon points="410.0,264.3 470.6,299.3 410.0,334.3 349.4,299.3" fill="url(#hubRoof)" stroke="#60a5fa" strokeWidth="0.9" />
            {/* Upper tier */}
            <polygon points="349.4,299.3 390.6,323.1 390.6,286.7 349.4,262.9" fill="#2563eb" stroke="#93c5fd" strokeWidth="0.7" />
            <polygon points="451.2,288.1 390.6,323.1 390.6,286.7 451.2,251.7" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.7" />
            <polygon points="410.0,223.7 451.2,247.5 390.6,282.5 349.4,258.7" fill="#0f172a" stroke="#60a5fa" strokeWidth="0.9" />
            {/* Konnect diamond mark on hub roof */}
            <g transform="matrix(.72 .42 -.72 .42 410 245)">
              <path d="M-8 -7 L-17 0 L-8 7 L-4 4 L-10 0 L-4 -4 Z" fill="#3B82F6" />
              <path d="M8 7 L17 0 L8 -7 L4 -4 L10 0 L4 4 Z" fill="#EF4444" />
            </g>
            {/* Expanding signal beacon rings */}
            <ellipse className="fttx-ring" style={{ animationDelay: '0s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
            <ellipse className="fttx-ring" style={{ animationDelay: '0.9s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
            <ellipse className="fttx-ring" style={{ animationDelay: '1.8s' }} cx="410.0" cy="252.0" rx="22" ry="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
          </g>

          {/* FTTB Commercial Building */}
          <g style={{ transition: 'opacity 250ms ease' }} opacity={endpointOpacity}>
            <polygon points="179.6,384.0 240.3,419.0 240.3,382.6 179.6,347.6" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
            <polygon points="288.8,391.0 240.3,419.0 240.3,382.6 288.8,354.6" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
            <polygon points="228.1,319.6 288.8,354.6 240.3,382.6 179.6,347.6" fill="#27364d" stroke="#475569" strokeWidth="0.8" />
            <polygon points="179.6,384.0 216.0,405.0 216.0,368.6 179.6,347.6" fill="#1d4ed8" opacity="0.65" stroke="#60a5fa" strokeWidth="0.6" />
            <polygon points="196.6,332.2 245.1,360.2 245.1,343.4 196.6,315.4" fill="#334155" stroke="#64748b" strokeWidth="0.7" />
            <polygon points="269.4,346.2 245.1,360.2 245.1,343.4 269.4,329.4" fill="#1e293b" stroke="#64748b" strokeWidth="0.7" />
            <polygon points="220.9,301.4 269.4,329.4 245.1,343.4 196.6,315.4" fill="#475569" stroke="#64748b" strokeWidth="0.7" />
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

          {/* Clean architectural callout labels */}
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="13.5" fill="#f8fafc">
            <text x="112" y="232" opacity={endpointOpacity}>FTTP</text>
            <text x="96" y="346" opacity={endpointOpacity}>FTTB</text>
            <text x="642" y="218" opacity={endpointOpacity}>FTTH</text>
          </g>

          <g fontFamily="Public Sans, sans-serif" fontSize="10.5" fill="#cbd5e1">
            {/* Underground Cable callout */}
            <line x1="214" y1="274" x2="294.8" y2="268.5" stroke="#64748b" strokeWidth="1" opacity={undergroundOpacity} />
            <circle cx="294.8" cy="268.5" r="2.2" fill="#60a5fa" opacity={undergroundOpacity} />
            <rect x="96" y="264" width="118" height="22" rx="4" fill="#0f172a" stroke="#334155" opacity={undergroundOpacity} />
            <text x="106" y="279" opacity={undergroundOpacity}>Underground cable</text>

            {/* Fiber Vault callout */}
            <line x1="302" y1="304" x2="313" y2="279" stroke="#64748b" strokeWidth="1" opacity={undergroundOpacity} />
            <circle cx="313" cy="279" r="2.2" fill="#60a5fa" opacity={undergroundOpacity} />
            <rect x="228" y="302" width="76" height="22" rx="4" fill="#0f172a" stroke="#334155" opacity={undergroundOpacity} />
            <text x="239" y="317" opacity={undergroundOpacity}>Fiber vault</text>

            {/* Central Office callout */}
            <line x1="395" y1="385" x2="395" y2="352" stroke="#64748b" strokeWidth="1" />
            <circle cx="395" cy="352" r="2.4" fill="#ef4444" />
            <rect x="336" y="385" width="128" height="24" rx="4" fill="#0f172a" stroke="#475569" />
            <text x="348" y="401" fontWeight="600" fill="#f1f5f9">Central Office / Hub</text>

            {/* Fiber Splicer callout */}
            <line x1="372" y1="158" x2="505.8" y2="227.9" stroke="#64748b" strokeWidth="1" opacity={aerialOpacity} />
            <circle cx="505.8" cy="227.9" r="2.2" fill="#60a5fa" opacity={aerialOpacity} />
            <rect x="288" y="146" width="84" height="22" rx="4" fill="#0f172a" stroke="#334155" opacity={aerialOpacity} />
            <text x="299" y="161" opacity={aerialOpacity}>Fiber splicer</text>
          </g>
        </svg>
      </div>

      {/* Concise caption bar */}
      <div className="px-6 py-4 border-t border-slate-800/80 bg-[#0D1526] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-300">
        <p className="max-w-3xl leading-relaxed">{activeMeta.caption}</p>
        <span className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap">
          Survey · Design · Splicing · ODN
        </span>
      </div>
    </div>
  );
}
