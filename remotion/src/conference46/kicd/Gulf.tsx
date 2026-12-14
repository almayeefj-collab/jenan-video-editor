// رسمة «منصة تدريبية خليجية مشتركة»: أعلام دول الخليج الست حول المنصة، وخطوط تبادل تترسم بينها
import React from 'react';
import {Easing, interpolate, staticFile} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const p = (f: number, s: number, d = 18, e = Easing.bezier(0.65, 0, 0.35, 1)) => interpolate(f, [s, s + d], [0, 1], {...clamp, easing: e});
const back = Easing.out(Easing.back(1.8));
const GOLD = '#E9B35F';
const R = 44;

// كل علم داخل دائرة نصف قطرها R حول (0,0)
const serr = (x: number, n: number, depth: number, color: string) => {
  let d = `M${-R} ${-R} L${x} ${-R}`;
  const h = (2 * R) / n;
  for (let i = 0; i < n; i++) d += ` L${x + depth} ${-R + h * (i + 0.5)} L${x} ${-R + h * (i + 1)}`;
  return <path d={d + ` L${-R} ${R} Z`} fill={color} />;
};
const FLAGS: Record<string, React.ReactNode> = {
  kw: (<>
    <rect x={-R} y={-R} width={2 * R} height={(2 * R) / 3} fill="#007A3D" /><rect x={-R} y={-R / 3} width={2 * R} height={(2 * R) / 3} fill="#fff" />
    <rect x={-R} y={R / 3} width={2 * R} height={(2 * R) / 3} fill="#CE1126" /><path d={`M${-R} ${-R} L${-R + 30} ${-R / 3} L${-R + 30} ${R / 3} L${-R} ${R} Z`} fill="#000" />
  </>),
  sa: <image href={staticFile('kicd/flag-sa.png')} x={-R} y={-R} width={2 * R} height={2 * R} preserveAspectRatio="xMidYMid slice" />,
  ae: (<>
    <rect x={-R} y={-R} width={2 * R} height={(2 * R) / 3} fill="#00732F" /><rect x={-R} y={-R / 3} width={2 * R} height={(2 * R) / 3} fill="#fff" />
    <rect x={-R} y={R / 3} width={2 * R} height={(2 * R) / 3} fill="#000" /><rect x={-R} y={-R} width={28} height={2 * R} fill="#FF0000" />
  </>),
  qa: (<><rect x={-R} y={-R} width={2 * R} height={2 * R} fill="#8A1538" />{serr(-14, 9, 10, '#fff')}</>),
  bh: (<><rect x={-R} y={-R} width={2 * R} height={2 * R} fill="#CE1126" />{serr(-12, 5, 14, '#fff')}</>),
  om: (<>
    <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="#DB161B" /><rect x={-14} y={-R} width={R + 14} height={(2 * R) / 3} fill="#fff" />
    <rect x={-14} y={R / 3} width={R + 14} height={(2 * R) / 3} fill="#008000" />
  </>),
};
const ORDER: [string, string][] = [['kw', 'الكويت'], ['sa', 'السعودية'], ['ae', 'الإمارات'], ['qa', 'قطر'], ['bh', 'البحرين'], ['om', 'عُمان']];

export const GulfArt: React.FC<{f: number}> = ({f}) => {
  const cx = 400, cy = 318, rad = 205;
  const pts = ORDER.map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
    return {x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad};
  });
  return (
    <g>
      <defs>
        {ORDER.map(([k]) => (<clipPath key={k} id={`fl-${k}`}><circle r={R} /></clipPath>))}
      </defs>
      {/* حلقة تدور */}
      <circle cx={cx} cy={cy} r={rad} fill="none" stroke="#7FB5E6" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 12" transform={`rotate(${f * 0.4} ${cx} ${cy})`} opacity={p(f, 4, 20)} />
      {/* خطوط التبادل: من كل علم للمنصة، وبين الأعلام المتجاورة */}
      {pts.map((q, i) => {
        const k = p(f, 30 + i * 6, 20);
        const n = pts[(i + 1) % 6];
        const k2 = p(f, 40 + i * 6, 18);
        return (
          <g key={i}>
            <line x1={q.x} y1={q.y} x2={q.x + (n.x - q.x) * k2} y2={q.y + (n.y - q.y) * k2} stroke={GOLD} strokeWidth={3} strokeOpacity={0.85} strokeLinecap="round" />
            {/* نبضة تمشي بين المنصة والعلم */}
            {f > 60 ? (() => {
              const t = ((f - 60 + i * 9) % 50) / 50;
              const tt = i % 2 ? t : 1 - t;
              return <circle cx={q.x + (n.x - q.x) * tt} cy={q.y + (n.y - q.y) * tt} r={7} fill={GOLD} opacity={Math.sin(t * Math.PI)} />;
            })() : null}
          </g>
        );
      })}
      {/* الأعلام */}
      {pts.map((q, i) => {
        const k = p(f, 14 + i * 7, 16, back);
        const [key, name] = ORDER[i];
        return (
          <g key={key} transform={`translate(${q.x} ${q.y}) scale(${k})`}>
            <circle r={R + 6} fill="#fff" stroke={GOLD} strokeWidth={4} />
            <g clipPath={`url(#fl-${key})`}>{FLAGS[key]}</g>
            <text y={R + 34} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={24} fill="#fff" opacity={p(f, 40 + i * 6, 14)}>{name}</text>
          </g>
        );
      })}
    </g>
  );
};
