import React from 'react';
import type { Concept, LBlock, Lesson } from '../content/lesson-types';
import { rich } from './Blocks';
import { Diagram } from '../Diagrams';
import { LessonBlock, LessonPage } from './LessonPage';
import { Flashcards } from './Flashcards';
import { Link, scrollToId } from '../router';
import { setLast } from '../progress';
import { BlockLegend, FocusButton, RailShow, RailToggle, ReadingProgress, useFocusMode, useRailOpen, useReadingProgress } from './ReadingRail';

type SubjectRef = { id: string; name: string };

/**
 * A lecture read as a book: a hero, a contents rail, part banners, and a
 * heading scale that always says where you are. Used for lessons that carry
 * `parts`; the other lessons keep the plain concept layout.
 */

function TocList({ lesson, active }: { lesson: Lesson; active: string }) {
    return (
        <>
            <p className="st-rail-head">في الصفحة</p>
            {lesson.parts!.map((part) => {
                const items = lesson.concepts.filter((c) => c.part === part.id);
                if (!items.length) return null;
                return (
                    <div key={part.id}>
                        <p className="st-rail-part">
                            <i>{part.num}</i>
                            {rich(part.title)}
                        </p>
                        <ul className="st-rail-list">
                            {items.map((c) => {
                                const n = lesson.concepts.indexOf(c) + 1;
                                return (
                                    <li key={c.id}>
                                        <button
                                            type="button"
                                            className={`st-rail-link${active === c.id ? ' is-here' : ''}`}
                                            onClick={() => scrollToId(`c-${c.id}`)}
                                        >
                                            <b>{String(n).padStart(2, '0')}</b>
                                            <span>{rich(c.title)}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                );
            })}
            <p className="st-rail-foot">
                {lesson.concepts.length} قسم · حوالي {lesson.minutes} دقيقة · اقفز لأي جزء من هنا.
            </p>
        </>
    );
}

export function StudyLesson({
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
    const [active, setActive] = React.useState(lesson.concepts[0]?.id ?? '');
    const rail = useRailOpen();
    const bodyRef = React.useRef<HTMLDivElement | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const pct = useReadingProgress(bodyRef);
    const focus = useFocusMode(rootRef);

    React.useEffect(() => {
        setLast({ path, title: lesson.titleAr, sub: subject.name, at: Date.now() });
    }, [path, lesson.titleAr, subject.name]);

    React.useEffect(() => {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('.st-lesson .st-sec'));
        if (!nodes.length || typeof IntersectionObserver === 'undefined') return;
        const seen = new Map<string, number>();
        const obs = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) seen.set(entry.target.id, entry.intersectionRatio);
                let best = '';
                let bestRatio = 0;
                seen.forEach((ratio, id) => {
                    if (ratio > bestRatio) {
                        bestRatio = ratio;
                        best = id;
                    }
                });
                if (best) setActive(best.replace(/^c-/, ''));
            },
            { rootMargin: '-12% 0px -64% 0px', threshold: [0, 0.2, 0.5, 1] },
        );
        nodes.forEach((node) => obs.observe(node));
        return () => obs.disconnect();
    }, [lesson.slug]);

    /* figure numbers run through the page in reading order */
    const figNo = new Map<LBlock, number>();
    let figCount = 0;
    for (const concept of lesson.concepts) {
        for (const block of concept.blocks) if (block.k === 'fig') figNo.set(block, (figCount += 1));
    }

    const renderBlocks = (concept: Concept) =>
        concept.blocks.map((block, i) => {
            if (block.k !== 'fig') return <LessonBlock key={i} block={block} />;
            const n = figNo.get(block) ?? 0;
            return (
                <figure className="st-fig" key={i}>
                    <div className="st-fig-top">
                        <span className="st-fig-num">{`شكل ${String(n).padStart(2, '0')}`}</span>
                    </div>
                    <Diagram id={block.id} data={block.data} />
                    {block.caption ? <figcaption>{rich(block.caption)}</figcaption> : null}
                </figure>
            );
        });

    const sectionBody = (concept: Concept) => (
        <>
            {concept.lead ? <p className="st-lead">{rich(concept.lead)}</p> : null}
            {renderBlocks(concept)}
            {concept.fix ? (
                <p className="fix">
                    <span className="fix-label">الجملة اللي تثبّت الفكرة</span>
                    {rich(concept.fix)}
                </p>
            ) : null}
        </>
    );

    return (
        <div
            className="prose st-lesson"
            data-rail={rail.open ? 'on' : 'off'}
            data-focus={focus.on ? 'on' : 'off'}
            ref={rootRef}
        >
            <div className="st-body" ref={bodyRef}>
                <header className="st-hero">
                    <span className="st-ghost" aria-hidden="true">
                        {lesson.num.padStart(2, '0')}
                    </span>
                    <div className="crumb">
                        <Link to={`/${subject.id}`}>{subject.name}</Link>
                        <span>/</span>
                        <Link to={back.href}>{back.label}</Link>
                        <span>/</span>
                        <span>الشرح</span>
                    </div>
                    <p className="st-kick">{`محاضرة ${lesson.num} · شرح منظم`}</p>
                    <h1>{rich(lesson.titleAr)}</h1>
                    <p className="st-en">{lesson.titleEn}</p>
                    <div className="page-meta">
                        <span>
                            <b>{lesson.parts?.length ?? 0}</b> أجزاء
                        </span>
                        <span>
                            <b>{lesson.concepts.length}</b> قسم
                        </span>
                        <span>
                            حوالي <b>{lesson.minutes}</b> دقيقة
                        </span>
                        <span>{lesson.builtFrom ?? 'مبني على ملف المحاضرة كامل'}</span>
                    </div>
                    <p className="st-hero-lead">{rich(lesson.intro)}</p>
                    <FocusButton on={focus.on} onToggle={focus.toggle} />
                    <BlockLegend />
                </header>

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

                <details className="st-toc">
                    <summary>في الصفحة</summary>
                    <TocList lesson={lesson} active={active} />
                </details>

                {lesson.parts!.map((part) => {
                    const items = lesson.concepts.filter((c) => c.part === part.id);
                    if (!items.length) return null;
                    return (
                        <section key={part.id} className="st-partgroup" aria-label={part.title}>
                            <div className="st-part">
                                <span className="st-part-num">{part.num}</span>
                                <div>
                                    <h2>{rich(part.title)}</h2>
                                    {part.sub ? <p className="st-part-sub">{rich(part.sub)}</p> : null}
                                </div>
                            </div>
                            {items.map((concept) => {
                                const n = lesson.concepts.indexOf(concept) + 1;
                                return (
                                    <section className="st-sec" id={`c-${concept.id}`} key={concept.id}>
                                        <div className="st-sec-head">
                                            <span className="st-sec-num">{String(n).padStart(2, '0')}</span>
                                            <div>
                                                <h2>{rich(concept.title)}</h2>
                                                {concept.subtitle ? <p className="st-sec-sub">{rich(concept.subtitle)}</p> : null}
                                            </div>
                                        </div>
                                        <div className="st-sec-body">{sectionBody(concept)}</div>
                                    </section>
                                );
                            })}
                        </section>
                    );
                })}

                {lesson.review.test.length ? (
                    <section id="cards" className="section st-close">
                        <p className="sec-label">بطاقات</p>
                        <h2>فلاش كاردز</h2>
                        <p>بطاقة واحدة في المرة: السؤال قصادك، واقلبها تشوف الإجابة والسبب. لو مش عارف الإجابة على طول، ارجع للجزء اللي فوق قبل ما تكمل.</p>
                        <Flashcards questions={lesson.review.test} />
                    </section>
                ) : null}

                <section id="close" className="section st-close">
                    <p className="sec-label">خلاصة</p>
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
            </div>

            <nav className="st-rail" aria-label="محتويات المحاضرة">
                <ReadingProgress pct={pct} />
                <TocList lesson={lesson} active={active} />
                <RailToggle open={rail.open} onToggle={rail.toggle} />
            </nav>
            {rail.open ? null : <RailShow onToggle={rail.toggle} />}
        </div>
    );
}

/** Picks the layout: a lesson with parts is read as a book, the rest keep the plain page. */
export function LessonView(props: {
    subject: SubjectRef;
    lesson: Lesson;
    back: { href: string; label: string };
    reviewHref?: string;
    summaryHref?: string;
}) {
    return props.lesson.parts?.length ? <StudyLesson {...props} /> : <LessonPage {...props} />;
}
