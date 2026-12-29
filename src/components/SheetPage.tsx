import React from 'react';
import type { Lab, Sheet } from '../content/types';
import type { FullSubject } from '../site-types';
import { BlockList } from '../components/Blocks';
import { LessonBlock } from './LessonPage';
import { rich } from './Blocks';
import { Prose } from './Prose';
import { bidi } from '../bidi';
import { Link, scrollToId } from '../router';
import { AskButton, blocksText } from './AskButton';

/**
 * A sheet page is read under exam pressure: one question at a time, the data
 * first, then the working, then the answer he is meant to walk away with.
 * Every one of those is its own panel, and the traps get a callout of their own
 * so they are never buried inside a paragraph.
 */

/** The previous, flat layout. Kept while the new one is only approved on sheet 1. */
function LegacySheet({ subject, sheet }: { subject: FullSubject; sheet: Sheet }) {
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/sheets`}>الشيتات</Link>
                    <span>/</span>
                    <span>{`شيت ${sheet.num}`}</span>
                </div>
                <h1>{sheet.titleAr}</h1>
                <p className="sub">{sheet.titleEn}</p>
                <div className="page-meta">
                    <span>
                        <b>{sheet.problems.length}</b> مسألة محلولة
                    </span>
                </div>
            </header>

            <div className="callout">
                <b>المصدر</b>
                {bidi(`${sheet.source} — ${sheet.covers}`)}
            </div>

            <nav className="chips" aria-label="مسائل الشيت">
                {sheet.problems.map((p) => (
                    <button key={p.n} type="button" className="chip" onClick={() => scrollToId(`p-${p.n}`)}>
                        {`مسألة ${p.n}`}
                    </button>
                ))}
            </nav>

            {sheet.problems.map((p) => (
                <section id={`p-${p.n}`} className="section" key={p.n}>
                    <h2>{`مسألة ${p.n}`}</h2>
                    <Prose text={p.q} />
                    {p.qBlocks && <BlockList blocks={p.qBlocks} />}
                    <p className="idea">{rich(`الفكرة: ${p.idea}`)}</p>
                    <ol>
                        {p.steps.map((step, i) => (
                            <li key={i}>{rich(step)}</li>
                        ))}
                    </ol>
                    <div className="callout">
                        <b>الإجابة</b>
                        <Prose text={p.answer} />
                        {p.answerBlocks && <BlockList blocks={p.answerBlocks} />}
                    </div>
                </section>
            ))}

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/sheets`}>
                    <span>رجوع</span>
                    <b>كل الشيتات</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}


/**
 * The source line mixes an Arabic sentence with a Latin file name and folder.
 * Each Latin piece gets its own bdi isolate, brackets included, so the file
 * name keeps its own order instead of being reordered by the RTL sentence.
 */
function SourceLine({ source }: { source: string }) {
    const parts = /^ملف\s+(.+?)\s+من فولدر\s+(.+?)\s+في الدرايف$/.exec(source);
    if (!parts) return <p className="sh-source">{bidi(source)}</p>;
    return (
        <p className="sh-source">
            ملف <bdi dir="ltr" className="sh-ltr">{parts[1]}</bdi> من فولدر{' '}
            <bdi dir="ltr" className="sh-ltr">{parts[2]}</bdi> في الدرايف
        </p>
    );
}

export function SheetPage({ subject, sheet }: { subject: FullSubject; sheet: Sheet }) {
    // Sheets move over to the new layout as their content is rewritten in it.
    const NEW_SHAPE = new Set(['1', '2', '3', '4', '5', '6', '7']);
    if (!NEW_SHAPE.has(sheet.num)) return <LegacySheet subject={subject} sheet={sheet} />;
    return <SheetPageNew subject={subject} sheet={sheet} />;
}

function SheetPageNew({ subject, sheet }: { subject: FullSubject; sheet: Sheet }) {
    const [active, setActive] = React.useState<number | null>(null);

    React.useEffect(() => {
        // The reading pane is its own scroll container, so the listener goes on
        // whatever element actually scrolls, not on the window.
        const scroller = document.querySelector('.main');
        const onScroll = () => {
            let current: number | null = null;
            for (const p of sheet.problems) {
                const el = document.getElementById(`p-${p.n}`);
                if (!el) continue;
                if (el.getBoundingClientRect().top < 180) current = p.n;
            }
            setActive(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        scroller?.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            scroller?.removeEventListener('scroll', onScroll);
        };
    }, [sheet]);

    return (
        <article className="prose sh-page">
            <header className="sh-hero">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/sheets`}>الشيتات</Link>
                    <span>/</span>
                    <span>{`شيت ${sheet.num}`}</span>
                </div>
                <h1>{sheet.titleAr}</h1>
                <p className="sh-en">{sheet.titleEn}</p>
                <div className="sh-meta">
                    <span className="sh-pill">
                        <b>{sheet.problems.length}</b> مسألة محلولة
                    </span>
                    <span className="sh-pill">شيت {sheet.num}</span>
                </div>
                <p className="sh-covers">{bidi(sheet.covers)}</p>
                <SourceLine source={sheet.source} />
            </header>

            <div className="sh-body">
                <nav className="sh-rail" aria-label="مسائل الشيت">
                    <p className="sh-rail-title">مسائل الشيت</p>
                    <ol>
                        {sheet.problems.map((p) => (
                            <li key={p.n}>
                                <button
                                    type="button"
                                    className={`sh-rail-item${active === p.n ? ' is-on' : ''}`}
                                    onClick={() => scrollToId(`p-${p.n}`)}
                                >
                                    <span className="sh-rail-num">{p.n}</span>
                                    <span className="sh-rail-label">مسألة {p.n}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </nav>

                <div className="sh-col">
                    {sheet.problems.map((p) => (
                        <section id={`p-${p.n}`} className="sh-q" key={p.n}>
                            <div className="sh-q-head">
                                <span className="sh-q-num">{p.n}</span>
                                <h2>مسألة {p.n}</h2>
                            </div>

                            <div className={`sh-question${p.qEn ? ' is-en' : ''}`} dir={p.qEn ? 'ltr' : undefined}>
                                <p className="sh-label">السؤال</p>
                                <Prose text={p.qEn ?? p.q} />
                            </div>

                            {p.qWant ? (
                                <div className="sh-want" dir="rtl">
                                    <p className="sh-label">المطلوب</p>
                                    <p>{rich(p.qWant)}</p>
                                </div>
                            ) : null}

                            {p.qGiven?.length || p.qBlocks?.length ? (
                                <div
                                    className={`sh-given${p.qGiven?.length ? ' is-en' : ''}`}
                                    dir={p.qGiven?.length ? 'ltr' : undefined}
                                >
                                    <p className="sh-label">المعطى</p>
                                    {p.qGiven?.length ? (
                                        <ul className="sh-given-list">
                                            {p.qGiven.map((g, gi) => (
                                                <li key={gi}>{rich(g)}</li>
                                            ))}
                                        </ul>
                                    ) : null}
                                    {p.qBlocks?.length ? <BlockList blocks={p.qBlocks} /> : null}
                                </div>
                            ) : null}

                            <div className="sh-idea" dir="ltr">
                                <p className="sh-label">Approach</p>
                                <p>{rich(p.idea)}</p>
                            </div>

                            <div className="sh-steps-wrap" dir="ltr">
                                <p className="sh-label">Step-by-step solution</p>
                                <ol className="sh-steps">
                                    {p.steps.map((step, i) => (
                                        <li key={i}>
                                            <span className="sh-step-num">{i + 1}</span>
                                            <span className="sh-step-body">{rich(step)}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <div className="sh-answer" dir="ltr">
                                <p className="sh-answer-label">Final answer</p>
                                <Prose text={p.answer} />
                                {p.answerBlocks && <BlockList blocks={p.answerBlocks} />}
                            </div>

                            {p.trap ? (
                                <div className="sh-trap" dir="rtl">
                                    <p className="sh-trap-label">خد بالك</p>
                                    <p>{rich(p.trap)}</p>
                                </div>
                            ) : null}
                        </section>
                    ))}
                </div>
            </div>

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/sheets`}>
                    <span>رجوع</span>
                    <b>كل الشيتات</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}


export function LabPage({ subject, lab, task }: { subject: FullSubject; lab: Lab; task?: string }) {
    const active = lab.tasks.find((item) => String(item.n) === task) ?? null;
    const shown = active ? [active] : lab.tasks;
    return (
        <article className="prose">
            <header className="book-hero">
                <span className="ghost" aria-hidden="true">
                    {lab.num}
                </span>
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/labs`}>اللابات</Link>
                    <span>/</span>
                    <span>{`لاب ${lab.num}`}</span>
                </div>
                <p className="kick">{`لاب ${lab.num} · ${subject.name}`}</p>
                <h1>{lab.titleAr}</h1>
                <p className="en">{lab.titleEn}</p>
                <div className="page-meta">
                    <span>{lab.language}</span>
                    <span>
                        <b>{lab.tasks.length}</b> تاسكات
                    </span>
                </div>
                <div className="sec-actions">
                    <AskButton title={lab.titleAr} text={blocksText([lab.introBlocks, lab.goal])} label="اسأل عن اللاب" />
                </div>
            </header>

            <div className="callout">
                <b>المصدر</b>
                {bidi(`${lab.source} — ${lab.goal}`)}
            </div>

            {!active && lab.introBlocks?.length ? (
                <section className="section">
                    {lab.introBlocks.map((block, bi) => (
                        <LessonBlock key={bi} block={block} />
                    ))}
                </section>
            ) : null}


            {shown.map((t) => (
                <section id={`t-${t.n}`} className="section" key={t.n}>
                    <p className="sec-label">{`تاسك ${t.n}`}</p>
                    <h2>{t.title}</h2>
                    {t.blocks.map((block, bi) => (
                        <LessonBlock key={bi} block={block} />
                    ))}
                    {t.fix ? (
                        <p className="fix">
                            <span className="fix-label">الجملة اللي تثبّت الفكرة</span>
                            {rich(t.fix)}
                        </p>
                    ) : null}
                </section>
            ))}

            {!active ? (
            <section id="gotchas" className="section">
                <div className="section-rule" />
                <p className="sec-label">قبل التسليم</p>
                <h2>أخطاء بتتكرر</h2>
                <ul>
                    {lab.gotchas.map((g, i) => (
                        <li key={i}>{g}</li>
                    ))}
                </ul>
            </section>
            ) : null}

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/labs`}>
                    <span>رجوع</span>
                    <b>كل اللابات</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}
