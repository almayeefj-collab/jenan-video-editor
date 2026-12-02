import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {fontFamily} from '../reel/font';

// «شلون أسوي مونتاج مع Claude» — بصوت جنان
// الكلام فوق ينكتب مع الصوت، وتحته شاشة توضّح كل جملة،
// وبجزء الأمثلة تطلع مقاطع حقيقية من فيديوهات جنان اللي سوتها مع Claude.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const C = {
  bg1: '#f8f4ee',
  bg2: '#efe6da',
  text: '#1c1c1e',
  mute: '#8a7f73',
  accent: '#c4513f',
  accentSoft: '#f6e1da',
  card: '#ffffff',
  line: '#e4dacd',
  dark: '#1f1d1b',
  green: '#3f9b6b',
};

const NAME = 'أ. جنان المعيبف';
const PHOTO = 'achieve/jenan_cut.png';
const FOOT = (n: string) => staticFile(`footage/achieve/${n}`);

type Beat = {
  from: number;
  to: number;
  label: string;
  text: string; // الكلمات بين [] تتلوّن
  visual: string;
  say?: [number, number]; // وقت الجملة بالتسجيل (ثواني)
};

// الوقفات اللي قصّرناها من التسجيل (قبل «أول شي»، بعد «Skill»، وقبل الختام)
const CUTS: [number, number][] = [[39.0, 39.4], [71.55, 71.8], [74.95, 75.4]];
// وقت بالتسجيل الأصلي → وقت بعد القص
const m = (t: number) => t - CUTS.reduce((acc, [a, b]) => acc + Math.max(0, Math.min(t, b) - a), 0);

// مقاطع الكلام بالتسجيل الأصلي (بين الوقفات) — عشان الكتابة تمشي مع الصوت
const SPEECH: [number, number][] = [[0.55, 2.25], [2.58, 4.73], [5.28, 6.63], [7.23, 7.78], [8.14, 10.47], [10.86, 12.29], [12.57, 16.66], [17.11, 17.81], [18.26, 19.44], [19.65, 20.55], [21.02, 22.41], [22.71, 24.72], [25.32, 27.21], [27.69, 30.21], [30.77, 32.18], [32.38, 33.38], [33.91, 34.52], [34.85, 36.1], [36.71, 37.86], [38.0, 38.77], [39.61, 40.22], [40.69, 43.28], [43.87, 44.58], [44.95, 46.01], [46.34, 46.97], [47.66, 49.79], [50.77, 51.38], [51.78, 53.17], [53.73, 54.86], [55.22, 56.72], [57.25, 58.68], [58.89, 59.51], [59.97, 61.0], [61.4, 62.69], [63.47, 66.76], [67.2, 68.51], [69.1, 69.74], [70.54, 71.11], [71.27, 71.47], [71.93, 73.13], [73.27, 74.53], [75.61, 77.95], [78.4, 79.71], [80.1, 81.66], [82.09, 82.57], [82.94, 84.19]];

// التوقيت مأخوذ من تسجيل جنان (الوقفات + تفريغ الكلام)، بالوقت الأصلي — يتحوّل تحت بـ m()
const RAW_BEATS: Beat[] = [
  {from: 0, to: 2.9, label: 'المونتاج مع Claude', text: 'كل الفيديوهات اللي بتشوفونها الحين…', visual: 'hook', say: [0.55, 2.95]},
  {from: 2.9, to: 7.05, label: 'المونتاج مع Claude', text: 'ما فتحت فيها ولا برنامج مونتاج. سويتها كلها مع [Claude]', visual: 'noapp', say: [2.9, 6.63]},
  {from: 7.05, to: 10.65, label: 'شلون يشتغل؟', text: 'Claude ما يقص ويلصق مثل البرامج العادية', visual: 'nocut', say: [7.23, 10.47]},
  {from: 10.65, to: 16.9, label: 'شلون يشتغل؟', text: 'هو يكتب الفيديو [بالكود]: يصمم المشاهد، ويحركها، ويركّب الكتابة على صوتي كلمة كلمة', visual: 'code', say: [10.86, 16.66]},
  {from: 16.9, to: 20.8, label: 'شلون يشتغل؟', text: 'وآخر شي يعطيني فيديو [جاهز] أنزله على طول', visual: 'file', say: [17.11, 20.55]},
  {from: 20.8, to: 25.05, label: 'أمثلة من شغلي', text: 'وعشان تشوفون بعيونكم، هذي أمثلة أنا [منتجتها] مع Claude', visual: 'grid', say: [21.02, 24.72]},
  {from: 25.05, to: 27.45, label: 'أمثلة من شغلي', text: 'فيديو ورشة [«معلم] [4.0»]', visual: 'ex:ws_present:p:ورشة «معلم 4.0»', say: [25.32, 27.21]},
  {from: 27.45, to: 30.5, label: 'أمثلة من شغلي', text: 'وتغطية [المؤتمر] التربوي السادس والأربعين', visual: 'ex:conf:l:تغطية المؤتمر التربوي ٤٦', say: [27.69, 30.21]},
  {from: 30.5, to: 33.65, label: 'أمثلة من شغلي', text: 'وأبرز توصيات المؤتمر [بموشن] [جرافيك]', visual: 'ex:recs:p:توصيات المؤتمر · موشن جرافيك', say: [30.77, 33.38]},
  {from: 33.65, to: 36.4, label: 'أمثلة من شغلي', text: 'وفيديو للطلبة قبل [الاختبارات]', visual: 'ex:exam:p:فيديو للطلبة قبل الاختبارات', say: [33.91, 36.1]},
  {from: 36.4, to: 39.3, label: 'الخطوات', text: 'والطريقة؟ [ثلاث] خطوات بس', visual: 'steps', say: [36.71, 38.77]},
  {from: 39.3, to: 43.6, label: 'الخطوة ١', text: 'أول شي، فعّلوا ميزة [إنشاء] [الملفات] من الإعدادات', visual: 'settings', say: [39.61, 43.28]},
  {from: 43.6, to: 50.3, label: 'الخطوة ٢', text: 'ثاني شي، عطوه موادكم: تسجيل [صوتكم]، والصور والمقاطع، وألوان [هويتكم]', visual: 'materials', say: [43.87, 49.79]},
  {from: 50.3, to: 59.75, label: 'الخطوة ٣', text: 'ثالث شي، قولوا له شنو تبون [بالضبط]: فيديو طولي للريلز، والكتابة تطلع مع الكلام، وستايل واحد من البداية للنهاية', visual: 'request', say: [50.77, 59.51]},
  {from: 59.75, to: 63.1, label: 'نصيحتي', text: 'ونصيحتي لكم: لا تقبلون [أول] [نسخة]', visual: 'versions', say: [59.97, 62.69]},
  {from: 63.1, to: 68.8, label: 'نصيحتي', text: 'اطلبوا منه صور من المشاهد قبل ما يطلّع الفيديو، وعدّلوا لين [يعجبكم]', visual: 'previews', say: [63.47, 68.51]},
  {from: 68.8, to: 75.2, label: 'نصيحتي', text: 'وإذا ضبط الستايل، احفظوه [كـ\u00A0Skill]، وكل فيديو بعدها يطلع بنفس [هويتكم]', visual: 'skill', say: [69.1, 74.53]},
  {from: 75.2, to: 79.9, label: 'الخلاصة', text: 'شغل كان ياخذ مني [يوم] [كامل]، صار يخلص [بساعة]', visual: 'time', say: [75.61, 79.71]},
  {from: 79.9, to: 84.6, label: 'الخلاصة', text: 'وإذا حابين أعلمكم الطريقة كاملة، [اكتبوا] [بالتعليقات]', visual: 'comment', say: [80.1, 84.19]},
  {from: 84.6, to: 87.6, label: '', text: '', visual: 'end'},
];
const BEATS: Beat[] = RAW_BEATS.map((b) => ({...b, from: m(b.from), to: m(b.to), say: b.say ? [b.say[0], b.say[1]] : undefined}));

const sec = (s: number) => Math.round(s * FPS);
export const totalFrames = () => sec(BEATS[BEATS.length - 1].to);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// وقت بالتسجيل → فريم داخل المشهد
const at = (b: Beat, t: number) => sec(m(t) - b.from);

/* ───────────── عناصر عامة ───────────── */

const parseWords = (s: string) =>
  s.split(' ').filter(Boolean).map((w) => {
    const m = w.match(/^\[(.*)\](.*)$/);
    return m ? {w: m[1] + m[2], hi: true} : {w, hi: false};
  });

const useSpring = (delay: number, damping = 13) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping}});
};

const Background: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, ${C.bg1} 0%, ${C.bg2} 100%)`}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.line} 1.6px, transparent 1.6px)`, backgroundSize: '34px 34px', opacity: 0.6}} />
  </AbsoluteFill>
);

const Header: React.FC<{label: string}> = ({label}) => {
  const f = useCurrentFrame();
  const p = f / totalFrames();
  return (
    <div style={{position: 'absolute', top: 90, left: 70, right: 70, direction: 'rtl'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontSize: 34, fontWeight: 800, color: C.accent}}>{label}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{fontSize: 28, fontWeight: 700, color: C.mute}}>{NAME}</div>
          <div style={{width: 52, height: 52, borderRadius: 26, background: `url(${staticFile(PHOTO)}) 50% 8% / 230% ${C.accentSoft}`, border: `2px solid ${C.accent}`}} />
        </div>
      </div>
      <div style={{marginTop: 18, height: 3, background: C.line, borderRadius: 2}}>
        <div style={{width: `${p * 100}%`, height: '100%', background: C.accent, borderRadius: 2}} />
      </div>
    </div>
  );
};

// الكلام الرئيسي: ينكتب كلمة كلمة مع الصوت
// وقت ظهور كل كلمة: نوزّع الكلمات على مقاطع الكلام الفعلية (نتخطى الوقفات)
const wordTimes = (b: Beat, words: {w: string}[]) => {
  if (!b.say) return words.map((_, i) => i * 4);
  const [s0, s1] = b.say;
  const chunks = SPEECH.map(([a, c]) => [Math.max(a, s0 - 0.05), Math.min(c, s1 + 0.05)] as [number, number]).filter(([a, c]) => c - a > 0.05);
  const total = chunks.reduce((acc, [a, c]) => acc + (c - a), 0);
  const weights = words.map((w) => w.w.length + 1);
  const sumW = weights.reduce((x, y) => x + y, 0);
  let cum = 0;
  return words.map((_, i) => {
    let pos = (cum / sumW) * total;
    cum += weights[i];
    for (const [a, c] of chunks) {
      if (pos <= c - a) return at(b, a + pos - 0.12); // تطلع قبل النطق بشوي
      pos -= c - a;
    }
    return at(b, s1);
  });
};

const SpokenText: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const words = parseWords(b.text);
  const times = wordTimes(b, words);
  const n = words.length;
  const size = n > 18 ? 54 : n > 11 ? 64 : n > 6 ? 78 : 92;
  return (
    <div style={{position: 'absolute', top: 230, left: 70, right: 70, height: 470, display: 'flex', alignItems: 'center', justifyContent: 'center', direction: 'rtl'}}>
      <div style={{textAlign: 'center', fontSize: size, fontWeight: 800, lineHeight: 1.5, color: C.text}}>
        {words.map((w, i) => {
          const o = interpolate(f, [times[i], times[i] + 4], [0, 1], clamp);
          return (
            <span key={i} style={{display: 'inline-block', margin: '0 8px', opacity: 0.12 + 0.88 * o, transform: `translateY(${(1 - o) * 14}px)`,
              color: w.hi ? C.accent : C.text, position: 'relative'}}>
              {w.hi ? <span style={{position: 'absolute', left: -4, right: -4, bottom: '14%', height: '22%', background: C.accentSoft, zIndex: -1, transform: `scaleX(${o})`, transformOrigin: 'right'}} /> : null}
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Spark: React.FC<{size?: number; color?: string}> = ({size = 34, color = C.accent}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {new Array(8).fill(0).map((_, i) => (
      <rect key={i} x={18} y={2} width={4} height={16} rx={2} fill={color} transform={`rotate(${i * 45} 20 20)`} />
    ))}
  </svg>
);

const Window: React.FC<{title?: string; w?: number; h?: number; children: React.ReactNode; delay?: number}> = ({title = 'Claude', w = 900, h, children, delay = 0}) => {
  const s = useSpring(delay, 15);
  return (
    <div style={{position: 'absolute', top: 760, left: (1080 - w) / 2, width: w, height: h, transform: `translateY(${(1 - s) * 100}px)`, opacity: s,
      background: C.card, borderRadius: 30, border: `2px solid ${C.line}`, boxShadow: '0 30px 80px rgba(60,40,20,0.16)', overflow: 'hidden'}}>
      <div style={{height: 64, display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: `2px solid ${C.line}`, gap: 10}}>
        {['#ec6a5e', '#f4bf4f', '#61c554'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, fontSize: 28, fontWeight: 800, color: C.text}}>
          <Spark size={26} />{title}
        </div>
        <div style={{width: 68}} />
      </div>
      <div style={{padding: 28, direction: 'rtl'}}>{children}</div>
    </div>
  );
};

const Bubble: React.FC<{me?: boolean; delay: number; children: React.ReactNode}> = ({me, delay, children}) => {
  const s = useSpring(delay, 12);
  return (
    <div style={{display: 'flex', justifyContent: me ? 'flex-start' : 'flex-end', marginBottom: 18}}>
      <div style={{transform: `scale(${s})`, transformOrigin: me ? 'right bottom' : 'left bottom', opacity: s, maxWidth: 720,
        background: me ? C.accentSoft : '#f4f1ec', borderRadius: me ? '26px 26px 6px 26px' : '26px 26px 26px 6px', padding: '16px 24px', fontSize: 32, fontWeight: 700, color: C.text}}>
        {!me ? <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 22, color: C.accent, fontWeight: 800, marginBottom: 4}}><Spark size={20} />Claude</div> : null}
        {children}
      </div>
    </div>
  );
};

const Still: React.FC<{name: string; w: number | string; h: number; r?: number}> = ({name, w, h, r = 16}) => (
  <Img src={FOOT(name + '.jpg')} style={{width: w, height: h, objectFit: 'cover', borderRadius: r, display: 'block'}} />
);
const Clip: React.FC<{name: string; w: number | string; h: number; r?: number; start?: number}> = ({name, w, h, r = 16, start = 0}) => (
  <OffthreadVideo src={FOOT(name + '.mp4')} muted startFrom={start} style={{width: w, height: h, objectFit: 'cover', borderRadius: r, display: 'block'}} />
);

const Check: React.FC<{size?: number}> = ({size = 40}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, background: C.green, color: '#fff', fontSize: size * 0.6, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
);

/* ───────────── المرئيات ───────────── */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const clips = ['ws_present', 'conf', 'recs', 'exam'];
  const i = Math.min(3, Math.floor(f / 20));
  const s = useSpring(0, 14);
  return (
    <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * s})`, opacity: s}}>
      <div style={{background: C.dark, borderRadius: 54, padding: 14, boxShadow: '0 30px 80px rgba(0,0,0,0.3)', transform: 'rotate(-3deg)'}}>
        <Sequence from={i * 20} durationInFrames={20} layout="none">
          <Clip name={clips[i]} w={420} h={746} r={42} />
        </Sequence>
      </div>
    </div>
  );
};

// برامج المونتاج المعروفة، وعلى كل واحد خط أحمر: ما استخدمتها
const APPS = [
  {name: 'CapCut', mark: 'CC', bg: '#111111', fg: '#ffffff'},
  {name: 'Premiere Pro', mark: 'Pr', bg: '#1f1450', fg: '#b9a8ff'},
  {name: 'Final Cut Pro', mark: 'FC', bg: '#2a2d34', fg: '#f2c35b'},
  {name: 'InShot', mark: 'IS', bg: '#ef4a5a', fg: '#ffffff'},
  {name: 'VN', mark: 'VN', bg: '#1b1b1b', fg: '#7ee0c3'},
  {name: 'iMovie', mark: 'iM', bg: '#6a4fd8', fg: '#ffffff'},
];

const NoApp: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const appsIn = at(b, 3.3); // «ما فتحت فيها»
  const strikeIn = at(b, 3.9); // «ولا برنامج مونتاج»
  const claude = at(b, 5.3); // «سويتها كلها مع Claude»
  if (f >= claude) {
    return (
      <Window delay={claude} h={560}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 440, gap: 26}}>
          <Spark size={150} />
          <div style={{fontSize: 44, fontWeight: 900, color: C.text}}>شنو تبين نسوي اليوم؟</div>
        </div>
      </Window>
    );
  }
  return (
    <div style={{position: 'absolute', top: 780, left: 90, right: 90, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 34, direction: 'ltr'}}>
      {APPS.map((a, i) => {
        const s = spring({frame: f - appsIn - i * 3, fps: FPS, config: {damping: 12}});
        const line = interpolate(f, [strikeIn + i * 4, strikeIn + i * 4 + 6], [0, 1], clamp);
        return (
          <div key={a.name} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transform: `scale(${s})`, opacity: s}}>
            <div style={{position: 'relative', width: 230, height: 230}}>
              <div style={{width: 230, height: 230, borderRadius: 54, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 96, fontWeight: 900, color: a.fg, boxShadow: '0 18px 40px rgba(0,0,0,0.22)', opacity: 1 - line * 0.45, fontFamily: 'sans-serif'}}>{a.mark}</div>
              {/* الخط الأحمر */}
              <div style={{position: 'absolute', left: -14, top: 106, width: line * 258, height: 18, background: '#e02424', borderRadius: 9,
                transform: 'rotate(-40deg)', transformOrigin: '129px 9px', boxShadow: '0 2px 6px rgba(0,0,0,0.25)'}} />
            </div>
            <div style={{fontSize: 32, fontWeight: 800, color: C.text, opacity: 1 - line * 0.4}}>{a.name}</div>
          </div>
        );
      })}
    </div>
  );
};

const NoCut: React.FC = () => {
  const f = useCurrentFrame();
  const s = useSpring(4);
  const cross = interpolate(f, [60, 75], [0, 1], clamp);
  const cut = interpolate(f, [10, 50], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 820, left: 90, right: 90, height: 520, opacity: s}}>
      <div style={{position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', gap: 14, justifyContent: 'center'}}>
        {['ws_talk', 'conf', 'recs', 'exam'].map((n, i) => (
          <div key={n} style={{transform: `translateX(${(i < 2 ? 1 : -1) * cut * -30}px) rotate(${(i - 1.5) * 3 * cut}deg)`}}>
            <Still name={n} w={200} h={200} />
          </div>
        ))}
      </div>
      <svg width={180} height={180} viewBox="0 0 100 100" style={{position: 'absolute', left: 360, top: -20, transform: `rotate(${Math.sin(f / 4) * 12}deg)`}}>
        <circle cx={30} cy={75} r={14} fill="none" stroke={C.text} strokeWidth={6} />
        <circle cx={70} cy={75} r={14} fill="none" stroke={C.text} strokeWidth={6} />
        <line x1={38} y1={63} x2={70} y2={10} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
        <line x1={62} y1={63} x2={30} y2={10} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', top: 120, left: 40, right: 40, height: 300}}>
        <div style={{position: 'absolute', top: '50%', left: 0, width: `${cross * 100}%`, height: 14, background: C.accent, borderRadius: 7, transform: 'rotate(-8deg)'}} />
      </div>
    </div>
  );
};

const CodeScene: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const lines = [
    "scene('hook').draw()",
    '  .move({ y: -40, fade: 0.4 })',
    "syncWords(words, 'voice.m4a')",
    "render('reel.mp4')",
  ];
  const full = lines.join('\n');
  const typed = Math.floor(interpolate(f, [28, 120], [0, full.length], clamp));
  const shown = full.slice(0, typed).split('\n');
  const scenesIn = at(b, 12.6);
  const wordsIn = at(b, 14.6);
  const words = ['يركّب', 'الكتابة', 'على', 'صوتي', 'كلمة', 'كلمة'];
  return (
    <Window h={900}>
      <Bubble me delay={4}>سوّ لي ريل من تسجيلي</Bubble>
      <Bubble delay={18}>تمام، بكتبه لج بالكود</Bubble>
      <div style={{direction: 'ltr', background: C.dark, borderRadius: 18, padding: '18px 24px', fontFamily: 'monospace', fontSize: 26, lineHeight: 1.6, color: '#e9e2d6', minHeight: 170}}>
        {shown.map((l, i) => (
          <div key={i} style={{whiteSpace: 'pre'}}>
            {l.replace(/'[^']*'?/g, (m) => m).split(/('[^']*'?)/).map((part, k) => (
              <span key={k} style={{color: part.startsWith("'") ? '#e8a87c' : /^\s*\./.test(part) ? '#9cc3e6' : '#e9e2d6'}}>{part}</span>
            ))}
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 12, marginTop: 22}}>
        {['ws_present', 'conf', 'recs', 'ws_honor'].map((n, i) => {
          const s = spring({frame: f - scenesIn - i * 5, fps: FPS, config: {damping: 12}});
          return <div key={n} style={{flex: 1, transform: `scale(${s}) translateY(${Math.sin((f + i * 10) / 9) * 6 * s}px)`}}><Still name={n} w="100%" h={130} r={14} /></div>;
        })}
      </div>
      <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 4, height: 60}}>
        {new Array(48).fill(0).map((_, i) => {
          const on = f > wordsIn;
          const h = 10 + Math.abs(Math.sin(i * 1.3 + f / 4)) * (on ? 44 : 12);
          return <div key={i} style={{flex: 1, height: h, background: C.accent, opacity: 0.5, borderRadius: 3}} />;
        })}
      </div>
      <div style={{display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap'}}>
        {words.map((w, i) => {
          const s = spring({frame: f - wordsIn - i * 5, fps: FPS, config: {damping: 11}});
          return <div key={i} style={{transform: `scale(${s})`, background: C.accent, color: '#fff', borderRadius: 12, padding: '4px 16px', fontSize: 28, fontWeight: 800}}>{w}</div>;
        })}
      </div>
    </Window>
  );
};

const FileScene: React.FC = () => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [10, 60], [0, 1], clamp);
  const done = prog >= 1;
  const pulse = done ? 1 + Math.sin(f / 4) * 0.04 : 1;
  return (
    <Window h={520}>
      <Bubble delay={4}>جاهز! هذا الفيديو</Bubble>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, background: '#f8f5f0', border: `2px solid ${C.line}`, borderRadius: 24, padding: 22}}>
        <div style={{width: 110, height: 150, borderRadius: 14, overflow: 'hidden', position: 'relative'}}>
          <Still name="ws_poster" w={110} h={150} r={14} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 50}}>▶</div>
        </div>
        <div style={{flex: 1}}>
          <div style={{fontSize: 40, fontWeight: 900, color: C.text, direction: 'ltr', textAlign: 'right'}}>reel.mp4</div>
          <div style={{fontSize: 26, color: C.mute, direction: 'ltr', textAlign: 'right'}}>1080 × 1920 · 01:00</div>
          <div style={{marginTop: 14, height: 12, background: C.line, borderRadius: 6}}>
            <div style={{width: `${prog * 100}%`, height: '100%', background: done ? C.green : C.accent, borderRadius: 6}} />
          </div>
        </div>
        <div style={{transform: `scale(${pulse})`, background: done ? C.accent : C.line, color: '#fff', borderRadius: 20, padding: '14px 26px', fontSize: 32, fontWeight: 900}}>تنزيل ↓</div>
      </div>
    </Window>
  );
};

const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['ws_present', 'conf', 'recs', 'exam'];
  return (
    <div style={{position: 'absolute', top: 760, left: 110, right: 110, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28}}>
      {items.map((n, i) => {
        const s = spring({frame: f - 6 - i * 8, fps: FPS, config: {damping: 12}});
        return (
          <div key={n} style={{transform: `scale(${s}) rotate(${(i % 2 ? 1 : -1) * 2}deg)`, position: 'relative', boxShadow: '0 20px 50px rgba(60,40,20,0.2)', borderRadius: 22}}>
            <Clip name={n} w="100%" h={440} r={22} />
            <div style={{position: 'absolute', bottom: 14, right: 14, background: 'rgba(255,255,255,0.95)', borderRadius: 14, padding: '4px 14px', display: 'flex', gap: 6, alignItems: 'center', fontSize: 22, fontWeight: 800, color: C.text}}>
              <Spark size={18} />مع Claude
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Example: React.FC<{clip: string; land: boolean; title: string}> = ({clip, land, title}) => {
  const s = useSpring(0, 14);
  const l = useSpring(8, 11);
  const w = land ? 940 : 460;
  const h = land ? 529 : 818;
  return (
    <div style={{position: 'absolute', top: land ? 860 : 740, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      <div style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: s, background: C.dark, borderRadius: land ? 30 : 56, padding: 12, boxShadow: '0 30px 80px rgba(0,0,0,0.3)', position: 'relative'}}>
        <Clip name={clip} w={w} h={h} r={land ? 20 : 46} />
        <div style={{position: 'absolute', top: 26, right: 26, background: C.accent, color: '#fff', borderRadius: 14, padding: '4px 16px', fontSize: 24, fontWeight: 800, display: 'flex', gap: 8, alignItems: 'center', direction: 'rtl'}}>
          <Spark size={20} color="#fff" />منتَج مع Claude
        </div>
      </div>
      <div style={{transform: `scale(${l})`, background: C.card, border: `2px solid ${C.line}`, borderRadius: 40, padding: '8px 32px', fontSize: 36, fontWeight: 800, color: C.text, direction: 'rtl'}}>{title}</div>
    </div>
  );
};

const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 50, direction: 'rtl'}}>
      {['١', '٢', '٣'].map((n, i) => {
        const s = spring({frame: f - 10 - i * 8, fps: FPS, config: {damping: 9}});
        return (
          <div key={n} style={{transform: `scale(${s})`, width: 220, height: 220, borderRadius: 110, background: i === 0 ? C.accent : C.card, border: `4px solid ${C.accent}`,
            color: i === 0 ? '#fff' : C.accent, fontSize: 120, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px rgba(60,40,20,0.15)'}}>{n}</div>
        );
      })}
    </div>
  );
};

const Settings: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const on = interpolate(f, [at(b, 41.3), at(b, 41.3) + 8], [0, 1], clamp);
  const row = (t: string, sub: string, active: boolean, k: number) => (
    <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '22px 10px', borderBottom: `2px solid ${C.line}`,
      background: active ? `rgba(196,81,63,${0.07 * on})` : 'transparent', borderRadius: 14, outline: active && on > 0.5 ? `3px solid ${C.accent}` : 'none'}}>
      <div style={{flex: 1}}>
        <div style={{fontSize: 34, fontWeight: 800, color: active ? C.text : C.mute}}>{t}</div>
        <div style={{fontSize: 24, color: C.mute}}>{sub}</div>
      </div>
      <div style={{width: 100, height: 56, borderRadius: 28, background: active ? (on > 0.5 ? C.accent : C.line) : C.line, position: 'relative'}}>
        <div style={{position: 'absolute', top: 6, right: active ? 6 + on * 44 : 6, width: 44, height: 44, borderRadius: 22, background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.2)'}} />
      </div>
    </div>
  );
  return (
    <Window title="الإعدادات" h={620}>
      {row('الذاكرة', 'يتذكر تفضيلاتج', false, 0)}
      {row('إنشاء الملفات', 'يسوي ملفات وفيديوهات وينزلها لج', true, 1)}
      {row('البحث في الإنترنت', 'يدور معلومات حديثة', false, 2)}
    </Window>
  );
};

const Materials: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const items = [
    {t: 'تسجيل صوتي.m4a', at: 46.35, icon: 'mic'},
    {t: 'صور ومقاطع', at: 47.7, icon: 'img'},
    {t: 'ألوان الهوية', at: 48.9, icon: 'color'},
  ];
  return (
    <Window h={700}>
      <div style={{fontSize: 30, fontWeight: 800, color: C.mute, marginBottom: 20}}>المرفقات</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        {items.map((it, i) => {
          const s = spring({frame: f - at(b, it.at), fps: FPS, config: {damping: 12}});
          return (
            <div key={i} style={{transform: `translateX(${(1 - s) * -200}px)`, opacity: s, display: 'flex', alignItems: 'center', gap: 22, background: '#f8f5f0', border: `2px solid ${C.line}`, borderRadius: 22, padding: 18}}>
              <div style={{width: 110, height: 90, borderRadius: 16, background: C.accentSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', gap: 4}}>
                {it.icon === 'mic' && new Array(9).fill(0).map((_, k) => <div key={k} style={{width: 6, height: 14 + Math.abs(Math.sin(k + f / 5)) * 44, background: C.accent, borderRadius: 3}} />)}
                {it.icon === 'img' && <Still name="ws_honor" w={110} h={90} r={0} />}
                {it.icon === 'color' && [C.accent, '#e3a93c', C.dark, '#f6e1da'].map((c) => <div key={c} style={{width: 22, height: 22, borderRadius: 11, background: c, border: '2px solid #fff'}} />)}
              </div>
              <div style={{flex: 1, fontSize: 36, fontWeight: 800, color: C.text}}>{it.t}</div>
              <Check />
            </div>
          );
        })}
      </div>
    </Window>
  );
};

const Request: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const items = [
    {t: 'فيديو طولي للريلز', at: 53.73},
    {t: 'الكتابة تطلع مع الكلام', at: 55.22},
    {t: 'ستايل واحد من البداية للنهاية', at: 57.25},
  ];
  return (
    <Window h={640}>
      <Bubble me delay={6}>
        <div style={{fontSize: 34, fontWeight: 800, marginBottom: 10}}>أبي بالضبط:</div>
        {items.map((it, i) => {
          const s = spring({frame: f - at(b, it.at), fps: FPS, config: {damping: 12}});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, margin: '14px 0', opacity: s, transform: `translateY(${(1 - s) * 20}px)`}}>
              <Check size={42} /><span style={{fontSize: 36}}>{it.t}</span>
            </div>
          );
        })}
      </Bubble>
    </Window>
  );
};

const Versions: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const x = useSpring(at(b, 61.9), 9);
  return (
    <div style={{position: 'absolute', top: 820, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      {[2, 1, 0].map((k) => {
        const s = spring({frame: f - 4 - (2 - k) * 6, fps: FPS, config: {damping: 13}});
        return (
          <div key={k} style={{position: k === 0 ? 'relative' : 'absolute', transform: `translate(${k * -40}px, ${k * -30}px) rotate(${k * -4}deg) scale(${s})`, opacity: k === 0 ? 1 : 0.6}}>
            <div style={{background: C.card, borderRadius: 30, padding: 16, border: `2px solid ${C.line}`, boxShadow: '0 20px 60px rgba(60,40,20,0.18)'}}>
              <Still name={['exam', 'recs', 'conf2'][k]} w={420} h={560} r={20} />
              <div style={{textAlign: 'center', fontSize: 34, fontWeight: 800, color: C.text, marginTop: 10, direction: 'rtl'}}>النسخة {['١', '٢', '٣'][k]}</div>
            </div>
            {k === 0 ? (
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{transform: `scale(${x}) rotate(-10deg)`, border: `8px solid ${C.accent}`, color: C.accent, background: 'rgba(255,255,255,0.92)', fontSize: 60, fontWeight: 900, padding: '0 30px', borderRadius: 18, direction: 'rtl'}}>مو أول نسخة</div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

const Previews: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const fixAt = at(b, 65.6);
  const okAt = at(b, 67.3);
  const items = ['ws_poster', 'ws_honor', 'conf', 'recs'];
  return (
    <Window title="Claude · معاينة المشاهد" h={860}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
        {items.map((n, i) => {
          const s = spring({frame: f - 6 - i * 6, fps: FPS, config: {damping: 12}});
          const ok = spring({frame: f - okAt - i * 3, fps: FPS, config: {damping: 10}});
          return (
            <div key={n} style={{position: 'relative', transform: `scale(${s})`}}>
              <Still name={n} w="100%" h={300} r={18} />
              <div style={{position: 'absolute', bottom: 10, left: 10, transform: `scale(${ok})`}}><Check size={48} /></div>
              {i === 1 ? (
                <div style={{position: 'absolute', top: 10, right: 10, transform: `scale(${spring({frame: f - fixAt, fps: FPS, config: {damping: 10}})})`,
                  background: C.accent, color: '#fff', borderRadius: 14, padding: '4px 14px', fontSize: 26, fontWeight: 800}}>✎ كبّر الخط</div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 22, fontSize: 30, color: C.mute, fontWeight: 700, textAlign: 'center'}}>عدّلوا قبل ما يطلع الفيديو</div>
    </Window>
  );
};

const SkillScene: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const card = useSpring(at(b, 69.1), 11);
  const badge = useSpring(at(b, 71.1), 8);
  const outAt = at(b, 71.5); // الفيديوهات تطلع على طول بعد كلمة Skill
  return (
    <>
      <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${card})`}}>
        <div style={{width: 760, background: C.card, border: `3px solid ${C.accent}`, borderRadius: 30, padding: 28, boxShadow: '0 24px 60px rgba(60,40,20,0.18)', direction: 'rtl'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{background: C.accent, color: '#fff', borderRadius: 12, padding: '2px 16px', fontSize: 26, fontWeight: 900, transform: `scale(${1 + 0.35 * Math.sin(Math.min(1, badge) * Math.PI)})`}}>Skill</div>
            <div style={{fontSize: 40, fontWeight: 900, color: C.text, direction: 'ltr'}}>my-style</div>
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 20, alignItems: 'center'}}>
            {[C.accent, '#e3a93c', C.dark, C.accentSoft].map((c) => <div key={c} style={{width: 50, height: 50, borderRadius: 25, background: c, border: `3px solid ${C.line}`}} />)}
            <div style={{flex: 1}} />
            <div style={{fontSize: 34, fontWeight: 900, color: C.text}}>خط Cairo · ستايل ورقي</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1110, left: 90, right: 90, display: 'flex', gap: 22}}>
        {['ws_present', 'conf', 'exam'].map((n, i) => {
          const s = spring({frame: f - outAt - i * 8, fps: FPS, config: {damping: 12}});
          return (
            <div key={n} style={{flex: 1, transform: `translateY(${(1 - s) * -160}px) scale(${s})`, background: C.card, border: `4px solid ${C.accent}`, borderRadius: 24, padding: 10}}>
              <Still name={n} w="100%" h={360} r={16} />
              <div style={{height: 10, background: C.accent, borderRadius: 5, marginTop: 10, width: '60%'}} />
            </div>
          );
        })}
      </div>
    </>
  );
};

const TimeScene: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [at(b, 77.6), at(b, 77.6) + 10], [0, 1], clamp);
  const hour = useSpring(at(b, 78.45), 9);
  return (
    <div style={{position: 'absolute', top: 820, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, direction: 'rtl'}}>
      <svg width={260} height={260} viewBox="0 0 100 100">
        <circle cx={50} cy={50} r={44} fill={C.card} stroke={C.text} strokeWidth={4} />
        <line x1={50} y1={50} x2={50} y2={24} stroke={C.text} strokeWidth={5} strokeLinecap="round" transform={`rotate(${f * (strike > 0 ? 1 : 12)} 50 50)`} />
        <line x1={50} y1={50} x2={50} y2={16} stroke={C.accent} strokeWidth={3} strokeLinecap="round" transform={`rotate(${f * (strike > 0 ? 6 : 60)} 50 50)`} />
      </svg>
      <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
        <div style={{position: 'relative', fontSize: 80, fontWeight: 900, color: C.mute}}>
          يوم كامل
          <div style={{position: 'absolute', right: 0, top: '52%', height: 10, width: `${strike * 100}%`, background: C.accent, borderRadius: 5}} />
        </div>
        <div style={{fontSize: 70, color: C.mute}}>←</div>
        <div style={{transform: `scale(${hour})`, fontSize: 110, fontWeight: 900, color: C.accent}}>ساعة</div>
      </div>
    </div>
  );
};

const CommentScene: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const typeAt = at(b, 82.95);
  const msg = 'حابين!';
  const typed = Math.floor(interpolate(f, [typeAt, typeAt + 14], [0, msg.length], clamp));
  const sent = useSpring(typeAt + 20, 10);
  const row = (t: string, k: number) => (
    <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: `2px solid ${C.line}`}}>
      <div style={{width: 56, height: 56, borderRadius: 28, background: C.accentSoft}} />
      <div style={{flex: 1, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</div>
      <div style={{fontSize: 32, color: C.accent}}>♥</div>
    </div>
  );
  return (
    <Window title="التعليقات" h={620}>
      {row('ننتظر الشرح!', 0)}
      {row('أبي أتعلم الطريقة', 1)}
      {sent > 0.05 ? <div style={{transform: `scale(${sent})`, transformOrigin: 'right'}}>{row('حابين!', 2)}</div> : null}
      <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, border: `3px solid ${C.accent}`, borderRadius: 40, padding: '10px 22px'}}>
        <div style={{flex: 1, fontSize: 34, fontWeight: 800, color: C.text}}>{sent > 0.05 ? '' : msg.slice(0, typed)}<span style={{color: C.accent, opacity: f % 16 < 8 ? 1 : 0}}>|</span></div>
        <div style={{background: C.accent, color: '#fff', borderRadius: 30, padding: '6px 22px', fontSize: 28, fontWeight: 900}}>نشر</div>
      </div>
    </Window>
  );
};

const EndCard: React.FC = () => {
  const s = useSpring(0, 13);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', direction: 'rtl'}}>
      <div style={{transform: `scale(${s})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <div style={{width: 320, height: 320, borderRadius: 160, border: `8px solid ${C.accent}`, background: `url(${staticFile(PHOTO)}) 50% 10% / 200% ${C.accentSoft}`}} />
        <div style={{fontSize: 82, fontWeight: 900, color: C.text}}>{NAME}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 46, fontWeight: 800, color: C.accent}}><Spark size={40} />المونتاج مع Claude</div>
        <div style={{marginTop: 10, fontSize: 40, fontWeight: 700, color: C.mute}}>إذا حابين أعلمكم الطريقة… اكتبوا بالتعليقات</div>
      </div>
    </AbsoluteFill>
  );
};

const Visual: React.FC<{b: Beat}> = ({b}) => {
  if (b.visual.startsWith('ex:')) {
    const [, clip, kind, title] = b.visual.split(':');
    return <Example clip={clip} land={kind === 'l'} title={title} />;
  }
  switch (b.visual) {
    case 'hook': return <Hook />;
    case 'noapp': return <NoApp b={b} />;
    case 'nocut': return <NoCut />;
    case 'code': return <CodeScene b={b} />;
    case 'file': return <FileScene />;
    case 'grid': return <Grid />;
    case 'steps': return <Steps />;
    case 'settings': return <Settings b={b} />;
    case 'materials': return <Materials b={b} />;
    case 'request': return <Request b={b} />;
    case 'versions': return <Versions b={b} />;
    case 'previews': return <Previews b={b} />;
    case 'skill': return <SkillScene b={b} />;
    case 'time': return <TimeScene b={b} />;
    case 'comment': return <CommentScene b={b} />;
    default: return null;
  }
};

const BeatLayer: React.FC<{b: Beat; dur: number}> = ({b, dur}) => {
  const f = useCurrentFrame();
  if (b.visual === 'end') return <EndCard />;
  const fadeIn = interpolate(f, [0, 5], [0, 1], clamp);
  const fadeOut = interpolate(f, [dur - 4, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}>
      <SpokenText b={b} />
      <Visual b={b} />
    </AbsoluteFill>
  );
};

/* ───────────── الصوت ───────────── */

const Sfx: React.FC = () => {
  const out: React.ReactNode[] = [];
  BEATS.forEach((b, i) => {
    const st = sec(b.from);
    if (i > 0) {
      const newSection = BEATS[i - 1].label !== b.label;
      const src = newSection ? 'sfx/whoosh.wav' : i % 2 ? 'sfx/swoosh-up.wav' : 'sfx/swoosh-down.wav';
      out.push(<Sequence key={'w' + i} from={Math.max(0, st - 6)} durationInFrames={30}><Audio src={staticFile(src)} volume={newSection ? 0.35 : 0.22} /></Sequence>);
    }
    if (b.visual.startsWith('ex:') || b.visual === 'steps') out.push(<Sequence key={'p' + i} from={st + 4} durationInFrames={20}><Audio src={staticFile('sfx/pop.wav')} volume={0.3} /></Sequence>);
    if (b.visual === 'code') for (let k = 28; k < 120; k += 4) out.push(<Sequence key={`k${k}`} from={st + k} durationInFrames={6}><Audio src={staticFile(`sfx/key${k % 4}.wav`)} volume={0.14} /></Sequence>);
  });
  out.push(<Sequence key="skill" from={sec(m(71.1))} durationInFrames={20}><Audio src={staticFile('sfx/pop.wav')} volume={0.4} /></Sequence>);
  // صوت مع كل خط أحمر على برامج المونتاج
  for (let i = 0; i < 6; i++) out.push(<Sequence key={'x' + i} from={sec(m(3.9)) + i * 4} durationInFrames={10}><Audio src={staticFile('sfx/tick.wav')} volume={0.4} /></Sequence>);
  out.push(<Sequence key="end" from={sec(m(84.6))} durationInFrames={60}><Audio src={staticFile('sfx/shimmer.wav')} volume={0.4} /></Sequence>);
  return <>{out}</>;
};

export const ClaudeMontage: React.FC = () => {
  const f = useCurrentFrame();
  const total = totalFrames();
  const cur = BEATS.find((b) => f >= sec(b.from) && f < sec(b.to)) ?? BEATS[0];
  const musicVol = (fr: number) => interpolate(fr, [0, 10, sec(m(84.3)), sec(m(84.6)), total - 25, total], [0, 0.07, 0.07, 0.25, 0.25, 0], clamp);
  return (
    <AbsoluteFill style={{fontFamily, overflow: 'hidden'}}>
      <Background />
      {BEATS.map((b, i) => {
        const from = sec(b.from);
        const dur = sec(b.to) - from;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <BeatLayer b={b} dur={dur} />
          </Sequence>
        );
      })}
      {cur.visual !== 'end' ? <Header label={cur.label} /> : null}
      <Audio src={staticFile('music/background.wav')} volume={musicVol} />
      <Audio src={staticFile('claudevid/voice.wav')} volume={1} />
      <Sfx />
    </AbsoluteFill>
  );
};
