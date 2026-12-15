// «Muse ولا Claude Duet؟» — فيديو مقارنة بهوية أ. جنان المعيبف
// المعلومات من بحث (ديسمبر 2026): Meta Muse (إطلاق 8 سبتمبر، إنستقرام 24 نوفمبر) و Claude Duet (21 أكتوبر، نسخة تجريبية)
// التعليق الصوتي بصوتها (scripts/muse-vs-duet-voiceover.md) — يتركّب لما توصل التسجيلات (HAS_VO)
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, clamp, EIO, FPS, Headline, Hud, Mark, Mono, prog, Rise, Text, theme} from '../motion/kit';
import {BRAND} from '../motion/brand';
import {Pace, useF} from '../motion/pace';
import {Img} from 'remotion';
import {Mascot, MuseIcon} from '../muse/Muse';
import {ClaudeTile, DuetIcon} from '../duet/Duet';

export {FPS, HEIGHT, WIDTH} from '../motion/kit';

type S = {dark: boolean};
const abs = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...extra});
const BLUE = '#0A47A8';
const ORANGE = '#D97757';

const MuseTile: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(10,71,168,0.35)'}}>
    <MuseIcon size={size * 0.92} />
  </div>
);

// عمود مقارنة: هيدر (أيقونة + اسم + شركة) وتحته نقاط تطلع وحدة وحدة
type Col = {who: 'muse' | 'duet'; lines: React.ReactNode[]; at: number; gap?: number; big?: React.ReactNode};
const Column: React.FC<{dark: boolean; c: Col; h: number}> = ({dark, c, h}) => {
  const t = theme(dark);
  const color = c.who === 'muse' ? BLUE : ORANGE;
  const colorTxt = c.who === 'muse' ? (dark ? '#7FA8F0' : BLUE) : ORANGE;
  return (
    <Rise at={c.at} dy={80} style={{flex: 1, display: 'flex'}}>
      <div style={{flex: 1, minHeight: h * 0 + 0, boxSizing: 'border-box', borderRadius: 36, background: t.card, borderTop: `10px solid ${color}`, padding: '30px 30px', boxShadow: '0 24px 50px rgba(0,0,0,0.22)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, direction: 'ltr'}}>
          {c.who === 'muse' ? <MuseTile size={74} /> : <DuetIcon size={74} />}
          <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 38, color: colorTxt}}>{c.who === 'muse' ? 'Muse' : 'Duet'}</div>
        </div>
        {c.big ? <div style={{marginTop: 26}}>{c.big}</div> : null}
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 30, width: '100%'}}>
          {c.lines.map((l, k) => (
            <Rise key={k} at={c.at + 14 + k * (c.gap ?? 12)} dx={c.who === 'muse' ? 40 : -40} dy={0}>
              <div style={{display: 'flex', gap: 12, alignItems: 'flex-start'}}>
                <div style={{width: 12, height: 12, borderRadius: 6, background: color, marginTop: 26, flexShrink: 0}} />
                <Text dark={dark} size={42} weight={800}>{l}</Text>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </Rise>
  );
};

const VsBadge: React.FC<{at: number; dark: boolean}> = ({at, dark}) => {
  const f = useF();
  const t = theme(dark);
  const p = prog(f, at, 12);
  return (
    <div style={{width: 86, height: 86, borderRadius: 43, background: t.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p}) rotate(${(1 - p) * -90}deg)`, boxShadow: '0 10px 24px rgba(0,0,0,0.25)'}}>
      <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 36, color: '#fff'}}>VS</div>
    </div>
  );
};

// مشهد مقارنة عام
const Compare: React.FC<{dark: boolean; title: string; muse: Col; duet: Col; h?: number; top?: number; foot?: React.ReactNode}> = ({dark, title, muse, duet, h = 820, top = 560, foot}) => (
  <>
    <Headline dark={dark} text={title} size={70} top={290} at={6} stagger={5} />
    <div style={{position: 'absolute', top, left: 50, right: 50, display: 'flex', gap: 24, direction: 'rtl'}}>
      <Column dark={dark} c={muse} h={h} />
      <Column dark={dark} c={duet} h={h} />
    </div>
    <div style={{position: 'absolute', top: top + 36, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <VsBadge at={Math.min(muse.at, duet.at) + 4} dark={dark} />
    </div>
    {foot}
  </>
);

// ===== المشاهد =====

// 01 — الهوك الجديد (6 ثواني، كل ثانية فيها حركة):
// 0–2: شاشة مقسومة (Muse يرتب محفوظات | Duet إشعار 7 الصبح) + «وكيل يفهم حياتك؟ ولا يرتّب يومك؟»
// 2–4: الشعارين + VS + «Muse ولا Claude Duet؟» (صوتها)
// 4–6: «الفرق مو منو أذكى… الفرق منو يناسبك» (صوتها: «بس منو يناسبكم أكثر؟»)
const HOOK_B = 90;
const HOOK_C = 146;
const HOOK_FRAMES = 244;
const BigLine: React.FC<{at: number; children: React.ReactNode; size?: number; top: number; out?: number}> = ({at, children, size = 96, top, out = 9999}) => {
  const f = useF();
  const p = f < at ? 0 : 1 - Math.exp(-(f - at) / 4) * Math.cos((f - at) / 2.4);
  const o = prog(f, out, 8);
  const breathe = 1 + Math.sin((f - at) / 7) * 0.015;
  return (
    <div style={{position: 'absolute', top, left: 30, right: 30, textAlign: 'center', opacity: Math.min(1, p * 2) * (1 - o), transform: `scale(${(0.6 + 0.4 * p) * breathe}) translateY(${(1 - Math.min(1, p)) * 40 - o * 60}px)`, filter: `blur(${o * 12}px)`}}>
      <Text dark size={size} weight={900}>{children}</Text>
    </div>
  );
};
const Hi: React.FC<{c: string; children: React.ReactNode}> = ({c, children}) => (
  <span style={{position: 'relative', display: 'inline-block', color: c}}>
    <span style={{position: 'absolute', left: -6, right: -6, bottom: '0.1em', height: '0.38em', background: c, opacity: 0.22, borderRadius: 6}} />
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

const Hook: React.FC<S> = () => {
  const f = useF();
  const RD = '#D9604E';
  // —— الجزء أ: الشاشة المقسومة ——
  const aIn = prog(f, 0, 10);
  const aOut = prog(f, HOOK_B - 4, 10, EIO);
  const sort = prog(f, 10, 28, EIO);
  const notif = prog(f, 12, 14);
  const shake = f > 56 && f < 72 ? Math.sin(f * 2.2) * 6 : 0;
  const tiles = ['#F3E3DC', '#C44C3C', '#D9A441', '#7FA8F0'];
  // —— الجزء ب: الشعارين ——
  const bOut = prog(f, HOOK_C - 4, 10, EIO);
  const mIn = prog(f, HOOK_B + 2, 14);
  const dIn = prog(f, HOOK_B + 8, 14);
  const clash = f > HOOK_B + 30 ? Math.sin(((f - HOOK_B - 30) / 30) * Math.PI) * 30 : 0;
  const swap = f > HOOK_B + 45 ? 1 + Math.sin((f - HOOK_B - 45) / 3) * Math.exp(-(f - HOOK_B - 45) / 8) * 0.12 : 1;
  // —— الجزء ج: الفرق ——
  const strike = prog(f, HOOK_C + 32, 10, EIO);
  const pulse = f > HOOK_C + 66 ? 1 + Math.sin((f - HOOK_C - 66) / 4) * 0.03 : 1;
  return (
    <>
      {/* ===== أ ===== */}
      {f < HOOK_B + 8 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - aOut, transform: `scale(${1 + aOut * 0.08})`, filter: `blur(${aOut * 14}px)`}}>
          {/* النصفين */}
          <div style={{position: 'absolute', top: 560, bottom: 260, right: 0, width: 540, background: 'rgba(10,71,168,0.20)', transform: `translateX(${(1 - aIn) * 540}px)`}} />
          <div style={{position: 'absolute', top: 560, bottom: 260, left: 0, width: 540, background: 'rgba(217,119,87,0.16)', transform: `translateX(${(1 - aIn) * -540}px)`}} />
          <div style={{position: 'absolute', top: 560, left: 538, width: 4, height: 1100 * aIn, background: 'rgba(255,255,255,0.5)'}} />
          {/* Muse: محفوظات تترتب */}
          <div style={{position: 'absolute', top: 600, right: 0, width: 540, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, direction: 'ltr', transform: `scale(${aIn})`}}>
              <MuseTile size={80} />
              <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 44, color: '#9DBBF5'}}>Muse</div>
            </div>
            <div style={{position: 'relative', width: 420, height: 520, marginTop: 30}}>
              <div style={{position: 'absolute', left: 60, top: 300, width: 300, height: 190, borderRadius: 28, background: '#2A2628', border: `4px solid ${BLUE}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 18, boxSizing: 'border-box', transform: `scale(${1 + (f > 38 && f < 48 ? 0.06 : 0)})`}}>
                <Text dark size={36} weight={900}>رحلة ✈️</Text>
              </div>
              {tiles.map((c, k) => {
                const kk = interpolate(sort, [k * 0.12, 0.6 + k * 0.12], [0, 1], {...clamp, easing: EIO});
                const sx = [10, 280, 40, 300][k], sy = [0, 20, 150, 170][k];
                const tx = 92 + k * 60, ty = 318;
                return (
                  <div key={k} style={{position: 'absolute', left: sx + (tx - sx) * kk, top: sy + (ty - sy) * kk, width: 100 - 30 * kk, height: 130 - 40 * kk, borderRadius: 14, background: c, border: '3px solid #fff', transform: `rotate(${(k % 2 ? 12 : -10) * (1 - kk)}deg)`, opacity: prog(f, 2 + k * 2, 8), boxShadow: '0 10px 22px rgba(0,0,0,0.3)'}} />
                );
              })}
              <div style={{position: 'absolute', left: 120, top: 220, transform: `scale(${prog(f, 44, 10)})`, padding: '8px 24px', borderRadius: 30, background: '#3BA55C'}}>
                <Text dark size={30} weight={900}>✓ ترتّبت</Text>
              </div>
            </div>
          </div>
          {/* Duet: إشعار 7 الصبح */}
          <div style={{position: 'absolute', top: 600, left: 0, width: 540, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, direction: 'ltr', transform: `scale(${aIn})`}}>
              <DuetIcon size={80} />
              <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 44, color: ORANGE}}>Duet</div>
            </div>
            <div style={{position: 'relative', width: 440, height: 520, marginTop: 30, borderRadius: 50, background: '#0E0E0F', border: '6px solid #333', overflow: 'hidden'}}>
              <div style={{position: 'absolute', top: 36, left: 0, right: 0, textAlign: 'center', fontFamily: 'Arial', fontWeight: 700, fontSize: 96, color: '#fff', direction: 'ltr', letterSpacing: -2}}>7:00</div>
              <div style={{position: 'absolute', top: 200, left: 20, right: 20, borderRadius: 26, background: 'rgba(250,247,242,0.96)', padding: '16px 18px', transform: `translateY(${(1 - notif) * -260 + shake}px)`, opacity: notif}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, direction: 'ltr'}}>
                  <Img src={staticFile('duet/appmark.png')} style={{width: 54, height: 54, borderRadius: 14}} />
                  <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 24, color: '#1C1B1D'}}>Claude Duet</div>
                </div>
                <Text dark={false} size={30} weight={800}>صباح الخير ☕</Text>
                <div style={{opacity: prog(f, 70, 8)}}>
                  <Text dark={false} size={26} weight={700} color="#8A817A">٣ أشياء مهمة اليوم</Text>
                </div>
              </div>
            </div>
          </div>
          {/* النص الكبير */}
          <BigLine at={3} top={250} size={92}>وكيل يفهم <Hi c="#9DBBF5">حياتك؟</Hi></BigLine>
          <BigLine at={52} top={390} size={92}>ولا يرتّب <Hi c={RD}>يومك؟</Hi></BigLine>
        </div>
      ) : null}

      {/* ===== ب ===== */}
      {f >= HOOK_B - 4 && f < HOOK_C + 8 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - bOut, filter: `blur(${bOut * 14}px)`, transform: `scale(${1 - bOut * 0.1})`}}>
          <BigLine at={HOOK_B + 2} top={330} size={104}><span style={{color: '#9DBBF5'}}>Muse</span> ولا</BigLine>
          <BigLine at={HOOK_B + 10} top={480} size={104}><Hi c={RD}>Claude&nbsp;Duet؟</Hi></BigLine>
          <div style={{position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60, direction: 'rtl'}}>
            <div style={{transform: `translateX(${(1 - mIn) * 600 - clash}px) rotate(${-6 + Math.sin(f / 9) * 4}deg) scale(${mIn * swap})`, opacity: mIn}}>
              <MuseTile size={300} />
            </div>
            <VsBadge at={HOOK_B + 14} dark />
            <div style={{transform: `translateX(${(1 - dIn) * -600 + clash}px) rotate(${6 + Math.sin(f / 9 + 1) * 4}deg) scale(${dIn * swap})`, opacity: dIn}}>
              <DuetIcon size={300} />
            </div>
          </div>
          <div style={{position: 'absolute', top: 1200, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 260, direction: 'rtl', opacity: prog(f, HOOK_B + 24, 10)}}>
            <Mono color="#9DBBF5" size={30}>META</Mono>
            <Mono color={ORANGE} size={30}>ANTHROPIC</Mono>
          </div>
        </div>
      ) : null}

      {/* ===== ج ===== */}
      {f >= HOOK_C - 4 ? (
        <>
          <BigLine at={HOOK_C + 2} top={560} size={92}>
            الفرق مو منو{' '}
            <span style={{position: 'relative', display: 'inline-block', color: 'rgba(246,240,234,0.55)'}}>
              أذكى…
              <span style={{position: 'absolute', left: -6, top: '52%', height: 10, width: `${strike * 104}%`, background: RD, borderRadius: 5, right: 'auto'}} />
            </span>
          </BigLine>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${pulse})`}}>
            <BigLine at={HOOK_C + 52} top={780} size={120}>الفرق منو <Hi c={RD}>يناسبك</Hi></BigLine>
          </div>
          <div style={{position: 'absolute', top: 1090, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40, direction: 'rtl', opacity: prog(f, HOOK_C + 64, 10)}}>
            <div style={{transform: `translateY(${Math.sin(f / 6) * 10}px)`}}><MuseTile size={120} /></div>
            <div style={{transform: `translateY(${Math.sin(f / 6 + 2) * 10}px)`}}><DuetIcon size={120} /></div>
          </div>
        </>
      ) : null}
    </>
  );
};

// 02 — الشركة والذكاء
const Brain: React.FC<S> = ({dark}) => (
  <Compare
    dark={dark}
    title="*منو وراه؟"
    h={420}
    muse={{who: 'muse', at: 1, lines: ['من شركة Meta'], gap: 12}}
    duet={{who: 'duet', at: 63, lines: ['من شركة Anthropic', 'مبني على Claude Opus 5.5'], gap: 12}}
  />
);

// 03 — وين تلقونه
const Where: React.FC<S> = ({dark}) => (
  <Compare
    dark={dark}
    title="وين *تلقونه؟"
    muse={{
      who: 'muse', at: 9, gap: 40,
      big: <Img src={staticFile('muse/ui/share.png')} style={{width: 380, height: 220, objectFit: 'cover', objectPosition: '50% 78%', borderRadius: 20}} />,
      lines: ['داخل إنستقرام من سهم المشاركة', 'وله تطبيق خاص… وللماك'],
    }}
    duet={{
      who: 'duet', at: 170, gap: 30,
      big: <Img src={staticFile('duet/morning.png')} style={{width: 380, height: 220, objectFit: 'cover', objectPosition: '50% 8%', borderRadius: 20}} />,
      lines: ['تطبيق خاص: آيفون، أندرويد، ويب', 'ومربوط بحسابكم في Claude'],
    }}
  />
);

// 04 — منو يبادر
const Who: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const arrow = (rev: boolean, at: number, c: string) => {
    const p = prog(f, at, 20, EIO);
    return (
      <svg width={300} height={50} style={{transform: rev ? 'scaleX(-1)' : undefined}}>
        <line x1={0} y1={25} x2={280 * p} y2={25} stroke={c} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
        <path d="M 274 9 L 300 25 L 274 41" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
      </svg>
    );
  };
  const rows = [
    {at: 50, icon: <MuseTile size={120} />, name: 'Muse', txt: 'انتو تعطونه المهمة', c: BLUE, rev: false},
    {at: 120, icon: <DuetIcon size={120} />, name: 'Duet', txt: 'اهو يبادر ويدز لكم', c: ORANGE, rev: true},
  ];
  return (
    <>
      <Headline dark={dark} text="الفرق *الأكبر: منو يبدأ؟" size={74} top={290} at={6} stagger={5} />
      <div style={{position: 'absolute', top: 560, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 46}}>
        {rows.map((r, k) => (
          <Rise key={k} at={r.at} dy={70}>
            <div style={{borderRadius: 36, background: t.card, border: `3px solid ${r.c}`, padding: '34px 40px', boxShadow: '0 24px 50px rgba(0,0,0,0.25)'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'ltr'}}>
                <Img src={staticFile(BRAND.avatar)} style={{width: 120, height: 120, borderRadius: 60, border: `4px solid ${t.line}`}} />
                {arrow(r.rev, r.at + 12, r.c)}
                {r.icon}
              </div>
              <div style={{display: 'flex', justifyContent: 'center', gap: 14, marginTop: 24, alignItems: 'baseline'}}>
                <Text dark={dark} size={46} weight={900} color={r.c === BLUE && dark ? '#7FA8F0' : r.c}>{r.name}:</Text>
                <Text dark={dark} size={46} weight={800}>{r.txt}</Text>
              </div>
            </div>
          </Rise>
        ))}
      </div>
      <Rise at={214} style={abs(1360)}>
        <Text dark={dark} size={36} weight={700} color={t.sub}>Duet يدز لكم ملخص كل صباح ويشيّك كل كم ساعة</Text>
      </Rise>
    </>
  );
};

// 05 — شنو أقوى فيه
const Strong: React.FC<S> = ({dark}) => (
  <Compare
    dark={dark}
    title="كل واحد *شاطر في شي"
    muse={{who: 'muse', at: 2, gap: 42, lines: ['يرتب محفوظات إنستقرام', 'خطط سفر من البوستات', 'الوصفة ← قائمة مشتريات', 'يدوّر لكم خصومات']}}
    duet={{who: 'duet', at: 252, gap: 24, lines: ['الإيميل والمواعيد والشغل', 'أكثر من ٦٠٠٠ أداة', 'جداول وداشبوردات', 'يكمّل وجهازكم طافي']}}
  />
);

// 06 — الأمان
const Safe: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  return (
    <Compare
      dark={dark}
      title="الثنين *ما يسوون شي إلا بموافقتكم"
      h={640}
      top={600}
      muse={{who: 'muse', at: 106, gap: 30, lines: ['ما ينشر ولا يرسل بدون إذنكم', 'تقدرون تخلونه ينسى أو يتراجع']}}
      duet={{who: 'duet', at: 226, gap: 40, lines: ['ما يشوف كلمات المرور', 'ولا يتداول أسهم أو يحوّل فلوس']}}
      foot={
        <Rise at={48} scale={0.6} style={abs(1300)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 34px', borderRadius: 40, background: t.card, border: `2px solid ${t.line}`}}>
            <Mark ok color="#3BA55C" size={40} p={prog(f, 24, 12)} />
            <Text dark={dark} size={36} weight={900}>إرسال، دفع، حذف… كله يستأذن</Text>
          </div>
        </Rise>
      }
    />
  );
};

// 07 — السعر
const Price: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const big = (s: string, c: string) => <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 92, color: c, direction: 'ltr'}}>{s}</div>;
  return (
    <Compare
      dark={dark}
      title="وكم *سعره؟"
      h={760}
      muse={{who: 'muse', at: 18, gap: 60, big: big('Free', dark ? '#7FA8F0' : BLUE), lines: ['فيه نسخة مجانية', 'والمدفوع ٢٠ أو ١٠٠ دولار بالشهر']}}
      duet={{who: 'duet', at: 171, gap: 40, big: big('$20+', ORANGE), lines: ['ما فيه مجاني', 'يي مع اشتراك Claude', 'Pro أو Max']}}
      foot={
        <Rise at={262} style={abs(1360)}>
          <Text dark={dark} size={34} weight={700} color={t.sub}>Duet يصرف من حدود اشتراككم في Claude</Text>
        </Rise>
      }
    />
  );
};

// 08 — وين متوفر
const Where2: React.FC<S> = ({dark}) => (
  <Compare
    dark={dark}
    title="والثنين *متوفرين الحين *بالكويت!"
    h={680}
    muse={{who: 'muse', at: 78, gap: 20, lines: ['متوفر الحين بالكويت ✓', 'داخل إنستقرام وبتطبيقه']}}
    duet={{who: 'duet', at: 163, gap: 20, lines: ['متوفر الحين بالكويت ✓', 'لمشتركين Claude Pro أو Max']}}
  />
);

// 09 — الخلاصة
const Verdict: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const rows = [
    {at: 44, icon: <MuseTile size={130} />, k: 'حياتكم وإنستقرام', v: 'Muse', c: BLUE},
    {at: 163, icon: <DuetIcon size={130} />, k: 'شغلكم وتنظيم يومكم', v: 'Duet', c: ORANGE},
  ];
  return (
    <>
      <Headline dark={dark} text="الخلاصة؟ *شنو تبون منه" size={80} top={300} at={6} stagger={6} />
      <div style={{position: 'absolute', top: 600, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 40}}>
        {rows.map((r, k) => (
          <Rise key={k} at={r.at} dy={60} scale={0.85}>
            <div style={{display: 'flex', alignItems: 'center', gap: 34, padding: '34px 40px', borderRadius: 36, background: t.card, border: `4px solid ${r.c}`, boxShadow: '0 24px 50px rgba(0,0,0,0.25)'}}>
              {r.icon}
              <div>
                <Text dark={dark} size={40} weight={700} color={t.sub}>{r.k}</Text>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
                  <Text dark={dark} size={44} weight={900}>←</Text>
                  <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 72, color: r.c === BLUE && dark ? '#7FA8F0' : r.c}}>{r.v}</div>
                </div>
              </div>
            </div>
          </Rise>
        ))}
      </div>
      <Rise at={262} style={abs(1310)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'ltr'}}>
          <ClaudeTile size={70} />
          <Text dark={dark} size={36} weight={800} color={t.sub}>وإذا عندكم Claude… Duet يعرفكم من البداية</Text>
        </div>
      </Rise>
    </>
  );
};

// 10 — الخاتمة
const End: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useF();
  const ring = prog(f, 2, 26, EIO);
  return (
    <div style={abs(540, {flexDirection: 'column', alignItems: 'center'})}>
      <Rise at={0} scale={0.8} blur={10}>
        <div style={{position: 'relative', width: 320, height: 320}}>
          <Img src={staticFile(BRAND.avatar)} style={{width: 300, height: 300, borderRadius: 150, position: 'absolute', top: 10, left: 10}} />
          <svg width={320} height={320} style={{position: 'absolute', top: 0, left: 0}}>
            <circle cx={160} cy={160} r={154} fill="none" stroke={t.red} strokeWidth={7} strokeDasharray={968} strokeDashoffset={968 * (1 - ring)} transform="rotate(-90 160 160)" />
          </svg>
        </div>
      </Rise>
      <Rise at={10} style={{marginTop: 60}}>
        <Text dark={dark} size={86} weight={900}>{BRAND.name}</Text>
      </Rise>
      <Rise at={16} style={{marginTop: 34, display: 'flex', gap: 20, alignItems: 'center', direction: 'ltr'}}>
        <MuseTile size={70} />
        <Text dark={dark} size={40} weight={900} color={t.red}>VS</Text>
        <DuetIcon size={70} />
      </Rise>
      <Rise at={22} style={{marginTop: 40}}>
        <Text dark={dark} size={36} weight={600} color={t.sub}>انتو مع منو؟ قولوا لي بالتعليقات</Text>
      </Rise>
    </div>
  );
};

// ===== الخط الزمني =====
const VO_SEC = [0, 4.30, 10.08, 9.19, 13.85, 11.16, 11.47, 7.87, 9.34, 2.86];
const VO_AT = 2; // الصوت يبدأ على طول مع المشهد
const HAS_VO = true;
const OV = 8;
type Sc = {C: React.FC<S>; dark: boolean; label: string; vo: number; sec?: number};
const SCENES: Sc[] = [
  {C: Hook, dark: true, label: 'مقارنة', vo: 0, sec: HOOK_FRAMES / 30},
  {C: Brain, dark: false, label: 'منو وراه؟', vo: 1},
  {C: Where, dark: true, label: 'وين تلقونه؟', vo: 2},
  {C: Who, dark: false, label: 'منو يبدأ؟', vo: 3},
  {C: Strong, dark: true, label: 'شنو يسوي؟', vo: 4},
  {C: Safe, dark: false, label: 'الأمان', vo: 5},
  {C: Price, dark: true, label: 'السعر', vo: 6},
  {C: Where2, dark: false, label: 'التوفر', vo: 7},
  {C: Verdict, dark: true, label: 'الخلاصة', vo: 8},
  {C: End, dark: false, label: 'تابعوني', vo: 9, sec: 4},
];
const timeline = () => {
  let at = 0;
  return SCENES.map((s) => {
    const frames = Math.max(Math.round((s.sec ?? 0) * FPS), VO_AT + Math.ceil(VO_SEC[s.vo] * FPS) + 2);
    const r = {...s, start: at, frames};
    at += frames;
    return r;
  });
};
export const totalFrames = () => {
  const tl = timeline();
  const l = tl[tl.length - 1];
  return l.start + l.frames;
};

const Shell: React.FC<{frames: number; first: boolean; last: boolean; children: React.ReactNode}> = ({frames, first, last, children}) => {
  const f = useCurrentFrame();
  const inP = first ? 1 : interpolate(f, [0, OV], [0, 1], clamp);
  const outP = last ? 0 : interpolate(f, [frames, frames + OV], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: inP, filter: `blur(${(1 - inP) * 18 + outP * 22}px)`, transform: `scale(${1 + (1 - inP) * 0.04 - outP * 0.03})`}}>
      {children}
    </AbsoluteFill>
  );
};

const POPS: [number, number][] = [
  [0, 12], [0, 44], [0, 52], [0, 92], [0, 104], [0, 178], [0, 198], [1, 1], [1, 63], [2, 9], [2, 170], [3, 50], [3, 120], [4, 2], [4, 252], [5, 55], [5, 106], [5, 226],
  [6, 18], [6, 171], [7, 78], [7, 163], [8, 44], [8, 163],
];

export const MuseVsDuet: React.FC = () => {
  const tl = timeline();
  const total = totalFrames();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {tl.map((s, i) => {
        const first = i === 0;
        const last = i === tl.length - 1;
        return (
          <Sequence key={i} from={s.start} durationInFrames={s.frames + (last ? 0 : OV)}>
            <Shell frames={s.frames} first={first} last={last}>
              <Backdrop dark={s.dark} />
              <Pace.Provider value={1}>
                <s.C dark={s.dark} />
              </Pace.Provider>
              <Hud dark={s.dark} num={String(i + 1)} label={s.label} globalFrom={s.start} />
            </Shell>
          </Sequence>
        );
      })}
      {/* صوت الهوك بتسجيلها الجديد (public/vs/jenan2): ثلاث جمل على الأجزاء الثلاثة */}
      <Sequence from={2} durationInFrames={HOOK_B}>
        <Audio src={staticFile('vs/jenan2/vo00.mp3')} />
      </Sequence>
      <Sequence from={HOOK_B} durationInFrames={HOOK_C - HOOK_B + 4}>
        <Audio src={staticFile('vs/jenan2/vo01.mp3')} />
      </Sequence>
      <Sequence from={HOOK_C} durationInFrames={HOOK_FRAMES - HOOK_C + 6}>
        <Audio src={staticFile('vs/jenan2/vo02.mp3')} />
      </Sequence>
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.3} />
      </Sequence>
      {[HOOK_B, HOOK_C].map((x) => (
        <Sequence key={`hw${x}`} from={x - 4} durationInFrames={30}>
          <Audio src={staticFile('sfx/swoosh-up.wav')} volume={0.25} />
        </Sequence>
      ))}
      {tl.map((s, i) =>
        !HAS_VO || i === 0 ? null : (
          <Sequence key={`v${i}`} from={s.start + VO_AT} durationInFrames={Math.ceil(VO_SEC[s.vo] * FPS) + 6}>
            <Audio src={staticFile(`vs/jenan2/vo${String(s.vo + 2).padStart(2, '0')}.mp3`)} />
          </Sequence>
        ),
      )}
      <Audio src={staticFile('motion/bed.mp3')} loop volume={(f) => (HAS_VO ? 0.26 : 0.7) * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)} />
      {POPS.map(([sc, at], i) => (
        <Sequence key={`p${i}`} from={tl[sc].start + at} durationInFrames={20}>
          <Audio src={staticFile('sfx/es-pop.mp3')} volume={0.5} />
        </Sequence>
      ))}
      <Sequence from={tl[8].start + 6} durationInFrames={60}>
        <Audio src={staticFile('sfx/impact.wav')} volume={0.35} />
      </Sequence>
      {tl.slice(1).map((s, i) => (
        <Sequence key={`w${i}`} from={s.start - 4} durationInFrames={30}>
          <Audio src={staticFile(s.dark !== tl[i].dark ? 'sfx/whoosh.wav' : 'sfx/swoosh-up.wav')} volume={0.18} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
