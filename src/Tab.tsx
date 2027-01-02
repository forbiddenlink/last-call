import { facts, MY_PICKS, REGULARS, type Id } from './story';

const SITE = 'last-call-rho-two.vercel.app';
const list = new Intl.ListFormat('en-US');
const names = (ids: Id[]): string => list.format(ids.map((id) => REGULARS[id].name));

export type Shift = { kept: Id[]; splashed: Id[]; dry: Id[]; cabbed: Id[] };
type Part = { title?: string; ids?: Id[]; row?: [string, string]; text?: string };

/** What I poured, next to what you poured. */
export function compare({ kept, splashed, dry, cabbed }: Shift): string {
  const met = [...kept, ...splashed, ...dry, ...cabbed];
  const missed = MY_PICKS.filter((id) => !met.includes(id));
  const same = MY_PICKS.filter((id) => kept.includes(id));
  const mine = `I poured for ${names(MY_PICKS)}. One needs more sources. The other stops in 2020.`;
  if (same.length === 2) return `${mine} Same as you. You’re hired.`;
  if (missed.length) return `${mine} You haven’t met ${missed.length === 2 ? 'either of them' : REGULARS[missed[0]].name} yet.`;
  if (same.length === 1) return `${mine} We agree on one. That’s a good shift.`;
  const cab = MY_PICKS.filter((id) => cabbed.includes(id));
  return cab.length ? `${mine} You put ${cab.length === 2 ? 'them both' : REGULARS[cab[0]].name} in a cab.` : `${mine} We’d argue about this until close.`;
}

function groups({ kept, splashed, dry, cabbed }: Shift): { title: string; ids: Id[] }[] {
  return [
    { title: 'Got a 2027', ids: kept },
    { title: 'Got a splash', ids: splashed },
    { title: 'Went home thirsty', ids: dry },
    { title: 'In a cab', ids: cabbed },
  ].filter((g) => g.ids.length);
}

/** One list of lines, so the paper on screen and the saved picture can’t disagree. */
function parts(shift: Shift): Part[] {
  const { kept, splashed, dry, cabbed } = shift;
  const served = kept.length + splashed.length + dry.length + cabbed.length;
  return [
    { row: ['Regulars served', String(served)] },
    ...groups(shift),
    { row: ['Total', kept.length === 1 ? '1 year' : `${kept.length} years`] },
    { row: ['Tip', 'finish something'] },
    { text: `The bartender poured for ${names(MY_PICKS)}.` },
  ];
}

export function Receipt({ shift }: { shift: Shift }): React.JSX.Element {
  return (
    <div className="paper">
      <h3>Last Call</h3>
      <p className="center">Dec 31, 2026 · Midnight</p>
      {parts(shift).map((p, i) => p.row ? <p className="row" key={i}><span>{p.row[0]}</span><span>{p.row[1]}</span></p>
        : p.ids ? (
          <div className="group" key={i}>
            <h4>{p.title} × {p.ids.length}</h4>
            <p>{p.ids.map((id, n) => <span key={id}>{n > 0 && ', '}<a href={facts[id].url} target="_blank" rel="noreferrer">{REGULARS[id].name}</a></span>)}</p>
          </div>
        ) : <p className="center" key={i}>{p.text}</p>)}
    </div>
  );
}

/** The tab as Markdown, ready to paste into a DEV comment. */
export function tabText(shift: Shift): string {
  const lines = groups(shift).map((g) => `- ${g.title}: ${names(g.ids)}`);
  return `My tab from Last Call:\n\n${lines.join('\n')}\n\nhttps://${SITE}`;
}

const W = 720;
const PAD = 56;
function wrap(c: CanvasRenderingContext2D, text: string): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && c.measureText(longer).width > W - 2 * PAD) {
      out.push(line);
      line = word;
    } else line = longer;
  }
  return [...out, line];
}

/** Draws the receipt. Called once to measure the paper and once to print on it. */
function print(c: CanvasRenderingContext2D, shift: Shift, ink: boolean): number {
  let y = 104;
  const put = (text: string, x: number, align: CanvasTextAlign): void => {
    c.textAlign = align;
    if (ink) c.fillText(text, x, y);
  };
  const center = (text: string): void => wrap(c, text).forEach((l) => { put(l, W / 2, 'center'); y += 34; });
  const dashes = (): void => {
    if (ink) {
      c.setLineDash([10, 8]);
      c.beginPath();
      c.moveTo(PAD, y - 12);
      c.lineTo(W - PAD, y - 12);
      c.stroke();
    }
    y += 32;
  };
  c.font = '72px Shrikhand';
  put('Last Call', W / 2, 'center');
  y += 50;
  c.font = '26px "Courier Prime"';
  center('Dec 31, 2026 · Midnight');
  y += 10;
  dashes();
  for (const p of parts(shift)) {
    if (p.row) {
      c.font = '26px "Courier Prime"';
      put(p.row[0], PAD, 'left');
      put(p.row[1], W - PAD, 'right');
      y += 38;
    } else if (p.ids) {
      c.font = '700 26px "Courier Prime"';
      y += 12;
      put(`${p.title} × ${p.ids.length}`, PAD, 'left');
      y += 36;
      c.font = '26px "Courier Prime"';
      for (const l of wrap(c, p.ids.map((id) => REGULARS[id].name).join(', '))) { put(l, PAD, 'left'); y += 34; }
      y += 14;
    } else if (p.text) {
      y += 10;
      dashes();
      center(p.text);
    }
  }
  y += 14;
  c.font = '700 26px "Courier Prime"';
  center(SITE);
  return y + 24;
}

export async function tabImage(shift: Shift): Promise<File> {
  const canvas = document.createElement('canvas');
  const c = canvas.getContext('2d');
  if (!c) throw new Error('This browser can’t draw the tab.');
  await Promise.all(['72px Shrikhand', '26px "Courier Prime"', '700 26px "Courier Prime"'].map((f) => document.fonts.load(f)));
  canvas.width = W;
  canvas.height = print(c, shift, false);
  c.fillStyle = '#f4ecd8';
  c.fillRect(0, 0, W, canvas.height);
  c.fillStyle = c.strokeStyle = '#1d1a16';
  c.lineWidth = 2;
  print(c, shift, true);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('The tab didn’t print.');
  return new File([blob], 'my-last-call-tab.png', { type: 'image/png' });
}
