import React from 'react';
import type { Revision, RevTask } from '../content/revision-types';
import type { FullSubject } from '../site-types';
import { rich } from './Blocks';
import { scrollToId } from '../router';
import { AskButton } from './AskButton';

function Hero({ revision }: { revision: Revision }) {
    return (
        <header className="hb-hero rv-hero">
            <span className="hb-ghost" aria-hidden="true">EXAM</span>
            <div className="hb-hero-body">
                <div className="hb-kicker">{revision.titleEn}</div>
                <h1 className="hb-title">{revision.titleAr}</h1>
                <p className="hb-source">{revision.intro}</p>
                <div className="sec-actions">
                    <AskButton title={revision.titleAr} text={revision.intro} label="اسأل عن المراجعة" />
                </div>
                <nav className="rv-jump" aria-label="أقسام المراجعة">
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('rv-laws')}>
                        <b>01</b> القوانين
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('rv-fns')}>
                        <b>02</b> الفنكشنات
                    </button>
                </nav>
            </div>
        </header>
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
                <div className="rv-lhead">
                    <span className="rv-lnum">01</span>
                    <h2 className="rv-h2">ملخص القوانين</h2>
                </div>
                <p className="rv-note">{revision.lawsNote}</p>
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

            <section className="rv-layer" id="rv-fns">
                <div className="rv-lhead">
                    <span className="rv-lnum">02</span>
                    <h2 className="rv-h2">الفنكشنات</h2>
                </div>
                <p className="rv-note">
                    لكل function: الخطوات اللي بتتعمل بيها الأول، وتحتهم كودها زي ما هو في المذكرة.
                </p>

                {revision.tasks.map((task) => (
                    <div className="rv-task" key={task.slug}>
                        <TaskHead task={task} />
                        {task.functions.map((fn) => (
                            <div className="rv-fn" id={`rv-fn-${fn.name}`} key={fn.name}>
                                <div className="rv-fnhead">
                                    <code className="rv-fnname" dir="ltr">
                                        {fn.name}()
                                    </code>
                                </div>
                                <p className="rv-purpose">{rich(fn.purpose)}</p>
                                {fn.laws.length ? (
                                    <div className="rv-flaw">
                                        <span className="rv-flawlabel">القانون</span>
                                        {fn.laws.map((law, i) => (
                                            <div className="rv-flawrow" key={`${law.op}-${i}`}>
                                                <span className="rv-flawop" dir="auto">
                                                    {law.op}
                                                </span>
                                                <span
                                                    className="rv-lawf"
                                                    dir="ltr"
                                                    dangerouslySetInnerHTML={{ __html: law.html }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ) : null}
                                <h3 className="rv-sub">الفنكشن دي بتتعمل إزاي</h3>
                                <ol className="rv-steps">
                                    {fn.steps.map((step, i) => (
                                        <li key={i}>{rich(step)}</li>
                                    ))}
                                </ol>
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
