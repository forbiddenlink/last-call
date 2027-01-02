import { useEffect, useRef, useState } from 'react';
import { Portrait } from './art';
import { Glass } from './Glass';
import { commitUrl, facts, REGULARS, when, type Id } from './story';

const firstDay = (id: Id): string => Object.keys(facts[id].days).sort()[0];
/** Everybody, in the order of their first commit of the year. */
const SHELF = (Object.keys(REGULARS) as Id[]).sort((a, b) => firstDay(a).localeCompare(firstDay(b)));
const COMMITS = SHELF.reduce((sum, id) => sum + facts[id].total, 0).toLocaleString('en-US');

/** The whole year on one shelf: every drink, and the commits behind it. */
export function BackBar({ onClose }: { onClose: () => void }): React.JSX.Element {
  const [id, setId] = useState<Id | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const shelf = useRef<HTMLUListElement>(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    if (id) title.current?.scrollIntoView({ block: 'center' });
  }, [id]);

  function putBack(): void {
    const glass = shelf.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    setId(null);
    requestAnimationFrame(() => glass?.focus());
  }

  return (
    <>
      <div className="backbar">
        <div className="say">
          <h2 className="big" ref={id ? undefined : title} tabIndex={-1}>{SHELF.length} projects. {COMMITS} commits. One year.</h2>
          <p>They’re in the order they walked in. Pick up a glass.</p>
          <button type="button" className="brass dark" onClick={onClose}>Back to the bar</button>
        </div>
        <ul className="shelf" ref={shelf}>
          {SHELF.map((s) => (
            <li key={s}>
              <button type="button" aria-pressed={s === id} onClick={() => setId(s)}>
                <Glass regular={REGULARS[s]} to={12} />
                <span className="name">{REGULARS[s].name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {id && (
        <section className="counter">
          <div className="order year" key={id}>
            <Glass regular={REGULARS[id]} to={12} labels />
            <div className="talk">
              <div className="who"><Portrait id={id} bust /><h2 className="big" ref={title} tabIndex={-1}>{REGULARS[id].name}</h2></div>
              <ol>
                {REGULARS[id].beats.map((b) => (
                  <li key={b.ask}>
                    <p className="asked">{b.ask}</p>
                    <p>{b.says}</p>
                    {b.sha && <p className="proof"><a href={commitUrl(id, b.sha)} target="_blank" rel="noreferrer">{when(facts[id].cited[b.sha].at)} · {facts[id].cited[b.sha].msg}</a></p>}
                  </li>
                ))}
              </ol>
              <div className="choices">
                <a className="brass" href={facts[id].url} target="_blank" rel="noreferrer">Visit {REGULARS[id].name}</a>
                <button type="button" className="brass dark" onClick={putBack}>Put it back</button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
