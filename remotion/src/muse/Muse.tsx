// «Muse» — وكيل الذكاء الاصطناعي الجديد في إنستقرام
// بهوية إنستقرام أ. جنان المعيبف: مشاهد ورقية كريمية وداكنة بالتناوب، تيراكوتا، هيدر بصورتها واسمها (src/motion/kit)
// المعلومات من فيديو مرجعي، والختام: صار متوفر + علامته في إنستقرام + تطبيق تنزله
// التعليق الصوتي: بصوت أ. جنان (السكربت: scripts/muse-voiceover.md)، مقصوص جملة جملة في public/muse/jenan
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, BigNum, clamp, EIO, FPS, Headline, Hud, Mark, Mono, prog, Rise, Tag, Text, theme} from '../motion/kit';
import {BRAND} from '../motion/brand';
import {Pace, useF} from '../motion/pace';

export {FPS, HEIGHT, WIDTH} from '../motion/kit';

type S = {dark: boolean};
const abs = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...extra});

// ===== عناصر الواجهة =====
// أيقونة Muse (الدائرة الزرقاء بحرف m) مرسومة من جديد عشان تطلع واضحة
export const MuseIcon: React.FC<{size?: number}> = ({size = 62}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={50} fill="#0A47A8" />
    <path d="M30 60 C31 50 33 42 36 42 C40 42 37 58 40 58 C43 58 44 42 49 42 C53 42 51 58 55 58 C58 58 60 44 64 44 C67 44 66 56 70 56" fill="none" stroke="#E8EEF8" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// شخصية Muse مقصوصة من الفيديو — تنط وتطفو وتتمايل
export const Mascot: React.FC<{at: number; w?: number; hello?: string; flip?: boolean}> = ({at, w = 380, hello, flip}) => {
  const f = useF();
  const t = Math.max(0, f - at);
  const pop = f < at ? 0 : 1 - Math.exp(-t / 5) * Math.cos(t / 2.6); // نطة بمرونة
  const sq = f < at ? 1 : 1 + Math.exp(-t / 6) * Math.sin(t / 2.2) * 0.12; // ضغط ومط
  const float = Math.sin(t / 14) * 12;
  const tilt = Math.sin(t / 18) * 4 + (t < 30 ? Math.sin(t / 3) * 6 * (1 - t / 30) : 0);
  const h = w * (421 / 352);
  const bubble = prog(f, at + 18, 14);
  return (
    <div style={{position: 'relative', width: w, height: h}}>
            <Img
        src={staticFile('muse/mascot.png')}
        style={{
          width: w, height: h, transformOrigin: '50% 100%', opacity: Math.min(1, pop * 2),
          transform: `translateY(${(1 - pop) * 200 + float}px) rotate(${tilt}deg) scale(${(flip ? -1 : 1) * pop * (2 - sq)}, ${pop * sq})`,
          WebkitMaskImage: 'linear-gradient(to bottom, black 62%, transparent 97%)',
        }}
      />
      {hello ? (
        <div
          style={{
            position: 'absolute', top: -30, [flip ? 'left' : 'right']: -120, padding: '12px 26px', borderRadius: 26, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            transform: `scale(${bubble}) translateY(${float * 0.5}px)`, opacity: bubble, fontFamily: 'Arial', fontWeight: 900, fontSize: 34, color: '#1C1B1D', whiteSpace: 'nowrap',
          }}
        >
          {hello}
        </div>
      ) : null}
    </div>
  );
};

// لقطة شاشة حقيقية من الفيديو المرجعي داخل كرت بحواف دائرية
const Shot: React.FC<{src: string; w: number; r?: number; style?: React.CSSProperties}> = ({src, w, r = 40, style}) => (
  <Img src={staticFile(`muse/ui/${src}.png`)} style={{width: w, borderRadius: r, boxShadow: '0 30px 70px rgba(0,0,0,0.35)', display: 'block', ...style}} />
);

const Caption: React.FC<{dark: boolean; at: number; top: number; children: React.ReactNode}> = ({dark, at, top, children}) => (
  <Rise at={at} style={abs(top)}>
    <Text dark={dark} size={26} weight={700} color={theme(dark).sub}>
      {children}
    </Text>
  </Rise>
);

const Chip: React.FC<{dark: boolean; children: React.ReactNode; red?: boolean}> = ({dark, children, red}) => {
  const t = theme(dark);
  return (
    <div style={{padding: '10px 26px', borderRadius: 40, background: red ? t.red : t.card, border: `2px solid ${red ? t.red : t.line}`, boxShadow: '0 8px 20px rgba(0,0,0,0.08)'}}>
      <Text dark={dark} size={30} weight={900} color={red ? '#fff' : t.fg}>
        {children}
      </Text>
    </div>
  );
};

// صف المشاركة بإنستقرام مع خيار Muse
const ShareRow: React.FC<{at: number; pulse?: boolean}> = ({at, pulse}) => {
  const f = useF();
  const p = prog(f, at, 16);
  const ring = (f % 36) / 36;
  return (
    <div style={{display: 'flex', direction: 'ltr', gap: 22, alignItems: 'flex-start'}}>
      {[0, 1, 2, 3].map((k) =>
        k === 1 ? (
          <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${0.4 + 0.6 * p})`, opacity: p}}>
            <div style={{position: 'relative'}}>
              {pulse ? <div style={{position: 'absolute', inset: -10 - ring * 16, borderRadius: '50%', border: `4px solid ${BRAND.accent}`, opacity: 1 - ring}} /> : null}
              <MuseIcon size={62} />
            </div>
            <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 18, color: '#1C1B1D'}}>Muse</div>
          </div>
        ) : (
          <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div style={{width: 62, height: 62, borderRadius: 31, background: k === 2 ? '#25D366' : '#ECE6E0'}} />
            <div style={{width: 44, height: 8, borderRadius: 4, background: '#ECE6E0', marginTop: 6}} />
          </div>
        ),
      )}
    </div>
  );
};

// ===== المشاهد =====

// 01 — الهوك: شخصية Muse تطلع وتسلّم
const Hook: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  return (
    <>
      <Headline dark={dark} text="شنو سالفة الخيار *الجديد في إنستقرام؟" size={78} top={300} at={6} stagger={5} />
      <div style={abs(760)}>
        <Mascot at={10} w={420} hello="Hi!" />
      </div>
      <Rise at={30} scale={0.5} style={{position: 'absolute', top: 760, left: 150}}>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 150, color: t.red, transform: `rotate(${Math.sin(f / 10) * 8}deg)`}}>؟</div>
      </Rise>
    </>
  );
};

// 02 — سهم المشاركة ← Muse (لقطة حقيقية)
const Share: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const ring = (f % 34) / 34;
  const zoom = prog(f, 40, 40, EIO);
  // مكان أيقونة Muse داخل الصورة (1152×1200) = (536, 972)
  const W = 860;
  const k = W / 1152;
  return (
    <>
      <Headline dark={dark} text="اضغطوا سهم *المشاركة… وبتلقون خيار جديد اسمه *Muse" size={62} top={250} at={8} stagger={4} />
      <Rise at={0} dy={80} style={abs(560)}>
        <div style={{width: W, height: 900 * k + 150, overflow: 'hidden', borderRadius: 48, position: 'relative', boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', left: 0, top: -300 * k, width: W, transformOrigin: `${536 * k}px ${972 * k}px`, transform: `scale(${1 + zoom * 0.35})`}}>
            <Img src={staticFile('muse/ui/share.png')} style={{width: W}} />
            <div style={{position: 'absolute', left: 536 * k - 60, top: 972 * k - 60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${BRAND.accentOnDark}`, opacity: prog(f, 36, 8), transform: `scale(${1 + ring * 0.35})`, boxShadow: `0 0 30px rgba(${BRAND.accentRgb},0.8)`}} />
          </div>
        </div>
      </Rise>
      <Rise at={70} scale={0.6} style={abs(1480)}>
        <Chip dark={dark} red>✳ خيار جديد: Muse</Chip>
      </Rise>
    </>
  );
};

// 03 — شنو هو؟ (شاشة Muse الحقيقية + الشخصية)
const What: React.FC<S> = ({dark}) => {
  const f = useF();
  return (
    <>
      <Headline dark={dark} text="*Muse وكيل *ذكاء اصطناعي أطلقته شركة *Meta" size={66} top={280} at={6} stagger={5} />
      <Rise at={4} dx={-80} dy={0} style={{position: 'absolute', top: 560, left: 110}}>
        <div style={{transform: `perspective(1400px) rotateY(${14 - 6 * prog(f, 4, 60)}deg)`}}>
          <Shot src="onboard" w={420} r={56} />
        </div>
      </Rise>
      <div style={{position: 'absolute', top: 900, right: 70}}>
        <Mascot at={26} w={330} flip />
      </div>
      <Rise at={50} style={abs(1440, {gap: 22})}>
        <Chip dark={dark}>AI Agent</Chip>
        <Chip dark={dark} red>Meta</Chip>
      </Rise>
    </>
  );
};

// 04 — أوامر وينفذها (ديمو رسمي: نموذج + تسوّق)
const Does: React.FC<S> = ({dark}) => {
  const f = useF();
  const sw = prog(f, 86, 24, EIO);
  return (
    <>
      <BigNum dark={dark} n="01" top={250} />
      <Tag dark={dark} ar="أولاً" en="AGENT" at={0} top={290} />
      <Headline dark={dark} text="تعطونه *أوامر من أي جهاز… وهو *ينفذها بدون ما تتدخلون" size={58} top={360} at={10} stagger={4} />
      <Rise at={14} dy={90} style={{position: 'absolute', top: 640, left: 110 + sw * 0}}>
        <div style={{transform: `rotate(${-5 + sw * -2}deg) scale(${1 - sw * 0.12}) translateX(${-sw * 40}px)`, opacity: 1 - sw * 0.25}}>
          <Shot src="task" w={410} r={54} />
        </div>
      </Rise>
      <div style={{position: 'absolute', top: 660, right: 100, transform: `translateX(${(1 - sw) * 700}px) rotate(${4 * sw}deg)`, opacity: sw}}>
        <Shot src="shop2" w={410} r={54} />
      </div>
      <Caption dark={dark} at={30} top={1535}>ديمو رسمي · تعبئة نماذج وتسوّق</Caption>
      <Rise at={178} scale={0.7} style={abs(1600)}>
        <Chip dark={dark} red>الشراء والإرسال يحتاجون موافقتكم</Chip>
      </Rise>
    </>
  );
};

// 05 — المحفوظات
const Saved: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const sort = prog(f, 46, 40, EIO);
  const cols = ['#F3E3DC', '#1C1B1D', '#D9A441', '#C44C3C', '#F3E3DC', '#1C1B1D'];
  return (
    <>
      <BigNum dark={dark} n="02" top={250} />
      <Tag dark={dark} ar="ثانياً" en="SAVED" at={0} top={290} />
      <Headline dark={dark} text="وداخل إنستقرام يرتب لكم *المحفوظات" size={64} top={360} at={8} stagger={4} />
      <div style={{position: 'absolute', top: 640, left: 0, width: 1080, height: 800}}>
        {['أفكار', 'وصفات'].map((n, k) => (
          <Rise key={n} at={28 + k * 6} style={{position: 'absolute', left: 120 + k * 450, top: 420, width: 390}}>
            <div style={{height: 260, borderRadius: 28, background: t.card, border: `3px solid ${k ? t.line : t.red}`, boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}} />
            <Text dark={dark} size={34} weight={900} style={{textAlign: 'center', marginTop: 16}} color={k ? t.fg : t.red}>{n}</Text>
          </Rise>
        ))}
        {cols.map((c, k) => {
          const sx = 120 + random(`sx${k}`) * 760;
          const sy = 20 + random(`sy${k}`) * 260;
          const folder = k % 2;
          const slot = Math.floor(k / 2);
          const tx = 150 + folder * 450 + slot * 112;
          const ty = 470;
          const kk = interpolate(sort, [slot * 0.12, 0.62 + slot * 0.12], [0, 1], {...clamp, easing: EIO});
          const rot = (random(`r${k}`) - 0.5) * 30 * (1 - kk);
          return (
            <div
              key={k}
              style={{
                position: 'absolute', left: sx + (tx - sx) * kk, top: sy + (ty - sy) * kk, width: 100, height: 130, borderRadius: 14, background: c,
                boxShadow: '0 10px 24px rgba(0,0,0,0.18)', transform: `rotate(${rot}deg) scale(${1 - 0.15 * kk})`, opacity: prog(f, 4 + k * 4, 10),
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff',
              }}
            >
              <svg width={34} height={40} viewBox="0 0 24 28"><path d="M3 2 h18 v24 l-9 -7 l-9 7Z" fill={c === '#1C1B1D' || c === '#C44C3C' ? '#fff' : '#1C1B1D'} opacity={0.85} /></svg>
            </div>
          );
        })}
      </div>
    </>
  );
};

// 06 — يحلل حسابك (ديمو رسمي)
const Analyze: React.FC<S> = ({dark}) => {
  const f = useF();
  const z = prog(f, 30, 120, EIO);
  return (
    <>
      <BigNum dark={dark} n="03" top={250} />
      <Tag dark={dark} ar="ثالثاً" en="INSIGHTS" at={0} top={290} />
      <Headline dark={dark} text="يحلل حسابكم… يشوف *أنجح فيديوهاتكم ويقترح عليكم *أفكار أكثر منها" size={54} top={360} at={8} stagger={3} />
      <Rise at={12} dy={60} style={abs(660)}>
        <div style={{width: 900, height: 700, borderRadius: 36, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.4)', background: '#fff'}}>
          <Img src={staticFile('muse/ui/insight.png')} style={{width: 900, transformOrigin: '50% 60%', transform: `scale(${1 + z * 0.45})`}} />
        </div>
      </Rise>
      <Caption dark={dark} at={24} top={1385}>ديمو رسمي · بعد ربط الحساب الاحترافي</Caption>
      <div style={abs(1450, {gap: 18})}>
        {['فكرة ١', 'فكرة ٢', 'فكرة ٣'].map((x, k) => (
          <Rise key={x} at={110 + k * 10} scale={0.6}>
            <Chip dark={dark} red={k === 0}>✳ {x}</Chip>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 07 — يفهم متابعينك
const Followers: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const n = 8;
  return (
    <>
      <BigNum dark={dark} n="04" top={250} />
      <Tag dark={dark} ar="رابعاً" en="AUDIENCE" at={0} top={290} />
      <Headline dark={dark} text="يعرف شنو يبون *متابعينكم بالضبط… ويقترح لكم شنو تسوون لهم" size={56} top={360} at={8} stagger={3} />
      <div style={{position: 'absolute', top: 700, left: 140, width: 800, height: 640}}>
        <svg width={800} height={640} style={{position: 'absolute'}}>
          <circle cx={400} cy={320} r={250} fill="none" stroke={t.line} strokeWidth={2} strokeDasharray="4 10" />
        </svg>
        <Rise at={2} scale={0.5} style={{position: 'absolute', left: 310, top: 230}}>
          <Img src={staticFile(BRAND.avatar)} style={{width: 180, height: 180, borderRadius: 90, border: `6px solid ${t.red}`}} />
        </Rise>
        {new Array(n).fill(0).map((_, k) => {
          const a = (k / n) * Math.PI * 2 - Math.PI / 2;
          const x = 400 + Math.cos(a) * 250;
          const y = 320 + Math.sin(a) * 250;
          const s = prog(f, 10 + k * 3, 12);
          const tt = ((((f - 36 - k * 6) % 48) + 48) % 48) / 48;
          const show = f > 36 + k * 6;
          return (
            <React.Fragment key={k}>
              <div style={{position: 'absolute', left: x - 38, top: y - 38, width: 76, height: 76, borderRadius: 38, background: t.card, border: `3px solid ${t.line}`, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.12)'}}>
                <svg width={40} height={40} viewBox="0 0 24 24" fill={t.sub}><circle cx={12} cy={8} r={4.5} /><path d="M3 21 c1 -5 5 -7 9 -7 s8 2 9 7Z" /></svg>
              </div>
              {show ? (
                <svg width={30} height={30} viewBox="0 0 24 24" style={{position: 'absolute', left: x + (400 - x) * tt - 15, top: y + (320 - y) * tt - 15, opacity: Math.sin(tt * Math.PI)}}>
                  <path d="M12 21 C5 15 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 7 -10 13Z" fill={t.red} />
                </svg>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
      <Rise at={88} scale={0.7} style={abs(1400)}>
        <Chip dark={dark} red>✳ اقتراح: محتوى يناسبهم</Chip>
      </Rise>
    </>
  );
};

// 08 — صار متوفر
const Available: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const markAt = 76; // «بتشوف علامته موجودة في إنستقرام»
  const appAt = 146; // «وتقدر تنزّل التطبيق»
  const bob = Math.sin(f / 6) * 8;
  return (
    <>
      <Headline dark={dark} text="والحين *Muse صار *متوفر!" size={92} top={290} at={6} stagger={6} />
      <div style={abs(1290)}>
        <Mascot at={180} w={300} hello="جرّبوني!" />
      </div>
      <div style={{position: 'absolute', top: 620, left: 60, right: 60, display: 'flex', direction: 'rtl', gap: 30}}>
        {[
          {at: markAt, t: 'بتشوفون علامته في إنستقرام', s: 'INSTAGRAM'},
          {at: appAt, t: 'نزّلوا التطبيق وجرّبوه', s: 'DOWNLOAD'},
        ].map((c, k) => (
          <Rise key={k} at={c.at} dy={90} scale={0.8} style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 34, background: t.card, border: `2px solid ${k ? t.red : t.line}`, padding: '40px 20px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.3)'}}>
              <div style={{height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {k === 0 ? (
                  <div style={{background: '#fff', borderRadius: 30, padding: '30px 26px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', transform: 'scale(0.92)'}}>
                    <ShareRow at={markAt} pulse />
                  </div>
                ) : (
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
                    <div style={{borderRadius: 40, overflow: 'hidden', width: 170, height: 170, background: '#0A47A8', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(10,71,168,0.4)'}}><MuseIcon size={150} /></div>
                    <div style={{width: 74, height: 74, borderRadius: 37, background: t.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${bob}px)`}}>
                      <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4 V17 M6 11 L12 17 L18 11 M5 21 H19" /></svg>
                    </div>
                  </div>
                )}
              </div>
              <Text dark={dark} size={40} weight={900} style={{textAlign: 'center', marginTop: 20}}>{c.t}</Text>
              <Mono color={t.red} size={18} style={{marginTop: 10}}>{c.s}</Mono>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 09 — الخاتمة
const End: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const f = useF();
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
        <Text dark={dark} size={86} weight={900}>{BRAND.name}</Text>
      </Rise>
      <Rise at={16} style={{marginTop: 34}}>
        <Text dark={dark} size={40} weight={900} color={t.red}>✳ جديد الذكاء الاصطناعي</Text>
      </Rise>
      <Rise at={22} style={{marginTop: 40}}>
        <Text dark={dark} size={36} weight={600} color={t.sub}>جرّبوه… وقولوا لي رايكم بالتعليقات</Text>
      </Rise>
    </div>
  );
};

// ===== الخط الزمني: كل مشهد = مقطع صوتي + هامش =====
// مدة كل جملة من تسجيل أ. جنان (public/muse/jenan/vo00..vo08)
const VO_SEC = [2.95, 4.06, 3.62, 8.95, 3.43, 6.0, 4.78, 7.75, 2.5];
const VO_AT = 8;
const HAS_VO = true;
const OV = 8;
type Sc = {C: React.FC<S>; dark: boolean; label: string; vo: number | null; sec?: number};
const SCENES: Sc[] = [
  {C: Hook, dark: false, label: 'جديد إنستقرام', vo: 0},
  {C: Share, dark: true, label: 'وين ألقاه؟', vo: 1},
  {C: What, dark: false, label: 'شنو هو؟', vo: 2},
  {C: Does, dark: true, label: 'شنو يسوي؟', vo: 3},
  {C: Saved, dark: false, label: 'شنو يسوي؟', vo: 4},
  {C: Analyze, dark: true, label: 'شنو يسوي؟', vo: 5},
  {C: Followers, dark: false, label: 'شنو يسوي؟', vo: 6},
  {C: Available, dark: true, label: 'الحين متوفر', vo: 7},
  {C: End, dark: false, label: 'تابعوني', vo: 8, sec: 4},
];
const timeline = () => {
  let at = 0;
  return SCENES.map((s) => {
    const frames = Math.max(Math.round((s.sec ?? 0) * FPS), s.vo === null ? 0 : VO_AT + Math.ceil(VO_SEC[s.vo] * FPS) + 18);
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

// [مشهد، فريم داخل المشهد] لصوت «بوب»
const POPS: [number, number][] = [
  [0, 10], [0, 28], [1, 36], [1, 70], [2, 26], [2, 50], [3, 86], [3, 178], [4, 46], [5, 110], [5, 120], [5, 130], [7, 180], [6, 88], [7, 76], [7, 146],
];

export const Muse: React.FC = () => {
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
      {tl.map((s, i) =>
        s.vo === null || !HAS_VO ? null : (
          <Sequence key={`v${i}`} from={s.start + VO_AT} durationInFrames={Math.ceil(VO_SEC[s.vo] * FPS) + 6}>
            <Audio src={staticFile(`muse/jenan/vo${String(s.vo).padStart(2, '0')}.mp3`)} />
          </Sequence>
        ),
      )}
      <Audio src={staticFile('motion/bed.mp3')} volume={(f) => (HAS_VO ? 0.26 : 0.7) * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)} />
      {POPS.map(([sc, at], i) => (
        <Sequence key={`p${i}`} from={tl[sc].start + at} durationInFrames={20}>
          <Audio src={staticFile('sfx/es-pop.mp3')} volume={0.55} />
        </Sequence>
      ))}
      <Sequence from={tl[7].start + 6} durationInFrames={60}>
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
