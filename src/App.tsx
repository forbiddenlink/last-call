import { useEffect, useRef, useState } from 'react';
import { Portrait } from './art';
import { BackBar } from './BackBar';
import { Glass, Nip } from './Glass';
import { bell, cheers, door, drop, pour as pourSound, setSound, stamp, tick, voice } from './sound';
import { commitUrl, COUNTDOWN, facts, HECKLES, REGULARS, ROUNDS, when, type Id } from './story';
import { compare, Receipt, tabImage, tabText, type Shift } from './Tab';

type Phase = 'intro' | 'bar' | 'last' | 'count' | 'home';
type Call = 'more' | 'cab';
const GOODBYES = 3;
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const POUR_MS = CALM ? 0 : 1300;
/** Long enough to read a heckle before the next one. */
const HECKLE_MS = 2400;
/** With nobody pouring, the next one speaks up after this long. */
const ARGUE_MS = 3200;
const NUMBERS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
/** Last call is poured in quarters. A full glass takes four, and the bottle holds two glasses. */
const FULL = 4;
const BOTTLE = 2 * FULL;
const POST = 'https://dev.to/liztacular/my-bartending-job-taught-me-more-about-software-than-school-did-1iap';
const COMMENTS = 'https://dev.to/liztacular/my-2026-projects-walk-into-a-bar-5d6f#comments';
const SEEN = 'last-call-rounds';

const list = new Intl.ListFormat('en-US');

function readSeen(): number[] {
  try {
    const seen: unknown = JSON.parse(localStorage.getItem(SEEN) ?? '[]');
    return Array.isArray(seen) ? seen.filter((n): n is number => typeof n === 'number' && n in ROUNDS) : [];
  } catch {
    return [];
  }
}
/** Rounds nobody has met yet come first, so a second shift brings new people. */
function rota(): number[] {
  const seen = readSeen();
  const all = ROUNDS.map((_, i) => i);
  return [...all.filter((i) => !seen.includes(i)), ...all.filter((i) => seen.includes(i))];
}

export function App(): React.JSX.Element {
  const [phase, setPhase] = useState<Phase>('intro');
  const [order, setOrder] = useState(rota);
  const [hour, setHour] = useState(0);
  const [who, setWho] = useState<Id | null>(null);
  const [beats, setBeats] = useState<Partial<Record<Id, number>>>({});
  const [calls, setCalls] = useState<Partial<Record<Id, Call>>>({});
  const [nips, setNips] = useState<Partial<Record<Id, number>>>({});
  const [pouring, setPouring] = useState(false);
  const [talking, setTalking] = useState(false);
  const [sound, setSoundOn] = useState(false);
  const [still, setStill] = useState(false);
  const [heckler, setHeckler] = useState<Id | null>(null);
  const [second, setSecond] = useState(10);
  const [note, setNote] = useState('');
  const [browsing, setBrowsing] = useState(false);
  const heckles = useRef<{ at: number; to?: Id; said: Id[] }>({ at: 0, said: [] });
  const words = useRef<HTMLParagraphElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const hold = useRef<{ timer?: number; held: boolean }>({ held: false });

  const round = ROUNDS[order[hour]];
  const table: readonly Id[] = round.who;
  const active = who ? REGULARS[who] : null;
  const count = who ? (beats[who] ?? 0) : 0;
  const beat = active && count > 0 ? active.beats[count - 1] : null;
  const next = active?.beats[count];
  const call = who ? calls[who] : undefined;
  const served = table.every((id) => calls[id]);
  const line = (active && call && active[call][1]) ?? beat?.says ?? active?.hello ?? '';
  const aside = !call && !pouring ? beat?.aside : undefined;
  const proof = who && !call && beat?.sha ? { ...facts[who].cited[beat.sha], sha: beat.sha } : null;
  const everyone = Object.keys(calls) as Id[];
  const stayed = everyone.filter((id) => calls[id] === 'more');
  const cabbed = everyone.filter((id) => calls[id] === 'cab');
  const left = BOTTLE - Object.values(nips).reduce((a, b) => a + b, 0);
  const kept = stayed.filter((id) => nips[id] === FULL);
  const rest = stayed.filter((id) => !kept.includes(id)).sort((a, b) => (nips[b] ?? 0) - (nips[a] ?? 0));
  const shift: Shift = { kept, splashed: rest.filter((id) => nips[id]), dry: rest.filter((id) => !nips[id]), cabbed };
  const shouters = stayed.filter((id) => COUNTDOWN[id][0] === second);
  const shouter = phase === 'count' ? shouters[order[0] % shouters.length] : undefined;
  const no = everyone.length - kept.length;
  const done = left === 0 || kept.length === stayed.length;
  const to = (id: Id): number => (beats[id] ? REGULARS[id].beats[beats[id] - 1].to : 0);

  useEffect(() => {
    if (!who || pouring) return;
    setTalking(true);
    voice(who, line.length);
    const t = setTimeout(() => setTalking(false), Math.min(4500, line.length * 38));
    return () => clearTimeout(t);
  }, [line, pouring, who]);

  useEffect(() => {
    if (!pouring) return;
    const t = setTimeout(() => setPouring(false), POUR_MS);
    return () => clearTimeout(t);
  }, [pouring]);

  useEffect(() => {
    if (phase !== 'intro') title.current?.focus({ preventScroll: true });
  }, [phase, hour, browsing]);

  // Choosing removes the button that was focused. Hand keyboard focus to what was just said.
  useEffect(() => {
    if (who && document.activeElement === document.body) words.current?.focus({ preventScroll: true });
  }, [who, line, call, pouring]);

  // A held glass keeps filling until the finger lifts, the glass is full or the bottle is empty.
  useEffect(() => {
    const stop = (): void => clearInterval(hold.current.timer);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
    return () => {
      stop();
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      window.removeEventListener('blur', stop);
    };
  }, []);

  function ask(): void {
    if (!who || !next || pouring) return;
    setPouring(true);
    pourSound();
    setBeats({ ...beats, [who]: count + 1 });
  }
  function decide(answer: Call): void {
    if (!who || pouring) return;
    stamp();
    setCalls({ ...calls, [who]: answer });
  }
  function takeBack(): void {
    if (!who) return;
    const { [who]: _, ...rest } = calls;
    setCalls(rest);
  }
  function open(at: number): void {
    door();
    setWho(null);
    setHour(at);
    setPhase('bar');
    try {
      localStorage.setItem(SEEN, JSON.stringify([...new Set([...(at === 0 && readSeen().length === ROUNDS.length ? [] : readSeen()), order[at]])]));
    } catch { /* private browsing: every shift starts from the first round */ }
  }
  function lightsOut(): void {
    if (!done) return;
    bell();
    setHeckler(null);
    setSecond(10);
    setPhase(CALM || still ? 'home' : 'count');
  }
  function pourBack(): void {
    setNips({});
    setHeckler(null);
  }
  async function saveTab(): Promise<void> {
    try {
      const file = await tabImage(shift);
      if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text: tabText(shift) });
          return;
        } catch (e) {
          if (e instanceof DOMException && e.name === 'AbortError') return;
        }
      }
      const url = URL.createObjectURL(file);
      Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setNote('Saved.');
    } catch {
      setNote('That didn’t save. A screenshot works too.');
    }
  }
  async function copyTab(): Promise<void> {
    try {
      await navigator.clipboard.writeText(tabText(shift));
      setNote('Copied.');
    } catch {
      setNote(tabText(shift));
    }
  }
  function lastCall(): void {
    bell();
    setWho(null);
    setPhase('last');
  }
  function nip(id: Id): void {
    heckles.current.to = id;
    setNips((now) => {
      const spent = Object.values(now).reduce((a, b) => a + b, 0);
      const has = now[id] ?? 0;
      if (spent >= BOTTLE || has >= FULL) return now;
      return { ...now, [id]: has + 1 };
    });
  }
  function press(id: Id): void {
    hold.current.held = false;
    clearInterval(hold.current.timer);
    hold.current.timer = window.setInterval(() => {
      hold.current.held = true;
      nip(id);
    }, 380);
  }
  function tap(id: Id): void {
    if (!hold.current.held) nip(id);
    hold.current.held = false;
  }
  function again(): void {
    setOrder(rota());
    setHour(0);
    setBeats({});
    setCalls({});
    setNips({});
    setNote('');
    heckles.current = { at: 0, said: [] };
    setWho(null);
    setPhase('intro');
  }

  const poured = BOTTLE - left;
  /** Somebody with an empty glass speaks up. Returns false when they have all had their say. */
  function heckle(repeat: boolean): boolean {
    const h = heckles.current;
    const thirsty = stayed.filter((id) => id !== h.to && !nips[id]);
    const fresh = thirsty.filter((id) => !h.said.includes(id));
    const pool = fresh.length || !repeat ? fresh : thirsty;
    const id = pool[Math.floor(Math.random() * pool.length)];
    if (!id) return false;
    heckles.current = { ...h, at: Date.now(), said: [...h.said, id] };
    setHeckler(id);
    voice(id, HECKLES[id].length);
    return true;
  }
  useEffect(() => {
    if (!poured) return;
    drop(poured);
    if (Date.now() - heckles.current.at >= HECKLE_MS) heckle(true);
  }, [poured]);

  // They keep arguing between pours, while there is still time to pour it back.
  useEffect(() => {
    if (phase !== 'last' || !poured || CALM || still) return;
    const t = setInterval(() => { if (!heckle(false)) clearInterval(t); }, ARGUE_MS);
    return () => clearInterval(t);
  }, [phase, poured, still]);

  useEffect(() => {
    if (phase !== 'count' || still) return;
    tick(second);
    const t = setTimeout(() => (second > 1 ? setSecond(second - 1) : setPhase('home')), 1000);
    return () => clearTimeout(t);
  }, [phase, second, still]);

  useEffect(() => {
    if (phase !== 'home') return;
    bell();
    cheers();
  }, [phase]);

  const verdict = stayed.length === 0 ? 'You sent everybody home. The bottle’s still full.'
    : kept.length === 2 ? `${list.format(kept.map((id) => REGULARS[id].name))} get a 2027.`
    : kept.length === 1 ? `${REGULARS[kept[0]].name} gets a 2027.`
    : 'Everybody got a splash. Nobody got a year.';
  const clock = browsing ? '2026' : phase === 'home' ? 'Midnight' : phase === 'count' ? '11:59 PM' : phase === 'last' ? '11:55 PM' : phase === 'bar' ? `${5 + hour} PM` : 'Dec 31';

  return (
    <main className={`room ${browsing ? 'browsing' : phase}${active ? ' serving' : ''}${still ? ' still' : ''}`} style={phase === 'count' ? { '--dark': (11 - second) / 10 } as React.CSSProperties : undefined}>
      <header>
        <h1 className={phase === 'last' || phase === 'intro' ? 'sign lit' : 'sign'}>Last Call</h1>
        <p className="clock">{clock}</p>
        <div className="controls">
          <button type="button" className="plain" aria-label="Pause the animation" title="Pause the animation" aria-pressed={still} onClick={() => setStill(!still)}>{still ? <Play /> : <Pause />}</button>
          <button type="button" className="plain" aria-label="Sound" title="Sound" aria-pressed={sound} onClick={() => { setSound(!sound); setSoundOn(!sound); }}><Speaker on={sound} /></button>
        </div>
      </header>

      {browsing ? <BackBar onClose={() => setBrowsing(false)} /> : <>
      <div className="scene" data-seat={who ? table.indexOf(who) : undefined}>
        <div className="window" aria-hidden="true">{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-((i * 1.7) % 9)}s`, animationDuration: `${7 + (i % 5)}s` }} />)}{phase === 'home' && BURSTS.map(([x, y, color], i) => <Burst key={x} x={x} y={y} color={color} delay={i * 0.55} />)}</div>
        {phase === 'intro' || phase === 'bar' ? (
          <ul className="stools" key={hour}>
            {table.map((id) => {
              const r = REGULARS[id];
              const on = who === id;
              const gone = calls[id] === 'cab' && !on;
              const cls = `patron${on ? ' on' : ''}${on && talking && !pouring ? ' talking' : ''}${aside?.[0] === id ? ' chime' : ''}${gone ? ' out' : ''}`;
              const body = (
                <>
                  <span className="lamp" aria-hidden="true" />
                  <Portrait id={id} />
                  <span className="name">{r.name}</span>
                </>
              );
              return (
                <li key={id} className={cls}>
                  {phase === 'bar' && !on && !calls[id] && !pouring ? <button type="button" className="sit" onClick={() => setWho(id)}>{body}</button> : <div className="sit">{body}</div>}
                  {!on && !gone && to(id) > 0 && <span className="served"><Glass regular={r} to={to(id)} /></span>}
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="crowd" data-size={phase === 'home' || stayed.length < 5 ? 's' : stayed.length < 13 ? 'm' : 'l'}>
            {(phase === 'home' ? kept : stayed).map((id) => {
              const n = nips[id] ?? 0;
              const body = <><Portrait id={id} bust /><Nip level={n / FULL} /><span className="name">{REGULARS[id].name}</span></>;
              return (
                <li key={id} className={`guest${n === FULL ? ' kept' : ''}${heckler === id || shouter === id ? ' loud' : ''}`}>
                  {phase === 'last'
                    ? <button type="button" aria-disabled={left === 0 || n === FULL} aria-label={`Pour for ${REGULARS[id].name}. ${n === FULL ? 'Full' : `${n} of ${FULL} quarters`}`} onPointerDown={(e) => { if (e.button === 0) press(id); }} onPointerLeave={() => clearInterval(hold.current.timer)} onContextMenu={(e) => e.preventDefault()} onClick={() => tap(id)}>{body}</button>
                    : <div>{body}</div>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <section className="counter" aria-live="polite">
        {phase === 'intro' && (
          <div className="say">
            <h2 className="big">I’ve been bartending since 2013. Tonight’s crowd is code.</h2>
            <p>I built every one of these regulars. When they say “she,” they mean me. Each drink is their real 2026, one layer of commits a month.</p>
            <p>Hear them out. Pour them another and they stay for last call. Call a cab and they don’t. At midnight, only two get a 2027.</p>
            <div className="choices">
              <button type="button" className="brass" onClick={() => open(0)}>Take my shift</button>
              {!sound && <button type="button" className="brass dark" onClick={() => { setSound(true); setSoundOn(true); open(0); }}>Take it with sound</button>}
              <button type="button" className="plain" onClick={() => setBrowsing(true)}>See the whole year</button>
            </div>
          </div>
        )}
        {phase === 'bar' && !active && (
          <div className="say">
            <h2 className="big" ref={title} tabIndex={-1}>{round.title}</h2>
            <div className="choices">{table.map((id) => <button type="button" key={id} className="brass" onClick={() => setWho(id)}>{REGULARS[id].name}</button>)}</div>
          </div>
        )}
        {active && who && (
          <div className="order">
            <Glass key={who} regular={active} to={to(who)} pouring={pouring} labels />
            <div className="talk">
              <p className="speech" ref={words} tabIndex={-1} key={`${line}${pouring}`}>{pouring ? <q>{beat?.ask}</q> : line}</p>
              {aside && <p className="aside" key={aside[1]}><b>{REGULARS[aside[0]].name}</b> {aside[1]}</p>}
              {call && served && <p className="rule"><q>{round.note}</q> <cite><a href={POST} target="_blank" rel="noreferrer">Me, on what bartending taught me about code</a></cite></p>}
              {!pouring && proof && <p className="proof"><a href={commitUrl(who, proof.sha)} target="_blank" rel="noreferrer">{when(proof.at)} · {proof.msg}</a></p>}
              <div className="choices">
                {next ? <button type="button" className="brass" aria-disabled={pouring} onClick={ask}>{next.ask}</button>
                  : !call ? !pouring && (['more', 'cab'] as const).map((a) => <button type="button" key={a} className={a === 'cab' ? 'brass dark' : 'brass'} onClick={() => decide(a)}>{a === 'more' ? <Pint /> : <Cab />}{active[a][0]}</button>)
                  : !served ? table.filter((id) => !calls[id]).map((id) => <button type="button" key={id} className="brass" onClick={() => setWho(id)}>{REGULARS[id].name}</button>)
                  : <>
                      {hour + 1 < ROUNDS.length && <button type="button" className="brass" onClick={() => open(hour + 1)}>Let three more in <small>{(ROUNDS.length - hour - 1) * 3} waiting</small></button>}
                      <button type="button" className={hour + 1 < ROUNDS.length ? 'brass dark' : 'brass'} onClick={lastCall}>Ring last call</button>
                    </>}
                {call && <button type="button" className="plain" onClick={takeBack}>Undo</button>}
              </div>
            </div>
          </div>
        )}
        {phase === 'last' && (
          <div className="pourout">
            <Bottle level={left / BOTTLE} />
            <div className="say">
              <h2 className="big" ref={title} tabIndex={-1}>{stayed.length ? (left ? 'One bottle left. It fills two glasses.' : 'That’s the bottle.') : 'Nobody’s left to pour for.'}</h2>
              {stayed.length > 0 && <p>{done ? (kept.length ? 'A full glass is a whole 2027.' : 'The bottle’s empty, and no glass is full.') : 'Press and hold someone to fill their glass. Only a full one gets a 2027.'}</p>}
              {heckler && <p className="heckle" key={heckler}><b>{REGULARS[heckler].name}</b> {HECKLES[heckler]}</p>}
              <div className="choices">
                <button type="button" className="brass" aria-disabled={!done} onClick={lightsOut}>Turn off the sign</button>
                {poured > 0 && <button type="button" className="plain" onClick={pourBack}>Pour it back</button>}
              </div>
            </div>
          </div>
        )}
        {phase === 'count' && (
          <div className="say count">
            <h2 className="big" ref={title} tabIndex={-1} key={second}>{NUMBERS[second]}</h2>
            <p className="heckle">{shouter ? <><b>{REGULARS[shouter].name}</b> {COUNTDOWN[shouter][1]}</> : stayed.length === 0 && second === 10 ? 'It’s just you counting.' : '\u00a0'}</p>
            <button type="button" className="plain" onClick={() => setPhase('home')}>Skip to midnight</button>
          </div>
        )}
        {phase === 'home' && (
          <div className="end">
            <div className="say">
              <h2 className="big" ref={title} tabIndex={-1}>{verdict}</h2>
              <ul className="byes">
                {[...kept, ...rest.slice(0, GOODBYES)].map((id) => (
                  <li key={id} className={kept.includes(id) ? 'yes' : undefined}><q>{kept.includes(id) ? REGULARS[id].stay : REGULARS[id].go}</q> <span>{REGULARS[id].name}</span></li>
                ))}
              </ul>
              <p className="mine">{compare(shift)}</p>
              <p>{no > 0 ? `You said no to ${no === 1 ? 'one' : no} of my projects. ` : ''}I built {no === 1 ? 'it' : no > 1 ? 'them' : 'all of them'}. Now I have to say it for real.</p>
              <p className="rule"><q>Bartending taught me that saying no is a skill, not a weakness.</q> <cite><a href={POST} target="_blank" rel="noreferrer">Me, in March</a></cite></p>
              <div className="choices">
                <button type="button" className="brass" onClick={saveTab}>Keep your tab</button>
                <button type="button" className="brass dark" onClick={again}>Work another shift</button>
                <button type="button" className="brass dark" onClick={() => setBrowsing(true)}>See the whole year</button>
                <button type="button" className="plain" onClick={copyTab}>Copy as text</button>
                <a className="plain" href={COMMENTS} target="_blank" rel="noreferrer">Argue with me on DEV</a>
              </div>
              <p className="note" role="status">{note}</p>
            </div>
            <Receipt shift={shift} />
          </div>
        )}
      </section>
      </>}
    </main>
  );
}

const Pint = (): React.JSX.Element => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14l-2 18H7z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /><path d="M6.2 10h11.6L16.8 20H7.2z" fill="currentColor" /></svg>;
const Cab = (): React.JSX.Element => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6v3h2l2.5 5 2.5 1v5H2v-5l2.5-1L7 7h2zM7 12h10l-1.5-3h-7z" fill="currentColor" fillRule="evenodd" /><circle cx="7" cy="18.5" r="2.5" fill="currentColor" stroke="#2f1a0f" strokeWidth="1.5" /><circle cx="17" cy="18.5" r="2.5" fill="currentColor" stroke="#2f1a0f" strokeWidth="1.5" /></svg>;

const Pause = (): React.JSX.Element => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14M17 5v14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>;
const Play = (): React.JSX.Element => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
const Speaker = ({ on }: { on: boolean }): React.JSX.Element => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5v5h4l5 4v-13l-5 4z" fill="currentColor" /><path d={on ? 'M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' : 'M16.5 9.5l5 5M21.5 9.5l-5 5'} /></svg>;

const BURSTS: [number, number, string][] = [[14, 34, '#f2b63c'], [38, 62, '#8fd9c0'], [57, 26, '#ff8fa0'], [79, 56, '#f2b63c'], [93, 28, '#aebcff']];
function Burst({ x, y, color, delay }: { x: number; y: number; color: string; delay: number }): React.JSX.Element {
  return (
    <svg className="burst" viewBox="-60 -60 120 120" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M0 ${i % 2 ? -18 : -26}V${i % 2 ? -40 : -54}`} transform={`rotate(${(i * 360) / 14})`} stroke={color} strokeWidth="3" strokeLinecap="round" />)}
    </svg>
  );
}

function Bottle({ level }: { level: number }): React.JSX.Element {
  const shape = 'M34 4h22v52c0 18 20 24 20 48v118q0 12-12 12H26q-12 0-12-12V104c0-24 20-30 20-48z';
  return (
    <svg className="bottle" viewBox="0 0 90 240" role="img" aria-label={`Bottle: ${Math.round(level * BOTTLE)} of ${BOTTLE} quarters left`}>
      <clipPath id="bottle"><path d={shape} /></clipPath>
      <path d={shape} fill="rgb(150 220 170 / .18)" />
      <g clipPath="url(#bottle)"><rect className="wine" x="10" y="44" width="70" height="194" fill="#f2b63c" style={{ transform: `scaleY(${level})` }} /></g>
      <path d={shape} fill="none" stroke="rgb(220 245 228 / .75)" strokeWidth="3" />
      <rect x="15" y="132" width="60" height="58" fill="#f4ecd8" /><text x="45" y="169" textAnchor="middle" fontSize="19" fill="#1d1a16" fontFamily="Shrikhand, serif">2027</text>
      <path d="M26 112v104" stroke="rgb(255 255 255 / .5)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
