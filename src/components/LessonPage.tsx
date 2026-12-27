import React from 'react';
import type { CalcBlock, Concept, ExampleBlock, FlowBlock, LBlock, Lesson, StepsBlock } from '../content/lesson-types';
import type { Block } from '../content/types';
import { BlockView, rich } from './Blocks';
import { Flashcards } from './Flashcards';
import { Link, scrollToId } from '../router';
import { setLast } from '../progress';
type SubjectRef = { id: string; name: string };

function Flow({ block }: { block: FlowBlock }) {
    return (
        <figure className="flow">
            <ol className="flow-steps">
                {block.steps.map((step, i) => (
                    <li key={i}>
                        <b className="flow-label">{rich(step.label)}</b>
                        {step.detail ? <span className="flow-detail">{rich(step.detail)}</span> : null}
                    </li>
                ))}
            </ol>
            {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
    );
}

function Calc({ block }: { block: CalcBlock }) {
    return (
        <div className="calc">
            <p className="calc-title">{block.title}</p>
            <div className="calc-given">
                <div>
                    <span className="calc-k">المعطى</span>
                    <ul>
                        {block.given.map((g, i) => (
                            <li key={i}>{rich(g)}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <span className="calc-k">المطلوب</span>
                    <p>{rich(block.wanted)}</p>
                </div>
            </div>
            <ol className="calc-steps">
                {block.steps.map((step, i) => (
                    <li key={i}>
                        <p className="calc-do" dir="auto">
                            {rich(step.do)}
                        </p>
                        <p className="calc-why">{rich(step.why)}</p>
                    </li>
                ))}
            </ol>
            <p className="calc-answer">
                <span>الإجابة</span>
                {rich(block.answer)}
            </p>
            {block.mistakes?.length ? (
                <div className="callout callout--warning">
                    <b>أخطاء بتتكرر</b>
                    <ul>
                        {block.mistakes.map((m, i) => (
                            <li key={i}>{rich(m)}</li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}

function Example({ block }: { block: ExampleBlock }) {
    return (
        <div className="example">
            <span>{block.label ?? 'مثال'}</span>
            {rich(block.t)}
        </div>
    );
}

function Steps({ block }: { block: StepsBlock }) {
    return (
        <ol className="steps">
            {block.items.map((item, i) => (
                <li key={i}>
                    <b className="step-label">{rich(item.label)}</b>
                    {item.detail ? <span className="step-detail">{rich(item.detail)}</span> : null}
                </li>
            ))}
        </ol>
    );
}

export function LessonBlock({ block }: { block: LBlock }) {
    if (block.k === 'stress')
        return (
            <div className="st-stress">
                <span>{block.label ?? 'الدكتور شدد على'}</span>
                {rich(block.t)}
            </div>
        );
    if (block.k === 'flow') return <Flow block={block} />;
    if (block.k === 'calc') return <Calc block={block} />;
    if (block.k === 'stage') return <h3 className="stage-h">{rich(block.t)}</h3>;
    if (block.k === 'steps') return <Steps block={block} />;
    if (block.k === 'ex') return <Example block={block} />;
    if (block.k === 'img')
        return (
            <figure style={{ margin: '1rem 0' }}>
                <img src={block.src} alt={block.caption ?? ''} style={{ width: '100%', height: 'auto' }} />
                {block.caption ? <figcaption style={{ fontSize: '0.9em', opacity: 0.8 }}>{rich(block.caption)}</figcaption> : null}
            </figure>
        );
    if (block.k === 'fold')
        return (
            <details className="fold">
                <summary>{rich(block.t)}</summary>
                {block.blocks.map((b, i) => (
                    <LessonBlock key={i} block={b} />
                ))}
            </details>
        );
    return <BlockView block={block as Block} />;
}

export function LessonPage({
    subject,
    lesson,
    back,
    reviewHref,
    summaryHref,
}: {
    subject: SubjectRef;
    lesson: Lesson;
    back: { href: string; label: string };
    reviewHref?: string;
    summaryHref?: string;
}) {
    const path = `/${subject.id}/lesson/${lesson.slug}`;

    React.useEffect(() => {
        setLast({ path, title: lesson.titleAr, sub: subject.name, at: Date.now() });
    }, [path, lesson.titleAr, subject.name]);

    return (
        <article className="prose lesson">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={back.href}>{back.label}</Link>
                    <span>/</span>
                    <span>الشرح</span>
                </div>
                <h1>{lesson.titleAr}</h1>
                <p className="sub">{lesson.titleEn}</p>
                <div className="page-meta">
                    <span>
                        <b>{lesson.concepts.length}</b> مفاهيم
                    </span>
                    <span>
                        حوالي <b>{lesson.minutes}</b> دقيقة
                    </span>
                    <span>{lesson.builtFrom ?? 'مبني على ملف المحاضرة كامل'}</span>
                </div>
            </header>

            <p className="lead">{rich(lesson.intro)}</p>

            {summaryHref ? (
                <div className="lesson-callout">
                    <div>
                        <b>ملخص سريع للمحاضرة</b>
                        <span>صفحة واحدة: الفكرة الكبيرة، النقاط، خريطة المفاهيم، واختبر نفسك — تتقري في أقل من دقيقة.</span>
                    </div>
                    <Link className="btn btn--accent" to={summaryHref}>
                        افتح الملخص
                    </Link>
                </div>
            ) : null}

            <nav className="chips" aria-label="مفاهيم المحاضرة">
                {lesson.concepts.map((concept, i) => (
                    <button key={concept.id} type="button" className="chip" onClick={() => scrollToId(`c-${concept.id}`)}>
                        {`${i + 1}. ${concept.title}`}
                    </button>
                ))}
                <button type="button" className="chip" onClick={() => scrollToId('close')}>
                    خلاصة
                </button>
            </nav>

            {lesson.concepts.map((concept: Concept, i) => (
                <section id={`c-${concept.id}`} className="section concept" key={concept.id}>
                    <p className="sec-label">{`المفهوم ${i + 1}`}</p>
                    <h2>{concept.title}</h2>
                    {concept.subtitle ? <p className="concept-sub">{rich(concept.subtitle)}</p> : null}
                    {concept.blocks.map((block, bi) => (
                        <LessonBlock key={bi} block={block} />
                    ))}
                    <p className="fix">
                        <span className="fix-label">الجملة اللي تثبّت الفكرة</span>
                        {rich(concept.fix)}
                    </p>
                </section>
            ))}

            {lesson.review.test.length ? (
                <section id="cards" className="section">
                    <div className="section-rule" />
                    <p className="sec-label">بطاقات</p>
                    <h2>فلاش كاردز</h2>
                    <p>بطاقة واحدة في المرة: السؤال قصادك، واقلبها تشوف الإجابة والسبب. لو مش عارف الإجابة على طول، ارجع للجزء اللي فوق قبل ما تكمل.</p>
                    <Flashcards questions={lesson.review.test} />
                </section>
            ) : null}

            <section id="close" className="section">
                <div className="section-rule" />
                <h2>خلاصة المحاضرة</h2>
                <p>{rich(lesson.close)}</p>
            </section>

            {lesson.sourceGaps?.length ? (
                <div className="callout callout--warning">
                    <b>حاجات في الملف مش قادر أقراها</b>
                    <ul>
                        {lesson.sourceGaps.map((gap, i) => (
                            <li key={i}>{rich(gap)}</li>
                        ))}
                    </ul>
                </div>
            ) : null}

            <nav className="pager">
                <Link className="pager-link" to={back.href}>
                    <span>رجوع</span>
                    <b>{back.label}</b>
                </Link>
                <Link className="pager-link is-next" to={summaryHref ?? reviewHref ?? `/${subject.id}/lesson/${lesson.slug}/review`}>
                    <span>بعد ما تخلص</span>
                    <b>{summaryHref ? 'الملخص السريع' : 'ورقة المراجعة الكاملة'}</b>
                </Link>
            </nav>
        </article>
    );
}

export function ReviewPage({ subject, lesson }: { subject: SubjectRef; lesson: Lesson }) {
    const review = lesson.review;
    const [answers, setAnswers] = React.useState<Record<number, number>>({});
    const answered = Object.keys(answers).length;
    const correct = Object.entries(answers).filter(([i, choice]) => review.test[Number(i)].correct === choice).length;

    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/lesson/${lesson.slug}`}>محاضرة {lesson.num}</Link>
                    <span>/</span>
                    <span>مراجعة</span>
                </div>
                <h1>مراجعة: {lesson.titleAr}</h1>
                <p className="sub">ورقة مراجعة منفصلة عن الشرح — تتقرا بعد ما تخلص المحاضرة، مش بدالها.</p>
            </header>

            <h2>ملخص منظم</h2>
            {review.summary.map((part) => (
                <div className="summary-part" key={part.heading}>
                    <h3>{rich(part.heading)}</h3>
                    <ul>
                        {part.points.map((point, i) => (
                            <li key={i}>{rich(point)}</li>
                        ))}
                    </ul>
                </div>
            ))}

            <h2>جدول المصطلحات</h2>
            <div className="term-list">
                {review.terms.map((term) => (
                    <div className="term" key={term.en}>
                        <b>{term.en}</b>
                        <span>{term.ar}</span>
                    </div>
                ))}
            </div>

            <h2>مقارنات لازم تكون في دماغك</h2>
            {review.comparisons.map((cmp) => (
                <figure className="table-wrap" key={cmp.title}>
                    <div className="scroll">
                        <table className="data">
                            <thead>
                                <tr>
                                    {cmp.head.map((h) => (
                                        <th key={h}>{rich(h)}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {cmp.rows.map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j}>{rich(cell)}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <figcaption>{rich(cmp.title)}</figcaption>
                </figure>
            ))}

            <h2>قوانين وأرقام</h2>
            {review.laws.map((law) => (
                <div className="eq" key={law.name}>
                    <p className="eq-name">{rich(law.name)}</p>
                    <p className="eq-line" dir="auto">
                        {law.statement}
                    </p>
                    <p className="eq-line">{rich(`ليه: ${law.why}`)}</p>
                </div>
            ))}

            <h2>أسئلة مناقشة متوقعة</h2>
            <div className="qa-list">
                {review.discussion.map((qa, i) => (
                    <details key={i} className="qa">
                        <summary>{rich(qa.q)}</summary>
                        <p>{rich(qa.a)}</p>
                        <p className="qa-why">{rich(`ليه ده الجواب: ${qa.why}`)}</p>
                    </details>
                ))}
            </div>

            <h2>أسئلة ليه وإزاي</h2>
            <div className="qa-list">
                {review.whyHow.map((qa, i) => (
                    <details key={i} className="qa">
                        <summary>{rich(qa.q)}</summary>
                        <p>{rich(qa.a)}</p>
                    </details>
                ))}
            </div>

            <h2>أسئلة تطبيقية</h2>
            <div className="qa-list">
                {review.applied.map((qa, i) => (
                    <details key={i} className="qa">
                        <summary>{rich(qa.q)}</summary>
                        <p>{rich(qa.a)}</p>
                    </details>
                ))}
            </div>

            <h2>اختبار نهائي</h2>
            <div className="quiz">
                {review.test.map((q, qi) => {
                    const picked = answers[qi];
                    const done = picked !== undefined;
                    return (
                        <div className="quiz-item" key={qi}>
                            <p className="quiz-q">
                                <span className="quiz-n">{qi + 1}</span>
                                <span>{rich(q.q)}</span>
                            </p>
                            <div className="quiz-opts">
                                {q.options.map((opt, oi) => {
                                    const state = !done ? '' : oi === q.correct ? ' is-right' : oi === picked ? ' is-wrong' : '';
                                    return (
                                        <button
                                            key={oi}
                                            type="button"
                                            className={`quiz-opt${state}`}
                                            onClick={() =>
                                                setAnswers((prev) => (prev[qi] === undefined ? { ...prev, [qi]: oi } : prev))
                                            }
                                        >
                                            {rich(opt)}
                                        </button>
                                    );
                                })}
                            </div>
                            {done ? <p className="quiz-why">{rich(q.why)}</p> : null}
                        </div>
                    );
                })}
                <div className="callout">
                    <b>درجتك</b>
                    {answered === 0
                        ? 'جاوب وهتلاقي التصحيح والسبب تحت كل سؤال.'
                        : `${correct} من ${review.test.length} صح. اللي غلطت فيه ارجع للشرح بتاعه.`}
                </div>
            </div>

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/lesson/${lesson.slug}`}>
                    <span>رجوع</span>
                    <b>الشرح الكامل</b>
                </Link>
                <Link className="pager-link is-next" to={`/${subject.id}`}>
                    <span>كمّل</span>
                    <b>{subject.name}</b>
                </Link>
            </nav>
        </article>
    );
}
