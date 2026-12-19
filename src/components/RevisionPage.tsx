import React from 'react';
import type { Revision, RevTask } from '../content/revision-types';
import type { FullSubject } from '../site-types';
import { rich } from './Blocks';
import { scrollToId } from '../router';

function Hero({ revision }: { revision: Revision }) {
    return (
        <header className="hb-hero rv-hero">
            <span className="hb-ghost">EXAM</span>
            <div className="hb-hero-body">
                <div className="hb-kicker">{revision.titleEn}</div>
                <h1 className="hb-title">{revision.titleAr}</h1>
                <p className="hb-source">{revision.intro}</p>
                <nav className="rv-jump" aria-label="أقسام المراجعة">
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('rv-laws')}>
                        <b>01</b> القوانين
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('rv-order')}>
                        <b>02</b> ترتيب الكتابة
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('rv-code')}>
                        <b>03</b> الكود
                    </button>
                </nav>
            </div>
        </header>
    );
}

function LayerHead({ n, title, note }: { n: string; title: string; note?: string }) {
    return (
        <>
            <div className="rv-lhead">
                <span className="rv-lnum">{n}</span>
                <h2 className="rv-h2">{title}</h2>
            </div>
            {note ? <p className="rv-note">{note}</p> : null}
        </>
    );
}

function TaskHead({ task }: { task: RevTask }) {
    return (
        <div className="rv-taskhead">
            <span className="rv-taskn">{task.n}</span>
            <b dir="auto">{task.titleEn}</b>
            <i>{task.titleAr}</i>
        </div>
    );
}

export function RevisionPage({ revision }: { subject: FullSubject; revision: Revision }) {
    return (
        <article className="hb rv">
            <Hero revision={revision} />

            <section className="rv-layer" id="rv-laws">
                <LayerHead n="01" title="ملخص القوانين" note={revision.lawsNote} />
                <div className="rv-laws">
                    {revision.laws.map((law, i) => (
                        <div className="rv-law" key={`${law.op}-${i}`}>
                            <span className="rv-lawop" dir="auto">
                                {law.op}
                            </span>
                            <span className="rv-lawf" dir="ltr" dangerouslySetInnerHTML={{ __html: law.html }} />
                        </div>
                    ))}
                </div>
            </section>

            <section className="rv-layer" id="rv-order">
                <LayerHead
                    n="02"
                    title="ترتيب كتابة الفنكشن"
                    note="لكل function: بنعمل إيه الأول، وبعدين إيه، وبعدين بنرجع إيه."
                />
                {revision.tasks.map((task) => (
                    <div className="rv-task" key={task.slug}>
                        <TaskHead task={task} />
                        {task.functions.map((fn) => (
                            <div className="rv-fn" id={`rv-steps-${fn.name}`} key={fn.name}>
                                <div className="rv-fnhead">
                                    <code className="rv-fnname" dir="ltr">
                                        {fn.name}()
                                    </code>
                                    <button
                                        type="button"
                                        className="rv-goto"
                                        onClick={() => scrollToId(`rv-code-${fn.name}`)}
                                    >
                                        الكود ↓
                                    </button>
                                </div>
                                <p className="rv-purpose">{rich(fn.purpose)}</p>
                                <ol className="rv-steps">
                                    {fn.steps.map((step, i) => (
                                        <li key={i}>{rich(step)}</li>
                                    ))}
                                </ol>
                            </div>
                        ))}
                    </div>
                ))}
            </section>

            <section className="rv-layer" id="rv-code">
                <LayerHead n="03" title="كود الفنكشن" note="نفس الكود اللي في المذكرة، بالمسافات زي ما هو." />
                {revision.tasks.map((task) => (
                    <div className="rv-task" key={task.slug}>
                        <TaskHead task={task} />
                        {task.functions.map((fn) => (
                            <div className="rv-fn rv-fn--code" id={`rv-code-${fn.name}`} key={fn.name}>
                                <div className="rv-fnhead">
                                    <code className="rv-fnname" dir="ltr">
                                        {fn.name}()
                                    </code>
                                    <button
                                        type="button"
                                        className="rv-goto"
                                        onClick={() => scrollToId(`rv-steps-${fn.name}`)}
                                    >
                                        الترتيب ↑
                                    </button>
                                </div>
                                <figure className="hb-code">
                                    <div className="hb-code-bar" aria-hidden="true" />
                                    <pre dir="ltr">{fn.code}</pre>
                                </figure>
                            </div>
                        ))}
                    </div>
                ))}
            </section>
        </article>
    );
}
