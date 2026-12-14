// رسومات متحركة خاصة بتوصيات مؤتمر الكويت الدولي الأول للتدريب والتطوير (مو نفس رسومات جمعية المعلمين)
// كل رسمة داخل viewBox 800×640 ومركزها تقريباً (400,318) فوق الميدالية الكحلية
import React from 'react';
import {Easing, interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const back = Easing.out(Easing.back(1.8));
const p = (f: number, s: number, d = 18, e = ease) => interpolate(f, [s, s + d], [0, 1], {...clamp, easing: e});

const W = '#ffffff';
const G = '#E9B35F';
const G2 = '#C98A2E';
const SKY = '#7FB5E6';
const N2 = '#0B2A62';
const S = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

const Draw: React.FC<{d: string; f: number; s: number; dur?: number; c?: string; w?: number}> = ({d, f, s, dur = 22, c = W, w = 6}) => (
  <path d={d} {...S} stroke={c} strokeWidth={w} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p(f, s, dur)} />
);
const Pop: React.FC<{f: number; s: number; x: number; y: number; children: React.ReactNode; dur?: number}> = ({f, s, x, y, children, dur = 16}) => {
  const k = p(f, s, dur, back);
  return <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 2)}>{children}</g>;
};
const Spark: React.FC<{x: number; y: number; f: number; s: number; r?: number}> = ({x, y, f, s, r = 10}) => {
  const k = p(f, s, 12, back);
  const tw = 0.7 + 0.3 * Math.sin(f / 6 + x);
  return <path d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z`} fill={G} transform={`translate(${x} ${y}) scale(${k * tw}) translate(${-x} ${-y})`} />;
};
// شخص مبسط (رأس + كتوف)
const Bust: React.FC<{x: number; y: number; s?: number; c?: string; hijab?: boolean}> = ({x, y, s = 1, c = W, hijab}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hijab ? <path d="M-24 6 Q-26 -34 0 -36 Q26 -34 24 6 Z" fill={c} /> : <circle cy={-14} r={18} fill={c} />}
    {hijab ? <circle cy={-14} r={13} fill={N2} /> : null}
    <path d="M-34 44 Q-34 10 0 10 Q34 10 34 44 Z" fill={c} />
  </g>
);

// 2. لجنة دائمة لمتابعة التنفيذ: طاولة اجتماع + أعضاء + شريط إنجاز يمتلئ وصح
const A2: React.FC<{f: number}> = ({f}) => {
  const prog = p(f, 60, 50);
  return (
    <g>
      {[[250, 300], [330, 262], [470, 262], [550, 300], [400, 250]].map(([x, y], i) => (
        <Pop key={i} f={f} s={8 + i * 6} x={x} y={y}><Bust x={x} y={y} s={0.95} c={i === 4 ? G : W} hijab={i === 1} /></Pop>
      ))}
      <Pop f={f} s={4} x={400} y={360}>
        <ellipse cx={400} cy={360} rx={230} ry={52} fill={SKY} />
        <ellipse cx={400} cy={352} rx={230} ry={52} fill={W} />
        <rect x={330} y={334} width={60} height={30} rx={4} fill={N2} opacity={0.15} />
        <rect x={410} y={338} width={50} height={26} rx={4} fill={N2} opacity={0.15} />
      </Pop>
      <g opacity={p(f, 50, 12)}>
        <rect x={210} y={450} width={380} height={30} rx={15} fill={N2} stroke={SKY} strokeWidth={3} />
        <rect x={214} y={454} width={372 * prog} height={22} rx={11} fill={G} />
        <text x={400} y={530} textAnchor="middle" fontFamily="Cairo" fontWeight={900} fontSize={34} fill={W}>{Math.round(prog * 100)}٪</text>
      </g>
      <Pop f={f} s={112} x={620} y={465}>
        <circle cx={620} cy={465} r={30} fill={G} />
        <path d="M606 465 L617 476 L636 455" {...S} stroke={N2} strokeWidth={7} />
      </Pop>
    </g>
  );
};

// 3. ذوي الاحتياجات الخاصة: كأس ذهبي عليه رمز الإتاحة (كرسي متحرك) + نجوم
const A3: React.FC<{f: number}> = ({f}) => {
  const rise = p(f, 4, 26, back);
  return (
    <g>
      <g transform={`translate(0 ${(1 - rise) * 120})`} opacity={rise}>
        <path d="M290 130 H510 Q506 300 400 320 Q294 300 290 130 Z" fill={G} />
        <path d="M290 150 Q220 150 230 210 Q240 260 300 262" {...S} stroke={G} strokeWidth={16} />
        <path d="M510 150 Q580 150 570 210 Q560 260 500 262" {...S} stroke={G} strokeWidth={16} />
        <rect x={380} y={318} width={40} height={60} fill={G2} />
        <path d="M320 378 H480 L500 430 H300 Z" fill={G} />
        <rect x={300} y={430} width={200} height={26} rx={6} fill={G2} />
        <circle cx={400} cy={222} r={66} fill={N2} stroke={W} strokeWidth={5} />
      </g>
      {/* رمز الإتاحة */}
      <g opacity={p(f, 30, 14)} transform="translate(400 222)">
        <circle cx={4} cy={-40} r={9} fill={W} />
        <Draw d="M2 -28 L-2 6 L26 6 L36 34" f={f} s={34} c={W} w={8} />
        <Draw d="M-4 -12 L22 -12" f={f} s={38} c={W} w={7} />
        <path d="M-16 -2 A26 26 0 1 0 22 26" {...S} stroke={W} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p(f, 42, 20)} />
      </g>
      <Spark x={230} y={110} f={f} s={60} r={14} />
      <Spark x={580} y={100} f={f} s={66} r={18} />
      <Spark x={600} y={330} f={f} s={72} r={11} />
      <Spark x={200} y={340} f={f} s={78} r={12} />
      {[0, 1, 2].map((i) => (
        <Pop key={i} f={f} s={84 + i * 6} x={330 + i * 70} y={505}>
          <path d={`M${330 + i * 70} ${487} l6 12 13 2 -10 9 3 13 -12 -6 -12 6 3 -13 -10 -9 13 -2z`} fill={W} />
        </Pop>
      ))}
    </g>
  );
};

// 4. التدريب المجتمعي القائم على الوعي والتطبيق: كتاب مفتوح يطلع منه مصباح، وتحت بيوت المجتمع
const A4: React.FC<{f: number}> = ({f}) => {
  const up = p(f, 26, 24, back);
  return (
    <g>
      {[[220, 70], [290, 100], [360, 80], [440, 110], [510, 75], [570, 95]].map(([x, h], i) => (
        <Pop key={i} f={f} s={4 + i * 4} x={x} y={500}>
          <rect x={x - 26} y={500 - h} width={52} height={h} fill={i % 2 ? SKY : W} opacity={0.9} />
          <path d={`M${x - 32} ${500 - h} L${x} ${470 - h} L${x + 32} ${500 - h}Z`} fill={i % 2 ? W : SKY} />
          <rect x={x - 8} y={480} width={16} height={20} fill={N2} />
        </Pop>
      ))}
      <Pop f={f} s={12} x={400} y={390}>
        <path d="M400 410 Q330 370 250 390 V330 Q330 310 400 350 Z" fill={W} />
        <path d="M400 410 Q470 370 550 390 V330 Q470 310 400 350 Z" fill={SKY} />
        <path d="M400 350 V410" stroke={N2} strokeWidth={4} />
      </Pop>
      <g transform={`translate(0 ${(1 - up) * 160})`} opacity={up}>
        <circle cx={400} cy={200} r={95} fill={G} opacity={0.15 + 0.08 * Math.sin(f / 7)} />
        <path d="M400 120 Q460 120 462 180 Q462 220 430 245 V270 H370 V245 Q338 220 338 180 Q340 120 400 120 Z" fill={G} />
        <rect x={372} y={276} width={56} height={12} rx={4} fill={W} />
        <rect x={380} y={292} width={40} height={10} rx={4} fill={W} />
        <Draw d="M385 245 V205 L400 220 L415 205 V245" f={f} s={44} c={N2} w={5} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (-150 + i * 30) * (Math.PI / 180);
        return <Draw key={i} d={`M${400 + Math.cos(a) * 120} ${200 + Math.sin(a) * 120} L${400 + Math.cos(a) * 150} ${200 + Math.sin(a) * 150}`} f={f} s={50 + i * 3} c={G} w={6} dur={10} />;
      })}
    </g>
  );
};

// 5. التدريب الشامل لكل شرائح المجتمع: مجموعة متنوعة (طفل، شاب، أم بحجاب، كبير بعصا) وفقاعة كلام بلغة مبسطة
const A5: React.FC<{f: number}> = ({f}) => (
  <g>
    <Pop f={f} s={6} x={400} y={150}>
      <rect x={300} y={90} width={200} height={110} rx={28} fill={W} />
      <path d="M380 198 L400 232 L420 198 Z" fill={W} />
      <Draw d="M335 128 H465" f={f} s={20} c={SKY} w={10} dur={12} />
      <Draw d="M335 160 H430" f={f} s={26} c={G} w={10} dur={12} />
    </Pop>
    <Pop f={f} s={30} x={235} y={430}><Bust x={235} y={420} s={1.05} c={SKY} />
      <Draw d="M275 400 L290 480" f={f} s={44} c={G} w={6} dur={10} /></Pop>
    <Pop f={f} s={36} x={340} y={430}><Bust x={340} y={400} s={1.25} c={W} hijab /></Pop>
    <Pop f={f} s={42} x={460} y={430}><Bust x={460} y={392} s={1.35} c={G} /></Pop>
    <Pop f={f} s={48} x={565} y={450}><Bust x={565} y={440} s={0.8} c={W} /></Pop>
    <path d="M170 478 H630" stroke={SKY} strokeWidth={4} strokeLinecap="round" opacity={p(f, 52, 14)} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={210 + i * 95} cy={520} r={9} fill={i % 2 ? G : SKY} opacity={p(f, 58 + i * 4, 10)} />
    ))}
  </g>
);

// 6. التعاون مع الجامعات: جامعة بقبة + مركز تدريب، وقوس تعاون يتبادل بينهم كتاب
const A6: React.FC<{f: number}> = ({f}) => {
  const t = ((f - 60) % 60) / 60;
  const arc = (k: number) => ({x: 250 + 300 * k, y: 300 - Math.sin(k * Math.PI) * 150});
  const b = arc(f > 60 ? (Math.floor((f - 60) / 60) % 2 ? 1 - t : t) : 0);
  return (
    <g>
      <Pop f={f} s={4} x={250} y={420}>
        <path d="M170 330 L250 285 L330 330 Z" fill={G} />
        <circle cx={250} cy={268} r={24} fill={G} />
        {[0, 1, 2, 3].map((i) => (<rect key={i} x={186 + i * 38} y={340} width={14} height={80} fill={W} />))}
        <rect x={170} y={330} width={160} height={12} fill={W} />
        <rect x={160} y={420} width={180} height={18} rx={4} fill={W} />
      </Pop>
      <Pop f={f} s={14} x={550} y={420}>
        <rect x={470} y={300} width={160} height={120} rx={10} fill={W} />
        <rect x={490} y={320} width={120} height={60} rx={6} fill={N2} />
        <Draw d="M505 365 L530 345 L555 358 L590 330" f={f} s={30} c={G} w={5} />
        <rect x={530} y={388} width={40} height={32} fill={SKY} />
        <rect x={460} y={420} width={180} height={18} rx={4} fill={W} />
      </Pop>
      <path d="M250 245 Q400 70 550 285" {...S} stroke={SKY} strokeWidth={4} strokeDasharray="8 12" opacity={p(f, 30, 16)} />
      {f > 60 ? (
        <g transform={`translate(${b.x} ${b.y})`}>
          <rect x={-26} y={-20} width={52} height={40} rx={4} fill={G} />
          <path d="M0 -20 V20" stroke={N2} strokeWidth={3} />
        </g>
      ) : null}
      <Pop f={f} s={40} x={400} y={510}>
        <circle cx={400} cy={510} r={34} fill={G} />
        <path d="M382 512 L396 498 L404 506 L418 492 M396 498 L412 514" {...S} stroke={N2} strokeWidth={5} />
      </Pop>
    </g>
  );
};

// 7. الشراكات الاستراتيجية: ثلاث مؤسسات (حكومية، أكاديمية، مهنية) تتصل بمصافحة في النص
const A7: React.FC<{f: number}> = ({f}) => {
  const nodes = [{x: 400, y: 120}, {x: 210, y: 420}, {x: 590, y: 420}];
  return (
    <g>
      {nodes.map((n, i) => (
        <path key={i} d={`M${n.x} ${n.y} L400 318`} stroke={G} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-f * 1.2} opacity={p(f, 24 + i * 6, 14)} />
      ))}
      <Pop f={f} s={6} x={400} y={120}>
        <circle cx={400} cy={120} r={72} fill={W} />
        <path d="M352 112 L400 80 L448 112 Z" fill={N2} />
        {[0, 1, 2, 3].map((i) => (<rect key={i} x={360 + i * 22} y={118} width={10} height={36} fill={N2} />))}
        <rect x={350} y={154} width={100} height={8} fill={N2} />
      </Pop>
      <Pop f={f} s={12} x={210} y={420}>
        <circle cx={210} cy={420} r={72} fill={W} />
        <path d="M160 410 L210 386 L260 410 L210 434 Z" fill={N2} />
        <path d="M180 420 V446 Q210 462 240 446 V420" fill={N2} />
        <path d="M260 410 V440" stroke={G2} strokeWidth={5} />
      </Pop>
      <Pop f={f} s={18} x={590} y={420}>
        <circle cx={590} cy={420} r={72} fill={W} />
        <rect x={548} y={400} width={84} height={56} rx={8} fill={N2} />
        <path d="M572 400 V388 H608 V400" {...S} stroke={N2} strokeWidth={6} />
        <rect x={582} y={420} width={16} height={10} fill={G} />
      </Pop>
      <Pop f={f} s={40} x={400} y={318}>
        <circle cx={400} cy={318} r={64} fill={G} />
        <path d="M352 318 L378 296 L400 306 L422 296 L448 318 M378 296 L404 324 Q412 332 420 324 L396 300" {...S} stroke={N2} strokeWidth={6} />
      </Pop>
    </g>
  );
};

// 8. الاستثمار في الكفاءات التدريبية: مدرب جنب لوحة عرض فيها منحنى نمو + عملات تتكدس
const A8: React.FC<{f: number}> = ({f}) => (
  <g>
    <Pop f={f} s={4} x={430} y={260}>
      <rect x={300} y={130} width={300} height={200} rx={12} fill={W} />
      <rect x={316} y={146} width={268} height={168} rx={8} fill={N2} />
      <path d="M440 330 L410 420 M460 330 L490 420" stroke={W} strokeWidth={8} strokeLinecap="round" />
    </Pop>
    {[0, 1, 2, 3].map((i) => {
      const h = [40, 70, 100, 135][i] * p(f, 24 + i * 6, 16, back);
      return <rect key={i} x={340 + i * 58} y={300 - h} width={36} height={h} rx={4} fill={i === 3 ? G : SKY} />;
    })}
    <Draw d="M340 250 L400 222 L455 196 L520 158 L560 150" f={f} s={50} c={G} w={6} />
    <Pop f={f} s={64} x={560} y={150}><path d="M548 140 L568 148 L552 164" {...S} stroke={G} strokeWidth={6} /></Pop>
    <Pop f={f} s={14} x={230} y={360}>
      <Bust x={230} y={340} s={1.6} c={W} />
      <path d="M268 340 L320 280" stroke={G} strokeWidth={6} strokeLinecap="round" />
    </Pop>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(0 ${(1 - p(f, 74 + i * 7, 12, back)) * -200})`} opacity={p(f, 74 + i * 7, 6)}>
        <ellipse cx={580} cy={480 - i * 16} rx={40} ry={12} fill={i % 2 ? G2 : G} />
      </g>
    ))}
    <Spark x={640} y={400} f={f} s={104} r={14} />
  </g>
);

// 9. مشاركة الشباب والإرشاد المهني: درج يصعده شاب ويده بيد مرشد، ونجمة فوق
const A9: React.FC<{f: number}> = ({f}) => {
  const climb = p(f, 40, 50);
  const steps = 5;
  const sx = (i: number) => 210 + i * 80;
  const sy = (i: number) => 470 - i * 60;
  const k = climb * (steps - 1);
  const pos = {x: sx(0) + 40 + (sx(1) - sx(0)) * k, y: sy(0) - 10 + (sy(1) - sy(0)) * k};
  return (
    <g>
      {new Array(steps).fill(0).map((_, i) => (
        <Pop key={i} f={f} s={4 + i * 5} x={sx(i) + 40} y={sy(i)}>
          <rect x={sx(i)} y={sy(i)} width={80} height={520 - sy(i)} fill={i === steps - 1 ? G : i % 2 ? SKY : W} opacity={0.95} />
        </Pop>
      ))}
      <Pop f={f} s={30} x={sx(steps - 1) + 40} y={150}>
        <path d={`M${sx(steps - 1) + 40} 110 l12 26 28 4 -20 20 5 28 -25 -13 -25 13 5 -28 -20 -20 28 -4z`} fill={G} stroke={W} strokeWidth={3} />
      </Pop>
      <g transform={`translate(${pos.x} ${pos.y - 46})`} opacity={p(f, 30, 10)}>
        <Bust x={0} y={0} s={0.9} c={W} />
      </g>
      <Pop f={f} s={22} x={180} y={300}>
        <Bust x={175} y={330} s={1.3} c={W} />
        <path d="M215 320 Q260 300 280 330" {...S} stroke={W} strokeWidth={6} strokeDasharray="6 8" />
      </Pop>
      <Spark x={600} y={260} f={f} s={92} r={12} />
    </g>
  );
};

// 10. توثيق المخرجات: تقرير يتكتب سطر سطر + رسم بياني + مجلدات تتكدس
const A10: React.FC<{f: number}> = ({f}) => (
  <g>
    <Pop f={f} s={4} x={360} y={300}>
      <rect x={250} y={110} width={230} height={300} rx={14} fill={W} />
      <path d="M430 110 L480 160 H430 Z" fill={SKY} />
      <rect x={272} y={130} width={120} height={16} rx={8} fill={N2} />
    </Pop>
    {[0, 1, 2, 3].map((i) => (
      <Draw key={i} d={`M272 ${180 + i * 30} H${440 - (i % 2) * 50}`} f={f} s={20 + i * 8} c={SKY} w={9} dur={12} />
    ))}
    {[0, 1, 2].map((i) => {
      const h = [40, 60, 85][i] * p(f, 54 + i * 6, 14, back);
      return <rect key={i} x={285 + i * 50} y={385 - h} width={32} height={h} rx={4} fill={G} />;
    })}
    {[0, 1, 2].map((i) => (
      <Pop key={i} f={f} s={70 + i * 8} x={560} y={460 - i * 50}>
        <rect x={500} y={430 - i * 50} width={130} height={42} rx={6} fill={[G, SKY, W][i]} />
        <rect x={545} y={444 - i * 50} width={40} height={12} rx={4} fill={N2} />
      </Pop>
    ))}
    <Pop f={f} s={96} x={250} y={440}>
      <circle cx={250} cy={440} r={34} fill={G} />
      <path d="M236 440 L247 451 L266 430" {...S} stroke={N2} strokeWidth={7} />
    </Pop>
  </g>
);

// 11. العمل التطوعي المنظم: يدين تحمل قلب، ومتطوعين حواليهم بشارات
const A11: React.FC<{f: number}> = ({f}) => {
  const beat = 1 + 0.06 * Math.sin(f / 5);
  return (
    <g>
      <Pop f={f} s={6} x={400} y={420}>
        <path d="M250 400 Q260 470 330 470 H400 V430 H340 Q300 430 290 390 Z" fill={W} />
        <path d="M550 400 Q540 470 470 470 H400 V430 H460 Q500 430 510 390 Z" fill={W} />
        <rect x={240} y={470} width={320} height={24} rx={12} fill={SKY} />
      </Pop>
      <g transform={`translate(400 300) scale(${p(f, 20, 18, back) * beat}) translate(-400 -300)`}>
        <path d="M400 400 C300 330 290 250 340 228 C372 214 396 236 400 256 C404 236 428 214 460 228 C510 250 500 330 400 400 Z" fill={G} />
      </g>
      {[[200, 200], [600, 200], [400, 110]].map(([x, y], i) => (
        <Pop key={i} f={f} s={44 + i * 8} x={x} y={y}>
          <Bust x={x} y={y} s={0.85} c={i === 2 ? SKY : W} hijab={i === 1} />
          <circle cx={x + 22} cy={y + 30} r={11} fill={G} stroke={N2} strokeWidth={3} />
        </Pop>
      ))}
      <Spark x={300} y={160} f={f} s={80} r={10} />
      <Spark x={510} y={150} f={f} s={86} r={12} />
    </g>
  );
};

// 12. الحوكمة والشفافية: ميزان يتوازن + عدسة مكبرة تمر عليه
const A12: React.FC<{f: number}> = ({f}) => {
  const tilt = interpolate(f, [20, 60], [14, 0], {...clamp, easing: Easing.out(Easing.elastic(1))});
  const mx = interpolate(f, [70, 140], [560, 250], clamp);
  return (
    <g>
      <Pop f={f} s={4} x={400} y={470}>
        <rect x={392} y={170} width={16} height={290} fill={W} />
        <path d="M330 470 H470 L450 440 H350 Z" fill={W} />
        <circle cx={400} cy={160} r={18} fill={G} />
      </Pop>
      <g transform={`rotate(${tilt} 400 180)`}>
        <rect x={220} y={174} width={360} height={12} rx={6} fill={G} />
        {[-1, 1].map((side) => {
          const x = 400 + side * 170;
          return (
            <g key={side} transform={`rotate(${-tilt} ${x} 180)`}>
              <path d={`M${x} 186 L${x - 50} 300 M${x} 186 L${x + 50} 300`} stroke={W} strokeWidth={3} />
              <path d={`M${x - 70} 300 H${x + 70} Q${x} 360 ${x - 70} 300 Z`} fill={side < 0 ? SKY : W} />
            </g>
          );
        })}
      </g>
      <g opacity={p(f, 66, 10)} transform={`translate(${mx} 380)`}>
        <circle r={56} fill={W} fillOpacity={0.2} stroke={G} strokeWidth={10} />
        <path d="M40 40 L88 88" stroke={G} strokeWidth={16} strokeLinecap="round" />
        <path d="M-26 0 Q0 -22 26 0 Q0 22 -26 0 Z" fill={W} />
        <circle r={9} fill={N2} />
      </g>
    </g>
  );
};

export const KICD_ART: Record<number, React.FC<{f: number}>> = {102: A2, 103: A3, 104: A4, 105: A5, 106: A6, 107: A7, 108: A8, 109: A9, 110: A10, 111: A11, 112: A12};
