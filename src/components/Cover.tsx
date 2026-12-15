import type { ReactNode } from 'react'
import type { Concept } from '../content'

/** Original cover art for each studio product: one shared frame, one motif each. */
export default function Cover({ kind, title }: { kind: Concept['key']; title: string }) {
  const id = `g-${kind}`
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={`${title} cover art`} className="block h-auto w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#141f45" />
          <stop offset="1" stopColor="#0a1024" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#ffffff" strokeOpacity=".05" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} />
      <rect width="320" height="200" fill={`url(#${id}-grid)`} />
      {motif[kind]}
    </svg>
  )
}

const C = '#2ee6f2'
const V = '#9b74ff'

const motif: Record<Concept["key"], ReactNode> = {
  play: (
    <g>
      <rect x="70" y="50" width="180" height="100" rx="20" fill={C} />
      <path d="M168 66 138 104h20l-6 30 30-40h-20z" fill="#0a1024" />
      <g fill="#fff" fillOpacity=".25">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={106 + i * 24} y="162" width="16" height="6" rx="3" />
        ))}
      </g>
    </g>
  ),
  mystery: (
    <g fill="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={60 + i * 34} cy={150 - i * 16 + (i % 2) * 14} rx="6" ry="9" fill={V} fillOpacity={0.25 + i * 0.12} />
      ))}
      <circle cx="210" cy="86" r="38" stroke={C} strokeWidth="8" />
      <circle cx="210" cy="86" r="26" fill={C} fillOpacity=".12" />
      <path d="M238 114l34 34" stroke={C} strokeWidth="12" strokeLinecap="round" />
    </g>
  ),
  creator: (
    <g>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const on = (r + c) % 3 === 0
          return (
            <rect
              key={`${r}-${c}`}
              x={74 + c * 46}
              y={38 + r * 44}
              width="36"
              height="34"
              rx="9"
              fill={on ? C : '#ffffff'}
              fillOpacity={on ? 0.9 : 0.08}
            />
          )
        }),
      )}
      <path d="M196 120l26 26-10 4 6 12-6 3-6-12-9 7z" fill={V} />
    </g>
  ),
  vibe: (
    <g fill="none" strokeLinecap="round">
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M30 ${70 + i * 22} C 90 ${40 + i * 22}, 130 ${110 + i * 22}, 190 ${70 + i * 22} S 270 ${40 + i * 22}, 300 ${80 + i * 22}`}
          stroke={i % 2 ? V : C}
          strokeOpacity={0.35 + i * 0.18}
          strokeWidth="6"
        />
      ))}
    </g>
  ),
  surprise: (
    <g>
      <rect x="120" y="86" width="80" height="64" rx="8" fill={V} />
      <rect x="112" y="72" width="96" height="20" rx="6" fill={V} fillOpacity=".8" />
      <rect x="154" y="72" width="12" height="78" fill={C} />
      {[
        [70, 50, C],
        [250, 60, V],
        [90, 120, V],
        [236, 130, C],
        [160, 36, C],
        [210, 40, '#fff'],
        [110, 40, '#fff'],
      ].map(([x, y, f], i) => (
        <rect key={i} x={x as number} y={y as number} width="10" height="5" rx="2" fill={f as string} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
    </g>
  ),
  launch: (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${60 + i * 26} ${36 + i * 22})`} opacity={0.4 + i * 0.3}>
          <rect width="150" height="100" rx="10" fill="#111a36" stroke={i === 2 ? C : '#ffffff'} strokeOpacity={i === 2 ? 1 : 0.2} />
          <circle cx="12" cy="11" r="3" fill={V} />
          <circle cx="22" cy="11" r="3" fill="#ffffff" fillOpacity=".3" />
          <rect x="12" y="28" width="70" height="10" rx="3" fill={i === 2 ? C : '#ffffff'} fillOpacity={i === 2 ? 1 : 0.2} />
          <rect x="12" y="46" width="110" height="6" rx="3" fill="#ffffff" fillOpacity=".15" />
          <rect x="12" y="58" width="90" height="6" rx="3" fill="#ffffff" fillOpacity=".15" />
          <rect x="12" y="76" width="40" height="12" rx="6" fill={V} fillOpacity=".9" />
        </g>
      ))}
    </g>
  ),
}
