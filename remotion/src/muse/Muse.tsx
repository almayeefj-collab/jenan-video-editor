// «Muse» — وكيل الذكاء الاصطناعي الجديد في إنستقرام
// بهوية إنستقرام أ. جنان المعيبف: مشاهد ورقية كريمية وداكنة بالتناوب، تيراكوتا، هيدر بصورتها واسمها (src/motion/kit)
// المعلومات من فيديو مرجعي، والختام: صار متوفر + علامته في إنستقرام + تطبيق تنزله
// التعليق الصوتي: public/muse/vo/vo00..vo07 (ElevenLabs · Brooks عبر Higgsfield)
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, BigNum, clamp, EIO, FPS, Headline, Hud, Mark, Mono, prog, Rise, Tag, Text, theme} from '../motion/kit';
import {AgentIcon} from '../motion/mocks';
import {BRAND} from '../motion/brand';
import {Pace, useF} from '../motion/pace';

export {FPS, HEIGHT, WIDTH} from '../motion/kit';

type S = {dark: boolean};
const abs = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...extra});

// ===== عناصر الواجهة =====
const Phone: React.FC<{w?: number; h?: number; children?: React.ReactNode}> = ({w = 340, h = 600, children}) => (
  <div
    style={{
      width: w, height: h, borderRadius: 46, background: '#fff', position: 'relative', overflow: 'hidden',
      boxShadow: '0 30px 70px rgba(0,0,0,0.28), 0 0 0 10px rgba(28,27,29,0.92)',
    }}
  >
    <div style={{position: 'absolute', top: 14, left: '50%', marginLeft: -50, width: 100, height: 26, borderRadius: 13, background: '#1C1B1D'}} />
    {children}
  </div>
);

const ShareIcon: React.FC<{color: string; size?: number}> = ({color, size = 44}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round">
    <path d="M22 2 L11 13 M22 2 L15 22 L11 13 L2 9 Z" />
  </svg>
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
              <AgentIcon size={62} />
            </div>
            <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 18, color: '#1C1B1D'}}>Muse</div>
          </div>
        ) : (
          <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div style={{width: 62, height: 62, borderRadius: 31, background: '#ECE6E0'}} />
            <div style={{width: 44, height: 8, borderRadius: 4, background: '#ECE6E0', marginTop: 6}} />
          </div>
        ),
      )}
    </div>
  );
};

// ===== المشاهد =====

// 01 — الهوك
const Hook: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  return (
    <>
      <Headline dark={dark} text="شنو سالفة الخيار *الجديد في إنستقرام؟" size={78} top={300} at={6} stagger={5} />
      <Rise at={8} dy={80} style={abs(700)}>
        <div style={{transform: `perspective(1200px) rotateY(${-14 + 8 * prog(f, 8, 50)}deg) rotateX(6deg)`}}>
          <Phone w={330} h={560}>
            <div style={{position: 'absolute', top: 62, left: 20, right: 20, height: 330, borderRadius: 22, background: 'linear-gradient(160deg, #F3E3DC, #E7C9BE)'}} />
            <div style={{position: 'absolute', top: 410, left: 28, display: 'flex', gap: 26, direction: 'ltr', alignItems: 'center'}}>
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#1C1B1D" strokeWidth={2.2}><path d="M12 21 C5 15 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 7 -10 13Z" /></svg>
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#1C1B1D" strokeWidth={2.2}><path d="M21 12 a9 9 0 1 1 -4 -7.5 L21 3 L20 8" /></svg>
              <ShareIcon color="#1C1B1D" size={40} />
            </div>
            <div style={{position: 'absolute', top: 476, left: 28, width: 200, height: 12, borderRadius: 6, background: '#ECE6E0'}} />
            <div style={{position: 'absolute', top: 500, left: 28, width: 140, height: 12, borderRadius: 6, background: '#ECE6E0'}} />
          </Phone>
        </div>
      </Rise>
      <Rise at={26} scale={0.5} style={{position: 'absolute', top: 820, right: 170}}>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 150, color: t.red, transform: `rotate(${Math.sin(f / 10) * 6}deg)`}}>؟</div>
      </Rise>
    </>
  );
};

// 02 — سهم المشاركة ← Muse
const Share: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const tap = prog(f, 30, 10);
  const sheet = prog(f, 42, 18, EIO);
  return (
    <>
      <Headline dark={dark} text="اضغط سهم *المشاركة… وبتلقى خيار جديد اسمه *Muse" size={62} top={250} at={8} stagger={4} />
      <Rise at={0} dy={70} style={abs(620)}>
        <Phone w={420} h={760}>
          <div style={{position: 'absolute', top: 66, left: 24, right: 24, height: 400, borderRadius: 24, background: 'linear-gradient(160deg, #F3E3DC, #E2BFB3)'}} />
          <div style={{position: 'absolute', top: 488, left: 40, transform: `scale(${1 + Math.sin(tap * Math.PI) * 0.35})`}}>
            <ShareIcon color={tap > 0 ? BRAND.accent : '#1C1B1D'} size={48} />
          </div>
          <div style={{position: 'absolute', top: 470, left: 22, width: 84, height: 84, borderRadius: 42, border: `4px solid ${BRAND.accent}`, transform: `scale(${0.4 + tap})`, opacity: f > 30 ? 1 - tap : 0}} />
          <div
            style={{
              position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: '#fff', borderTopLeftRadius: 34, borderTopRightRadius: 34,
              boxShadow: '0 -14px 40px rgba(0,0,0,0.18)', transform: `translateY(${(1 - sheet) * 280}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 34,
            }}
          >
            <div style={{width: 60, height: 7, borderRadius: 4, background: '#DDD5CE'}} />
            <ShareRow at={64} />
          </div>
        </Phone>
      </Rise>
      <Rise at={80} dx={-40} dy={0} style={{position: 'absolute', top: 1140, left: 70}}>
        <Chip dark={dark} red>خيار جديد ✳</Chip>
      </Rise>
      <Mono color={t.sub} size={18} style={{position: 'absolute', top: 1450, left: 0, right: 0, textAlign: 'center', opacity: prog(f, 90, 14)}}>
        SHARE → MUSE
      </Mono>
    </>
  );
};

// 03 — شنو هو؟
const What: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const orbit = (k: number) => f / 40 + (k * Math.PI * 2) / 3;
  return (
    <>
      <Headline dark={dark} text="*Muse وكيل *ذكاء اصطناعي أطلقته شركة *Meta" size={66} top={280} at={6} stagger={5} />
      <div style={abs(700)}>
        <div style={{position: 'relative', width: 560, height: 560}}>
          <svg width={560} height={560} style={{position: 'absolute'}}>
            <circle cx={280} cy={280} r={250} fill="none" stroke={t.red} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="6 12" transform={`rotate(${f * 0.5} 280 280)`} />
            <circle cx={280} cy={280} r={180} fill="none" stroke={t.line} strokeWidth={2} />
          </svg>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{position: 'absolute', left: 280 + Math.cos(orbit(k)) * 250 - 9, top: 280 + Math.sin(orbit(k)) * 250 - 9, width: 18, height: 18, borderRadius: 9, background: k === 1 ? t.fg : t.red, opacity: prog(f, 20 + k * 5, 10)}} />
          ))}
          <Rise at={4} scale={0.3} blur={12} style={{position: 'absolute', left: 170, top: 170}}>
            <AgentIcon size={220} />
          </Rise>
        </div>
      </div>
      <Rise at={50} style={abs(1330, {gap: 22})}>
        <Chip dark={dark}>AI Agent</Chip>
        <Chip dark={dark} red>Meta</Chip>
      </Rise>
    </>
  );
};

// 04 — أوامر وينفذها
const Does: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const tasks = ['يعبّي النماذج', 'يدوّر ويقارن', 'ينجز المهمة'];
  return (
    <>
      <BigNum dark={dark} n="01" top={250} />
      <Tag dark={dark} ar="أولاً" en="AGENT" at={0} top={290} />
      <Headline dark={dark} text="تعطيه *أوامر من أي جهاز… وهو *ينفذها بدون ما تتدخل" size={58} top={360} at={10} stagger={4} />
      <Rise at={14} dy={60} style={abs(730)}>
        <div style={{width: 760, borderRadius: 30, background: t.card, padding: '28px 34px 34px', boxShadow: '0 30px 70px rgba(0,0,0,0.3)', border: `1px solid ${t.line}`}}>
          <div style={{display: 'flex', gap: 10, direction: 'ltr', alignItems: 'center', marginBottom: 26}}>
            {['#E06C5E', '#E3B54A', '#6CBF6A'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
            <div style={{flex: 1}} />
            <AgentIcon size={40} />
            <Mono color={t.sub} size={18}>Muse</Mono>
          </div>
          <Rise at={24} dx={40} dy={0} style={{display: 'flex', justifyContent: 'flex-start', direction: 'rtl'}}>
            <div style={{background: t.red, borderRadius: 24, borderTopRightRadius: 6, padding: '14px 26px'}}>
              <Text dark={dark} size={32} weight={800} color="#fff">خلّص لي هالمهمة عني</Text>
            </div>
          </Rise>
          <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16}}>
            {tasks.map((x, k) => {
              const at = 50 + k * 22;
              const ok = prog(f, at + 10, 12);
              return (
                <Rise key={k} at={at} dx={-30} dy={0}>
                  <div style={{display: 'flex', direction: 'rtl', alignItems: 'center', gap: 18, padding: '16px 22px', borderRadius: 18, background: ok > 0.5 ? t.hl : dark ? 'rgba(255,255,255,0.05)' : '#F6F1EC'}}>
                    <div style={{width: 40, height: 40, borderRadius: 20, border: `3px solid ${t.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok > 0.5 ? t.red : 'transparent'}}>
                      <Mark ok color="#fff" size={24} p={ok} />
                    </div>
                    <Text dark={dark} size={32} weight={800}>{x}</Text>
                  </div>
                </Rise>
              );
            })}
          </div>
        </div>
      </Rise>
      <Rise at={130} style={abs(1440)}>
        <Mono color={t.sub} size={20}>LAPTOP · PHONE · ANY DEVICE</Mono>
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
      <Headline dark={dark} text="وداخل إنستقرام يرتب لك *المحفوظات" size={64} top={360} at={8} stagger={4} />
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

// 06 — يحلل حسابك
const Analyze: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const bars = [0.35, 0.55, 0.4, 1, 0.6];
  return (
    <>
      <BigNum dark={dark} n="03" top={250} />
      <Tag dark={dark} ar="ثالثاً" en="INSIGHTS" at={0} top={290} />
      <Headline dark={dark} text="يحلل حسابك… يشوف *أنجح فيديوهاتك ويقترح عليك *أفكار أكثر منها" size={54} top={360} at={8} stagger={3} />
      <Rise at={12} dy={60} style={abs(760)}>
        <div style={{width: 760, height: 560, borderRadius: 30, background: t.card, boxShadow: '0 30px 70px rgba(0,0,0,0.3)', border: `1px solid ${t.line}`, position: 'relative', padding: 34}}>
          <Mono color={t.sub} size={18}>ACCOUNT · LAST 30 DAYS</Mono>
          <div style={{position: 'absolute', left: 50, right: 50, bottom: 60, height: 360, display: 'flex', direction: 'ltr', alignItems: 'flex-end', gap: 34}}>
            {bars.map((h, k) => {
              const g = prog(f, 20 + k * 5, 22);
              const best = k === 3;
              return (
                <div key={k} style={{flex: 1, height: h * 330 * g, borderRadius: 14, background: best ? t.red : dark ? 'rgba(255,255,255,0.16)' : '#E9E1DA', position: 'relative'}}>
                  {best ? (
                    <div style={{position: 'absolute', top: -74, left: '50%', marginLeft: -30, width: 60, height: 60, borderRadius: 30, background: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(f, 50, 10), transform: `scale(${prog(f, 50, 14)})`}}>
                      <svg width={26} height={26} viewBox="0 0 24 24"><path d="M6 3 L21 12 L6 21Z" fill={BRAND.accent} /></svg>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 56, height: 3, background: t.line}} />
        </div>
      </Rise>
      <div style={abs(1390, {gap: 18})}>
        {['فكرة ١', 'فكرة ٢', 'فكرة ٣'].map((x, k) => (
          <Rise key={x} at={110 + k * 12} scale={0.6}>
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
      <Headline dark={dark} text="يعرف شنو يبون *متابعينك بالضبط… ويقترح لك شنو تسوي لهم" size={56} top={360} at={8} stagger={3} />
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
      <Rise at={105} scale={0.7} style={abs(1400)}>
        <Chip dark={dark} red>✳ اقتراح: محتوى يناسبهم</Chip>
      </Rise>
    </>
  );
};

// 08 — صار متوفر
const Available: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const markAt = 70; // «بتشوف علامته موجودة في إنستقرام»
  const appAt = 175; // «وتقدر تنزّل التطبيق»
  const bob = Math.sin(f / 6) * 8;
  return (
    <>
      <Headline dark={dark} text="والحين *Muse صار *متوفر!" size={92} top={290} at={6} stagger={6} />
      <div style={{position: 'absolute', top: 620, left: 60, right: 60, display: 'flex', direction: 'rtl', gap: 30}}>
        {[
          {at: markAt, t: 'بتشوف علامته في إنستقرام', s: 'INSTAGRAM'},
          {at: appAt, t: 'نزّل التطبيق وجرّبه', s: 'DOWNLOAD'},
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
                    <AgentIcon size={170} />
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
const VO_SEC = [3.32, 4.99, 4.75, 6.53, 4.52, 7.31, 5.56, 10.03];
const VO_AT = 8;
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
  {C: End, dark: false, label: 'تابعوني', vo: null, sec: 4},
];
const timeline = () => {
  let at = 0;
  return SCENES.map((s) => {
    const frames = s.vo === null ? Math.round((s.sec ?? 3) * FPS) : VO_AT + Math.ceil(VO_SEC[s.vo] * FPS) + 18;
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
  [1, 30], [1, 64], [1, 80], [2, 4], [2, 50], [3, 24], [3, 60], [3, 82], [3, 104], [4, 46], [5, 110], [5, 122], [5, 134], [6, 105], [7, 70], [7, 175],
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
        s.vo === null ? null : (
          <Sequence key={`v${i}`} from={s.start + VO_AT} durationInFrames={Math.ceil(VO_SEC[s.vo] * FPS) + 6}>
            <Audio src={staticFile(`muse/vo/vo${String(s.vo).padStart(2, '0')}.mp3`)} />
          </Sequence>
        ),
      )}
      <Audio src={staticFile('motion/bed.mp3')} volume={(f) => 0.26 * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)} />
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
