import type { Id } from './story';

type El = React.JSX.Element;
const INK = '#16211d';

function Mythos(): El {
  const curls: [number, number, number][] = [[88, 92, 19], [112, 66, 21], [144, 54, 22], [176, 62, 21], [204, 88, 20], [80, 122, 16], [212, 120, 17], [83, 150, 14], [210, 149, 14]];
  const beard: [number, number, number][] = [[93, 190, 17], [201, 190, 17], [106, 216, 19], [189, 216, 19], [127, 237, 20], [168, 237, 20], [147, 252, 20]];
  const spiral = ([x, y, r]: [number, number, number]): El => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill="#d8d3c1" stroke="#918c7b" strokeWidth="2.5" />
      <path d={`M${x - r * 0.55} ${y}a${r * 0.55} ${r * 0.55} 0 1 1 ${r * 0.6} ${r * 0.5}a${r * 0.3} ${r * 0.3} 0 1 1 0 -${r * 0.5}`} fill="none" stroke="#918c7b" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <path d="M18 420c0-84 32-122 82-136h96c50 14 84 52 84 136z" fill="#c9c4b2" />
      <path d="M18 420c0-84 32-122 82-136 22 50 84 88 150 136z" fill="#eee9da" />
      <path d="M62 306c30 48 90 86 148 114M42 340c28 38 62 62 96 80M100 286c26 44 86 80 142 116" fill="none" stroke="#aaa492" strokeWidth="4" strokeLinecap="round" />
      <path d="M116 226h62v62c-16 20-46 20-62 0z" fill="#b4af9d" />
      <path d="M92 118c0-44 24-62 55-62s56 18 56 62v52c0 44-28 72-56 72s-55-28-55-72z" fill="#ebe6d7" />
      <path d="M170 60c20 9 33 27 33 58v52c0 44-28 72-56 72 32-30 36-110 23-182z" fill="#cdc8b6" />
      {beard.map(spiral)}
      {curls.map(spiral)}
      <path d="M108 124q16-13 32-3M158 121q16-10 32 3" fill="none" stroke="#918c7b" strokeWidth="7" strokeLinecap="round" />
      <g className="eyes">
        <path d="M109 142q14-14 29 0q-14 11-29 0zM159 142q14-14 29 0q-14 11-29 0z" fill="#fffdf4" stroke="#7d7868" strokeWidth="2.5" />
      </g>
      <path d="M147 124l-9 52q9 9 20 0" fill="none" stroke="#918c7b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse className="mouth" cx="148" cy="207" rx="13" ry="6" fill="#6e6857" />
      <path d="M147 194c-10-9-30-4-40 10 16 2 32 1 40-5 8 6 25 7 41 5-10-14-31-19-41-10z" fill="#d8d3c1" stroke="#918c7b" strokeWidth="2.5" />
      <path d="M187 58l-10 26 12 13-8 21 9 12M92 380l22-18 6-26 24-14" fill="none" stroke="#f2b63c" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {[-64, -48, -32, -16, 16, 32, 48, 64].map((a) => (
        <g key={a} transform={`rotate(${a} 147 142)`}>
          <path d="M147 62q-11-17 0-36q11 19 0 36z" fill="#f2b63c" stroke="#9c6a10" strokeWidth="2" transform={`rotate(${a > 0 ? -40 : 40} 147 62)`} />
        </g>
      ))}
    </>
  );
}

function Ocean(): El {
  const fish = <path d="M-17 0q13-14 27 0l11-9v18l-11-9q-14 14-27 0z" />;
  return (
    <>
      <path d="M12 420c2-76 30-112 78-124h120c48 12 76 48 78 124z" fill="#b98a4e" />
      <path d="M210 296c48 12 76 48 78 124h-70c10-44 8-84-8-124z" fill="#8f6533" />
      <path d="M58 334q-14 40-12 86M242 334q14 40 12 86" fill="none" stroke="#6d4a22" strokeWidth="4" strokeLinecap="round" />
      <path d="M62 292q88-38 176 0l12 32q-100 42-200 0z" fill="#d79b36" stroke="#6b430d" strokeWidth="3" />
      {[74, 108, 150, 192, 226].map((x, i) => <circle key={x} cx={x} cy={[314, 324, 328, 324, 314][i]} r="7" fill="#8b5a17" stroke="#f6cf7c" strokeWidth="2" />)}
      <rect x="128" y="30" width="44" height="26" rx="8" fill="#a66d1d" />
      <circle cx="150" cy="166" r="122" fill="#dfa53e" stroke="#6b430d" strokeWidth="3" />
      <path d="M150 44a122 122 0 0 1 0 244c62-46 74-180 0-244z" fill="#b5781f" />
      <path d="M52 124q20-52 70-66" fill="none" stroke="#ffe9ae" strokeWidth="9" strokeLinecap="round" />
      <circle cx="36" cy="172" r="26" fill="#8b5a17" /><circle cx="36" cy="172" r="15" fill="#14506f" />
      <circle cx="264" cy="172" r="26" fill="#744a10" /><circle cx="264" cy="172" r="15" fill="#0f3f59" />
      <circle cx="150" cy="172" r="86" fill="#8b5a17" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={150 + 78 * Math.cos((i * Math.PI) / 6)} cy={172 + 78 * Math.sin((i * Math.PI) / 6)} r="4.5" fill="#f6cf7c" />)}
      <clipPath id="port"><circle cx="150" cy="172" r="68" /></clipPath>
      <g clipPath="url(#port)">
        <rect x="76" y="98" width="148" height="148" fill="#0d4c70" />
        <path className="swell" d="M40 128q20-14 40 0t40 0 40 0 40 0 40 0 40 0v130H40z" fill="#1786a0" />
        <path d="M92 250q-10-30 4-54q12 26 0 54M206 250q12-38-4-64q-12 32 0 64" fill="#0c6b58" />
        <g className="eyes"><circle cx="126" cy="164" r="13" fill="#fff6d8" /><circle cx="174" cy="164" r="13" fill="#fff6d8" /><circle cx="128" cy="167" r="6" fill={INK} /><circle cx="172" cy="167" r="6" fill={INK} /></g>
        <ellipse className="mouth" cx="150" cy="202" rx="11" ry="6" fill="#06283d" />
        <g className="fish f1" fill="#ff9d5c">{fish}</g>
        <g className="fish f2" fill="#ffd978">{fish}</g>
        <g className="bubbles" fill="none" stroke="#c6f5ee" strokeWidth="2"><circle cx="108" cy="226" r="5" /><circle cx="190" cy="236" r="4" /><circle cx="148" cy="240" r="3" /></g>
      </g>
      <path d="M100 138q14-26 40-31" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="7" strokeLinecap="round" />
      <g className="drips" fill="#7fdbe6"><path d="M84 332q-7 13 0 17q7-4 0-17z" /><path d="M216 330q-7 13 0 17q7-4 0-17z" /><path d="M150 342q-7 13 0 17q7-4 0-17z" /></g>
    </>
  );
}

function Blackjack(): El {
  const card = (rot: number, label: string, red: boolean): El => (
    <g key={label} transform={`rotate(${rot} 236 412)`}>
      <rect x="212" y="322" width="52" height="78" rx="6" fill="#fffaf0" stroke="#40352f" strokeWidth="2" />
      <text x="218" y="345" fontSize="22" fontWeight="700" fontFamily="Georgia, serif" fill={red ? '#b3261e' : INK}>{label}</text>
    </g>
  );
  return (
    <>
      <path d="M22 420c0-78 28-112 76-122h104c48 10 76 44 76 122z" fill="#f3efe4" />
      <path d="M98 298l52 76 52-76 26 10v112H72V308z" fill="#701826" />
      <path d="M98 298l52 76 52-76-30-8h-44z" fill="#fffdf6" />
      <path d="M150 374v46" stroke="#3d0a13" strokeWidth="3" /><circle cx="160" cy="396" r="4" fill="#f2b63c" />
      <path d="M36 364q18-10 34 0M230 364q16-10 34 0" stroke="#b3261e" strokeWidth="11" fill="none" />
      <path d="M150 308l-36-19v38zM150 308l36-19v38z" fill={INK} /><circle cx="150" cy="308" r="8" fill="#36423d" />
      <g className="nod">
        <rect x="74" y="40" width="152" height="240" rx="18" fill="#fffaf0" stroke="#40352f" strokeWidth="3" />
        <path d="M208 42q18 2 18 18v202q0 16-18 18 8-120 0-238z" fill="#ded4bf" />
        <text x="86" y="164" fontSize="34" fontWeight="700" fontFamily="Georgia, serif" fill={INK}>J</text>
        <text x="86" y="192" fontSize="26" fill={INK}>♠</text>
        <g transform="rotate(180 150 160)"><text x="86" y="76" fontSize="34" fontWeight="700" fontFamily="Georgia, serif" fill={INK}>J</text><text x="86" y="104" fontSize="26" fill={INK}>♠</text></g>
        <g className="eyes"><ellipse cx="132" cy="146" rx="9" ry="11" fill={INK} /><ellipse cx="176" cy="146" rx="9" ry="11" fill={INK} /><circle cx="135" cy="142" r="3" fill="#fff" /><circle cx="179" cy="142" r="3" fill="#fff" /></g>
        <path d="M154 160l-5 26h11" fill="none" stroke="#8c7d66" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse className="mouth" cx="154" cy="220" rx="12" ry="6" fill="#701826" />
        <path d="M154 200q-18-12-42 4q22 14 42 2q20 12 42-2q-24-16-42-4z" fill={INK} />
        <path d="M66 92q84-48 168 0v20q-84-34-168 0z" fill={INK} />
        <path d="M58 112q92-42 184 0l14 26q-106-36-212 0z" fill="#1f9c68" fillOpacity="0.88" stroke="#0d5638" strokeWidth="3" />
        <path d="M80 116q50-18 96-15" fill="none" stroke="#b7f5d6" strokeWidth="5" strokeLinecap="round" />
      </g>
      {card(-34, '7', true)}{card(-12, '4', false)}{card(10, 'K', true)}
      <path d="M206 404q26-16 58 0v16h-58z" fill="#fffdf6" stroke="#40352f" strokeWidth="2" />
    </>
  );
}


/** A pair of eyes that blink. `look` shifts the pupils. */
function Eyes({ x, y, gap, r, look = 0, white = '#fffdf4', pupil = INK }: { x: number; y: number; gap: number; r: number; look?: number; white?: string; pupil?: string }): El {
  return (
    <g className="eyes">
      {[x - gap / 2, x + gap / 2].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y} r={r} fill={white} stroke={INK} strokeWidth="2.5" />
          <circle cx={cx + look} cy={y + 1} r={r * 0.48} fill={pupil} />
          <circle cx={cx + look - r * 0.14} cy={y - r * 0.16} r={r * 0.15} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

/** Shoulders in two tones, with the light from the left. */
function Coat({ light, dark, wide = 0 }: { light: string; dark: string; wide?: number }): El {
  return (
    <>
      <path d={`M${22 - wide} 420c0-82 30-116 78-126h100c48 10 78 44 78 126z`} fill={light} />
      <path d={`M196 294h4c48 10 78 44 ${78 + wide} 126h-92c16-44 20-84 10-126z`} fill={dark} />
    </>
  );
}

function Jacques(): El {
  const loops: [number, number, string][] = [[84, 96, '#e9a23b'], [112, 74, '#d8572a'], [142, 62, '#f2c14e'], [174, 66, '#7fb069'], [202, 80, '#e9a23b'], [222, 100, '#d8572a'], [100, 104, '#f2c14e'], [130, 92, '#7fb069'], [160, 88, '#d8572a'], [190, 104, '#f2c14e'], [150, 110, '#e9a23b']];
  return (
    <>
      <Coat light="#26242f" dark="#15141c" />
      <path d="M112 290l38 92 38-92z" fill="#fffdf6" /><path d="M104 290l42 130h-30L84 316zM196 290l-42 130h30l32-104z" fill="#3b3848" />
      <path d="M150 304l-32-17v36zM150 304l32-17v36z" fill="#8d2436" /><circle cx="150" cy="304" r="7" fill="#b93a4e" />
      <path d="M94 312q56 96 112 0" fill="none" stroke="#cfd6da" strokeWidth="4" strokeDasharray="7 4" /><ellipse cx="150" cy="362" rx="20" ry="13" fill="#e4eaec" stroke="#7c878c" strokeWidth="3" /><ellipse cx="150" cy="360" rx="12" ry="6" fill="#aab5ba" />
      <path d="M124 262h52v28q-26 14-52 0z" fill="#b9c3cb" />
      <g className="nod">
        <path d="M52 124h196c0 92-38 148-98 148S52 216 52 124z" fill="#f4f7f8" stroke={INK} strokeWidth="3" />
        <path d="M206 124h42c0 92-38 148-98 148 42-26 60-80 56-148z" fill="#c9d4da" />
        <path d="M58 150q92 26 184 0" fill="none" stroke="#3d76b8" strokeWidth="7" />
        <ellipse cx="150" cy="122" rx="98" ry="22" fill="#fffef8" stroke={INK} strokeWidth="3" />
        {loops.map(([x, y, c]) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill="none" stroke={c} strokeWidth="11" />)}
        {loops.map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 11} ${y - 7}q4-7 12-7`} stroke="#fff" strokeOpacity=".55" strokeWidth="3" fill="none" strokeLinecap="round" />)}
        <Eyes x={148} y={180} gap={62} r={13} look={-2} />
        <circle cx="179" cy="180" r="21" fill="none" stroke="#d6a12c" strokeWidth="4" /><path d="M197 192q16 30 6 62" fill="none" stroke="#d6a12c" strokeWidth="2.5" />
        <path d="M98 160q16-12 34-3M164 152q16-10 32 2" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M148 186q-16 20 0 23" fill="none" stroke="#8e9ca5" strokeWidth="4" strokeLinecap="round" />
        <ellipse className="mouth" cx="148" cy="236" rx="11" ry="6" fill="#8d2436" />
        <path d="M148 218c-14-10-32-2-42 8-9 8-22 2-18-9-12 16 8 32 28 24 14-5 24-8 32-16 8 8 18 11 32 16 20 8 40-8 28-24 4 11-9 17-18 9-10-10-28-18-42-8z" fill={INK} />
      </g>
    </>
  );
}

function Contradict(): El {
  return (
    <>
      <Coat light="#f0e5cf" dark="#c9b995" />
      <path d="M150 294h50c48 10 78 44 78 126H150z" fill="#27406b" />
      <path d="M150 294v126" stroke={INK} strokeWidth="3" /><path d="M112 292l38 46 38-46" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <g fill={INK}><circle cx="138" cy="362" r="4" /><circle cx="138" cy="392" r="4" /></g>
      <path d="M130 256h40v34q-20 16-40 0z" fill="#b5451f" />
      <g className="nod">
        <path d="M84 44h132a38 38 0 0 1 38 38v112a38 38 0 0 1-38 38h-52l-50 48 4-48H84a38 38 0 0 1-38-38V82a38 38 0 0 1 38-38z" fill="#f0642f" stroke={INK} strokeWidth="3" />
        <path d="M150 45h66a38 38 0 0 1 38 38v111a38 38 0 0 1-38 37h-66l14-46-22-40 20-44z" fill="#4f86d9" />
        <path d="M150 45l12 56-20 44 22 40-14 46" fill="none" stroke="#fff6dd" strokeWidth="5" strokeLinejoin="round" />
        <path d="M62 112V84q0-22 24-24" fill="none" stroke="#ffc2a3" strokeWidth="8" strokeLinecap="round" />
        <Eyes x={150} y={134} gap={94} r={17} look={5} />
        <path d="M78 104l44 14" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M178 92q20-16 42-3" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <ellipse className="mouth" cx="106" cy="190" rx="20" ry="8" fill="#5b1505" />
        <path d="M182 196q20-18 40-4" fill="none" stroke="#10244a" strokeWidth="7" strokeLinecap="round" />
      </g>
      <path d="M244 420c-6-34 0-58 10-76l-4-56q8-14 16 0l6 46 18 10q12 40-6 76z" fill="#4f86d9" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M262 352q14-4 24 2M262 370q14-4 26 2" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  );
}

function Specter(): El {
  return (
    <>
      <path d="M52 420C40 300 58 78 150 78s110 222 98 342z" fill="#b9f0dd" fillOpacity=".82" stroke="#e9fff7" strokeWidth="3" />
      <path d="M168 80c70 14 88 220 80 340h-62c22-110 20-240-18-340z" fill="#6fb8a8" fillOpacity=".7" />
      <path d="M14 420c2-70 24-104 72-122l64 62 64-62c48 18 70 52 72 122z" fill="#5d5240" /><path d="M214 298c48 18 70 52 72 122h-84c16-38 20-80 12-122z" fill="#3d3528" />
      <path d="M86 298l-16-42 42 14 38 90zM214 298l16-42-42 14-38 90z" fill="#7d6f57" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M150 360v60" stroke={INK} strokeWidth="3" /><g fill="#d8c9a8"><circle cx="134" cy="384" r="5" /><circle cx="166" cy="384" r="5" /></g>
      <g className="nod">
        <g className="eyes"><ellipse cx="122" cy="164" rx="15" ry="22" fill="#12332e" /><ellipse cx="178" cy="164" rx="15" ry="22" fill="#12332e" /><circle cx="127" cy="158" r="5" fill="#e9fff7" /><circle cx="183" cy="158" r="5" fill="#e9fff7" /></g>
        <ellipse className="mouth" cx="150" cy="222" rx="15" ry="13" fill="#12332e" />
        <path d="M92 104c4-54 22-74 42-66 10 4 22 4 32 0 20-8 38 12 42 66z" fill="#4a4234" stroke={INK} strokeWidth="3" />
        <path d="M172 36c20-6 32 16 36 68h-34c6-24 6-46-2-68z" fill="#2f2920" />
        <path d="M90 88q60 16 120 0l2 20q-62 16-124 0z" fill="#191511" />
        <path d="M38 118q20-26 54-16 58 14 116 0 34-10 54 16-60 24-112 24T38 118z" fill="#554b3b" stroke={INK} strokeWidth="3" />
      </g>
    </>
  );
}

function Polly(): El {
  return (
    <>
      <path d="M40 420c-4-90 20-142 110-142s114 52 110 142z" fill="#1e9e5a" /><path d="M188 286c56 14 76 64 72 134h-66c14-44 12-90-6-134z" fill="#12713f" />
      <path d="M92 420c-2-60 16-96 58-96s60 36 58 96z" fill="#ffd84a" />
      {[352, 376, 400].map((y, i) => <path key={y} d={`M${116 - i * 4} ${y}q10 12 20 0 12 12 24 0 10 12 ${24 + i * 4} 0`} fill="none" stroke="#d99a13" strokeWidth="4" strokeLinecap="round" />)}
      <path d="M44 420c-10-50-4-84 20-108 18 30 20 70 12 108zM256 420c10-50 4-84-20-108-18 30-20 70-12 108z" fill="#2a63c9" stroke={INK} strokeWidth="3" />
      <g className="nod">
        <path d="M128 70q-34-46-6-60 20 14 22 48 4-50 34-50 12 26-16 56 26-36 48-20 0 24-40 40z" fill="#f2453d" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 166c0-66 38-108 92-108s92 42 92 108-34 128-92 128-92-62-92-128z" fill="#27b567" stroke={INK} strokeWidth="3" />
        <path d="M182 64c38 16 60 54 60 102 0 66-34 128-92 128 58-40 70-150 32-230z" fill="#178649" />
        <path d="M76 140q12-46 46-60" fill="none" stroke="#a8f0c4" strokeWidth="8" strokeLinecap="round" />
        <circle cx="104" cy="150" r="34" fill="#fff8e6" /><circle cx="196" cy="150" r="34" fill="#f0e2c0" />
        <Eyes x={150} y={148} gap={88} r={16} look={3} />
        <ellipse className="mouth" cx="150" cy="240" rx="24" ry="14" fill="#5a1210" />
        <path d="M108 176q42-34 84 0c6 30-14 42-30 68q-8 14-20 2c-10-26-38-36-34-70z" fill="#ffb31f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M168 164q16 4 24 12c6 30-14 42-30 68 4-26 12-50 6-80z" fill="#d17f08" /><g fill={INK}><circle cx="136" cy="180" r="3.5" /><circle cx="162" cy="180" r="3.5" /></g>
      </g>
      <path d="M84 290q66 32 132 0l6 24q-72 36-144 0z" fill="#f2453d" stroke={INK} strokeWidth="3" /><path d="M188 312l34 58-26-8-10 24-20-66z" fill="#c22a24" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </>
  );
}

function Constellation(): El {
  const stars: [number, number][] = [[62, 400], [84, 346], [124, 372], [156, 330], [196, 366], [236, 340], [250, 398]];
  return (
    <>
      <path d="M10 420c4-88 36-128 90-138h100c54 10 86 50 90 138z" fill="#232a6e" /><path d="M200 282c54 10 86 50 90 138h-86c14-44 14-94-4-138z" fill="#141846" />
      <path d={`M${stars.map((s) => s.join(' ')).join('L')}`} fill="none" stroke="#aebcff" strokeOpacity=".7" strokeWidth="2" />
      {stars.map(([x, y], i) => <path key={x} className="twinkle" style={{ animationDelay: `${-i * 0.7}s` }} d={`M${x} ${y - 9}l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z`} fill="#fff3c4" />)}
      <path d="M92 290q58 34 116 0l10 20q-68 42-136 0z" fill="#e7b6dd" stroke={INK} strokeWidth="3" />
      <g className="nod">
        <circle cx="150" cy="166" r="118" fill="#f6e7b8" stroke={INK} strokeWidth="3" />
        <path d="M168 50a118 118 0 0 1 0 232c60-58 64-172 0-232z" fill="#cdb67c" />
        <path d="M56 130q16-46 58-62" fill="none" stroke="#fffbe8" strokeWidth="9" strokeLinecap="round" />
        <g fill="#dcc78d"><circle cx="88" cy="222" r="14" /><circle cx="204" cy="96" r="17" /><circle cx="120" cy="82" r="8" /><circle cx="226" cy="206" r="10" /></g>
        <g className="eyes"><path d="M90 158q16-20 34 0-18 16-34 0zM170 158q16-20 34 0-18 16-34 0z" fill="#fff" stroke={INK} strokeWidth="2.5" /><circle cx="108" cy="153" r="7" fill="#232a6e" /><circle cx="188" cy="153" r="7" fill="#232a6e" /></g>
        <path d="M88 138q18-14 36-3M170 135q18-11 36 3M90 158l-9-5M204 158l9-5" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
        <g fill="#eba7a0" fillOpacity=".7"><ellipse cx="86" cy="190" rx="15" ry="9" /><ellipse cx="208" cy="190" rx="15" ry="9" /></g>
        <path d="M148 166q-10 20 2 24" fill="none" stroke="#a8915a" strokeWidth="4" strokeLinecap="round" />
        <ellipse className="mouth" cx="149" cy="222" rx="15" ry="8" fill="#9c3550" />
      </g>
      <g fill="#ffd978" stroke={INK} strokeWidth="2.5"><path d="M36 196l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" /><path d="M264 196l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" /></g>
      <path d="M252 420l-46-104 26-12 56 100z" fill="#c78b2c" stroke={INK} strokeWidth="3" /><path d="M200 320l38-18-7-16-39 18z" fill="#8a5a13" stroke={INK} strokeWidth="3" />
    </>
  );
}

function TimeSlip(): El {
  return (
    <>
      <Coat light="#d97b2b" dark="#9c4f12" />
      <path d="M102 292l48 60 48-60 22 12-70 92-70-92z" fill="#fff0d0" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 360h56M44 384h54M204 360h56M202 384h54" stroke="#ffd8a0" strokeWidth="5" />
      <path d="M128 250h44v42q-22 20-44 0z" fill="#5d7f74" />
      <g className="nod">
        <path d="M150 54L100 2M150 54l58-46" stroke="#c9d2d0" strokeWidth="5" strokeLinecap="round" /><circle cx="100" cy="4" r="7" fill="#f2453d" /><circle cx="208" cy="8" r="7" fill="#f2453d" />
        <path d="M122 54q28-26 56 0z" fill="#3d5a51" />
        <rect x="34" y="50" width="232" height="206" rx="46" fill="#8fd9c0" stroke={INK} strokeWidth="3" /><path d="M222 52q44 6 44 46v112q0 46-46 46 16-100 2-204z" fill="#55a08a" />
        <path d="M52 112q2-40 38-44" fill="none" stroke="#e5fff5" strokeWidth="8" strokeLinecap="round" />
        <rect x="58" y="76" width="138" height="120" rx="36" fill="#13312c" stroke="#fff0d0" strokeWidth="6" />
        <g className="eyes" fill="#ffd978"><path d="M88 128q12-18 26 0M140 128q12-18 26 0" fill="none" stroke="#ffd978" strokeWidth="8" strokeLinecap="round" /></g>
        <ellipse className="mouth" cx="127" cy="166" rx="18" ry="9" fill="#ff9d5c" />
        <path className="scan" d="M62 100h130" stroke="#8fd9c0" strokeOpacity=".3" strokeWidth="8" />
        <circle cx="230" cy="104" r="17" fill="#fff0d0" stroke={INK} strokeWidth="3" /><path d="M230 104l8-11" stroke="#f2453d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="230" cy="152" r="13" fill="#fff0d0" stroke={INK} strokeWidth="3" /><path d="M230 152l-8-6" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {[78, 98, 118, 138, 158, 178].map((x) => <path key={x} d={`M${x} 212v26`} stroke="#2c6455" strokeWidth="6" strokeLinecap="round" />)}
        <text x="230" y="222" textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="Georgia, serif" fill={INK}>1958</text>
      </g>
    </>
  );
}

function Critter(): El {
  const tree = (x: number, y: number, s: number, c: string): El => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0h8v18h-8z" fill="#7a4b25" /><path d="M0-52l22 32h-9l15 22h-56l15-22h-9z" fill={c} stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>;
  return (
    <>
      <path d="M26 420c-10-60 6-100 40-120h168c34 20 50 60 40 120z" fill="#6fbf4b" /><path d="M234 300c34 20 50 60 40 120h-76c20-40 30-80 36-120z" fill="#3f8a2c" />
      <ellipse cx="150" cy="404" rx="62" ry="58" fill="#f6edc0" />
      <path d="M60 128C30 78 34 40 54 30c18 10 42 42 46 72zM240 128c30-50 26-88 6-98-18 10-42 42-46 72z" fill="#4e9f37" stroke={INK} strokeWidth="3" /><path d="M66 106q-16-32-10-52 16 14 26 40zM234 106q16-32 10-52-16 14-26 40z" fill="#f5a7b8" />
      <path d="M40 204c0-76 46-122 110-122s110 46 110 122-44 116-110 116S40 280 40 204z" fill="#7ccf55" stroke={INK} strokeWidth="3" />
      <path d="M192 90c44 18 68 60 68 114 0 76-44 116-110 116 66-44 84-142 42-230z" fill="#4e9f37" />
      <path d="M58 176q10-50 50-70" fill="none" stroke="#d6f7a8" strokeWidth="9" strokeLinecap="round" />
      {tree(118, 82, 0.72, '#2c7a3a')}{tree(184, 84, 0.66, '#1f5f2e')}{tree(150, 76, 1, '#3a9447')}
      <Eyes x={150} y={194} gap={92} r={27} look={0} pupil="#2a1a3a" />
      <g fill="#ff8fa0" fillOpacity=".75"><ellipse cx="66" cy="238" rx="17" ry="11" /><ellipse cx="234" cy="238" rx="17" ry="11" /></g>
      <path d="M143 222h14l-7 8z" fill={INK} />
      <ellipse className="mouth wide" cx="150" cy="256" rx="26" ry="15" fill="#7a1f35" />
      <g fill="#ffe14d" stroke={INK} strokeWidth="2"><circle cx="84" cy="346" r="6" /><circle cx="214" cy="356" r="6" /><circle cx="236" cy="390" r="5" /></g>
      <g fill="#7ccf55" stroke={INK} strokeWidth="3"><ellipse cx="74" cy="396" rx="22" ry="17" /><ellipse cx="226" cy="396" rx="22" ry="17" /></g>
    </>
  );
}

function Wyrm(): El {
  const body: [number, number, number][] = [[214, 408, 62], [122, 398, 58], [84, 340, 52], [118, 284, 50]];
  return (
    <>
      {body.map(([x, y, r]) => (
        <g key={y}>
          <path d={`M${x - r + 6} ${y}q-26 2-34 26M${x + r - 6} ${y}q26 2 34 26`} fill="none" stroke="#d99a4a" strokeWidth="9" strokeLinecap="round" />
          <circle cx={x} cy={y} r={r} fill="#8a5630" stroke={INK} strokeWidth="3" /><path d={`M${x + r * 0.3} ${y - r * 0.95}a${r} ${r} 0 0 1 0 ${r * 1.9}q${r * 0.5}-${r} 0-${r * 1.9}z`} fill="#5a3319" />
          <path d={`M${x - r * 0.6} ${y - r * 0.3}q${r * 0.2}-${r * 0.4} ${r * 0.6}-${r * 0.42}`} fill="none" stroke="#d6a070" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <g className="nod">
        <path d="M108 88Q80 30 40 34M192 88q28-58 68-54" fill="none" stroke="#6b3f1e" strokeWidth="9" strokeLinecap="round" /><circle cx="38" cy="34" r="11" fill="#b8ff5c" /><circle cx="262" cy="34" r="11" fill="#b8ff5c" />
        <path d="M44 168c0-62 44-100 106-100s106 38 106 100-44 104-106 104S44 230 44 168z" fill="#a0683a" stroke={INK} strokeWidth="3" /><path d="M190 74c42 16 66 50 66 94 0 62-44 104-106 104 62-38 80-122 40-198z" fill="#6b3f1e" />
        <path d="M62 146q10-42 50-58" fill="none" stroke="#e0ad7c" strokeWidth="8" strokeLinecap="round" />
        <path d="M134 74q-10 20 4 34M166 72q10 20-2 36M150 70v26" fill="none" stroke="#5a3319" strokeWidth="4" strokeLinecap="round" />
        <g className="eyes"><path d="M74 148l56 18q-8 30-34 24-22-8-22-42zM226 148l-56 18q8 30 34 24 22-8 22-42z" fill="#d9ff8a" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><ellipse cx="108" cy="172" rx="6" ry="13" fill={INK} /><ellipse cx="192" cy="172" rx="6" ry="13" fill={INK} /></g>
        <ellipse className="mouth wide" cx="150" cy="232" rx="28" ry="14" fill="#2a0f08" />
        <path d="M108 218q-26 30 14 54-8-26 8-40zM192 218q26 30-14 54 8-26-8-40z" fill="#f4e6c4" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <path d="M232 366q-6-26 4-44h20q10 18 4 44z" fill="#f6ead0" stroke={INK} strokeWidth="3" /><path d="M200 326q4-44 46-44t46 44q-46 16-92 0z" fill="#d83a34" stroke={INK} strokeWidth="3" /><g fill="#fff6e0"><circle cx="224" cy="308" r="7" /><circle cx="250" cy="298" r="8" /><circle cx="272" cy="314" r="6" /></g>
    </>
  );
}

function Pass(): El {
  return (
    <>
      <Coat light="#8a8168" dark="#5d5644" />
      <path d="M108 292l42 70 42-70z" fill="#eef1ec" /><path d="M142 322h16l8 66-16 20-16-20z" fill="#a33a2a" stroke={INK} strokeWidth="2.5" />
      <path d="M108 290l42 72-26 24-46-76zM192 290l-42 72 26 24 46-76z" fill="#a39a7e" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g transform="translate(8 -60) rotate(-5 226 372)"><rect x="182" y="344" width="88" height="54" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" /><path d="M182 350q0-6 6-6h76q6 0 6 6v12h-88z" fill="#c8322b" /><text x="226" y="358" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" fill="#fff">HELLO I AM</text><text x="226" y="387" textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="'Reenie Beanie', cursive" fill={INK}>a human</text></g>
      <path d="M126 258h48v36h-48z" fill="#6d7a80" /><path d="M126 268h48M126 280h48" stroke="#3f494e" strokeWidth="4" />
      <g className="nod">
        <rect x="32" y="140" width="24" height="52" rx="7" fill="#7b8990" stroke={INK} strokeWidth="3" /><rect x="244" y="140" width="24" height="52" rx="7" fill="#55626a" stroke={INK} strokeWidth="3" />
        <rect x="54" y="70" width="192" height="192" rx="22" fill="#b7c4ca" stroke={INK} strokeWidth="3" /><path d="M214 72q32 2 32 30v130q0 30-32 30 12-96 0-190z" fill="#7f8e96" />
        <g fill="#5f6d75"><circle cx="70" cy="246" r="4.5" /><circle cx="230" cy="246" r="4.5" /></g>
        <path d="M44 104C36 54 80 26 126 32c54-16 124 4 130 66-10-10-20-12-32-10-8-10-18-14-30-12-20 16-64 20-98 8-16 4-34 10-52 20z" fill="#8c4a1c" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M74 66q32-22 62-16M152 52q40-6 68 16" fill="none" stroke="#c9803f" strokeWidth="5" strokeLinecap="round" />
        <g className="eyes" fill="#ffd25a"><circle cx="110" cy="146" r="15" /><circle cx="190" cy="146" r="15" /><circle cx="110" cy="146" r="6" fill="#a3480a" /><circle cx="190" cy="146" r="6" fill="#a3480a" /></g>
        <path d="M82 122h56v46q-28 14-56 0zM162 122h56v46q-28 14-56 0zM138 136q12-8 24 0" fill="rgb(255 255 255 / .14)" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M150 156q-16 30 0 36 16-6 0-36z" fill="#eab79a" stroke={INK} strokeWidth="2.5" />
        <rect className="mouth" x="112" y="222" width="76" height="18" rx="4" fill="#2c363b" /><path d="M128 224v14M144 224v14M160 224v14M176 224v14" stroke="#b7c4ca" strokeWidth="2" />
        <path d="M150 198q-32-10-52 14 28 8 52-2 30 12 56-8-24-18-56-4z" fill="#6b3511" stroke={INK} strokeWidth="2.5" transform="rotate(7 150 204)" />
      </g>
    </>
  );
}

function StepFree(): El {
  return (
    <>
      <Coat light="#1e4fa3" dark="#123370" />
      <path d="M112 290l38 50 38-50z" fill="#f4f4ee" /><path d="M143 312h14l7 76-14 18-14-18z" fill="#ffd23d" stroke={INK} strokeWidth="2.5" />
      <g fill="#ffd23d" stroke={INK} strokeWidth="2"><circle cx="108" cy="356" r="6" /><circle cx="110" cy="388" r="6" /><circle cx="192" cy="356" r="6" /><circle cx="190" cy="388" r="6" /></g>
      <rect x="40" y="330" width="42" height="42" rx="7" fill="#fff" stroke={INK} strokeWidth="2.5" /><path d="M61 336l8 9h-16zM61 366l8-9h-16z" fill="#1e4fa3" />
      <g className="nod">
        <path d="M58 270V120q0-56 92-56t92 56v150q0 14-16 14H74q-16 0-16-14z" fill="#d5dcdf" stroke={INK} strokeWidth="3" /><path d="M206 76q36 12 36 44v150q0 14-16 14h-28q20-96 8-208z" fill="#96a3a9" />
        <rect x="76" y="126" width="62" height="66" rx="10" fill="#16323d" stroke={INK} strokeWidth="3" /><rect x="162" y="126" width="62" height="66" rx="10" fill="#16323d" stroke={INK} strokeWidth="3" />
        <path d="M84 150l18-18M172 150l18-18" stroke="#6fa3b5" strokeWidth="6" strokeLinecap="round" />
        <Eyes x={150} y={162} gap={86} r={17} look={1} />
        <path d="M60 206h180" stroke="#1e4fa3" strokeWidth="10" />
        <circle cx="86" cy="240" r="13" fill="#fff3b0" stroke={INK} strokeWidth="3" /><circle cx="214" cy="240" r="13" fill="#fff3b0" stroke={INK} strokeWidth="3" />
        <ellipse className="mouth" cx="150" cy="244" rx="26" ry="10" fill="#16323d" />
        <path d="M62 92q2-56 88-56t88 56l-6 14q-82-20-164 0z" fill="#16264a" stroke={INK} strokeWidth="3" /><path d="M54 108q96-34 192 0l8 14q-104-30-208 0z" fill="#0b152e" stroke={INK} strokeWidth="3" />
        <circle cx="150" cy="68" r="20" fill="#ffd23d" stroke={INK} strokeWidth="3" /><path d="M150 79V57m-8 8l8-9 8 9" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Compass(): El {
  return (
    <>
      <Coat light="#b06a3a" dark="#7a431d" />
      <path d="M80 420l20-126 50 54 50-54 20 126" fill="none" stroke={INK} strokeWidth="3" /><path d="M100 292l-20-26 34-8 36 84zM200 292l20-26-34-8-36 84z" fill="#cf8450" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g className="nod">
        <circle cx="150" cy="22" r="14" fill="none" stroke="#c88f24" strokeWidth="7" /><rect x="138" y="32" width="24" height="20" rx="4" fill="#a87313" stroke={INK} strokeWidth="2.5" />
        <circle cx="150" cy="160" r="114" fill="#e6b13f" stroke={INK} strokeWidth="3" /><path d="M164 47a114 114 0 0 1 0 226c62-52 66-172 0-226z" fill="#ad7a17" />
        <circle cx="150" cy="160" r="90" fill="#eef3f7" stroke={INK} strokeWidth="3" /><path d="M172 73a90 90 0 0 1 0 174c40-46 40-126 0-174z" fill="#c6d3de" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M150 74v${i % 6 ? 7 : 13}`} stroke="#0b2f7a" strokeWidth={i % 6 ? 2.5 : 5} transform={`rotate(${i * 15} 150 160)`} />)}
        <g fontSize="15" fontWeight="700" fontFamily="Georgia, serif" textAnchor="middle" fill="#0b2f7a"><text x="91" y="182">NO</text><text x="207" y="182">YES</text></g>
        <g className="eyes"><path d="M94 132h42q0 22-21 22t-21-22zM164 132h42q0 22-21 22t-21-22z" fill="#fff" stroke={INK} strokeWidth="3" /><circle cx="122" cy="140" r="7" fill={INK} /><circle cx="192" cy="140" r="7" fill={INK} /></g>
        <path d="M90 124l48 4M162 128l48-4" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g className="needle"><path d="M150 176l-9-10 9-50 9 50z" fill="#d8332a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><path d="M150 170l9-4-9 46-9-46z" fill="#0b2f7a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><circle cx="150" cy="168" r="5" fill="#e6b13f" /></g>
        <ellipse className="mouth" cx="150" cy="226" rx="15" ry="6" fill="#0b2f7a" />
      </g>
      <g transform="rotate(-12 240 366)"><path d="M204 366a38 38 0 1 1 54 34q-4-12-16-8-2-12-14-8-4-10-16-6z" fill="#d79a55" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><g fill="#5a2f12"><circle cx="226" cy="354" r="5" /><circle cx="248" cy="344" r="5" /><circle cx="262" cy="368" r="5" /><circle cx="242" cy="370" r="4" /></g></g>
    </>
  );
}

function Cipher(): El {
  return (
    <>
      <Coat light="#1f5a4c" dark="#0f362d" />
      <path d="M92 300l-14-58 50 40 22 70zM208 300l14-58-50 40-22 70z" fill="#2c7a67" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M150 352v68" stroke={INK} strokeWidth="3" /><g fill="#7dffb0" fontFamily="'Courier Prime', monospace" fontSize="17" fontWeight="700" fillOpacity=".65" transform="translate(0 -34)"><text x="44" y="372">x7Qe9</text><text x="38" y="396">0aK4z</text><text x="206" y="372">m2Rv</text><text x="204" y="396">t9Lp1</text></g>
      <g className="nod">
        <path d="M90 134V96a60 60 0 0 1 120 0v38" fill="none" stroke={INK} strokeWidth="32" /><path d="M90 134V96a60 60 0 0 1 120 0v38" fill="none" stroke="#cfd8d6" strokeWidth="25" /><path d="M210 134V96a60 60 0 0 0-26-49" fill="none" stroke="#8f9d9a" strokeWidth="25" /><path d="M84 124V94q2-30 26-46" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <rect x="48" y="120" width="204" height="160" rx="30" fill="#f0bd3e" stroke={INK} strokeWidth="3" /><path d="M218 121q34 4 34 34v95q0 30-34 30 14-80 0-159z" fill="#b9841a" />
        <path d="M64 166q0-28 28-30" fill="none" stroke="#fff0b8" strokeWidth="8" strokeLinecap="round" />
        <g fill="#9c6c10"><circle cx="68" cy="262" r="5" /><circle cx="232" cy="262" r="5" /></g>
        <g className="eyes"><path d="M84 176q20-20 42 0-22 18-42 0zM174 176q20-20 42 0-22 18-42 0z" fill="#fff" stroke={INK} strokeWidth="3" /><circle cx="112" cy="175" r="7" fill="#0f362d" /><circle cx="202" cy="175" r="7" fill="#0f362d" /></g>
        <path d="M80 158l46 2M174 160l46-2" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M150 188a14 14 0 0 1 8 25l6 22h-28l6-22a14 14 0 0 1 8-25z" fill={INK} />
        <ellipse className="mouth" cx="150" cy="254" rx="22" ry="7" fill="#6b4606" />
      </g>
    </>
  );
}

function Lumira(): El {
  return (
    <>
      <Coat light="#e8e1ee" dark="#b3a6c4" />
      <path d="M106 292q44 40 88 0l12 26q-56 44-112 0z" fill="#6a4f8f" stroke={INK} strokeWidth="3" />
      <g fillOpacity=".9"><circle cx="76" cy="368" r="11" fill="#e07a5f" /><path d="M70 372q4 26 10 2z" fill="#e07a5f" /><circle cx="214" cy="384" r="9" fill="#7aa6c2" /><ellipse cx="120" cy="396" rx="13" ry="7" fill="#f2b63c" /></g>
      <g className="nod">
        <rect x="46" y="60" width="208" height="224" rx="8" fill="#c9962f" stroke={INK} strokeWidth="3" /><path d="M254 68v208q0 8-8 8H54l26-32h142V92l32-32z" fill="#8f6414" />
        <path d="M58 74h184v196H58z" fill="none" stroke="#f3d07a" strokeWidth="4" /><rect x="76" y="92" width="148" height="160" fill="#b9bccb" stroke={INK} strokeWidth="3" />
        <clipPath id="fog"><rect x="77" y="93" width="146" height="158" /></clipPath>
        <g clipPath="url(#fog)"><path d="M70 196q40-26 80-6t80-10v80H70z" fill="#98a0b6" /><path d="M70 224q40-20 84-4t76-8v46H70z" fill="#7d869f" /><circle cx="198" cy="122" r="26" fill="#ffc98a" fillOpacity=".35" /><circle cx="198" cy="122" r="11" fill="#ffb347" /><path className="mist" d="M60 142q30-12 60 0t60 0 60 0 60 0" fill="none" stroke="#e6e8ef" strokeOpacity=".7" strokeWidth="11" strokeLinecap="round" /></g>
        <g className="eyes"><path d="M100 166q15-16 31 0-16 12-31 0zM166 166q15-16 31 0-16 12-31 0z" fill="#fff" stroke={INK} strokeWidth="2.5" /><circle cx="116" cy="163" r="6.5" fill="#3c2b55" /><circle cx="182" cy="163" r="6.5" fill="#3c2b55" /></g>
        <path d="M98 150q16-12 34-5M164 145q18-7 34 5M148 168l-6 26h10" fill="none" stroke="#3c2b55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse className="mouth" cx="149" cy="218" rx="15" ry="7" fill="#8f3149" />
        <path d="M44 74c-22-44 44-66 112-60 60 4 106 30 92 54-60 18-140 22-204 6z" fill="#a8324a" stroke={INK} strokeWidth="3" /><path d="M184 18c46 8 74 30 64 50q-32 10-66 14 26-32 2-64z" fill="#741f32" /><path d="M150 14q2-12 12-12" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      <path d="M250 420l10-96 12 2-6 94z" fill="#c9863d" stroke={INK} strokeWidth="2.5" /><path d="M258 326q-4-32 14-50 12 24 2 52z" fill="#ffb347" stroke={INK} strokeWidth="2.5" />
    </>
  );
}

function Apoc(): El {
  const palm = (x: number, y: number, c: string): El => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} stroke={c} strokeWidth="5" fill="none" strokeLinecap="round"><path d="M0 0q-4 14 0 26M0 0q-16-8-20 6M0 0q16-8 20 6M0 0q-8-14-18-12M0 0q8-14 18-12" /></g>;
  return (
    <>
      <Coat light="#e2532e" dark="#a5320f" />
      {palm(60, 356, '#ffe14d')}{palm(110, 388, '#fff6dd')}{palm(238, 350, '#ffe14d')}{palm(196, 390, '#fff6dd')}
      <path d="M104 292l46 62 46-62 24 20-58 44-12 64-12-64-58-44z" fill="#f2744f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g className="nod">
        <path d="M58 168c0-70 36-116 92-116s92 46 92 116-30 116-92 116-92-46-92-116z" fill="#6f7a45" stroke={INK} strokeWidth="3" /><path d="M186 60c36 16 56 56 56 108 0 70-30 116-92 116 56-40 70-148 36-224z" fill="#465026" />
        <path d="M74 138q12-44 44-60" fill="none" stroke="#bfca8a" strokeWidth="8" strokeLinecap="round" /><path d="M46 140l34 14M254 140l-34 14M50 222l40-12M250 222l-40-12" stroke="#2c3118" strokeWidth="11" />
        <circle cx="106" cy="150" r="37" fill="#20261a" stroke={INK} strokeWidth="3" /><circle cx="194" cy="150" r="37" fill="#20261a" stroke={INK} strokeWidth="3" /><circle cx="106" cy="150" r="28" fill="#eaff4d" /><circle cx="194" cy="150" r="28" fill="#eaff4d" />
        <g className="eyes"><circle cx="110" cy="152" r="10" fill={INK} /><circle cx="190" cy="152" r="10" fill={INK} /><circle cx="107" cy="148" r="3" fill="#fff" /><circle cx="187" cy="148" r="3" fill="#fff" /></g>
        <path d="M84 140q8-16 22-18M172 140q8-16 22-18" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="150" cy="232" r="42" fill="#3a4022" stroke={INK} strokeWidth="3" /><circle cx="150" cy="232" r="29" fill="#a7b0ac" stroke={INK} strokeWidth="3" />
        <g className="mouth vent" fill={INK}>{[-14, 0, 14].map((x) => <rect key={x} x={147 + x} y="216" width="6" height="32" rx="3" />)}</g>
        <path d="M60 88c8-40 42-64 90-64s82 24 90 64q-90-26-180 0z" fill="#f4ecd0" stroke={INK} strokeWidth="3" /><path d="M36 100q114-44 228 0-20 12-34 8-80-22-160 0-14 4-34-8z" fill="#e0d2a4" stroke={INK} strokeWidth="3" /><path d="M64 78q86-28 172 0l2 12q-88-26-176 0z" fill="#e2532e" />
      </g>
      <g stroke="#c98500" strokeWidth="5" fill="none"><circle cx="250" cy="338" r="15" /><path d="M254 352l8 44m0-14l12-2m-9 14l12-2" strokeLinecap="round" /></g>
    </>
  );
}

const DOTS = Array.from({ length: 260 }, (_, i) => {
  const a = i * 2.39996;
  const d = Math.sqrt(i / 260);
  return { x: 150 + Math.cos(a) * d * 116, y: 158 + Math.sin(a) * d * 112, r: 2.4 + 4.4 * (1 - d) + (i % 5) * 0.5, c: ['#d4ff3a', '#a06bff', '#7a3cf0', '#d4ff3a', '#5de0ff'][i % 5] };
});
const TAIL = Array.from({ length: 120 }, (_, i) => {
  const t = i / 120;
  const side = Math.sin(i * 12.9898) * (34 + t * 104);
  return { x: 150 + side, y: 272 + t * 148, r: 2.2 + ((i * 7) % 5), c: ['#a06bff', '#7a3cf0', '#d4ff3a', '#5de0ff'][i % 4] };
});
function Nova(): El {
  const dot = (p: (typeof DOTS)[number], i: number): El => <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.c} />;
  return (
    <>
      <path d="M36 420c0-88 46-136 114-136s114 48 114 136z" fill="#2a1050" fillOpacity=".75" /><circle cx="150" cy="158" r="112" fill="#2a1050" fillOpacity=".85" />
      <g>{TAIL.map(dot)}</g>
      <g className="orbit">{DOTS.filter((_, i) => i % 2).map(dot)}</g><g className="orbit back">{DOTS.filter((_, i) => !(i % 2)).map(dot)}</g>
      <circle cx="150" cy="168" r="76" fill="#1c0a38" fillOpacity=".82" />
      <g className="eyes"><circle cx="120" cy="156" r="19" fill="#f6ffd6" /><circle cx="180" cy="156" r="19" fill="#f6ffd6" /><circle cx="123" cy="158" r="9" fill="#2a1050" /><circle cx="183" cy="158" r="9" fill="#2a1050" /></g>
      <ellipse className="mouth" cx="150" cy="204" rx="18" ry="11" fill="#d4ff3a" />
    </>
  );
}

function Jokes(): El {
  return (
    <>
      <Coat light="#8d93a3" dark="#5c6272" /><path d="M150 294v126H22c0-82 30-116 78-126z" fill="#d9dce6" />
      {[[70, 350], [112, 382], [190, 350], [236, 384]].map(([x, y], i) => <path key={x} d={`M${x} ${y - 20}l14 20-14 20-14-20z`} fill={i < 2 ? '#5c6272' : '#d9dce6'} />)}
      <path d="M78 300l20 32 24-26 28 34 28-34 24 26 20-32q-72-34-144 0z" fill="#f5f7ff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g className="nod">
        <path d="M66 130C58 76 40 70 32 104c-10-54 34-92 76-58 12-36 72-36 84 0 42-34 86 4 76 58-8-34-26-28-34 26z" fill="#aeb4c4" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M150 20q34 2 42 26c42-34 86 4 76 58-8-34-26-28-34 26h-84z" fill="#666c7d" />
        <g fill="#f5f7ff" stroke={INK} strokeWidth="3"><circle cx="32" cy="112" r="12" /><circle cx="268" cy="112" r="12" /><circle cx="150" cy="20" r="12" /></g>
        <path d="M62 168c0-34 34-54 88-54s88 20 88 54c0 74-34 118-88 118s-88-44-88-118z" fill="#f5f7ff" stroke={INK} strokeWidth="3" /><path d="M200 122c24 8 38 24 38 46 0 74-34 118-88 118 50-36 68-100 50-164z" fill="#c3c8d6" />
        <path d="M60 136q90-38 180 0l-4 18q-86-34-172 0z" fill="#3a3f4a" />
        <text x="82" y="206" fontSize="66" fontFamily="'Courier Prime', monospace" fontWeight="700" textAnchor="middle" fill="#aeb4c4">{'{'}</text><text x="218" y="206" fontSize="66" fontFamily="'Courier Prime', monospace" fontWeight="700" textAnchor="middle" fill="#8d93a3">{'}'}</text>
        <g className="eyes"><path d="M110 190q12-24 26 0M164 190q12-24 26 0" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" /></g>
        <circle cx="150" cy="208" r="13" fill="#d0574f" stroke={INK} strokeWidth="3" />
        <path d="M104 226q46 24 92 0-6 42-46 42t-46-42z" fill="#3a3f4a" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><ellipse className="mouth" cx="150" cy="252" rx="20" ry="8" fill="#e79a95" />
      </g>
      <path d="M262 420l-16-70" stroke="#3a3f4a" strokeWidth="9" strokeLinecap="round" /><ellipse cx="242" cy="334" rx="18" ry="23" fill="#9aa1b1" stroke={INK} strokeWidth="3" /><path d="M228 326h28M226 336h31M230 346h26M236 314v40M248 314v40" stroke="#4b505e" strokeWidth="2" />
    </>
  );
}

function Sheriff(): El {
  return (
    <>
      <Coat light="#8a6f4a" dark="#5b4629" />
      <path d="M110 292l40 128 40-128z" fill="#e6d9bb" /><path d="M110 290l34 130H92l-12-112zM190 290l-34 130h52l12-112z" fill="#6d5433" stroke={INK} strokeWidth="3" />
      <path d="M232 334l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="#ffe9b0" stroke={INK} strokeWidth="3" strokeLinejoin="round" transform="translate(-4 6)" />
      <g className="nod">
        <rect x="56" y="98" width="188" height="176" rx="14" fill="#efe6cf" stroke={INK} strokeWidth="3" /><path d="M222 99q22 0 22 16v144q0 15-22 15 10-90 0-175z" fill="#bfae86" />
        <path d="M58 138h184" stroke={INK} strokeWidth="3" /><g fill="#9b8a63"><circle cx="76" cy="126" r="5" /><circle cx="92" cy="126" r="5" /><circle cx="108" cy="126" r="5" /></g><rect x="122" y="119" width="102" height="14" rx="7" fill="#fffaf0" stroke="#9b8a63" strokeWidth="2" />
        <g className="eyes"><path d="M90 166h40q-2 20-20 20t-20-20zM170 166h40q-2 20-20 20t-20-20z" fill="#fff" stroke={INK} strokeWidth="3" /><circle cx="112" cy="174" r="6.5" fill={INK} /><circle cx="192" cy="174" r="6.5" fill={INK} /></g>
        <path d="M84 160l50-4M166 156l50 4" stroke="#5b4629" strokeWidth="9" strokeLinecap="round" />
        <path d="M150 180q-14 20 0 26" fill="none" stroke="#9b8a63" strokeWidth="5" strokeLinecap="round" />
        <ellipse className="mouth" cx="150" cy="246" rx="16" ry="7" fill="#5b2a14" />
        <path d="M150 212c-30-14-58 4-62 46 14-14 42-10 62-28 20 18 48 14 62 28-4-42-32-60-62-46z" fill="#7a6a48" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M84 92c2-52 18-76 42-68 16 8 32 8 48 0 24-8 40 16 42 68z" fill="#8a6f4a" stroke={INK} strokeWidth="3" /><path d="M176 23c24-6 38 20 40 69h-36c8-24 6-48-4-69z" fill="#5b4629" /><path d="M84 78q66 16 132 0v14q-66 16-132 0z" fill="#3a2b18" />
        <path d="M14 86c14 20 36 12 62 2 48 12 100 12 148 0 26 10 48 18 62-2-8 38-56 42-136 42S22 124 14 86z" fill="#a08258" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <path d="M84 284q66 34 132 0l-22 46-44 22-44-22z" fill="#a8452f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </>
  );
}

function Plant(): El {
  const leaf = (rot: number, len: number, c: string): El => (
    <g key={rot} transform={`rotate(${rot} 150 156)`}><path d={`M150 156q-34-${len * 0.5} 0-${len}q34 ${len * 0.5} 0 ${len}z`} fill={c} stroke={INK} strokeWidth="3" /><path d={`M150 150v-${len * 0.78}`} stroke="#1f4a2b" strokeWidth="3" /></g>
  );
  return (
    <>
      <g className="sway">{leaf(-84, 112, '#3c7a48')}{leaf(84, 112, '#2c5f38')}{leaf(-56, 138, '#58a163')}{leaf(56, 138, '#3c7a48')}{leaf(-27, 148, '#6fbb78')}{leaf(27, 148, '#4d9158')}{leaf(0, 152, '#7fca86')}</g>
      <path d="M56 184h188l-22 236H78z" fill="#d27a4d" stroke={INK} strokeWidth="3" /><path d="M204 184h40l-22 236h-42q28-110 24-236z" fill="#9a4c27" />
      <rect x="42" y="148" width="216" height="46" rx="10" fill="#e08c5e" stroke={INK} strokeWidth="3" /><path d="M222 149h26q10 0 10 10v25q0 10-10 10h-26z" fill="#a9572f" /><path d="M58 162h70" stroke="#ffc9a5" strokeWidth="6" strokeLinecap="round" />
      <Eyes x={150} y={244} gap={74} r={14} look={0} />
      <g fill="rgb(255 255 255 / .16)" stroke={INK} strokeWidth="6"><circle cx="113" cy="244" r="27" /><circle cx="187" cy="244" r="27" /><path d="M140 242q10-8 20 0" fill="none" /></g>
      <path d="M92 208q18-10 38-2M170 206q20-8 38 2" fill="none" stroke="#6b2f14" strokeWidth="6" strokeLinecap="round" />
      <ellipse className="mouth" cx="150" cy="304" rx="19" ry="8" fill="#5a1f0c" />
      <g transform="rotate(9 232 376)"><rect x="186" y="334" width="76" height="94" rx="5" fill="#fff9e6" stroke={INK} strokeWidth="3" /><path d="M198 356h50M198 372h42M198 388h48" stroke="#9aa79b" strokeWidth="4" strokeLinecap="round" /><path d="M210 328h28v12h-28z" fill="#7c878c" stroke={INK} strokeWidth="2.5" /></g>
      <path d="M76 388q50-26 116-4" fill="none" stroke="#58a163" strokeWidth="13" strokeLinecap="round" /><path d="M182 372l30 14-32 12z" fill="#7fca86" stroke={INK} strokeWidth="2.5" />
    </>
  );
}

const ART: Record<Id, () => El> = {
  mythos: Mythos, 'cereal-tasting': Jacques, 'ocean-simulator': Ocean, 'blackjack-game': Blackjack, 'contradict-me': Contradict, specter: Specter,
  pollyglot: Polly, 'constellation-events': Constellation, 'time-slip-search': TimeSlip, 'critter-vale': Critter, rootwyrm: Wyrm, 'pass-game': Pass,
  stepfree: StepFree, 'consent-compass': Compass, 'encryption-visualizer': Cipher, lumira: Lumira, 'apoc-bnb': Apoc, 'particle-system': Nova,
  'coding-jokes': Jokes, 'site-sheriff': Sheriff, 'plant-therapy': Plant,
};
const GHOSTS: readonly Id[] = ['coding-jokes', 'site-sheriff', 'plant-therapy'];

export function Portrait({ id, bust = false }: { id: Id; bust?: boolean }): El {
  const Art = ART[id];
  return <svg className={`portrait${GHOSTS.includes(id) ? ' ghost' : ''}`} viewBox={bust ? '0 0 300 360' : '0 0 300 420'} aria-hidden="true"><Art /></svg>;
}
