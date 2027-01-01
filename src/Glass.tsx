import { facts, level, type Id, type Regular } from './story';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TOP = 26;
const FULL = 196;

/** One year, one glass: each layer is a month, and its depth is that month's share of the commits. */
export function Glass({ regular, to, pouring, labels = false }: { regular: Regular; to: number; pouring?: boolean; labels?: boolean }): React.JSX.Element {
  const id: Id = regular.id;
  const { months } = facts[id];
  const clip = `g-${id}-${labels ? 'big' : 'small'}`;
  let last = Infinity;
  return (
    <svg className="glass" viewBox={labels ? '0 0 158 252' : '8 0 84 236'} role="img" aria-label={`${regular.name}'s drink. Commits by month: ${months.map((n, i) => `${MONTHS[i]} ${n}`).join(', ')}.`}>
      <clipPath id={clip}><path d="M14 8h72l-7 210a8 8 0 0 1-8 8H29a8 8 0 0 1-8-8z" /></clipPath>
      <path d="M14 8h72l-7 210a8 8 0 0 1-8 8H29a8 8 0 0 1-8-8z" fill="rgb(220 240 230 / .13)" />
      {pouring && <rect className="stream" x="47" y="-10" width="6" height="240" rx="3" fill={regular.pour[1]} />}
      <g clipPath={`url(#${clip})`}>
        <g className="liquid" style={{ clipPath: `inset(${100 - level(id, to) * 100}% 0 0 0)` }}>
          {months.map((n, i) => {
              const a = level(id, i) * FULL;
              const h = level(id, i + 1) * FULL - a;
              return n > 0 && <rect key={i} x="10" width="80" y={TOP + FULL - a - h} height={Math.max(0.8, h - 1)} fill={`color-mix(in oklab, ${regular.pour[1]} ${(i / 11) * 100}%, ${regular.pour[0]})`} />;
            })}
        </g>
      </g>
      <path d="M14 8h72l-7 210a8 8 0 0 1-8 8H29a8 8 0 0 1-8-8z" fill="none" stroke="rgb(230 245 238 / .6)" strokeWidth="2.5" />
      <path d="M24 24l5 176" stroke="rgb(255 255 255 / .45)" strokeWidth="4" strokeLinecap="round" />
      {labels && months.map((n, i) => {
        const a = level(id, i) * FULL;
        const h = level(id, i + 1) * FULL - a;
        const y = TOP + FULL - a - h / 2;
        if (n === 0 || h < 7 || i >= Math.ceil(to) || last - y < 15) return null;
        last = y;
        return <text key={i} className="mark" x="94" y={y + 4}>{n} in {MONTHS[i]}</text>;
      })}
      {labels && <text className="mark unit" x="50" y="246" textAnchor="middle">commits</text>}
    </svg>
  );
}

/** The little glass at last call, filled in quarters. */
export function Nip({ level }: { level: number }): React.JSX.Element {
  return (
    <svg className="nip" viewBox="0 0 60 72" aria-hidden="true">
      <clipPath id="nip"><path d="M6 4h48l-5 60a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" /></clipPath>
      <path d="M6 4h48l-5 60a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" fill="rgb(8 26 22 / .72)" />
      <g clipPath="url(#nip)"><rect className="wine" x="4" y="8" width="52" height="62" fill="#f2b63c" style={{ transform: `scaleY(${level})` }} /></g>
      <path d="M6 4h48l-5 60a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" fill="none" stroke="#e6f5ee" strokeWidth="3" />
      {[1, 2, 3].map((q) => <path key={q} d={`M${7 + (4 - q)} ${70 - q * 15.5}h8`} stroke="#e6f5ee" strokeOpacity=".7" strokeWidth="2" />)}
    </svg>
  );
}
