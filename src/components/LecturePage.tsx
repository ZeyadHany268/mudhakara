import React from 'react';
import type { Lecture } from '../content/types';
import type { FullSubject } from '../site-types';
import { BlockList } from '../components/Blocks';
import { Quiz } from '../components/Quiz';
import { Flashcards } from '../components/Flashcards';
import { AskButton, blocksText } from './AskButton';
import { SectionRecap } from '../components/SectionRecap';
import { countDone, lectureKey, sectionKey, setLast, useProgress } from '../progress';
import { Link, contentPane, navigate, scrollToId } from '../router';
import { BlockLegend, FocusButton, RailShow, RailToggle, ReadingProgress, useFocusMode, useRailOpen, useReadingProgress } from './ReadingRail';


/** Sticky section rail: where you are in a long lecture, and a way back to any section. */
function SectionRail({ sections }: { sections: { id: string; label: string; title: string; text: string }[] }) {
    const [current, setCurrent] = React.useState(sections[0]?.id ?? '');
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
        const target: HTMLElement | Window = contentPane() ?? window;
        const onScroll = () => {
            let active = sections[0]?.id ?? '';
            sections.forEach((section) => {
                const el = document.getElementById(`s-${section.id}`);
                if (!el) return;
                const top = el.getBoundingClientRect().top;
                if (top < 160) active = section.id;
            });
            setCurrent(active);
        };
        target.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => target.removeEventListener('scroll', onScroll);
    }, [sections]);

    const active = sections.find((section) => section.id === current) ?? sections[0];
    if (!active) return null;

    return (
        <div className={`rail${open ? ' is-open' : ''}`}>
            {open ? (
                <div className="rail-list" role="menu">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            type="button"
                            role="menuitem"
                            className={`rail-item${section.id === active.id ? ' is-current' : ''}`}
                            onClick={() => {
                                scrollToId(`s-${section.id}`);
                                setOpen(false);
                            }}
                        >
                            <span>{section.label}</span>
                            <b>{section.title}</b>
                        </button>
                    ))}
                </div>
            ) : null}
            <div className="rail-actions">
                <AskButton title={active.title} text={active.text} />
            </div>
            <button
                type="button"
                className="rail-pill"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
            >
                <span className="rail-dot" />
                <span className="rail-label">{active.label}</span>
                <b>{active.title}</b>
            </button>
        </div>
    );
}

/** The contents panel: where you are, how far you have read, and the way to fold it away. */
function LecturePanel({
    sections,
    open,
    onToggle,
    pct,
}: {
    sections: { id: string; label: string; title: string }[];
    open: boolean;
    onToggle: () => void;
    pct: number;
}) {
    const [current, setCurrent] = React.useState(sections[0]?.id ?? '');

    React.useEffect(() => {
        const target: HTMLElement | Window = contentPane() ?? window;
        const onScroll = () => {
            let active = sections[0]?.id ?? '';
            sections.forEach((section) => {
                const el = document.getElementById(`s-${section.id}`);
                if (!el) return;
                if (el.getBoundingClientRect().top < 160) active = section.id;
            });
            setCurrent(active);
        };
        target.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => target.removeEventListener('scroll', onScroll);
    }, [sections]);

    return (
        <nav className="lecture-panel" aria-label="محتويات المحاضرة">
            <ReadingProgress pct={pct} />
            <p className="st-rail-head">في الصفحة</p>
            <ul className="st-rail-list">
                {sections.map((section) => (
                    <li key={section.id}>
                        <button
                            type="button"
                            className={`st-rail-link${current === section.id ? ' is-here' : ''}`}
                            onClick={() => scrollToId(`s-${section.id}`)}
                        >
                            <b>{section.label.replace(/^الجزء /, '')}</b>
                            <span>{section.title}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <div className="st-rail-foot">
                <button type="button" className="st-rail-link" onClick={() => scrollToId('review')}>
                    <b>+</b>
                    <span>حزمة المراجعة</span>
                </button>
                <button type="button" className="st-rail-link" onClick={() => scrollToId('flashcards')}>
                    <b>+</b>
                    <span>فلاش كاردز</span>
                </button>
                <button type="button" className="st-rail-link" onClick={() => scrollToId('quiz')}>
                    <b>+</b>
                    <span>كويز</span>
                </button>
            </div>
            <RailToggle open={open} onToggle={onToggle} />
        </nav>
    );
}

export function LecturePage({
    subject,
    lecture,
    prev,
    next,
}: {
    subject: FullSubject;
    lecture: Lecture;
    prev?: Lecture;
    next?: Lecture;
}) {
    const { marks, toggle } = useProgress();
    const rail = useRailOpen();
    const bodyRef = React.useRef<HTMLElement | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const readPct = useReadingProgress(bodyRef);
    const focus = useFocusMode(rootRef);
    const path = `/${subject.id}/lecture/${lecture.slug}`;
    const keys = lecture.sections.map((section) => sectionKey(subject.id, lecture.slug, section.id));
    const doneCount = countDone(marks, keys);
    const lectureDone = Boolean(marks[lectureKey(subject.id, lecture.slug)]);
    const pct = Math.round((doneCount / Math.max(lecture.sections.length, 1)) * 100);

    React.useEffect(() => {
        setLast({ path, title: `محاضرة ${lecture.num} — ${lecture.titleAr}`, sub: subject.name, at: Date.now() });
    }, [path, lecture.num, lecture.titleAr, subject.name]);

    // n / p flip to the next and previous lecture, so a whole subject can be read without the mouse.
    React.useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            const target = event.target as HTMLElement | null;
            if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
            if (event.key === 'n' && next) navigate(`/${subject.id}/lecture/${next.slug}`);
            if (event.key === 'p' && prev) navigate(`/${subject.id}/lecture/${prev.slug}`);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [next, prev, subject.id]);

    return (
        <div
            className="lecture-wrap"
            data-rail={rail.open ? 'on' : 'off'}
            data-focus={focus.on ? 'on' : 'off'}
            ref={rootRef}
        >
        <article className="prose" ref={bodyRef}>
            <header className="book-hero">
                <span className="ghost" aria-hidden="true">
                    {lecture.num}
                </span>
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/lectures`}>المحاضرات</Link>
                    <span>/</span>
                    <span>{`محاضرة ${lecture.num}`}</span>
                </div>
                <p className="kick">{`محاضرة ${lecture.num} · ${subject.name}`}</p>
                <h1>{lecture.titleAr}</h1>
                <p className="en">{lecture.titleEn}</p>
                <div className="page-meta">
                    <span>
                        <b>{lecture.visibleCount}</b> سلايد ظاهر من <b>{lecture.slideCount}</b>
                    </span>
                    <span>
                        حوالي <b>{lecture.minutes}</b> دقيقة
                    </span>
                    <span>
                        <b>{lecture.sections.length}</b> أجزاء
                    </span>
                    {lecture.hiddenCount ? (
                        <span>
                            <b>{lecture.hiddenCount}</b> سلايد مخفي مش مشروح
                        </span>
                    ) : null}
                </div>
                <FocusButton on={focus.on} onToggle={focus.toggle} />
                <BlockLegend />
            </header>

            <div className="progress-card">
                <div className="top">
                    <span>تقدّمك في المحاضرة</span>
                    <span>{`${doneCount} من ${lecture.sections.length} أجزاء`}</span>
                </div>
                <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <span style={{ width: `${pct}%` }} />
                </div>
                <p className="note">
                    {lectureDone
                        ? 'المحاضرة دي متعلّمة كـ خلصت ✓'
                        : 'علّم كل جزء لما تخلصه، والتقدم بيتحفظ على الجهاز ده لوحده.'}
                </p>
            </div>

            <nav className="chips" aria-label="أجزاء المحاضرة">
                {lecture.sections.map((section, i) => (
                    <button
                        key={section.id}
                        type="button"
                        className={`chip${marks[keys[i]] ? ' is-done' : ''}`}
                        onClick={() => scrollToId(`s-${section.id}`)}
                    >
                        {marks[keys[i]] ? `✓ ${section.label}` : section.label}
                    </button>
                ))}
                <button type="button" className="chip" onClick={() => scrollToId('review')}>
                    مراجعة
                </button>
                <button type="button" className="chip" onClick={() => scrollToId('flashcards')}>
                    بطاقات
                </button>
                <button type="button" className="chip" onClick={() => scrollToId('quiz')}>
                    كويز
                </button>
            </nav>

            <div className="callout">
                <b>عن المصدر</b>
                {`${lecture.source} — ${lecture.slideCount} سلايد في الملف، منها ${lecture.hiddenCount} مخفية، و${lecture.visibleCount} سلايد ظاهر هو اللي مشروح هنا. السلايدات المخفية (${lecture.hiddenList}) مش موجودة في الشرح خالص.`}
            </div>

            {lecture.sections.map((section, si) => {
                const nextSection = lecture.sections[si + 1];
                return (
                    <section id={`s-${section.id}`} className="section" key={section.id}>
                        <p className="sec-label">{section.label}</p>
                        <h2>{section.title}</h2>
                        <div className="sec-actions">
                            <AskButton title={section.title} text={blocksText(section.blocks)} />
                        </div>
                        <BlockList blocks={section.blocks} />
                        {section.stops?.map((stop, sti) => (
                            <div className="stop" key={sti}>
                                <span className="stop-range">{`سلايد ${stop.slides}`}</span>
                                <h4>{stop.title}</h4>
                                <BlockList blocks={stop.blocks} />
                            </div>
                        ))}
                        <SectionRecap
                            section={section}
                            next={nextSection ? { id: nextSection.id, title: nextSection.title } : undefined}
                            done={Boolean(marks[keys[si]])}
                            onToggle={() => toggle(keys[si])}
                        />
                    </section>
                );
            })}

            <section id="review" className="section">
                <div className="section-rule" />
                <p className="sec-label">بعد المحاضرة</p>
                <h2>حزمة المراجعة</h2>
                <h3>ملخص شامل</h3>
                {lecture.review.summary.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                ))}
                <h3>جدول المصطلحات</h3>
                <div className="term-list">
                    {lecture.review.terms.map((term) => (
                        <div className="term" key={term.en}>
                            <b>{term.en}</b>
                            <span>{term.ar}</span>
                        </div>
                    ))}
                </div>
                {lecture.review.equations.length ? (
                    <>
                        <h3>المعادلات سيمبول سيمبول</h3>
                        {lecture.review.equations.map((eq) => (
                            <div className="eq" key={eq.name}>
                                <p className="eq-name">{eq.name}</p>
                                <pre dir="ltr" className="eq-formula">
                                    {eq.formula}
                                </pre>
                                <div className="eq-syms">
                                    {eq.symbols.map((sym) => (
                                        <div className="eq-sym" key={sym.sym}>
                                            <bdi>{sym.sym}</bdi>
                                            <span>{sym.mean}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="eq-line">{`إمتى تستخدمها: ${eq.when}`}</p>
                                <p className="eq-line">{`مثال محلول: ${eq.example}`}</p>
                            </div>
                        ))}
                    </>
                ) : null}
                <h3>أسئلة متوقعة في المناقشة</h3>
                <ol className="questions">
                    {lecture.review.questions.map((question, i) => (
                        <li key={i}>{question}</li>
                    ))}
                </ol>
            </section>

            <section id="flashcards" className="section">
                <div className="section-rule" />
                <p className="sec-label">بطاقات</p>
                <h2>فلاش كاردز</h2>
                <p>بطاقة واحدة في المرة: السؤال قصادك، واقلبها تشوف الإجابة والسبب. لو مش عارف الإجابة على طول، ارجع للجزء اللي فوق قبل ما تكمل.</p>
                <Flashcards questions={lecture.review.quiz} />
            </section>

            <section id="quiz" className="section">
                <div className="section-rule" />
                <p className="sec-label">اختبر نفسك</p>
                <h2>كويز سريع</h2>
                <Quiz questions={lecture.review.quiz} />
                <div className="row" style={{ marginTop: 'var(--s-4)' }}>
                    <button
                        type="button"
                        className={`btn${lectureDone ? ' is-done' : ''}`}
                        onClick={() => toggle(lectureKey(subject.id, lecture.slug))}
                    >
                        {lectureDone ? 'المحاضرة خلصت ✓' : 'علّم المحاضرة كـ خلصت'}
                    </button>
                </div>
            </section>

            <nav className="pager">
                {prev ? (
                    <Link className="pager-link" to={`/${subject.id}/lecture/${prev.slug}`}>
                        <span>
                            السابق <kbd>p</kbd>
                        </span>
                        <b>{`محاضرة ${prev.num} — ${prev.titleAr}`}</b>
                    </Link>
                ) : (
                    <span />
                )}
                {next ? (
                    <Link className="pager-link is-next" to={`/${subject.id}/lecture/${next.slug}`}>
                        <span>
                            التالي <kbd>n</kbd>
                        </span>
                        <b>{`محاضرة ${next.num} — ${next.titleAr}`}</b>
                    </Link>
                ) : (
                    <Link className="pager-link is-next" to={`/${subject.id}/lectures`}>
                        <span>خلاص</span>
                        <b>رجوع لكل المحاضرات</b>
                    </Link>
                )}
            </nav>

            <SectionRail
                sections={lecture.sections.map((section) => ({
                    id: section.id,
                    label: section.label,
                    title: section.title,
                    text: blocksText(section.blocks),
                }))}
            />
        </article>
            <LecturePanel
                sections={lecture.sections.map((section) => ({
                    id: section.id,
                    label: section.label,
                    title: section.title,
                }))}
                open={rail.open}
                onToggle={rail.toggle}
                pct={readPct}
            />
            {rail.open ? null : <RailShow onToggle={rail.toggle} />}
        </div>
    );
}
