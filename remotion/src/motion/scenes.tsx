// المشاهد — كل مشهد يطابق سطر من السكربت (scripts/motion-guide-script.md)
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {ACC, BigNum, clamp, CREAM, EIO, Headline, INK, Mark, Mono, prog, RED, RED_D, Rise, Tag, Text, theme, Wave} from './kit';
import {BRAND} from './brand';
import {AgentIcon, BigX, Board, Book, BrandMark, DarkCard, Eye, SitePage, VideoCard} from './mocks';

type S = {dark: boolean};
const abs = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...extra});

const Quote: React.FC<S & {at: number; a: string; b: string}> = ({dark, at, a, b}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  return (
    <Rise at={at} dx={-30} dy={0}>
      <div style={{display: 'flex', direction: 'rtl', alignItems: 'stretch', gap: 18}}>
        <div style={{width: 6, background: t.red, transform: `scaleY(${prog(f, at, 16)})`, transformOrigin: 'top'}} />
        <Text dark={dark} size={40} weight={800}>
          «{a}
          <div style={{color: t.red}}>{b}»</div>
        </Text>
      </div>
    </Rise>
  );
};

// 01 — الهوك
export const Hook1: React.FC<S> = ({dark}) => {
  const f = useCurrentFrame();
  return (
    <>
      <Headline dark={dark} text="طرّشت فيديو حق *Claude" />
      <Rise at={10} dx={60} style={abs(640, {justifyContent: 'flex-start', paddingLeft: 130})}>
        <div style={{transform: `perspective(1200px) rotateY(${22 - 6 * prog(f, 10, 40)}deg)`}}>
          <VideoCard />
        </div>
      </Rise>
      <Rise at={20} scale={0.6} style={{position: 'absolute', top: 690, right: 210}}>
        <AgentIcon />
      </Rise>
      <div style={{position: 'absolute', top: 880, right: 130}}>
        <Quote dark={dark} at={30} a="أبي مثله بالضبط" b="بألواني" />
      </div>
      <Rise at={50} style={abs(1290)}>
        <Text dark={dark} size={32} weight={600} color={theme(dark).sub}>
          رسالة وحدة · بلا توجيه
        </Text>
      </Rise>
    </>
  );
};

export const Hook2: React.FC<S> = ({dark}) => {
  const f = useCurrentFrame();
  const x = prog(f, 8, 14);
  return (
    <>
      <Headline dark={dark} text="وطلع *مو *حلو" size={104} at={0} />
      <div style={{position: 'absolute', top: 640, left: 130, transform: 'perspective(1200px) rotateY(16deg)'}}>
        <div style={{position: 'relative'}}>
          {f < 10 ? <VideoCard broken={x} /> : <DarkCard />}
          <div style={{position: 'absolute', inset: 0, background: `rgba(${ACC},${0.18 * x})`, borderRadius: 26}} />
          <BigX w={300} h={504} p={x} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 690, right: 210}}>
        <AgentIcon />
      </div>
      <div style={{position: 'absolute', top: 880, right: 130}}>
        <Quote dark={dark} at={-20} a="أبي مثله بالضبط" b="بألواني" />
      </div>
    </>
  );
};

// 02 — قصة حقيقية
export const Case1: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  return (
    <>
      <Rise at={0} style={abs(330, {gap: 12, alignItems: 'center'})}>
        <Text dark={dark} size={24} color={t.sub}>
          قبل يومين · رسالة وصلتني
        </Text>
        <div style={{width: 10, height: 10, borderRadius: 5, background: t.red}} />
      </Rise>
      <Rise at={4} dx={-40} dy={0} style={{position: 'absolute', top: 440, right: 110}}>
        <Text dark={dark} size={90} weight={900} color={t.red}>
          »
        </Text>
      </Rise>
      <Headline dark={dark} text="متابعة اشترت مهارة *الموشن" top={530} at={8} size={66} />
      <div style={{...abs(680)}}>
        <div style={{width: 160 * prog(f, 22, 16), height: 4, background: t.red}} />
      </div>
      <Rise at={30} style={abs(780, {flexDirection: 'column', alignItems: 'center', gap: 10})}>
        <Text dark={dark} size={34} weight={600} color={t.sub}>
          طرّشت لـ Claude فيديو مرجع وقالت له:
        </Text>
        <Text dark={dark} size={44} weight={900}>
          «أبي مثله بألواني»
        </Text>
      </Rise>
    </>
  );
};

export const Case2: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const sw = prog(f, 22, 22, EIO);
  const bar = prog(f, 26, 40, EIO);
  return (
    <>
      <Headline dark={dark} text="رفّعت اشتراكها *لأقوى باقة" size={68} />
      <div style={{position: 'absolute', top: 790, left: 90, fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 96, color: 'rgba(255,255,255,0.28)', transform: `translateX(${-sw * 40}px) scale(${1 - sw * 0.2})`, opacity: 1 - sw * 0.4, filter: `blur(${sw * 2}px)`}}>
        PRO
      </div>
      <div style={{position: 'absolute', top: 720, right: 80, width: 560, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Rise at={22} scale={0.6}>
          <AgentIcon size={76} />
        </Rise>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 70 + 90 * sw, color: '#fff', lineHeight: 1.05, opacity: interpolate(sw, [0, 0.3], [0, 1], clamp), filter: `blur(${(1 - sw) * 10}px)`}}>
          MAX
        </div>
        <Rise at={36}>
          <Text dark={dark} size={34} weight={800} color={t.red}>
            أقوى نموذج · أعلى تفكير
          </Text>
        </Rise>
      </div>
      <div style={{position: 'absolute', top: 1180, left: 160, right: 160, height: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 3}}>
        <div style={{width: `${bar * 100}%`, height: '100%', background: t.red, borderRadius: 3, boxShadow: `0 0 18px ${t.red}`}} />
      </div>
      <Mono color="#fff" size={24} style={{position: 'absolute', top: 1220, left: 0, right: 0, textAlign: 'center'}}>
        COMPUTE · {Math.round(bar * 100)}%
      </Mono>
    </>
  );
};

export const Case3: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const sl = prog(f, 26, 14);
  return (
    <>
      <Headline dark={dark} text="بس النتيجة ظلّت *بعيدة" />
      <Rise at={8} dx={80} dy={0} style={{position: 'absolute', top: 640, right: 400}}>
        <div style={{display: 'flex', gap: 8, alignItems: 'center', direction: 'rtl', marginBottom: 18, justifyContent: 'center'}}>
          <Mark ok color="#fff" p={prog(f, 20, 12)} />
          <Text dark={dark} size={26}>
            فيديوهاتي بالنظام
          </Text>
        </div>
        <div style={{transform: 'perspective(1200px) rotateY(-14deg)'}}>
          <VideoCard w={330} />
        </div>
      </Rise>
      <Rise at={14} dx={-80} dy={0} style={{position: 'absolute', top: 640, left: 80}}>
        <div style={{display: 'flex', gap: 8, alignItems: 'center', direction: 'rtl', marginBottom: 18, justifyContent: 'center'}}>
          <Mark ok={false} color={t.red} p={prog(f, 24, 10)} />
          <Text dark={dark} size={26} color={t.red}>
            رسالة وحدة
          </Text>
        </div>
        <div style={{position: 'relative', opacity: 0.55, transform: 'perspective(1200px) rotateY(28deg) scale(0.9)'}}>
          <DarkCard w={280} />
          <svg width={280} height={470} style={{position: 'absolute', top: 0, left: 0}}>
            <line x1={260} y1={30} x2={260 - 240 * sl} y2={30 + 420 * sl} stroke={RED} strokeWidth={6} strokeLinecap="round" />
          </svg>
        </div>
      </Rise>
    </>
  );
};

// 03 — ليش؟
export const Why1: React.FC<S> = ({dark}) => {
  const f = useCurrentFrame();
  const sl = prog(f, 26, 14);
  return (
    <>
      <Headline dark={dark} text="ما يشوف الفيديو *مثلنا" />
      <Rise at={8} scale={0.8} style={abs(760)}>
        <Eye color="#fff" slash={sl} />
      </Rise>
      <Rise at={50} style={abs(1060, {flexDirection: 'column', alignItems: 'center', gap: 14})}>
        <div style={{position: 'relative'}}>
          <Wave w={460} h={110} color="rgba(255,255,255,0.85)" live={f} />
          <svg width={460} height={110} style={{position: 'absolute', top: 0, left: 0}}>
            <line x1={60} y1={0} x2={60 + 340 * prog(f, 62, 12)} y2={110 * prog(f, 62, 12)} stroke={RED} strokeWidth={6} strokeLinecap="round" />
          </svg>
        </div>
        <Text dark={dark} size={38} weight={800}>
          ولا يسمعه
        </Text>
      </Rise>
    </>
  );
};

export const Why2: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const m = prog(f, 10, 50, EIO);
  const x = interpolate(m, [0, 1], [821, 336]);
  const y = interpolate(m, [0, 1], [882, 712]);
  const px = 120 + (x / 1080) * 840;
  const py = 560 + (y / 1920) * 640;
  const rows: [string, string][] = [
    ['POSITION', `x: ${Math.round(x)}px   y: ${Math.round(y)}px`],
    ['CURVE', 'cubic-bezier(0.16, 1, 0.3, 1)'],
    ['LOUDNESS', 'I: -14.2 LUFS   TP: -1.0 dBTP'],
    ['MOTION', '30 fps CFR   shutter: 180°'],
  ];
  return (
    <>
      <Headline dark={dark} text="يشتغل *بالأرقام والقياسات" size={68} />
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0}}>
        <line x1={px} y1={500} x2={px} y2={1300} stroke={t.red} strokeOpacity={0.25} strokeWidth={2} />
        <line x1={60} y1={py} x2={1020} y2={py} stroke={t.red} strokeOpacity={0.25} strokeWidth={2} />
        <circle cx={px} cy={py} r={22} fill="none" stroke={t.red} strokeWidth={3} />
        <circle cx={px} cy={py} r={5} fill={t.red} />
      </svg>
      <Mono color={t.red} size={20} style={{position: 'absolute', left: px + 34, top: py - 40}}>
        ({Math.round(x)}, {Math.round(y)})
      </Mono>
      <div style={{position: 'absolute', top: 1260, left: 110, right: 110, display: 'flex', flexDirection: 'column', gap: 26}}>
        {rows.map(([k, v], i) => (
          <Rise key={k} at={20 + i * 10} dx={-30} dy={0}>
            <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${t.line}`, paddingBottom: 14}}>
              <Mono color={t.red} size={22}>
                {k}
              </Mono>
              <Mono color="#fff" size={22}>
                {v}
              </Mono>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 04 — القفزة
export const Jump: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const steps = ['الأسئلة', 'البورد', 'البناء', 'المراجعة'];
  const xs = [870, 650, 430, 210]; // 01 يمين ← 04 يسار
  const y0 = 1080;
  const arc = prog(f, 36, 26, EIO);
  const gray = prog(f, 56, 12);
  const P0 = {x: xs[0], y: y0 - 50};
  const P1 = {x: 540, y: y0 - 380};
  const P2 = {x: xs[3], y: y0 - 50};
  const B = (u: number) => ({
    x: (1 - u) ** 2 * P0.x + 2 * (1 - u) * u * P1.x + u ** 2 * P2.x,
    y: (1 - u) ** 2 * P0.y + 2 * (1 - u) * u * P1.y + u ** 2 * P2.y,
  });
  const d = B(arc);
  return (
    <>
      <Headline dark={dark} text="قاعدين ما تمشون *على *الترتيب" size={66} />
      <div style={{position: 'absolute', top: y0 + 30, left: 140, right: 140, height: 3, background: t.line, transform: `scaleX(${prog(f, 6, 20)})`}} />
      {steps.map((s, i) => (
        <Rise key={s} at={12 + i * 4} style={{position: 'absolute', top: y0 - 70, left: xs[i] - 90, width: 180, textAlign: 'center', opacity: 1 - gray * 0.6}}>
          <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 54, color: t.fg}}>0{i + 1}</div>
          <div style={{width: 12, height: 12, borderRadius: 6, background: t.fg, margin: '16px auto 12px'}} />
          <Text dark={dark} size={26}>
            {s}
          </Text>
        </Rise>
      ))}
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0}}>
        <defs>
          <clipPath id="arcclip">
            <rect x={xs[0] + 20 - (xs[0] - xs[3] + 40) * arc} y={0} width={1080} height={1920} />
          </clipPath>
        </defs>
        <path d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`} fill="none" stroke={t.red} strokeWidth={5} strokeDasharray="14 12" clipPath="url(#arcclip)" />
        {arc > 0 && <circle cx={d.x} cy={d.y} r={13} fill={t.red} />}
      </svg>
      <Rise at={40} style={abs(660)}>
        <Text dark={dark} size={30} weight={800} color={t.red}>
          «أبي مثل هذا بألواني»
        </Text>
      </Rise>
      <Rise at={62} style={abs(1330, {flexDirection: 'column', alignItems: 'center', gap: 22})}>
        <div style={{width: 380, height: 4, background: t.red}} />
        <Text dark={dark} size={40} weight={900} color={t.red}>
          رسالة وحدة = نتيجة ضعيفة
        </Text>
      </Rise>
    </>
  );
};

// 05 — التوجيه
export const Dir1: React.FC<S> = ({dark}) => {
  const f = useCurrentFrame();
  const strike = prog(f, 44, 14);
  return (
    <>
      <Headline dark={dark} text="ما يطلع *بضغطة زر" />
      <div style={{position: 'absolute', top: 640, left: 0, right: 0, height: 560}}>
        <Rise at={10} dx={60} dy={0} style={{position: 'absolute', left: 120, top: 40, transform: 'perspective(1200px) rotateY(30deg)'}}>
          <DarkCard w={260} />
        </Rise>
        <Rise at={14} dx={-60} dy={0} style={{position: 'absolute', right: 120, top: 40, transform: 'perspective(1200px) rotateY(-30deg)'}}>
          <div style={{width: 260, height: 437, borderRadius: 26, background: CREAM, position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', top: 120, left: 40, width: 160, height: 160, borderRadius: 80, background: RED}} />
            <Text dark={false} size={44} weight={900} style={{position: 'absolute', top: 40, right: 26}}>
              بفيديو
              <br />
              قوي
            </Text>
          </div>
        </Rise>
        <Rise at={6} scale={0.85} style={{position: 'absolute', left: 390, top: 0, zIndex: 2}}>
          <VideoCard w={300} />
        </Rise>
      </div>
      <Rise at={30} style={abs(1230)}>
        <div style={{position: 'relative'}}>
          <Mono color="#fff" size={32}>
            1-CLICK GENERATE
          </Mono>
          <div style={{position: 'absolute', top: '52%', left: -14, height: 5, width: `${(100 + 8) * strike}%`, background: RED_LINE, transform: 'rotate(-4deg)'}} />
        </div>
      </Rise>
    </>
  );
};
const RED_LINE = RED_D;

export const Dir2: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const items = ['الأسئلة والستوري بورد', 'وصف الكاميرا والحركة والصوت', 'أصولكم الحقيقية والمراجعة'];
  return (
    <>
      <Headline dark={dark} text="الفرق *بالتوجيه خطوة بخطوة" size={64} />
      <div style={{position: 'absolute', top: 620, right: 130, left: 130, display: 'flex', flexDirection: 'column', gap: 64}}>
        {items.map((s, i) => (
          <Rise key={s} at={14 + i * 14} dx={-50} dy={0}>
            <div style={{display: 'flex', direction: 'rtl', alignItems: 'center', gap: 34}}>
              <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 56, color: i === 0 ? t.red : 'rgba(255,255,255,0.4)', width: 100}}>0{i + 1}</div>
              <Text dark={dark} size={38} weight={800}>
                {s}
              </Text>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 06 — الخطوة الأولى
export const Step1a: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const qs = ['منو الجمهور؟ وشنو الهدف من الفيديو؟', 'شنو الستايل والألوان المعتمدة؟', 'شنو الإيقاع؟ وشلون تبون الخاتمة؟'];
  return (
    <>
      <BigNum dark={dark} n="01" top={300} />
      <Tag dark={dark} ar="أولاً" en="STEP 01" at={0} top={340} />
      <Headline dark={dark} text="خلّوا الوكيل *يسألكم أول" top={410} size={64} />
      <div style={{position: 'absolute', top: 640, right: 130, left: 130, display: 'flex', flexDirection: 'column', gap: 50}}>
        {qs.map((q, i) => (
          <Rise key={q} at={16 + i * 14} dx={-40} dy={0}>
            <div style={{display: 'flex', direction: 'rtl', alignItems: 'center', justifyContent: 'space-between'}}>
              <Text dark={dark} size={34} weight={700}>
                {q}
              </Text>
              <div style={{width: 46, height: 46, borderRadius: 23, background: prog(f, 26 + i * 14, 8) > 0.5 ? t.red : 'transparent', border: `3px solid ${t.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Mark ok color="#fff" size={26} p={prog(f, 28 + i * 14, 10)} />
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

export const Step1b: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const scan = prog(f, 20, 40, EIO);
  const unlocked = f > 70;
  return (
    <>
      <BigNum dark={dark} n="01" top={300} />
      <Tag dark={dark} ar="أولاً" en="STEP 01" at={-20} top={340} />
      <Headline dark={dark} text="شوفوا الستوري بورد قبل *الرندر" top={410} size={58} at={0} />
      <Rise at={6} dy={80} style={abs(640)}>
        <div style={{transform: 'perspective(1600px) rotateX(10deg)'}}>
          <Board locked={!unlocked} scan={scan} />
        </div>
      </Rise>
      <div style={abs(1180, {flexDirection: 'column', alignItems: 'center', gap: 10})}>
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <Mono color={unlocked ? t.fg : t.red} size={26}>
            {unlocked ? 'RENDER UNLOCKED' : 'RENDER LOCKED'}
          </Mono>
          <Mark ok={unlocked} color={unlocked ? t.fg : t.red} size={24} />
        </div>
        <Text dark={dark} size={32} weight={700} color={t.sub}>
          {unlocked ? 'وافقتوا؟ الحين يبدأ البناء' : 'ممنوع الرندر قبل موافقتكم'}
        </Text>
      </div>
    </>
  );
};

// 07 — الخطوة الثانية
export const Step2: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const items: [string, string, string][] = [
    ['A', 'كاميرا متصلة', 'بدل القطع الناشف'],
    ['B', 'وزن الحركة', 'موشن بلور + تهدئة'],
    ['C', 'صوت على أول فريم', 'يوطّي تحت كلامكم'],
  ];
  const pos = [
    {right: 90, top: 820},
    {right: 400, top: 740},
    {right: 710, top: 820},
  ];
  return (
    <>
      <BigNum dark={dark} n="02" top={300} />
      <Tag dark={dark} ar="ثانياً" en="STEP 02" at={0} top={340} />
      <Headline dark={dark} text="وصّفوا له *بالكلام شنو عاجبكم" top={410} size={60} />
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0}}>
        <path d="M 120 1060 Q 540 640 960 1060" fill="none" stroke={t.red} strokeOpacity={0.35} strokeWidth={3} />
      </svg>
      {items.map(([L, a, b], i) => (
        <Rise key={L} at={14 + i * 10} style={{position: 'absolute', ...pos[i], width: 280, textAlign: 'center'}}>
          <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 84, color: t.red, lineHeight: 1}}>{L}</div>
          <Text dark={dark} size={29} weight={900} style={{marginTop: 14, whiteSpace: 'nowrap'}}>
            {a}
          </Text>
          <Text dark={dark} size={22} weight={600} color={t.sub}>
            {b}
          </Text>
        </Rise>
      ))}
    </>
  );
};

const Row: React.FC<S & {ok: boolean; at: number; label: string; top: number}> = ({dark, ok, at, label, top}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  return (
    <Rise at={at} dx={-30} dy={0} style={{position: 'absolute', top, right: 130, display: 'flex', direction: 'rtl', gap: 10, alignItems: 'center'}}>
      <Mark ok={ok} color={ok ? t.fg : t.red} size={24} p={prog(f, at + 4, 10)} />
      <Text dark={dark} size={28} weight={800} color={ok ? t.fg : t.red}>
        {label}
      </Text>
    </Rise>
  );
};

const Chip: React.FC<S & {active?: boolean}> = ({dark, active}) => (
  <div
    style={{
      width: 170,
      height: 96,
      borderRadius: 14,
      background: active ? BRAND.ink : 'rgba(0,0,0,0.1)',
      border: active ? `4px solid ${RED}` : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: active ? '0 20px 30px -12px rgba(0,0,0,0.4)' : 'none',
    }}
  >
    <Text dark={dark} size={30} weight={900} color={active ? '#fff' : '#222'}>
      {active ? '← ' : ''}مشهد 01
    </Text>
  </div>
);

// 08 — الكاميرا
export const Camera: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const hard = Math.floor(f / 20) % 2; // قطع ناشف: يتنقل فجأة
  const smooth = (Math.sin(f / 14 - Math.PI / 2) + 1) / 2;
  const v = Math.cos(f / 14 - Math.PI / 2);
  const sx = 760 - 520 * smooth;
  return (
    <>
      <Headline dark={dark} text="كاميرا *متصلة بدل القطع الناشف" size={60} />
      <Row dark={dark} ok={false} at={10} label="قطع ناشف · بدون اتصال" top={580} />
      <Rise at={14} style={{position: 'absolute', top: 660, left: hard ? 150 : 700}}>
        <Chip dark={dark} />
      </Rise>
      <div style={{position: 'absolute', top: 830, left: 100, right: 100, height: 2, background: t.line}} />
      <Row dark={dark} ok at={24} label="كاميرا متصلة · انتقال بالبلور" top={880} />
      <Rise at={28} style={{position: 'absolute', top: 960, left: sx - 85, filter: `blur(${Math.abs(v) * 5}px)`}}>
        <div style={{transform: `skewX(${v * 8}deg)`}}>
          <Chip dark={dark} active />
        </div>
      </Rise>
      <div style={{position: 'absolute', top: 1110, left: 230, right: 230, height: 4, background: `rgba(${ACC},0.25)`}}>
        <div style={{position: 'absolute', left: sx - 230 - 10, top: -8, width: 20, height: 20, borderRadius: 10, background: RED}} />
      </div>
    </>
  );
};

// 09 — وزن الحركة
export const Weight: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const bounce = Math.abs(Math.sin(f / 8)) * 60;
  const cycle = (f % 60) / 60;
  const e = prog(cycle * 60, 0, 30);
  const blurAmt = (1 - e) * 14;
  return (
    <>
      <Headline dark={dark} text="موشن *بلور وتهدئة ناعمة" size={68} />
      <Row dark={dark} ok={false} at={10} label="سرعة ثابتة + نطّة كرتونية" top={580} />
      <svg width={300} height={160} style={{position: 'absolute', top: 650, left: 120}}>
        <polyline points="10,150 80,40 120,90 170,20 200,60" fill="none" stroke={t.red} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', top: 700 - bounce * 0.4, left: 600, width: 110, height: 110, borderRadius: 55, background: '#C9C6C0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Text dark={dark} size={26} weight={800}>
          نطّة
        </Text>
      </div>
      <div style={{position: 'absolute', top: 900, left: 100, right: 100, height: 2, background: t.line}} />
      <Row dark={dark} ok at={24} label="دخول سريع بموشن بلور + تهدئة" top={940} />
      <svg width={300} height={180} style={{position: 'absolute', top: 1020, left: 120}}>
        <path d="M 10 170 C 40 20, 80 15, 290 12" fill="none" stroke={t.red} strokeWidth={5} />
      </svg>
      <div style={{position: 'absolute', top: 1040, left: 560 + (1 - e) * 260, filter: `blur(${blurAmt}px)`, transform: `scaleX(${1 + (1 - e) * 0.5})`}}>
        <div style={{width: 140, height: 140, borderRadius: 70, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 20px 40px rgba(${ACC},0.35)`}}>
          <Text dark={dark} size={32} weight={900} color="#fff">
            سلس
          </Text>
        </div>
      </div>
    </>
  );
};

// 10 — الصوت
export const AudioFx: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const duck = prog(f, 30, 16, EIO);
  return (
    <>
      <Headline dark={dark} text="الصوت على *أول فريم" />
      <Row dark={dark} ok={false} at={8} label="مؤثر متأخر يغطي على كلامكم" top={580} />
      <Rise at={10} style={{position: 'absolute', top: 660, left: 100}}>
        <div style={{position: 'relative'}}>
          <Wave w={880} h={130} color="rgba(255,255,255,0.55)" bars={60} seed={2} live={f} />
          <div style={{position: 'absolute', top: 0, left: 360, width: 200, height: 130, background: `rgba(${ACC},0.25)`, border: `3px solid ${t.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Mono color={t.red} size={22}>
              MASKED
            </Mono>
          </div>
        </div>
      </Rise>
      <Row dark={dark} ok at={22} label="فريم 0 بالضبط + يوطّي تحت كلامكم" top={880} />
      <Rise at={24} style={{position: 'absolute', top: 960, left: 100}}>
        <div style={{position: 'relative'}}>
          <Wave w={880} h={130} color="#fff" bars={60} seed={3} live={f} />
          <div style={{position: 'absolute', top: -20, bottom: -20, left: 380, width: 4, background: t.red}} />
          <div style={{position: 'absolute', bottom: -52, left: 346, background: t.red, borderRadius: 6, padding: '2px 10px'}}>
            <Mono color="#fff" size={18}>
              F·0
            </Mono>
          </div>
        </div>
      </Rise>
      <svg width={1080} height={300} style={{position: 'absolute', top: 1160, left: 0}}>
        <path d={`M 100 40 L 300 40 C 360 40, 360 ${40 + 90 * duck}, 420 ${40 + 90 * duck} L 700 ${40 + 90 * duck} C 760 ${40 + 90 * duck}, 760 40, 820 40 L 980 40`} fill="none" stroke="#fff" strokeWidth={4} />
      </svg>
      <Mono color="#fff" size={22} style={{position: 'absolute', top: 1340, left: 0, right: 0, textAlign: 'center'}}>
        AUTO-DUCK · {Math.round(-14 * duck)} dB
      </Mono>
    </>
  );
};

// 11 — الخطوة الثالثة
export const Step3: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const sw: [string, string][] = BRAND.palette.map((c) => [c, c]);
  const stages = ['النص', 'البورد', 'البناء', 'الصوت'];
  return (
    <>
      <BigNum dark={dark} n="03" top={300} />
      <Tag dark={dark} ar="ثالثاً" en="STEP 03" at={0} top={340} />
      <Headline dark={dark} text="أصولكم *الحقيقية ومرحلة بمرحلتها" top={410} size={54} />
      <div style={{position: 'absolute', top: 560, right: 130, left: 130, display: 'flex', direction: 'rtl', alignItems: 'center', gap: 34}}>
        <Rise at={8} scale={0.7} style={{textAlign: 'center'}}>
          <div style={{width: 110, height: 110, borderRadius: 22, background: '#fff', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <BrandMark size={34} />
          </div>
          <Text dark={dark} size={20} color={t.sub}>
            الشعار
          </Text>
        </Rise>
        {sw.map(([c, hex], i) => (
          <Rise key={hex} at={14 + i * 4} scale={0.5} style={{textAlign: 'center'}}>
            <div style={{width: 80, height: 80, borderRadius: 40, background: c, border: '2px solid rgba(0,0,0,0.1)', margin: '0 auto'}} />
            <Mono color={t.sub} size={14} style={{marginTop: 10}}>
              {hex}
            </Mono>
          </Rise>
        ))}
      </div>
      <Rise at={30} dy={80} style={abs(790)}>
        <SitePage />
      </Rise>
      <div style={{position: 'absolute', top: 1260, left: 170, right: 170, height: 3, background: t.line}}>
        <div style={{height: '100%', background: t.red, width: `${prog(f, 70, 60, EIO) * 100}%`, marginLeft: 'auto'}} />
      </div>
      <div style={{position: 'absolute', top: 1235, left: 140, right: 140, display: 'flex', direction: 'rtl', justifyContent: 'space-between'}}>
        {stages.map((s, i) => {
          const p = prog(f, 70 + i * 18, 10);
          return (
            <Rise key={s} at={56 + i * 4} style={{textAlign: 'center', width: 100}}>
              <div style={{width: 52, height: 52, borderRadius: 26, margin: '0 auto', background: p > 0.4 ? t.red : t.bg, border: `3px solid ${p > 0.4 ? t.red : '#333'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Mark ok color="#fff" size={28} p={p} />
              </div>
              <Text dark={dark} size={24} style={{marginTop: 10}}>
                {s}
              </Text>
            </Rise>
          );
        })}
      </div>
    </>
  );
};

// 12 — المهارة
export const Skill: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const tools = ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI'];
  const glyph = ['✳', '◎', '▲', '✦'];
  return (
    <>
      <Headline dark={dark} text="احفظوا الطريقة كـ *Skill" />
      <Rise at={6} scale={0.7} style={abs(560)}>
        <div style={{width: 560, height: 560, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={560} height={560} style={{position: 'absolute', top: 0, left: 0, transform: `rotate(${f * 0.5}deg)`}}>
            <circle cx={280} cy={280} r={262} fill={`rgba(${ACC},0.08)`} stroke={t.red} strokeWidth={5} />
            <circle cx={280} cy={280} r={276} fill="none" stroke={t.red} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="6 14" />
          </svg>
          <Book w={290} />
        </div>
      </Rise>
      <div style={{position: 'absolute', top: 1220, left: 100, right: 100, display: 'flex', justifyContent: 'space-between'}}>
        {tools.map((s, i) => (
          <Rise key={s} at={34 + i * 6} scale={0.6} style={{textAlign: 'center', width: 200}}>
            <div style={{width: 72, height: 72, borderRadius: 18, margin: '0 auto', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial Black, Arial', fontSize: 30, color: i === 0 ? '#C9573A' : '#111'}}>
              {glyph[i]}
            </div>
            <Mono color="#fff" size={18} style={{marginTop: 12}}>
              {s}
            </Mono>
          </Rise>
        ))}
      </div>
      <Rise at={60} style={abs(1400)}>
        <Text dark={dark} size={30} weight={700} color={t.sub}>
          وكل فيديو بعدها يطلع بنفس هويتكم
        </Text>
      </Rise>
    </>
  );
};

// 13 — الأكشن
export const Save: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const fill = prog(f, 26, 8);
  const pop = 1 + Math.sin(Math.min(1, prog(f, 26, 12)) * Math.PI) * 0.15;
  return (
    <>
      <Headline dark={dark} text="*احفظوا الفيديو ترجعون له" />
      <Rise at={8} style={abs(660)}>
        <div style={{width: 300, height: 300, borderRadius: 150, background: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop})`}}>
          <svg width={150} height={190} viewBox="0 0 150 190">
            <path d="M 10 8 L 140 8 L 140 182 L 75 130 L 10 182 Z" fill={fill > 0.5 ? RED : 'none'} stroke={fill > 0.5 ? RED : BRAND.ink} strokeWidth={8} strokeLinejoin="round" />
          </svg>
        </div>
      </Rise>
      <div style={abs(990)}>
        <div style={{width: 260, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.12)', filter: 'blur(6px)'}} />
      </div>
      <Rise at={20} style={abs(1060)}>
        <Text dark={dark} size={34} weight={700} color={t.sub}>
          قبل ما تسوون أي فيديو جديد
        </Text>
      </Rise>
    </>
  );
};

export const Comment: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const typed = 'موشن'.slice(0, Math.max(0, Math.min(4, Math.floor((f - 14) / 4))));
  const sent = f > 44;
  return (
    <>
      <Headline dark={dark} text="علّقوا *موشن" size={110} />
      <Rise at={8} style={abs(620)}>
        <div style={{width: 820, height: 110, borderRadius: 55, background: '#fff', border: '3px solid #141414', display: 'flex', direction: 'rtl', alignItems: 'center', padding: '0 20px 0 20px', boxSizing: 'border-box', boxShadow: '0 20px 30px -18px rgba(0,0,0,0.3)'}}>
          <Text dark={false} size={40} weight={900} style={{marginRight: 24, flex: 1}}>
            {typed}
            {!sent && <span style={{opacity: Math.floor(f / 8) % 2 ? 0 : 1, color: RED}}>|</span>}
          </Text>
          <div style={{background: sent ? BRAND.ink : RED, borderRadius: 34, padding: '8px 30px', transform: `scale(${f > 40 && f < 48 ? 0.9 : 1})`}}>
            <Text dark size={28} weight={800} color="#fff">
              {sent ? 'تم ✓' : 'إرسال'}
            </Text>
          </div>
        </div>
      </Rise>
      {sent && (
        <Rise at={50} dy={-30} style={abs(780)}>
          <div style={{width: 820, borderRadius: 24, background: INK, border: `3px solid ${RED}`, padding: '26px 34px', boxSizing: 'border-box', direction: 'rtl', boxShadow: '0 30px 40px -20px rgba(0,0,0,0.5)'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <BrandMark size={28} color="#fff" />
                <Text dark size={26} weight={800}>
                  رسالة خاصة
                </Text>
              </div>
              <Mono color="rgba(255,255,255,0.5)" size={16}>
                DM · الحين
              </Mono>
            </div>
            <Text dark size={30} weight={800} color={t.red} style={{marginTop: 16}}>
              أرسلت لك الطريقة كاملة على الخاص ↗
            </Text>
          </div>
        </Rise>
      )}
    </>
  );
};

export const End: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useCurrentFrame();
  const ring = prog(f, 2, 26, EIO);
  return (
    <div style={abs(560, {flexDirection: 'column', alignItems: 'center'})}>
      <Rise at={0} scale={0.8} blur={10}>
        <div style={{position: 'relative', width: 320, height: 320}}>
          <Img src={staticFile(BRAND.avatar)} style={{width: 300, height: 300, borderRadius: 150, position: 'absolute', top: 10, left: 10}} />
          <svg width={320} height={320} style={{position: 'absolute', top: 0, left: 0}}>
            <circle cx={160} cy={160} r={154} fill="none" stroke={t.red} strokeWidth={7} strokeDasharray={968} strokeDashoffset={968 * (1 - ring)} transform="rotate(-90 160 160)" />
          </svg>
        </div>
      </Rise>
      <Rise at={10} style={{marginTop: 60}}>
        <Text dark={dark} size={86} weight={900}>
          {BRAND.name}
        </Text>
      </Rise>
      <Rise at={16} style={{marginTop: 34}}>
        <Text dark={dark} size={40} weight={900} color={t.red}>
          ✳ {BRAND.tagline}
        </Text>
      </Rise>
      <Rise at={22} style={{marginTop: 40}}>
        <Text dark={dark} size={36} weight={600} color={t.sub}>
          علّقوا «موشن»… وأرسل لكم الطريقة كاملة
        </Text>
      </Rise>
    </div>
  );
};
