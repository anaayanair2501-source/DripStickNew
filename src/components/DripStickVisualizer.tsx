import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { DipOption, ToppingOption, WaffleOption } from '../types';

interface DripStickVisualizerProps {
  waffle: WaffleOption;
  dip: DipOption;
  toppings: ToppingOption[];
  pourSeed: number;
  onRedip: () => void;
}

const BATTER_PALETTE: Record<string, { base: string; shade: string; ridge: string }> = {
  'classic-golden': { base: '#C88D48', shade: '#8E5A24', ridge: '#E5B47B' },
  'double-cocoa': { base: '#4A2B1D', shade: '#24130C', ridge: '#6C422E' },
  'red-velvet': { base: '#7B2B2D', shade: '#481517', ridge: '#A64648' },
};

const DIP_HIGHLIGHT: Record<string, string> = {
  'dark-chocolate': '#6E4535',
  nutella: '#8F5C3D',
  bueno: '#E5C39D',
  'milk-chocolate': '#A8714E',
  'white-chocolate': '#FFFFFF',
  maple: '#F2B86A',
};

const DIP_DRIZZLE: Record<string, string> = {
  'dark-chocolate': '#E5B47B',
  nutella: '#2D170E',
  bueno: '#F6E7D7',
  'milk-chocolate': '#35160B',
  'white-chocolate': '#B8722C',
  maple: '#6E3B10',
};

// Precomputed deterministic scatter coords inside the upper cone face
const OREO_CRUMBS = [
  { cx: 146, cy: 132, r: 5.5, rot: 14 },
  { cx: 174, cy: 122, r: 4.5, rot: -20 },
  { cx: 198, cy: 136, r: 6, rot: 32 },
  { cx: 158, cy: 156, r: 5, rot: 5 },
  { cx: 185, cy: 158, r: 5.5, rot: -15 },
  { cx: 132, cy: 146, r: 4, rot: 45 },
  { cx: 210, cy: 152, r: 4.5, rot: -38 },
  { cx: 168, cy: 178, r: 4.5, rot: 18 },
];

const BISCOFF_CRUMBS = [
  { x: 136, y: 126, w: 9, h: 6, rot: -18 },
  { x: 164, y: 118, w: 10, h: 6, rot: 12 },
  { x: 194, y: 128, w: 8, h: 6, rot: 26 },
  { x: 148, y: 148, w: 11, h: 6.5, rot: -8 },
  { x: 178, y: 146, w: 9, h: 5.5, rot: 22 },
  { x: 204, y: 144, w: 8, h: 5, rot: -24 },
  { x: 160, y: 168, w: 8.5, h: 5, rot: 15 },
  { x: 186, y: 170, w: 7.5, h: 4.5, rot: -14 },
];

const KITKAT_BARS = [
  { x: 142, y: 126, rot: -26 },
  { x: 182, y: 118, rot: 18 },
  { x: 160, y: 154, rot: 32 },
  { x: 198, y: 150, rot: -14 },
];

const SPRINKLES = [
  { x: 140, y: 128, c: '#E5B47B', r: 22 },
  { x: 162, y: 118, c: '#F6E7D7', r: -35 },
  { x: 186, y: 122, c: '#D8825E', r: 48 },
  { x: 206, y: 136, c: '#E5B47B', r: -18 },
  { x: 152, y: 148, c: '#C9B4A6', r: 62 },
  { x: 176, y: 142, c: '#F2BAA8', r: -52 },
  { x: 196, y: 156, c: '#E5B47B', r: 15 },
  { x: 134, y: 146, c: '#F6E7D7', r: 80 },
  { x: 168, y: 168, c: '#D8825E', r: -28 },
  { x: 188, y: 174, c: '#F6E7D7', r: 34 },
  { x: 150, y: 172, c: '#E5B47B', r: -66 },
];

const CHOC_CHIPS = [
  { x: 144, y: 138 },
  { x: 168, y: 128 },
  { x: 192, y: 132 },
  { x: 154, y: 158 },
  { x: 179, y: 152 },
  { x: 202, y: 158 },
  { x: 172, y: 178 },
  { x: 142, y: 162 },
];

export function DripStickVisualizer({
  waffle,
  dip,
  toppings,
  pourSeed,
  onRedip,
}: DripStickVisualizerProps) {
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    setAnimKey((k) => k + 1);
  }, [dip.id, pourSeed]);

  const batter = BATTER_PALETTE[waffle.id] || BATTER_PALETTE['classic-golden'];
  const highlight = DIP_HIGHLIGHT[dip.id] || '#8F5C3D';
  const drizzle = DIP_DRIZZLE[dip.id] || '#E5B47B';
  const toppingIds = new Set(toppings.map((t) => t.id));

  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl border border-dark-outline-variant bg-gradient-to-b from-[#1B110D] via-[#120B08] to-[#0A0605] overflow-hidden cocoa-grain flex items-center justify-center">
      {/* Soft warm champagne backlight halo */}
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-500"
        style={{ backgroundColor: dip.swatchHex }}
      />

      {/* Re-dip trigger */}
      <button
        type="button"
        onClick={onRedip}
        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-surface/85 border border-dark-outline-variant text-[11px] font-label font-semibold uppercase tracking-[0.1em] text-dark-primary hover:border-dark-primary transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" />
        Re-Dip
      </button>

      {/* Quiet flavor readout */}
      <div className="absolute bottom-3 left-4 z-20 pointer-events-none">
        <p className="font-mono text-[11px] text-dark-on-surface-variant tabular-nums">
          42°C tempered bath
        </p>
      </div>

      <svg
        viewBox="0 0 340 310"
        className="relative z-10 w-full h-full max-w-[340px]"
        role="img"
        aria-label={`Interactive preview of ${waffle.name} dipped in ${dip.name} with ${
          toppings.length ? toppings.map((t) => t.name).join(', ') : 'no toppings'
        }`}
      >
        <defs>
          <linearGradient id={`batter-grad-${waffle.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={batter.ridge} />
            <stop offset="48%" stopColor={batter.base} />
            <stop offset="100%" stopColor={batter.shade} />
          </linearGradient>

          <linearGradient id={`dip-grad-${dip.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={highlight} stopOpacity="0.92" />
            <stop offset="36%" stopColor={dip.swatchHex} />
            <stop offset="100%" stopColor={dip.swatchHex} />
          </linearGradient>

          <clipPath id="cone-clip">
            <path d="M104 96 Q170 80 236 96 L184 236 Q170 245 156 236 Z" />
          </clipPath>

          <linearGradient id="stick-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8E6743" />
            <stop offset="45%" stopColor="#C9A276" />
            <stop offset="100%" stopColor="#6D4B2E" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="170" cy="288" rx="44" ry="8" fill="#000000" opacity="0.55" />

        {/* Wooden stick */}
        <rect x="160" y="218" width="20" height="68" rx="10" fill="url(#stick-grad)" />
        <line x1="166" y1="226" x2="166" y2="276" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.2" />

        {/* Waffle Cone Body */}
        <path
          d="M104 96 Q170 80 236 96 L184 236 Q170 245 156 236 Z"
          fill={`url(#batter-grad-${waffle.id})`}
          stroke={batter.shade}
          strokeWidth="2"
        />

        {/* Crisp honeycomb waffle grid clipped to cone */}
        <g clipPath="url(#cone-clip)" opacity="0.55">
          {[-80, -52, -24, 4, 32, 60, 88].map((offset) => (
            <line
              key={`a-${offset}`}
              x1={100 + offset}
              y1={80}
              x2={210 + offset}
              y2={250}
              stroke={batter.shade}
              strokeWidth="2.5"
            />
          ))}
          {[-80, -52, -24, 4, 32, 60, 88].map((offset) => (
            <line
              key={`b-${offset}`}
              x1={240 + offset}
              y1={80}
              x2={130 + offset}
              y2={250}
              stroke={batter.shade}
              strokeWidth="2.5"
            />
          ))}
          {[-66, -38, -10, 18, 46, 74].map((offset) => (
            <line
              key={`h-${offset}`}
              x1={100 + offset}
              y1={80}
              x2={210 + offset}
              y2={250}
              stroke={batter.ridge}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Animated Molten Pour Stream from top */}
        <g key={`stream-${animKey}`} className="pour-stream">
          <path
            d="M161 0 C161 40 163 62 164 96 L176 96 C177 62 179 40 179 0 Z"
            fill={dip.swatchHex}
          />
          <path
            d="M167 4 L167 90"
            stroke={highlight}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>

        {/* Animated Dip Glaze Cascade */}
        <g key={`glaze-${animKey}`} className="pour-cascade" clipPath="url(#cone-clip)">
          <path
            d="M96 86 H244 V142 C232 142 226 184 214 184 C202 184 198 158 188 158 C178 158 176 206 164 206 C152 206 148 166 138 166 C128 166 122 192 112 192 C102 192 98 152 96 152 Z"
            fill={`url(#dip-grad-${dip.id})`}
          />
          {/* Glossy rim highlights */}
          <path
            d="M122 104 Q146 94 176 98"
            fill="none"
            stroke={highlight}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M164 140 L164 194"
            fill="none"
            stroke={highlight}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.38"
          />
          <path
            d="M214 134 L214 172"
            fill="none"
            stroke={highlight}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.32"
          />
          {/* Signature diagonal drizzle */}
          <path
            d="M114 128 Q170 112 226 126 M124 154 Q172 138 216 154"
            fill="none"
            stroke={drizzle}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>

        {/* Top Waffle Lip */}
        <ellipse
          cx="170"
          cy="94"
          rx="66"
          ry="13"
          fill={dip.swatchHex}
          stroke={highlight}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />

        {/* Dynamic Toppings Layer */}
        {toppingIds.has('oreo') && (
          <g>
            {OREO_CRUMBS.map((o, idx) => (
              <g key={idx} transform={`translate(${o.cx} ${o.cy}) rotate(${o.rot})`}>
                <rect
                  x={-o.r}
                  y={-o.r * 0.65}
                  width={o.r * 2}
                  height={o.r * 1.3}
                  rx="2"
                  fill="#191614"
                  stroke="#0A0807"
                  strokeWidth="0.6"
                />
                <line
                  x1={-o.r + 1}
                  y1={0}
                  x2={o.r - 1}
                  y2={0}
                  stroke="#EFEAE2"
                  strokeWidth="1.3"
                  opacity="0.9"
                />
              </g>
            ))}
          </g>
        )}

        {toppingIds.has('biscoff') && (
          <g>
            {BISCOFF_CRUMBS.map((b, idx) => (
              <rect
                key={idx}
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="1.5"
                fill="#C47C3C"
                stroke="#8F511F"
                strokeWidth="0.6"
                transform={`rotate(${b.rot} ${b.x + b.w / 2} ${b.y + b.h / 2})`}
              />
            ))}
          </g>
        )}

        {toppingIds.has('kitkat') && (
          <g>
            {KITKAT_BARS.map((k, idx) => (
              <g key={idx} transform={`translate(${k.x} ${k.y}) rotate(${k.rot})`}>
                <rect width="16" height="8" rx="1.5" fill="#63331F" stroke="#36180B" strokeWidth="0.7" />
                <line x1="2" y1="4" x2="14" y2="4" stroke="#B68557" strokeWidth="0.9" opacity="0.7" />
              </g>
            ))}
          </g>
        )}

        {toppingIds.has('sprinkles') && (
          <g>
            {SPRINKLES.map((s, idx) => (
              <rect
                key={idx}
                x={s.x}
                y={s.y}
                width="6.5"
                height="2.4"
                rx="1.2"
                fill={s.c}
                transform={`rotate(${s.r} ${s.x + 3.25} ${s.y + 1.2})`}
              />
            ))}
          </g>
        )}

        {toppingIds.has('choc-chips') && (
          <g>
            {CHOC_CHIPS.map((c, idx) => (
              <path
                key={idx}
                d={`M${c.x} ${c.y - 5} C${c.x + 4} ${c.y - 1} ${c.x + 5} ${c.y + 3} ${c.x} ${c.y + 3.5} C${c.x - 5} ${c.y + 3} ${c.x - 4} ${c.y - 1} ${c.x} ${c.y - 5} Z`}
                fill="#24120A"
                stroke="#5A3321"
                strokeWidth="0.7"
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
