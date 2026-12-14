// «Claude Duet» — وكيل Anthropic الجديد اللي يدز لك هو
// بهوية إنستقرام أ. جنان المعيبف (src/motion/kit): مشاهد كريمية وداكنة بالتناوب
// لقطة الصباح الحقيقية من تطبيقها: public/duet/morning.png
// التعليق الصوتي بصوتها (السكربت: scripts/duet-voiceover.md) — يتركّب لما توصل التسجيلات (HAS_VO)
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, clamp, EIO, FPS, Headline, Hud, Mark, Mono, prog, Rise, Tag, Text, theme} from '../motion/kit';
import {BRAND} from '../motion/brand';
import {Pace, useF} from '../motion/pace';

export {FPS, HEIGHT, WIDTH} from '../motion/kit';

type S = {dark: boolean};
const abs = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...extra});
const CLAUDE = '#D97757';
const TEAL = '#1E3B40';

// ===== عناصر =====
export const DuetIcon: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 160, style}) => (
  <Img src={staticFile('duet/icon.png')} style={{width: size, height: size, borderRadius: size * 0.24, boxShadow: '0 18px 40px rgba(0,0,0,0.25)', display: 'block', ...style}} />
);

// شعار Claude (النجمة البرتقالية)
const ClaudeLogo: React.FC<{size?: number; spin?: number}> = ({size = 140, spin = 0}) => {
  const rays = 12;
  const lens = [46, 38, 44, 36, 47, 40, 43, 37, 46, 39, 44, 38];
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{transform: `rotate(${spin}deg)`}}>
      {new Array(rays).fill(0).map((_, k) => {
        const a = (k / rays) * 360 + (k % 2 ? 4 : -3);
        const L = lens[k];
        return <path key={k} d={`M -4.2 0 L -1.6 ${-L} Q 0 ${-L - 2.5} 1.6 ${-L} L 4.2 0 Z`} fill={CLAUDE} transform={`rotate(${a})`} />;
      })}
      <circle r={7} fill={CLAUDE} />
    </svg>
  );
};

export const ClaudeTile: React.FC<{size?: number; spin?: number}> = ({size = 160, spin = 0}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: '#F5F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(0,0,0,0.25)'}}>
    <ClaudeLogo size={size * 0.7} spin={spin} />
  </div>
);

const Chip: React.FC<{dark: boolean; children: React.ReactNode; red?: boolean; size?: number}> = ({dark, children, red, size = 30}) => {
  const t = theme(dark);
  return (
    <div style={{padding: '10px 26px', borderRadius: 40, background: red ? t.red : t.card, border: `2px solid ${red ? t.red : t.line}`, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', whiteSpace: 'nowrap'}}>
      <Text dark={dark} size={size} weight={900} color={red ? '#fff' : t.fg}>
        {children}
      </Text>
    </div>
  );
};

// شاشة التطبيق الحقيقية: الشريط العلوي + رسالة الصباح
const PhoneApp: React.FC<{w: number; reveal: number}> = ({w, reveal}) => {
  const k = w / 1320;
  const bar = 150 * k * 1.6;
  return (
    <div style={{width: w + 28, padding: 14, borderRadius: 70 * k * 1.6, background: '#2B2B2D', boxShadow: '0 40px 90px rgba(0,0,0,0.45)'}}>
      <div style={{borderRadius: 60 * k * 1.6, overflow: 'hidden', background: '#0E0E0F', position: 'relative'}}>
        <div style={{height: bar, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          <div style={{position: 'absolute', left: 40 * k, width: 120 * k, height: 120 * k, borderRadius: '50%', background: '#2A2A2C'}} />
          <Img src={staticFile('duet/appmark.png')} style={{width: 190 * k, height: 190 * k, borderRadius: '50%'}} />
          <div style={{position: 'absolute', right: 40 * k, width: 250 * k, height: 120 * k, borderRadius: 60 * k, background: '#2A2A2C'}} />
        </div>
        <div style={{height: 1620 * k, position: 'relative', overflow: 'hidden'}}>
          <Img src={staticFile('duet/morning.png')} style={{width: w, display: 'block', opacity: reveal, transform: `translateY(${(1 - reveal) * 60}px)`}} />
        </div>
      </div>
    </div>
  );
};

// إشعار ينزل من فوق
const Notif: React.FC<{at: number; w?: number}> = ({at, w = 760}) => {
  const f = useF();
  const p = prog(f, at, 18);
  return (
    <div style={{width: w, transform: `translateY(${(1 - p) * -260}px)`, opacity: p, borderRadius: 40, background: 'rgba(250,247,242,0.97)', boxShadow: '0 24px 60px rgba(0,0,0,0.3)', padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 22, direction: 'rtl'}}>
      <Img src={staticFile('duet/appmark.png')} style={{width: 86, height: 86, borderRadius: 22}} />
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 28, color: '#1C1B1D', direction: 'ltr'}}>Claude Duet</div>
          <div style={{fontFamily: 'Arial', fontSize: 22, color: '#8A817A'}}>7:00 AM</div>
        </div>
        <Text dark={false} size={30} weight={700}>هلا، صباح الخير جنان ☕</Text>
      </div>
    </div>
  );
};

// سهم يتحرك بين نقطتين (أفقي)
const Flow: React.FC<{w: number; at: number; color: string; rtl?: boolean}> = ({w, at, color, rtl}) => {
  const f = useF();
  const p = prog(f, at, 20, EIO);
  const dot = ((f - at) % 30) / 30;
  return (
    <svg width={w} height={60} style={{overflow: 'visible', transform: rtl ? 'scaleX(-1)' : undefined}}>
      <line x1={0} y1={30} x2={(w - 20) * p} y2={30} stroke={color} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
      {p > 0.98 ? <circle cx={dot * (w - 20)} cy={30} r={9} fill={color} /> : null}
      <path d={`M ${w - 26} 14 L ${w} 30 L ${w - 26} 46`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </svg>
  );
};

// ===== المشاهد =====

// 01 — الهوك
const Hook: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const pop = f < 8 ? 0 : 1 - Math.exp(-(f - 8) / 5) * Math.cos((f - 8) / 2.6);
  const bob = Math.sin(f / 12) * 10;
  return (
    <>
      <Rise at={4} style={abs(270)}>
        <Mono color={t.red} size={26}>NEW · ANTHROPIC</Mono>
      </Rise>
      <div style={abs(360)}>
        <div style={{transform: `scale(${pop}) translateY(${bob}px) rotate(${Math.sin(f / 16) * 3}deg)`}}>
          <DuetIcon size={300} />
        </div>
      </div>
      <Rise at={18} style={abs(720)}>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 118, color: t.fg, direction: 'ltr', letterSpacing: -2}}>Claude Duet</div>
      </Rise>
      <Headline dark={dark} text="وكيل ذكي *ييكم اهو… بدل ما تروحون له" size={66} top={930} at={160} stagger={5} />
      <div style={abs(1260)}>
        <Rise at={200} dy={60}>
          <Notif at={200} w={800} />
        </Rise>
      </div>
    </>
  );
};

// 02 — مربوط بـ Claude
const Built: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  return (
    <>
      <Headline dark={dark} text="مبني على *Claude… ومربوط فيه" size={76} top={300} at={6} stagger={5} />
      <div style={{position: 'absolute', top: 720, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, direction: 'ltr'}}>
        <Rise at={10} scale={0.5} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
          <ClaudeTile size={220} spin={f * 0.6} />
          <Text dark={dark} size={40} weight={900}>Claude</Text>
        </Rise>
        <div style={{marginBottom: 70}}>
          <Flow w={240} at={26} color={t.red} />
        </div>
        <Rise at={36} scale={0.5} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
          <DuetIcon size={220} />
          <Text dark={dark} size={40} weight={900}>Duet</Text>
        </Rise>
      </div>
      <Rise at={41} scale={0.6} style={abs(1200)}>
        <div style={{background: '#4FC3B5', borderRadius: 20, padding: '16px 40px', boxShadow: '0 14px 30px rgba(0,0,0,0.15)'}}>
          <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 46, color: '#0E2A2E', direction: 'ltr'}}>Claude Opus 5.5</div>
        </div>
      </Rise>
      <Rise at={130} style={abs(1360)}>
        <Text dark={dark} size={40} weight={700} color={t.sub}>نفس ذكاء Claude… بس اهو اللي يبادر</Text>
      </Rise>
    </>
  );
};

// 03 — الفرق عن Claude العادي
const Diff: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const rows = [
    {at: 40, logo: <ClaudeTile size={120} />, name: 'Claude', txt: 'ينتظركم تفتحون محادثة', rtl: false, red: false},
    {at: 144, logo: <DuetIcon size={120} />, name: 'Duet', txt: 'اهو يبادر ويدز لكم', rtl: true, red: true},
  ];
  return (
    <>
      <Headline dark={dark} text="شنو *الفرق عن Claude العادي؟" size={74} top={300} at={6} stagger={5} />
      <div style={{position: 'absolute', top: 600, left: 70, right: 70, display: 'flex', flexDirection: 'column', gap: 50}}>
        {rows.map((r, k) => (
          <Rise key={k} at={r.at} dy={70}>
            <div style={{borderRadius: 36, background: t.card, border: `3px solid ${r.red ? t.red : t.line}`, padding: '36px 40px', boxShadow: '0 24px 50px rgba(0,0,0,0.3)'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'ltr'}}>
                <Img src={staticFile(BRAND.avatar)} style={{width: 120, height: 120, borderRadius: 60, border: `4px solid ${t.line}`}} />
                <Flow w={360} at={r.at + 12} color={r.red ? t.red : t.sub} rtl={r.rtl} />
                {r.logo}
              </div>
              <div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 26, alignItems: 'baseline'}}>
                <Text dark={dark} size={46} weight={900} color={r.red ? t.red : t.fg}>{r.name}:</Text>
                <Text dark={dark} size={46} weight={800}>{r.txt}</Text>
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 04 — يشبه Grok Bot و dots
const Similar: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const apps = [
    {at: 51, el: <Img src={staticFile('duet/grok_ic.png')} style={{width: 120}} />, bg: '#0F0F10', name: 'Grok Bot', sub: 'xAI'},
    {at: 72, el: <Img src={staticFile('duet/openai_ic.png')} style={{width: 130}} />, bg: '#0F0F10', name: 'dots', sub: 'OpenAI'},
  ];
  return (
    <>
      <Tag dark={dark} ar="يشبه" en="LOOKS LIKE" at={0} top={270} />
      <Headline dark={dark} text={"فكرته تشبه *Grok\u00A0Bot و *dots من\u00A0OpenAI"} size={66} top={350} at={8} stagger={5} />
      <div style={{position: 'absolute', top: 680, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 50, direction: 'ltr'}}>
        <Rise at={10} scale={0.5} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div style={{padding: 10, borderRadius: 70, border: `5px solid ${t.red}`, transform: `translateY(${Math.sin(f / 12) * 8}px)`}}>
            <DuetIcon size={230} />
          </div>
          <Text dark={dark} size={40} weight={900}>Duet</Text>
          <Mono color={t.red} size={20}>ANTHROPIC</Mono>
        </Rise>
        {apps.map((a, k) => (
          <React.Fragment key={k}>
            <Rise at={a.at - 6} scale={0.3} style={{marginTop: 110}}>
              <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 70, color: t.sub}}>≈</div>
            </Rise>
            <Rise at={a.at} scale={0.5} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginTop: 30}}>
              <div style={{width: 190, height: 190, borderRadius: 46, background: a.bg, border: `2px solid ${t.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(0,0,0,0.35)', transform: `translateY(${Math.sin(f / 12 + k + 1) * 8}px)`}}>
                {a.el}
              </div>
              <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 36, color: t.fg}}>{a.name}</div>
              <Mono color={t.sub} size={20}>{a.sub}</Mono>
            </Rise>
          </React.Fragment>
        ))}
      </div>
      <Rise at={130} style={abs(1250)}>
        <div style={{width: 880, borderRadius: 34, background: t.card, border: `2px solid ${t.line}`, padding: '34px 40px', textAlign: 'center'}}>
          <Text dark={dark} size={44} weight={900}>كأنه <span style={{color: t.red}}>سكرتير شخصي</span> تدزون له</Text>
          <Text dark={dark} size={32} weight={600} color={t.sub} style={{marginTop: 12}}>كتابة أو صوت… ويكمّل لكم اللي تحتاجونه</Text>
        </div>
      </Rise>
    </>
  );
};

// 05 — رسالة الصباح (لقطة حقيقية)
const Morning: React.FC<S> = ({dark}) => {
  const f = useF();
  const reveal = prog(f, 87, 26, EIO);
  const zoom = prog(f, 131, 80, EIO);
  return (
    <>
      <Headline dark={dark} text="أنا كل *صباح… يدز لي *ملخص بأهم أموري" size={64} top={260} at={6} stagger={4} />
      <Rise at={10} dy={120} style={abs(500)}>
        <div style={{transform: `scale(${1 + zoom * 0.28}) rotate(${-2 + zoom * 2}deg)`, transformOrigin: '50% 22%'}}>
          <PhoneApp w={640} reveal={reveal} />
        </div>
      </Rise>
      <div style={abs(470)}>
        <div style={{opacity: 1 - prog(f, 83, 10)}}>
          <Notif at={22} w={780} />
        </div>
      </div>
      <Rise at={170} scale={0.6} style={abs(1590)}>
        <Chip dark={dark} red>☕ من تطبيقي · كل يوم الصبح</Chip>
      </Rise>
    </>
  );
};

// 06 — كمبيوتر سحابي + يشيّك كل كم ساعة
const Cloud: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const off = prog(f, 127, 16);
  return (
    <>
      <Headline dark={dark} text="عنده *كمبيوتر سحابي… يكمّل الشغل حتى لو جهازكم *طافي" size={58} top={300} at={6} stagger={4} />
      <div style={{position: 'absolute', top: 680, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 90, direction: 'ltr'}}>
        {/* الجوال يطفى */}
        <Rise at={8} style={{position: 'relative'}}>
          <div style={{width: 230, height: 440, borderRadius: 44, background: '#0E0E0F', border: `8px solid ${t.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 24px 50px rgba(0,0,0,0.35)'}}>
            <div style={{opacity: 1 - off}}>
              <Img src={staticFile('duet/appmark.png')} style={{width: 130, height: 130, borderRadius: 65}} />
            </div>
            <svg width={90} height={90} viewBox="0 0 24 24" style={{position: 'absolute', opacity: off}} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={2.2} strokeLinecap="round">
              <path d="M12 3 V11" />
              <path d="M6.3 6.8 A8 8 0 1 0 17.7 6.8" />
            </svg>
          </div>
          <Text dark={dark} size={32} weight={800} color={t.sub} style={{textAlign: 'center', marginTop: 18}}>جهازكم طافي</Text>
        </Rise>
        {/* السحابة شغالة */}
        <Rise at={30} scale={0.6} style={{position: 'relative'}}>
          <svg width={400} height={300} viewBox="0 0 200 150">
            <path d="M50 120 a32 32 0 0 1 2 -64 a42 42 0 0 1 80 -12 a34 34 0 0 1 20 76 Z" fill={t.card} stroke={t.red} strokeWidth={4} />
            <rect x={72} y={70} width={56} height={34} rx={4} fill="none" stroke={t.fg} strokeWidth={4} />
            <path d="M64 110 H136" stroke={t.fg} strokeWidth={4} strokeLinecap="round" />
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={88 + k * 12} cy={87} r={3.5} fill={t.red} opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 8 - k))} />
            ))}
          </svg>
          <Text dark={dark} size={32} weight={800} color={t.red} style={{textAlign: 'center', marginTop: 8}}>وهو يشتغل ✳</Text>
        </Rise>
      </div>
      <Rise at={148} style={abs(1290)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, borderRadius: 34, background: t.card, border: `2px solid ${t.line}`, padding: '26px 44px'}}>
          <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke={t.red} strokeWidth={2.4} strokeLinecap="round" style={{transform: `rotate(${f * 4}deg)`}}>
            <path d="M20 12 a8 8 0 1 1 -3 -6.2" />
            <path d="M17 2 V6 H21" />
          </svg>
          <Text dark={dark} size={44} weight={900}>ويشيّك كل كم ساعة</Text>
        </div>
      </Rise>
    </>
  );
};

// 07 — أكثر من 6,000 أداة
const Tools: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const n = Math.round(interpolate(f, [40, 80], [0, 6000], {...clamp, easing: EIO}));
  const tools = [
    {n: 'Gmail', c: '#EA4335'},
    {n: 'Slack', c: '#4A154B'},
    {n: 'Stripe', c: '#635BFF'},
    {n: 'Calendar', c: '#1A73E8'},
    {n: 'Drive', c: '#0F9D58'},
    {n: 'Notion', c: '#1C1B1D'},
  ];
  return (
    <>
      <Headline dark={dark} text="ويرتبط بأدواتكم" size={76} top={300} at={6} stagger={5} />
      <Rise at={10} style={abs(470)}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20, direction: 'ltr'}}>
          <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 210, color: t.red, letterSpacing: -6}}>+{n.toLocaleString('en-US')}</div>
        </div>
      </Rise>
      <Rise at={30} style={abs(740)}>
        <Text dark={dark} size={54} weight={900}>أداة</Text>
      </Rise>
      <div style={{position: 'absolute', top: 900, left: 90, right: 90, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 28, direction: 'ltr'}}>
        {tools.map((x, k) => (
          <Rise key={x.n} at={90 + k * 8} scale={0.4} dy={20}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 30px', borderRadius: 30, background: t.card, border: `2px solid ${t.line}`, boxShadow: '0 12px 26px rgba(0,0,0,0.12)', transform: `translateY(${Math.sin(f / 10 + k) * 5}px)`}}>
              <div style={{width: 44, height: 44, borderRadius: 12, background: x.c}} />
              <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 38, color: t.fg}}>{x.n}</div>
            </div>
          </Rise>
        ))}
      </div>
      <Rise at={130} style={abs(1300)}>
        <Text dark={dark} size={36} weight={700} color={t.sub}>إيميلكم، مواعيدكم، شغلكم… كله بمكان واحد</Text>
      </Rise>
    </>
  );
};

// 08 — الأمان: موافقتكم + ممنوعات
const Safe: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const tap = prog(f, 149, 8);
  const ok = f > 157;
  const bans = [
    {at: 198, txt: 'ما يشوف كلمات مروركم'},
    {at: 257, txt: 'ممنوع يتداول أسهم أو يحوّل فلوس'},
  ];
  return (
    <>
      <Headline dark={dark} text="وأي شي *حساس… ما يسويه إلا *بموافقتكم" size={64} top={290} at={6} stagger={4} />
      <Rise at={20} dy={80} style={abs(560)}>
        <div style={{width: 820, borderRadius: 40, background: '#0E0E0F', border: `2px solid ${t.line}`, padding: '34px 40px', boxShadow: '0 30px 60px rgba(0,0,0,0.4)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Img src={staticFile('duet/appmark.png')} style={{width: 70, height: 70, borderRadius: 35}} />
            <Text dark size={36} weight={900}>أرسل الإيميل؟</Text>
          </div>
          <div style={{display: 'flex', gap: 20, marginTop: 30}}>
            <div style={{flex: 1, textAlign: 'center', padding: '18px 0', borderRadius: 24, background: ok ? '#3BA55C' : CLAUDE, transform: `scale(${1 - Math.sin(tap * Math.PI) * 0.08})`}}>
              <Text dark size={38} weight={900} color="#fff">{ok ? '✓ تم' : 'موافق'}</Text>
            </div>
            <div style={{flex: 1, textAlign: 'center', padding: '18px 0', borderRadius: 24, background: '#2A2A2C'}}>
              <Text dark size={38} weight={900} color="rgba(255,255,255,0.7)">لا</Text>
            </div>
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 24, justifyContent: 'center'}}>
            {['إرسال', 'دفع', 'توقيع', 'حذف'].map((x) => (
              <div key={x} style={{padding: '6px 18px', borderRadius: 20, border: '2px solid rgba(255,255,255,0.15)'}}>
                <Text dark size={24} weight={700} color="rgba(255,255,255,0.6)">{x}</Text>
              </div>
            ))}
          </div>
        </div>
      </Rise>
      {/* إصبع يضغط موافق */}
      <div style={{position: 'absolute', top: 760 + (1 - prog(f, 125, 20)) * 300, right: 640, opacity: prog(f, 125, 10) * (1 - prog(f, 180, 10)), transform: `scale(${1 - tap * 0.15 + (ok ? 0.15 : 0)})`}}>
        <div style={{width: 70, height: 70, borderRadius: 35, background: 'rgba(255,255,255,0.85)', border: `4px solid ${t.red}`}} />
      </div>
      <div style={{position: 'absolute', top: 1080, left: 110, right: 110, display: 'flex', flexDirection: 'column', gap: 26}}>
        {bans.map((b) => (
          <Rise key={b.at} at={b.at} dx={-60} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24, padding: '24px 32px', borderRadius: 30, background: t.card, border: `2px solid ${t.line}`}}>
              <Mark ok={false} color={t.red} size={44} p={prog(f, b.at + 4, 12)} />
              <Text dark={dark} size={40} weight={900}>{b.txt}</Text>
            </div>
          </Rise>
        ))}
      </div>
    </>
  );
};

// 09 — الذاكرة من Claude
const Memory: React.FC<S> = ({dark}) => {
  const f = useF();
  const t = theme(dark);
  const items = ['ذاكرتكم', 'مهاراتكم', 'أسلوبكم'];
  return (
    <>
      <Headline dark={dark} text="ويعرفكم من *أول رسالة" size={80} top={300} at={6} stagger={6} />
      <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 300, direction: 'ltr'}}>
        <Rise at={10} scale={0.5}><ClaudeTile size={200} spin={f * 0.5} /></Rise>
        <Rise at={18} scale={0.5}><DuetIcon size={200} /></Rise>
      </div>
      {items.map((x, k) => {
        const s = 60 + k * 16;
        const p = prog(f, s, 30, EIO);
        return (
          <div key={x} style={{position: 'absolute', top: 690 + k * 70 - Math.sin(p * Math.PI) * 120, left: 200 + p * 380, opacity: p > 0 && p < 0.97 ? 1 : 0, transform: `scale(${0.7 + 0.3 * Math.sin(p * Math.PI)})`}}>
            <Chip dark={dark} red={k === 0} size={28}>{x}</Chip>
          </div>
        );
      })}
      <Rise at={100} style={abs(1000)}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20, width: 860}}>
          {items.map((x, k) => (
            <Rise key={x} at={102 + k * 8} scale={0.6}>
              <Chip dark={dark} red={k === 0}>✓ {x}</Chip>
            </Rise>
          ))}
        </div>
      </Rise>
      <Rise at={144} style={abs(1180)}>
        <Text dark={dark} size={40} weight={700} color={t.sub}>ياخذها من حسابكم في Claude</Text>
      </Rise>
    </>
  );
};

// 10 — منو يقدر يجربه
const Avail: React.FC<S> = ({dark}) => {
  const t = theme(dark);
  const rows = [
    {at: 45, k: 'متوفر', v: 'الحين بالكويت ✓'},
    {at: 184, k: 'Claude المجاني', v: '✗ مو متوفر'},
    {at: 226, k: 'بس لمشتركين', v: 'Pro أو Max'},
  ];
  return (
    <>
      <Headline dark={dark} text="منو يقدر *يجربه الحين؟" size={78} top={300} at={6} stagger={5} />
      <div style={{position: 'absolute', top: 560, left: 100, right: 100, display: 'flex', flexDirection: 'column', gap: 24}}>
        {rows.map((r, k) => (
          <Rise key={k} at={r.at} dx={-70} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '28px 40px', borderRadius: 30, border: `${k ? 4 : 2}px solid ${k ? t.red : t.line}`, background: k === 1 ? `rgba(${BRAND.accentRgb},0.10)` : t.card}}>
              <Text dark={dark} size={40} weight={700} color={t.sub}>{r.k}</Text>
              <Text dark={dark} size={46} weight={900} color={k ? t.red : t.fg}>{r.v}</Text>
            </div>
          </Rise>
        ))}
      </div>
      <div style={abs(1150, {gap: 22, direction: 'ltr'})}>
        {['iOS', 'Android', 'Web'].map((x, k) => (
          <Rise key={x} at={288 + k * 8} scale={0.5}>
            <Chip dark={dark}>{x}</Chip>
          </Rise>
        ))}
      </div>
      <Rise at={310} style={abs(1300)}>
        <Text dark={dark} size={36} weight={700} color={t.sub}>ويصرف من حدود اشتراككم في Claude</Text>
      </Rise>
    </>
  );
};

// 11 — الخاتمة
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
          <div style={{position: 'absolute', right: -20, bottom: -10, transform: `scale(${prog(f, 14, 12)})`}}>
            <DuetIcon size={110} />
          </div>
        </div>
      </Rise>
      <Rise at={10} style={{marginTop: 60}}>
        <Text dark={dark} size={86} weight={900}>{BRAND.name}</Text>
      </Rise>
      <Rise at={16} style={{marginTop: 34}}>
        <Text dark={dark} size={40} weight={900} color={t.red}>✳ جديد الذكاء الاصطناعي</Text>
      </Rise>
      <Rise at={22} style={{marginTop: 40}}>
        <Text dark={dark} size={36} weight={600} color={t.sub}>جرّبتوه؟ قولوا لي رايكم بالتعليقات</Text>
      </Rise>
    </div>
  );
};

// ===== الخط الزمني =====
// قبل التسجيل: مدة تقديرية لكل جملة. بعد ما توصل التسجيلات: VO_SEC = مدد المقاطع الحقيقية و HAS_VO = true
const VO_SEC = [8.47, 6.02, 6.96, 7.06, 6.43, 6.91, 4.32, 11.21, 4.87, 11.21, 3.05];
const VO_AT = 2; // الصوت يبدأ على طول مع المشهد
const HAS_VO = true;
const OV = 8;
type Sc = {C: React.FC<S>; dark: boolean; label: string; vo: number; sec?: number};
const SCENES: Sc[] = [
  {C: Hook, dark: true, label: 'جديد من Anthropic', vo: 0},
  {C: Built, dark: false, label: 'شنو هو؟', vo: 1},
  {C: Diff, dark: true, label: 'شنو هو؟', vo: 2},
  {C: Similar, dark: false, label: 'يشبه إيش؟', vo: 3},
  {C: Morning, dark: true, label: 'من تطبيقي', vo: 4},
  {C: Cloud, dark: false, label: 'تفاصيل', vo: 5},
  {C: Tools, dark: true, label: 'تفاصيل', vo: 6},
  {C: Safe, dark: false, label: 'الأمان', vo: 7},
  {C: Memory, dark: true, label: 'تفاصيل', vo: 8},
  {C: Avail, dark: false, label: 'منو يجربه؟', vo: 9},
  {C: End, dark: true, label: 'تابعوني', vo: 10, sec: 4},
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
  [0, 8], [0, 200], [1, 10], [1, 36], [1, 41], [2, 40], [2, 144], [3, 10], [3, 51], [3, 72], [4, 22], [5, 30], [5, 148],
  [6, 90], [6, 98], [6, 106], [7, 157], [7, 198], [7, 257], [8, 102], [9, 45], [9, 184], [9, 226],
];

export const Duet: React.FC = () => {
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
        !HAS_VO ? null : (
          <Sequence key={`v${i}`} from={s.start + VO_AT} durationInFrames={Math.ceil(VO_SEC[s.vo] * FPS) + 6}>
            <Audio src={staticFile(`duet/jenan/vo${String(s.vo).padStart(2, '0')}.mp3`)} />
          </Sequence>
        ),
      )}
      <Audio src={staticFile('motion/bed.mp3')} loop volume={(f) => (HAS_VO ? 0.26 : 0.7) * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)} />
      {POPS.map(([sc, at], i) => (
        <Sequence key={`p${i}`} from={tl[sc].start + at} durationInFrames={20}>
          <Audio src={staticFile('sfx/es-pop.mp3')} volume={0.5} />
        </Sequence>
      ))}
      <Sequence from={tl[4].start + 22} durationInFrames={40}>
        <Audio src={staticFile('sfx/shimmer.wav')} volume={0.35} />
      </Sequence>
      {tl.slice(1).map((s, i) => (
        <Sequence key={`w${i}`} from={s.start - 4} durationInFrames={30}>
          <Audio src={staticFile(s.dark !== tl[i].dark ? 'sfx/whoosh.wav' : 'sfx/swoosh-up.wav')} volume={0.18} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
