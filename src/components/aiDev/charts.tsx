import type { ReactNode } from 'react'

/*
  Static SVG instruments for the AI Development page. Server-rendered, no
  hooks, no libraries. Every series is generated from a fixed seed, so the
  output is identical on every render. All values are synthetic and drawn as
  illustrations; nothing here is real data.
*/
export const C = {
  accent: 'hsl(28 100% 55%)',
  accentSoft: 'hsl(28 100% 55% / 0.22)',
  accentFaint: 'hsl(28 100% 55% / 0.12)',
  bone: 'hsl(36 20% 80%)',
  cool: 'hsl(206 30% 66%)',
  line: 'hsl(24 9% 16%)',
  muted: 'hsl(28 7% 58%)',
  faint: 'hsl(26 6% 40%)',
  ok: 'hsl(150 40% 55%)',
  ink: 'hsl(32 24% 93%)',
}

export function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const mono = 'font-mono'

export function FanChart({
  w,
  h,
  seed = 11,
  n = 26,
  horizon = 8,
  padL = 34,
  padB = 24,
  axis = false,
}: {
  w: number
  h: number
  seed?: number
  n?: number
  horizon?: number
  padL?: number
  padB?: number
  axis?: boolean
}) {
  const r = rng(seed)
  const pad = { l: padL, r: 14, t: 16, b: padB }
  const act: number[] = []
  for (let i = 0; i < n; i++) act.push(100 + 18 * Math.sin(i / 2.1) + i * 1.4 + (r() - 0.5) * 14 + (i % 9 === 6 ? 22 : 0))
  const last = act[n - 1]
  const fc: number[] = []
  for (let i = 1; i <= horizon; i++) fc.push(last + 6 * Math.sin((n + i) / 2.1) + i * 1.4 + (i === 4 ? 24 : 0))
  const all = [...act, ...fc]
  const mn = Math.min(...all) - 30
  const mx = Math.max(...all) + 30
  const X = (i: number) => pad.l + (i / (n + horizon - 1)) * (w - pad.l - pad.r)
  const Y = (v: number) => pad.t + (1 - (v - mn) / (mx - mn)) * (h - pad.t - pad.b)
  const band = (k: number, grow: number) => {
    const up = fc.map((v, i) => `L${X(n + i)},${Y(v + k + i * grow)}`)
    const dn = fc.map((v, i) => `L${X(n + i)},${Y(v - k - i * grow)}`).reverse()
    return `M${X(n - 1)},${Y(last)} ${up.join(' ')} ${dn.join(' ')}Z`
  }
  const actual = act.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' ')
  const fore = `M${X(n - 1)},${Y(last)} ` + fc.map((v, i) => `L${X(n + i)},${Y(v)}`).join(' ')
  const ticks: ReactNode[] = []
  if (axis) for (let i = 0; i < n + horizon; i += 4) ticks.push(<text key={i} x={X(i)} y={h - 6} fill={C.muted} fontSize={9} textAnchor="middle" className={mono}>{`W${i + 1}`}</text>)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" aria-hidden="true" focusable="false" style={{ display: 'block', aspectRatio: `${w} / ${h}` }}>
      {[0, 1, 2, 3].map((g) => {
        const y = pad.t + (g * (h - pad.t - pad.b)) / 3
        return <line key={g} x1={pad.l} x2={w - pad.r} y1={y} y2={y} stroke={C.line} strokeDasharray="2 4" />
      })}
      <path d={band(6, 5)} fill={C.accentSoft} />
      <path d={band(3, 2.4)} fill={C.accentSoft} />
      <path d={actual} fill="none" stroke={C.bone} strokeWidth={1.6} />
      <path d={fore} fill="none" stroke={C.accent} strokeWidth={2.2} />
      <line x1={X(n - 1)} x2={X(n - 1)} y1={pad.t} y2={h - pad.b} stroke={C.faint} strokeDasharray="3 3" />
      <text x={X(n - 1) + 6} y={pad.t + 10} fill={C.muted} fontSize={9} className={mono}>NOW</text>
      <circle cx={X(n + 3)} cy={Y(fc[3])} r={4.5} fill="none" stroke={C.cool} strokeWidth={1.5} />
      {ticks}
    </svg>
  )
}

export function VisionFrame({ w, h, seed = 5, cols = 5, rows = 2, label = 'CAM 03 · SYNTHETIC FRAME' }: { w: number; h: number; seed?: number; cols?: number; rows?: number; label?: string }) {
  const r = rng(seed)
  const sw = (w - 40) / cols
  const sh = (h - 40) / rows
  const hues = [28, 206, 36, 150, 8]
  const els: ReactNode[] = []
  for (let ro = 0; ro < rows; ro++) {
    els.push(<rect key={`s${ro}`} x={14} y={20 + (ro + 1) * sh - 4} width={w - 28} height={5} fill="#2a2520" />)
    for (let c = 0; c < cols; c++) {
      const x = 20 + c * sw + 6
      const bw = sw - 14
      const bh = sh * (0.55 + r() * 0.3)
      const y = 20 + (ro + 1) * sh - 6 - bh
      const hue = hues[Math.floor(r() * 5)]
      const lightness = 22 + r() * 10
      const conf = 0.42 + r() * 0.57
      const draw = r() > 0.15
      const low = conf < 0.5
      const col = low ? C.accent : C.ok
      els.push(
        <g key={`${ro}-${c}`}>
          <rect x={x} y={y} width={bw} height={bh} rx={4} fill={`hsl(${hue} 18% ${lightness}%)`} />
          <rect x={x + bw * 0.2} y={y + bh * 0.25} width={bw * 0.6} height={bh * 0.22} rx={2} fill={`hsl(${hue} 20% 40% / .6)`} />
          {draw && (
            <>
              <rect x={x - 3} y={y - 3} width={bw + 6} height={bh + 6} rx={3} fill="none" stroke={col} strokeWidth={low ? 1.6 : 1.2} strokeDasharray={low ? '4 3' : undefined} />
              <rect x={x - 3} y={y - 15} width={38} height={12} fill={col} />
              <text x={x} y={y - 6} fill="#120f0c" fontSize={8} className={mono}>{`${low ? '? ' : ''}${conf.toFixed(2)}`}</text>
            </>
          )}
        </g>,
      )
    }
  }
  const corner = (x: number, y: number, dx: number, dy: number) => <path key={`${x}${y}`} d={`M${x},${y + dy * 12} L${x},${y} L${x + dx * 12},${y}`} stroke={C.accent} fill="none" strokeWidth={1.4} />
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" aria-hidden="true" focusable="false" style={{ display: 'block', aspectRatio: `${w} / ${h}`, background: 'linear-gradient(#1d1a17,#0e0d0c)' }}>
      {els}
      <line x1={0} x2={w} y1={h * 0.45} y2={h * 0.45} stroke={C.accent} opacity={0.35} />
      <rect x={8} y={h - 20} width={120} height={14} fill="rgba(0,0,0,.65)" />
      <text x={14} y={h - 10} fill={C.muted} fontSize={8.5} className={mono}>{label}</text>
      {corner(6, 6, 1, 1)}
      {corner(w - 6, 6, -1, 1)}
      {corner(6, h - 26, 1, -1)}
      {corner(w - 6, h - 26, -1, -1)}
    </svg>
  )
}
