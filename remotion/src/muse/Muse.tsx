// «Muse» — وكيل الذكاء الاصطناعي الجديد في إنستقرام — موشن جرافيك عمودي بتعليق صوتي
// نفس هوية فيديو توصيات المؤتمر (Recommendations46V2): سماء كحلية بنجوم، ذهبي وسماوي، خط Cairo، شعار الجمعية
// المعلومات مأخوذة من فيديو مرجعي، والختام: صار متوفر + علامته في إنستقرام + تطبيق تنزله
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily, numberFamily} from '../reel/font';
import {C, LOGO} from '../conference46/config';
import {ICONS} from '../conference46/icons';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// مدة كل مقطع صوتي بالثواني (public/muse/vo/vo00..vo07)
const VO_SEC = [3.32, 4.99, 4.75, 6.53, 4.52, 7.31, 5.56, 10.03];
const VO_DELAY = 12;
const PAD = 30;

type Scene = {label: string; title: string; hi: string[]; pillars: [string, string][]; Art: React.FC<{f: number}>};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const out = Easing.out(Easing.cubic);
const back = Easing.out(Easing.back(1.8));
const pr = (f: number, a: number, d = 16, e = ease) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: e});
const reveal = (f: number, delay: number, dur = 16, dist = 40) => {
  const k = pr(f, delay, dur);
  return {opacity: k, filter: `blur(${(1 - k) * 12}px)`, transform: `translateY(${(1 - k) * dist}px)`};
};

const Icon: React.FC<{name: string; size: number; color: string; p?: number}> = ({name, size, color, p = 1}) => (
  <svg
    viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round"
    style={{strokeDasharray: '1 1', strokeDashoffset: 1 - p, overflow: 'visible'}}
    dangerouslySetInnerHTML={{__html: ICONS[name]}}
  />
);

const Sfx: React.FC<{at: number; src: string; v: number; dur?: number}> = ({at, src, v, dur = FPS * 2}) => (
  <Sequence from={Math.max(0, at)} durationInFrames={dur}>
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={v} />
  </Sequence>
);
const Vo: React.FC<{n: number}> = ({n}) => <Audio src={staticFile(`muse/vo/vo${String(n).padStart(2, '0')}.mp3`)} />;

// ===================== رسومات SVG (إطار 800×640) =====================
const NAVY = '#123d7a';
const NAVY2 = '#0b2a62';
const Pop: React.FC<{f: number; start: number; x: number; y: number; children: React.ReactNode; dur?: number}> = ({f, start, x, y, children, dur = 16}) => {
  const s = pr(f, start, dur, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={Math.min(1, s * 2)}>
      {children}
    </g>
  );
};
const Glow: React.FC<{f: number; color?: string}> = ({f, color = C.cyan}) => {
  const k = 0.5 + 0.5 * Math.sin(f / 14);
  return (
    <>
      <circle cx={400} cy={320} r={250 + k * 10} fill={color} opacity={0.07 * pr(f, 0, 20)} />
      <circle cx={400} cy={320} r={290} fill="none" stroke={color} strokeWidth={2} strokeDasharray="4 14" opacity={0.35 * pr(f, 4, 20)} transform={`rotate(${f * 0.4} 400 320)`} />
    </>
  );
};
const Sparkle: React.FC<{x: number; y: number; f: number; start: number; s?: number; color?: string}> = ({x, y, f, start, s = 1, color = C.gold}) => {
  const k = pr(f, start, 12, back) * (0.75 + 0.25 * Math.sin((f - start) / 6));
  return <path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z" fill={color} transform={`translate(${x} ${y}) scale(${k * s}) rotate(${f * 2})`} />;
};

// علامة Muse (رمز مبسّط خاص بالفيديو): كرة متدرجة سماوي/ذهبي ونجمة ذكاء في وسطها
const MuseOrb: React.FC<{x: number; y: number; r: number; f: number}> = ({x, y, r, f}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <radialGradient id={`orb${r}`} cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="35%" stopColor={C.cyan} />
        <stop offset="100%" stopColor="#2a5fd0" />
      </radialGradient>
    </defs>
    <circle r={r * (1.25 + 0.06 * Math.sin(f / 8))} fill={C.cyan} opacity={0.18} />
    <circle r={r} fill={`url(#orb${r})`} />
    <path d="M0 -1 L0.22 -0.22 L1 0 L0.22 0.22 L0 1 L-0.22 0.22 L-1 0 L-0.22 -0.22Z" fill={C.gold} transform={`scale(${r * 0.55}) rotate(${Math.sin(f / 20) * 10})`} />
  </g>
);

// إطار جوال
const Phone: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={34} fill={NAVY2} stroke={C.cyan} strokeWidth={5} />
    <rect x={x + w / 2 - 36} y={y + 14} width={72} height={16} rx={8} fill="#041230" />
    <g>{children}</g>
  </g>
);

// 1) سهم المشاركة ← خيار جديد اسمه Muse
const A1: React.FC<{f: number}> = ({f}) => {
  const tap = pr(f, 26, 10);
  const sheet = pr(f, 40, 18, out);
  const icons = [0, 1, 2, 3];
  return (
    <g>
      <Glow f={f} />
      <g opacity={pr(f, 0, 14)}>
        <Phone x={260} y={40} w={280} h={560}>
          <rect x={280} y={80} width={240} height={260} rx={18} fill={NAVY} />
          <circle cx={400} cy={200} r={44} fill="none" stroke="rgba(127,230,242,.5)" strokeWidth={4} />
          <path d="M388 182 L420 200 L388 218Z" fill="rgba(127,230,242,.6)" />
          {/* أيقونات التفاعل */}
          <g transform="translate(300 370)" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 6 C0 -6 16 -8 18 4 C20 -8 36 -6 36 6 C36 18 18 28 18 28 C18 28 0 18 0 6Z" />
            <path d="M70 -2 h34 v24 h-20 l-10 9 v-9 h-4Z" />
            {/* سهم المشاركة */}
            <g transform={`translate(160 10) scale(${1 + Math.sin(tap * Math.PI) * 0.3})`} stroke={tap > 0 ? C.gold : '#fff'}>
              <path d="M-18 -10 L18 -14 L4 18 L0 2Z" />
            </g>
          </g>
          {/* موجة الضغط */}
          <circle cx={460} cy={380} r={10 + tap * 46} fill="none" stroke={C.gold} strokeWidth={4} opacity={(1 - tap) * (f > 26 ? 1 : 0)} />
          {/* قائمة المشاركة تطلع */}
          <g transform={`translate(0 ${(1 - sheet) * 260})`} opacity={sheet}>
            <rect x={268} y={440} width={264} height={150} rx={24} fill="#0e3577" stroke="rgba(127,230,242,.5)" strokeWidth={2} />
            <rect x={380} y={452} width={40} height={6} rx={3} fill="rgba(255,255,255,.4)" />
            {icons.map((k) => {
              const cx = 304 + k * 64;
              if (k === 1) return null;
              return <circle key={k} cx={cx} cy={510} r={22} fill="rgba(255,255,255,.18)" />;
            })}
          </g>
        </Phone>
      </g>
      {/* الخيار الجديد Muse ينط */}
      <Pop f={f} start={62} x={368} y={510} dur={18}>
        <MuseOrb x={368} y={510} r={26} f={f} />
        <text x={368} y={562} fill="#fff" fontSize={22} fontWeight={800} textAnchor="middle" fontFamily={numberFamily}>Muse</text>
      </Pop>
      <Pop f={f} start={78} x={600} y={470}>
        <path d="M545 505 Q590 470 600 450" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="8 8" />
        <rect x={560} y={400} width={170} height={56} rx={28} fill={C.gold} />
        <text x={645} y={437} fill="#3b1d02" fontSize={28} fontWeight={900} textAnchor="middle" fontFamily={fontFamily}>خيار جديد</text>
      </Pop>
      <Sparkle x={300} y={470} f={f} start={70} />
      <Sparkle x={440} y={455} f={f} start={76} s={0.7} />
    </g>
  );
};

// 2) Muse وكيل ذكاء اصطناعي من Meta
const A2: React.FC<{f: number}> = ({f}) => {
  const orb = pr(f, 4, 22, back);
  return (
    <g>
      <Glow f={f} color={C.gold} />
      {[0, 1, 2].map((k) => (
        <ellipse
          key={k} cx={400} cy={300} rx={170 + k * 50} ry={60 + k * 18} fill="none" stroke={k === 1 ? C.gold : C.cyan} strokeWidth={3}
          opacity={0.6 * pr(f, 10 + k * 6, 16)} transform={`rotate(${-20 + k * 30 + f * (0.3 + k * 0.1)} 400 300)`}
        />
      ))}
      <g transform={`translate(400 300) scale(${orb}) translate(-400 -300)`}>
        <MuseOrb x={400} y={300} r={110} f={f} />
      </g>
      {/* دوائر صغيرة تدور = عقل الذكاء الاصطناعي */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2 + f / 30;
        return <circle key={k} cx={400 + Math.cos(a) * 230} cy={300 + Math.sin(a) * 80} r={9} fill={k % 2 ? C.gold : C.cyan} opacity={pr(f, 20 + k * 3, 10)} />;
      })}
      <g opacity={pr(f, 30, 18)} transform={`translate(0 ${(1 - pr(f, 30, 18, out)) * 30})`}>
        <text x={400} y={560} fill="#fff" fontSize={96} fontWeight={900} textAnchor="middle" fontFamily={numberFamily} letterSpacing={4}>Muse</text>
      </g>
    </g>
  );
};

// 3) أوامر من أي جهاز ← ينفذها عنك
const A3: React.FC<{f: number}> = ({f}) => {
  const tasks = ['تعبئة النماذج', 'البحث والمقارنة', 'إنجاز المهمة'];
  return (
    <g>
      <Glow f={f} />
      {/* لابتوب */}
      <g opacity={pr(f, 0, 14)}>
        <rect x={110} y={150} width={400} height={260} rx={16} fill={NAVY2} stroke={C.cyan} strokeWidth={5} />
        <path d="M70 420 H550 L520 450 H100Z" fill={C.cyan} opacity={0.85} />
        {tasks.map((t, k) => {
          const st = 50 + k * 26;
          const tick = pr(f, st + 12, 10, back);
          return (
            <g key={k} opacity={pr(f, st, 10)} transform={`translate(${(1 - pr(f, st, 12, out)) * 40} 0)`}>
              <rect x={140} y={185 + k * 70} width={340} height={54} rx={14} fill={tick > 0.5 ? 'rgba(246,182,91,.18)' : 'rgba(255,255,255,.08)'} />
              <text x={432} y={221 + k * 70} fill="#fff" fontSize={26} fontWeight={800} textAnchor="start" fontFamily={fontFamily}>{t}</text>
              <circle cx={460} cy={212 + k * 70} r={14} fill={tick > 0 ? C.gold : 'none'} stroke={C.gold} strokeWidth={3} />
              <path d="M453 212 l5 5 l9 -10" stroke="#3b1d02" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={tick} />
            </g>
          );
        })}
      </g>
      {/* جوال + فقاعة أمر */}
      <g opacity={pr(f, 8, 14)} transform={`translate(${(1 - pr(f, 8, 18, out)) * 120} 0)`}>
        <Phone x={570} y={210} w={150} h={290}>
          <rect x={585} y={260} width={120} height={46} rx={18} fill={C.gold} opacity={pr(f, 24, 10)} />
          <rect x={597} y={276} width={70} height={7} rx={3} fill="#3b1d02" opacity={pr(f, 28, 10)} />
          <rect x={597} y={288} width={46} height={7} rx={3} fill="#3b1d02" opacity={pr(f, 30, 10)} />
          <MuseOrb x={645} y={430} r={30} f={f} />
        </Phone>
      </g>
      {/* خط الأمر من الجوال للابتوب */}
      <path d="M570 285 C540 240 530 200 515 190" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="10 10" strokeDashoffset={-f * 2} opacity={pr(f, 34, 12)} />
      <Sparkle x={140} y={120} f={f} start={130} />
      <Sparkle x={540} y={140} f={f} start={136} s={0.7} />
    </g>
  );
};

// 4) يرتب المحفوظات داخل إنستقرام
const A4: React.FC<{f: number}> = ({f}) => {
  const sort = pr(f, 50, 30);
  const colors = [C.gold, C.cyan, C.gold, C.cyan, C.gold, C.cyan];
  return (
    <g>
      <Glow f={f} color={C.gold} />
      {/* المجلدين */}
      {[0, 1].map((k) => (
        <g key={k} opacity={pr(f, 30 + k * 6, 14)}>
          <path d={`M${170 + k * 260} 420 h70 l18 20 h132 v150 h-220Z`} fill={k ? 'rgba(127,230,242,.22)' : 'rgba(246,182,91,.22)'} stroke={k ? C.cyan : C.gold} strokeWidth={4} />
        </g>
      ))}
      {/* بطاقات مبعثرة تنتقل للمجلدات */}
      {colors.map((c, k) => {
        const sx = 160 + random(`mx${k}`) * 440;
        const sy = 60 + random(`my${k}`) * 220;
        const folder = k % 2 === 0 ? 0 : 1;
        const slot = Math.floor(k / 2);
        const tx = 190 + folder * 260 + slot * 62;
        const ty = 470;
        const kk = interpolate(sort, [slot * 0.12, 0.6 + slot * 0.12], [0, 1], {...clamp, easing: ease});
        const x = sx + (tx - sx) * kk;
        const y = sy + (ty - sy) * kk;
        const rot = (random(`mr${k}`) - 0.5) * 40 * (1 - kk);
        return (
          <g key={k} opacity={pr(f, 4 + k * 4, 10)} transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 - kk * 0.4})`}>
            <rect x={-45} y={-55} width={90} height={110} rx={12} fill={NAVY} stroke={c} strokeWidth={4} />
            <path d="M-12 -18 L16 0 L-12 18Z" fill={c} />
          </g>
        );
      })}
      {/* أيقونة الحفظ */}
      <Pop f={f} start={20} x={400} y={150}>
        <path d="M370 100 h60 v100 l-30 -24 l-30 24Z" fill={C.gold} stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={1 - sort * 0.6} />
      </Pop>
      {sort >= 1 ? <Sparkle x={280} y={410} f={f} start={95} /> : null}
      {sort >= 1 ? <Sparkle x={540} y={410} f={f} start={100} s={0.8} color={C.cyan} /> : null}
    </g>
  );
};

// 5) يحلل حسابك: أنجح فيديو + أفكار مشابهة
const A5: React.FC<{f: number}> = ({f}) => {
  const bars = [0.35, 0.55, 0.42, 1, 0.6];
  return (
    <g>
      <Glow f={f} />
      <path d="M120 560 H680" stroke="rgba(255,255,255,.4)" strokeWidth={4} strokeLinecap="round" opacity={pr(f, 0, 12)} />
      {bars.map((h, k) => {
        const g = pr(f, 8 + k * 6, 22, out);
        const H = h * 380 * g;
        const best = k === 3;
        return (
          <g key={k}>
            <rect x={150 + k * 105} y={560 - H} width={70} height={H} rx={12} fill={best ? C.gold : 'rgba(127,230,242,.55)'} />
            {best ? (
              <g opacity={pr(f, 40, 10)}>
                <circle cx={150 + k * 105 + 35} cy={560 - H - 44} r={30} fill="#fff" />
                <path d={`M${150 + k * 105 + 27} ${560 - H - 58} l22 14 l-22 14Z`} fill={C.gold2} />
              </g>
            ) : null}
          </g>
        );
      })}
      {/* مكبّر يمسح الأعمدة */}
      <g opacity={pr(f, 30, 10) * (1 - pr(f, 70, 12))} transform={`translate(${interpolate(f, [30, 66], [160, 500], clamp)} 330)`}>
        <circle r={46} fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth={6} />
        <path d="M32 32 L66 66" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* أفكار مشابهة تطلع من أنجح فيديو */}
      {[0, 1, 2].map((k) => {
        const s = pr(f, 90 + k * 12, 16, back);
        const x = 160 + k * 120;
        return (
          <g key={k} transform={`translate(${x} 110) scale(${s})`} opacity={Math.min(1, s * 2)}>
            <circle r={40} fill="rgba(246,182,91,.2)" stroke={C.gold} strokeWidth={3} />
            <path d="M-12 8 a16 16 0 1 1 24 0 v10 h-24Z" fill={C.gold} />
            <rect x={-10} y={22} width={20} height={6} rx={3} fill={C.gold} />
          </g>
        );
      })}
      <path d="M520 160 C470 120 470 120 440 115" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="8 8" opacity={pr(f, 86, 10)} />
    </g>
  );
};

// 6) يعرف شنو يبون متابعينك ويقترح لك محتوى لهم
const A6: React.FC<{f: number}> = ({f}) => {
  const n = 8;
  return (
    <g>
      <Glow f={f} color={C.gold} />
      {/* حساب في النص */}
      <Pop f={f} start={0} x={400} y={300} dur={18}>
        <circle cx={400} cy={300} r={82} fill="none" stroke={C.gold} strokeWidth={6} />
        <circle cx={400} cy={300} r={70} fill={NAVY} />
        <circle cx={400} cy={280} r={24} fill="#fff" />
        <path d="M356 340 Q400 290 444 340" fill="#fff" />
      </Pop>
      {new Array(n).fill(0).map((_, k) => {
        const a = (k / n) * Math.PI * 2 - Math.PI / 2;
        const x = 400 + Math.cos(a) * 250;
        const y = 300 + Math.sin(a) * 210;
        const s = pr(f, 10 + k * 3, 12, back);
        // قلوب تطير من المتابعين للحساب
        const t = ((f - 30 - k * 7) % 50) / 50;
        const hx = x + (400 - x) * t;
        const hy = y + (300 - y) * t;
        return (
          <g key={k}>
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <circle r={34} fill="rgba(127,230,242,.25)" stroke={C.cyan} strokeWidth={3} />
              <circle cy={-8} r={11} fill="#fff" />
              <path d="M-18 20 Q0 0 18 20" fill="#fff" />
            </g>
            {f > 30 + k * 7 ? (
              <path d="M0 3 C0 -4 9 -5 10 2 C11 -5 20 -4 20 3 C20 10 10 16 10 16 C10 16 0 10 0 3Z" fill={k % 2 ? C.gold : '#ff6b8a'} transform={`translate(${hx - 10} ${hy - 8}) scale(${1.2 - t * 0.6})`} opacity={Math.sin(t * Math.PI)} />
            ) : null}
          </g>
        );
      })}
      {/* بطاقة اقتراح */}
      <Pop f={f} start={95} x={400} y={590} dur={18}>
        <rect x={210} y={555} width={380} height={70} rx={35} fill={C.gold} />
        <text x={400} y={601} fill="#3b1d02" fontSize={30} fontWeight={900} textAnchor="middle" fontFamily={fontFamily}>اقتراح: محتوى يناسبهم</text>
      </Pop>
    </g>
  );
};

const SCENES: Scene[] = [
  {label: 'سهم المشاركة', title: 'اضغط على سهم المشاركة… وبتلقى خيار جديد اسمه Muse', hi: ['Muse', 'جديد'],
    pillars: [['share-2', 'سهم المشاركة'], ['star', 'خيار جديد'], ['badge-check', 'اسمه Muse']], Art: A1},
  {label: 'شنو هو Muse؟', title: 'وكيل ذكاء اصطناعي أطلقته شركة Meta', hi: ['ذكاء', 'اصطناعي', 'Meta'],
    pillars: [['cpu', 'وكيل ذكاء اصطناعي'], ['building-2', 'من شركة Meta'], ['globe', 'داخل تطبيقاتها']], Art: A2},
  {label: 'ينفذ عنك', title: 'تعطيه أوامر من أي جهاز… وهو ينفذها بدون ما تتدخل', hi: ['أوامر', 'ينفذها'],
    pillars: [['monitor', 'من أي جهاز'], ['list-checks', 'تعطيه أوامر'], ['rocket', 'ينفذها عنك']], Art: A3},
  {label: 'داخل إنستقرام', title: 'يرتب لك المحفوظات اللي عندك', hi: ['المحفوظات'],
    pillars: [['folder-open', 'يرتب محفوظاتك'], ['search', 'تلقاها بسرعة'], ['layout-dashboard', 'داخل إنستقرام']], Art: A4},
  {label: 'يحلل حسابك', title: 'يشوف أنجح فيديوهاتك ويقترح عليك أفكار أكثر منها', hi: ['أنجح', 'أفكار'],
    pillars: [['chart-line', 'يحلل حسابك'], ['trophy', 'أنجح فيديوهاتك'], ['lightbulb', 'أفكار مشابهة']], Art: A5},
  {label: 'يفهم متابعينك', title: 'يعرف شنو يبون متابعينك بالضبط… ويقترح لك شنو تسوي لهم', hi: ['متابعينك', 'بالضبط'],
    pillars: [['users', 'يفهم متابعينك'], ['heart', 'شنو يبون بالضبط'], ['pen-tool', 'محتوى يناسبهم']], Art: A6},
];

// ===================== الخط الزمني =====================
const INTRO_VO_AT = 34;
const INTRO = INTRO_VO_AT + Math.ceil(VO_SEC[0] * FPS) + 26;
const sceneLen = (i: number) => VO_DELAY + Math.ceil(VO_SEC[i + 1] * FPS) + PAD;
const sceneStart = (i: number) => INTRO + SCENES.slice(0, i).reduce((a, _, k) => a + sceneLen(k), 0);
const outroStart = () => sceneStart(SCENES.length);
const OUTRO_VO_AT = 20;
const OUTRO = OUTRO_VO_AT + Math.ceil(VO_SEC[7] * FPS) + 100;
export const totalFrames = () => outroStart() + OUTRO;

// ===================== الخلفية =====================
const STARS = new Array(150).fill(0).map((_, i) => ({
  x: random(`x${i}`) * 1080, y: random(`y${i}`) * 1920, r: 0.8 + random(`r${i}`) * 1.8, o: 0.25 + random(`o${i}`) * 0.6, ph: random(`p${i}`) * 6.3,
}));
const Sky: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 70% at 50% 30%, #174c9a 0%, ${C.navy} 38%, #071c45 70%, ${C.deep} 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={(s.y - f * (0.03 + s.r * 0.03) + 1920) % 1920} r={s.r} fill="#fff" opacity={s.o * (0.6 + 0.4 * Math.sin(f / 14 + s.ph))} />
        ))}
      </svg>
      <div
        style={{
          position: 'absolute', left: -420, right: -420, top: 1770, height: 1200, borderRadius: '50%',
          background: 'radial-gradient(60% 40% at 50% 0%, #1d52a6 0%, #0a2350 60%, #05132d 100%)', borderTop: '2px solid rgba(200,240,255,.9)',
          boxShadow: `0 -8px 34px rgba(140,210,255,${0.5 + Math.sin(f / 25) * 0.12}), 0 -50px 140px rgba(60,140,255,.35)`,
        }}
      />
    </AbsoluteFill>
  );
};

// شعار الجمعية: كبير في الانترو، صغير فوق خلال الفيديو، ويرجع كبير بآخر الأوترو
const KTS_RATIO = 824 / 1232;
const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const o = outroStart();
  const end = o + OUTRO - 130;
  const pop = spring({frame: f - 4, fps, config: {damping: 12, mass: 0.9}});
  const toTop = pr(f, INTRO - 30, 26);
  const toEnd = pr(f, end, 26);
  const big = {cy: 560, h: 420};
  const top = {cy: 120, h: 160};
  const k = f < end ? toTop : 1 - toEnd;
  const cy = big.cy + (top.cy - big.cy) * k;
  const h = big.h + (top.h - big.h) * k;
  return (
    <>
      <div
        style={{
          position: 'absolute', left: 540 - 520, top: cy - 520, width: 1040, height: 1040, borderRadius: '50%',
          background: `repeating-conic-gradient(from ${f * 0.3}deg, rgba(246,182,91,.14) 0deg 5deg, transparent 5deg 15deg)`,
          WebkitMaskImage: 'radial-gradient(circle, black 16%, transparent 60%)', opacity: 1 - k,
        }}
      />
      <Img
        src={staticFile(LOGO)}
        style={{
          position: 'absolute', height: h, width: h * KTS_RATIO, left: 540 - (h * KTS_RATIO) / 2, top: cy - h / 2,
          transform: `scale(${f < INTRO ? pop : 1})`, filter: 'drop-shadow(0 12px 30px rgba(0,0,0,.45)) drop-shadow(0 0 24px rgba(246,182,91,.3))',
        }}
      />
    </>
  );
};

const Footer: React.FC = () => {
  const f = useCurrentFrame();
  const o = outroStart();
  const vis = pr(f, INTRO - 10, 20);
  const cur = SCENES.findIndex((_, i) => f < sceneStart(i) + sceneLen(i));
  const dots = 1 - pr(f, o, 12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', direction: 'rtl', fontFamily, opacity: vis}}>
      <div style={{display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, opacity: dots}}>
        {SCENES.map((_, i) => (
          <div key={i} style={{width: i === cur ? 40 : 11, height: 11, borderRadius: 6, background: i < cur ? 'rgba(127,230,242,.75)' : i === cur ? C.gold : 'rgba(255,255,255,.28)', boxShadow: i === cur ? `0 0 12px ${C.gold}` : undefined}} />
        ))}
      </div>
      <div style={{fontSize: 26, fontWeight: 700, color: '#e9f4ff'}}>جمعية المعلمين الكويتية</div>
    </div>
  );
};

// شريط فوق: «جديد إنستقرام • Muse»
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const o = outroStart();
  const vis = pr(f, INTRO - 6, 20) * (1 - pr(f, o, 14));
  return (
    <div style={{position: 'absolute', top: 222, left: 30, right: 30, textAlign: 'center', direction: 'rtl', fontFamily, opacity: vis}}>
      <div style={{fontSize: 32, fontWeight: 800, color: C.cyan}}>
        جديد إنستقرام: <span style={{color: C.gold, fontFamily: numberFamily, fontWeight: 900}}>Muse</span>
      </div>
    </div>
  );
};

// ===================== انتقالات =====================
const ENTERS: ((k: number) => React.CSSProperties)[] = [
  (k) => ({clipPath: `circle(${k * 120}% at 50% 45%)`}),
  (k) => ({transform: `scale(${2.4 - 1.4 * k})`, opacity: k, filter: `blur(${(1 - k) * 18}px)`}),
  (k) => ({transform: `translateX(${(1 - k) * 1080}px)`, filter: `blur(${(1 - k) * 14}px)`}),
  (k) => ({clipPath: `inset(0 ${(1 - k) * 50}% 0 ${(1 - k) * 50}%)`}),
  (k) => ({transform: `translateY(${(1 - k) * 900}px) scale(${0.7 + 0.3 * k})`}),
  (k) => ({transform: `perspective(1400px) rotateY(${(1 - k) * 90}deg)`, opacity: Math.min(1, k * 2)}),
];
const ENTER_DUR = 22;
const EXIT_DUR = 14;

const Wipe: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 24], [0, 1], clamp);
  if (i % 2 === 0) {
    const colors = [C.gold, C.cyan, '#ffffff'];
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {[0, 1, 2].map((b) => {
          const x = interpolate(k, [b * 0.08, 0.7 + b * 0.08], [-1600, 1600], clamp);
          return <div key={b} style={{position: 'absolute', top: -400, left: x, width: 220 - b * 50, height: 2800, background: colors[b], opacity: 0.9 - b * 0.2, transform: 'rotate(18deg)'}} />;
        })}
      </AbsoluteFill>
    );
  }
  const r = interpolate(k, [0, 1], [0, 1500]);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540 - r, top: 900 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${40 * (1 - k)}px solid ${C.gold}`, opacity: 1 - k}} />
      <div style={{position: 'absolute', left: 540 - r * 0.7, top: 900 - r * 0.7, width: r * 1.4, height: r * 1.4, borderRadius: '50%', border: `${24 * (1 - k)}px solid ${C.cyan}`, opacity: 1 - k}} />
    </AbsoluteFill>
  );
};

// عنوان كلمة كلمة، والكلمات المهمة بالذهبي
const Words: React.FC<{text: string; hi: string[]; f: number; start: number; size: number; step?: number}> = ({text, hi, f, start, size, step = 4}) => (
  <>
    {text.split(' ').map((w, k) => {
      const q = pr(f, start + k * step, 12, out);
      const gold = hi.some((h) => w.includes(h));
      return (
        <span key={k} style={{display: 'inline-block', opacity: q, transform: `translateY(${(1 - q) * 30}px) scale(${0.8 + 0.2 * q})`, filter: `blur(${(1 - q) * 8}px)`, color: gold ? C.gold : '#fff', fontFamily: w === 'Muse' ? numberFamily : undefined}}>
          {w}&nbsp;
        </span>
      );
    })}
  </>
);

// ===================== مشهد =====================
const SceneView: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = SCENES[i];
  const len = sceneLen(i);
  const enter = ENTERS[i](pr(f, 0, ENTER_DUR, out));
  const ex = pr(f, len - EXIT_DUR, EXIT_DUR);
  const exitStyle: React.CSSProperties = [
    {transform: `translateY(${-ex * 300}px)`, opacity: 1 - ex, filter: `blur(${ex * 14}px)`},
    {transform: `scale(${1 - ex * 0.35})`, opacity: 1 - ex, filter: `blur(${ex * 12}px)`},
    {transform: `translateX(${-ex * 700}px)`, opacity: 1 - ex},
  ][i % 3];
  const badge = spring({frame: f - 14, fps, config: {damping: 10, mass: 0.7}});
  const pillAt = Math.min(len - 60, VO_DELAY + Math.round(VO_SEC[i + 1] * FPS * 0.55));
  return (
    <AbsoluteFill style={{direction: 'rtl', fontFamily}}>
      <AbsoluteFill style={exitStyle}>
        <AbsoluteFill style={enter}>
          <svg viewBox="0 0 800 640" width={980} height={784} style={{position: 'absolute', left: 50, top: 300}}>
            <s.Art f={f} />
          </svg>
          {/* رقم + تسمية */}
          <div style={{position: 'absolute', top: 1090, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
            <div
              style={{
                width: 104, height: 104, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `radial-gradient(circle at 35% 30%, #ffd796, ${C.gold} 45%, ${C.gold2})`, boxShadow: `0 0 0 8px rgba(246,182,91,.2), 0 10px 30px rgba(232,138,44,.5)`,
                transform: `scale(${badge}) rotate(${(1 - badge) * -120}deg)`,
              }}
            >
              <span style={{fontFamily: numberFamily, fontSize: 56, fontWeight: 900, color: '#3b1d02', fontVariantNumeric: 'lining-nums'}}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div style={{fontSize: 42, fontWeight: 800, color: C.cyan, ...reveal(f, 20)}}>{s.label}</div>
          </div>
          {/* العنوان */}
          <div style={{position: 'absolute', top: 1235, left: 60, right: 60, textAlign: 'center', fontSize: 60, fontWeight: 900, lineHeight: 1.4, textShadow: '0 6px 30px rgba(0,0,0,.5)'}}>
            <Words text={s.title} hi={s.hi} f={f} start={VO_DELAY + 4} size={60} />
          </div>
          {/* المحاور */}
          <div style={{position: 'absolute', top: 1545, left: 50, right: 50, display: 'flex', gap: 14, justifyContent: 'center'}}>
            {s.pillars.map(([ic, t], k) => {
              const d = pillAt + k * 12;
              const q = pr(f, d, 14, Easing.out(Easing.back(1.6)));
              return (
                <div
                  key={k}
                  style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '18px 12px', borderRadius: 24,
                    background: 'linear-gradient(180deg, rgba(127,230,242,.18), rgba(127,230,242,.04))', border: '1.5px solid rgba(127,230,242,.4)',
                    opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * 80}px) scale(${0.6 + 0.4 * q})`,
                  }}
                >
                  <div style={{width: 70, height: 70, borderRadius: '50%', background: '#0b2a62', border: `2px solid ${C.cyan2}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Icon name={ic} size={38} color="#fff" p={pr(f, d + 6, 20)} />
                  </div>
                  <div style={{fontSize: 27, fontWeight: 800, color: '#fff', textAlign: 'center', lineHeight: 1.35}}>{t}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <Sequence from={VO_DELAY}>
        <Vo n={i + 1} />
      </Sequence>
      <Sfx at={0} src="whoosh" v={0.28} />
      <Sfx at={14} src="pop" v={0.28} dur={15} />
      {s.pillars.map((_, k) => (
        <Sfx key={k} at={pillAt + k * 12} src="pop" v={0.2} dur={15} />
      ))}
      {i === 0 ? <Sfx at={62} src="shimmer" v={0.3} /> : null}
      {i === 1 ? <Sfx at={4} src="impact" v={0.25} /> : null}
      {i === 2 ? [0, 1, 2].map((k) => <Sfx key={k} at={62 + k * 26} src="tick" v={0.45} dur={6} />) : null}
      {i === 4 ? <Sfx at={90} src="shimmer" v={0.25} /> : null}
      <Sfx at={len - EXIT_DUR} src="swoosh-up" v={0.26} dur={20} />
    </AbsoluteFill>
  );
};

// ===================== انترو =====================
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const exit = 1 - pr(f, INTRO - 34, 18);
  const ig = pr(f, 24, 20, back);
  return (
    <AbsoluteFill style={{direction: 'rtl', fontFamily, textAlign: 'center'}}>
      <div style={{position: 'absolute', top: 1000, left: 40, right: 40, opacity: exit}}>
        {/* أيقونة كاميرا بتدرج (رمز عام لإنستقرام) */}
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: 34}}>
          <div
            style={{
              width: 150, height: 150, borderRadius: 42, transform: `scale(${ig}) rotate(${(1 - ig) * -40}deg)`,
              background: 'linear-gradient(45deg, #f9b146 0%, #f15b4f 35%, #d6249f 65%, #6a4fd8 100%)', boxShadow: '0 16px 50px rgba(214,36,159,.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            }}
          >
            <div style={{width: 96, height: 96, borderRadius: 30, border: '9px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 40, height: 40, borderRadius: '50%', border: '9px solid #fff'}} />
            </div>
            <div style={{position: 'absolute', top: 36, right: 38, width: 12, height: 12, borderRadius: '50%', background: '#fff'}} />
          </div>
        </div>
        <div style={{fontSize: 76, fontWeight: 900, color: '#fff', lineHeight: 1.35, textShadow: '0 0 40px rgba(127,230,242,.35)'}}>
          <Words text="شنو سالفة الخيار الجديد في إنستقرام؟" hi={['الجديد', 'إنستقرام؟']} f={f} start={INTRO_VO_AT} size={76} step={5} />
        </div>
      </div>
      <AbsoluteFill style={{background: C.deep, opacity: 1 - pr(f, 0, 16)}} />
      <Sequence from={INTRO_VO_AT}>
        <Vo n={0} />
      </Sequence>
      <Sfx at={2} src="cinematic-boom" v={0.4} dur={FPS * 3} />
      <Sfx at={24} src="pop" v={0.35} dur={15} />
      <Sfx at={INTRO - 34} src="swoosh-up" v={0.35} dur={20} />
    </AbsoluteFill>
  );
};

// ===================== أوترو: صار متوفر + العلامة في إنستقرام + التطبيق =====================
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const end = OUTRO - 130;
  const away = pr(f, end, 20);
  const stamp = spring({frame: f - 12, fps, config: {damping: 9, mass: 0.8}});
  const markAt = OUTRO_VO_AT + 75; // «بتشوف علامته موجودة في إنستقرام»
  const appAt = OUTRO_VO_AT + 190; // «وتقدر تنزّل التطبيق»
  const dl = ((f - appAt - 20) % 40) / 40;
  return (
    <AbsoluteFill style={{direction: 'rtl', fontFamily, textAlign: 'center'}}>
      <AbsoluteFill style={{opacity: 1 - away, transform: `scale(${1 - away * 0.1})`, filter: `blur(${away * 10}px)`}}>
        {/* ختم «متوفر الآن» */}
        <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              padding: '22px 64px', borderRadius: 999, transform: `scale(${stamp}) rotate(${(1 - stamp) * 25 - 3}deg)`,
              background: `linear-gradient(180deg, #ffd796, ${C.gold} 50%, ${C.gold2})`, boxShadow: '0 0 0 10px rgba(246,182,91,.2), 0 20px 50px rgba(232,138,44,.55)',
              fontSize: 84, fontWeight: 900, color: '#3b1d02',
            }}
          >
            صار متوفّر الحين!
          </div>
        </div>
        <div style={{position: 'absolute', top: 470, left: 0, right: 0, fontSize: 120, fontWeight: 900, color: '#fff', fontFamily: numberFamily, ...reveal(f, 24, 18)}}>Muse</div>

        {/* كرتين: العلامة في إنستقرام + التطبيق */}
        <div style={{position: 'absolute', top: 760, left: 60, right: 60, display: 'flex', gap: 30}}>
          {[
            {at: markAt, t: 'بتشوف علامته في إنستقرام', s: 'بقائمة المشاركة'},
            {at: appAt, t: 'نزّل التطبيق وجرّبه', s: 'متوفر للتحميل'},
          ].map((c, k) => {
            const q = pr(f, c.at, 18, Easing.out(Easing.back(1.5)));
            return (
              <div
                key={k}
                style={{
                  flex: 1, borderRadius: 40, padding: '40px 20px 34px', background: 'linear-gradient(180deg, rgba(127,230,242,.2), rgba(127,230,242,.04))',
                  border: `2px solid ${k ? C.gold : C.cyan}`, opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * 120}px) scale(${0.7 + 0.3 * q})`,
                }}
              >
                <svg viewBox="0 0 300 300" width={300} height={300}>
                  {k === 0 ? (
                    <g>
                      {/* صف المشاركة مع علامة Muse تنبض */}
                      <rect x={20} y={90} width={260} height={120} rx={30} fill="#0e3577" stroke="rgba(127,230,242,.5)" strokeWidth={3} />
                      {[60, 196, 250].map((x) => <circle key={x} cx={x} cy={150} r={22} fill="rgba(255,255,255,.18)" />)}
                      <circle cx={128} cy={150} r={40 + 14 * ((f % 30) / 30)} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - (f % 30) / 30} />
                      <MuseOrb x={128} y={150} r={32} f={f} />
                      <text x={128} y={240} fill="#fff" fontSize={26} fontWeight={800} textAnchor="middle" fontFamily={numberFamily}>Muse</text>
                    </g>
                  ) : (
                    <g>
                      {/* أيقونة تطبيق + سهم تحميل */}
                      <rect x={70} y={50} width={160} height={160} rx={44} fill={NAVY} stroke={C.gold} strokeWidth={5} />
                      <MuseOrb x={150} y={130} r={50} f={f} />
                      <g transform={`translate(150 ${245 + Math.sin(dl * Math.PI) * 10})`}>
                        <circle r={34} fill={C.gold} />
                        <path d="M0 -16 V12 M-12 2 L0 14 L12 2" stroke="#3b1d02" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    </g>
                  )}
                </svg>
                <div style={{fontSize: 40, fontWeight: 900, color: '#fff', lineHeight: 1.3, marginTop: 6}}>{c.t}</div>
                <div style={{fontSize: 28, fontWeight: 700, color: k ? C.gold : C.cyan, marginTop: 6}}>{c.s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {/* الختام: شعار الجمعية */}
      <div style={{position: 'absolute', top: 900, left: 40, right: 40}}>
        <div style={{fontSize: 72, fontWeight: 900, color: '#fff', ...reveal(f, end + 20, 20)}}>جمعية المعلمين الكويتية</div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.gold, marginTop: 10, ...reveal(f, end + 34)}}>تابعونا لكل جديد في التقنية</div>
      </div>
      <AbsoluteFill style={{background: C.deep, opacity: pr(f, OUTRO - 30, 30)}} />
      <Sequence from={OUTRO_VO_AT}>
        <Vo n={7} />
      </Sequence>
      <Sfx at={10} src="impact" v={0.35} />
      <Sfx at={24} src="shimmer" v={0.3} />
      <Sfx at={markAt} src="pop" v={0.3} dur={15} />
      <Sfx at={appAt} src="pop" v={0.3} dur={15} />
      <Sfx at={end} src="swoosh-up" v={0.3} dur={20} />
      <Sfx at={end + 18} src="shimmer" v={0.3} />
    </AbsoluteFill>
  );
};

// الموسيقى تنخفض تحت التعليق
const WINDOWS: [number, number][] = [
  [INTRO_VO_AT, INTRO_VO_AT + VO_SEC[0] * FPS],
  ...SCENES.map((_, i) => [sceneStart(i) + VO_DELAY, sceneStart(i) + VO_DELAY + VO_SEC[i + 1] * FPS] as [number, number]),
  [outroStart() + OUTRO_VO_AT, outroStart() + OUTRO_VO_AT + VO_SEC[7] * FPS],
];
const musicVolume = (f: number) => {
  const total = totalFrames();
  let duck = 0;
  for (const [a, b] of WINDOWS) duck = Math.max(duck, interpolate(f, [a - 8, a, b, b + 12], [0, 1, 1, 0], clamp));
  const base = 0.5 - 0.3 * duck;
  return base * interpolate(f, [0, 10], [0, 1], clamp) * interpolate(f, [total - 40, total], [1, 0], clamp);
};

export const Muse: React.FC = () => (
  <AbsoluteFill style={{background: C.deep}}>
    <Sky />
    <Sequence durationInFrames={INTRO}>
      <Intro />
    </Sequence>
    {SCENES.map((_, i) => (
      <Sequence key={i} from={sceneStart(i)} durationInFrames={sceneLen(i)}>
        <SceneView i={i} />
      </Sequence>
    ))}
    <Sequence from={outroStart()} durationInFrames={OUTRO}>
      <Outro />
    </Sequence>
    {SCENES.map((_, i) => (
      <Sequence key={i} from={sceneStart(i) - 10} durationInFrames={26}>
        <Wipe i={i} />
      </Sequence>
    ))}
    <Header />
    <Footer />
    <Logo />
    <Audio src={staticFile('c46/soft.mp3')} volume={musicVolume} />
  </AbsoluteFill>
);
