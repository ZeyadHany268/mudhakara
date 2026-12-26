import React from 'react';
import type { Lesson } from '../content/lesson-types';
import type { GroupedSubject, OutlineSubject, SourceItem } from '../site-types';
import { deckKey, useProgress } from '../progress';
import { Link } from '../router';
import { driveUrl } from '../subjects';
import { lessonForDeck } from '../lessons';
import { summariesFor } from '../content/saadSummary';
import { arCount } from '../stats';
import { bidi } from '../bidi';

/* A row whose own title already carries its number ("Lab 3", "محاضرة 0") must not
   also show a list index: two numbers for one row is the bug this replaces. */
const NUMBERED = /^\s*(محاضرة|محاضرات|لاب|لابات|Lab|Lecture|Sheet|شيت|امتحان|Exam)\s*[\d٠-٩]/i;

function honest(text: string) {
    return (
        <div className="honest">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.5" strokeLinecap="round" />
            </svg>
            <span>{bidi(text)}</span>
        </div>
    );
}

export function OutlineSubjectPage({ subject }: { subject: OutlineSubject }) {
    const totalItems = subject.groups.reduce((sum, group) => sum + group.items.length, 0);
    const totalSlides = subject.groups.reduce(
        (sum, group) => sum + group.items.reduce((s, item) => s + (item.outline?.length ?? 0), 0),
        0,
    );

    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to="/">مذكرة</Link>
                    <span>/</span>
                    <span>{subject.name}</span>
                </div>
                <h1>{subject.name}</h1>
                <p className="sub">{subject.nameEn}</p>
                <div className="page-meta">
                    <span>{subject.sourceNote}</span>
                </div>
            </header>

            <p className="lead">{bidi(subject.intro)}</p>

            <div className="stat-row">
                <div className="stat">
                    <b>{totalItems}</b>
                    <span>ملف في الفولدر</span>
                </div>
                <div className="stat">
                    <b>{totalSlides}</b>
                    <span>سلايد مفهرس بعنوانه</span>
                </div>
                <div className="stat">
                    <b>{subject.groups.length}</b>
                    <span>أقسام</span>
                </div>
            </div>

            {subject.status ? honest(subject.status) : null}

            {subject.labsDoc ? (
                <div className="lesson-callout">
                    <div>
                        <b>{bidi(subject.labsDoc.toc.titleAr)}</b>
                        <span>{bidi(`${subject.labsDoc.toc.modules.length} ${arCount(subject.labsDoc.toc.modules.length, 'قسم', 'أقسام')} — شرح كل لاب بأقسامه وترتيبه من سلايدات الدكتور.`)}</span>
                    </div>
                    <Link className="btn btn--accent" to={`/${subject.id}/labs-guide`}>
                        افتح شرح اللابات
                    </Link>
                </div>
            ) : null}

            {summariesFor(subject.id).length ? (
                <div className="sum-index">
                    <div className="sum-indexhead">
                        <b>ملخصات سريعة</b>
                        <span>صفحة واحدة لكل محاضرة: الفكرة الكبيرة، النقاط، خريطة المفاهيم، واختبر نفسك.</span>
                    </div>
                    <div className="sum-indexlinks">
                        {summariesFor(subject.id).map((summary) => (
                            <Link
                                key={summary.slug}
                                className="btn btn--soft"
                                to={`/${subject.id}/lesson/${summary.slug}/summary`}
                            >
                                {`ملخص محاضرة ${summary.num}`}
                            </Link>
                        ))}
                    </div>
                </div>
            ) : null}

            {subject.groups.map((group) => (
                <section key={group.key} className="section">
                    <h2>{group.label}</h2>
                    {group.note ? <p className="muted">{group.note}</p> : null}
                    <div className="list">
                        {group.items.map((item, gi) => (
                            <Link key={item.id} className="list-row" to={`/${subject.id}/doc/${item.id}`}>
                                {NUMBERED.test(item.title) ? null : (
                                    <span className="list-num">{String(gi + 1).padStart(2, '0')}</span>
                                )}
                                <span className="list-name">{bidi(item.title)}</span>
                                <span className="list-detail">
                                    {lessonForDeck(subject.id, item.id)
                                        ? 'مشروح بالكامل'
                                        : item.outline?.length
                                          ? `${item.outline.length} سلايد`
                                          : 'ملف'}
                                </span>
                                <span className="list-value">فتح ←</span>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}

            <p className="footer-note">
                كل اللي في الصفحة دي مقروء من ملفاتك نفسها: أسماء الملفات وعدد السلايدات وعناوينها. مفيش حاجة مكتوبة من دماغ حد.
            </p>
        </article>
    );
}

export function OutlineDocPage({
    subject,
    item,
    lesson,
}: {
    subject: GroupedSubject;
    item: SourceItem;
    lesson?: Lesson;
}) {
    const { marks, toggle } = useProgress();
    const key = deckKey(subject.id, item.id);
    const read = Boolean(marks[key]);
    const group = subject.groups.find((g) => g.items.some((i) => i.id === item.id));
    const labSlug = group?.key === 'labs' ? item.id.replace(/[^a-z0-9]/gi, '') : null;
    const labModule = labSlug ? subject.labsDoc?.toc.modules.find((m) => m.slug === labSlug) : undefined;

    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <span>{group?.label ?? 'ملف'}</span>
                </div>
                <h1>{item.title}</h1>
                <p className="sub file-name">{item.file}</p>
                <div className="page-meta">
                    {item.outline?.length ? (
                        <span>
                            <b>{item.outline.length}</b> سلايد
                        </span>
                    ) : null}
                    <span>{subject.sourceNote}</span>
                </div>
            </header>

            {lesson ? (
                <div className="lesson-callout">
                    <div>
                        <b>المحاضرة دي مشروحة بالكامل</b>
                        <span>{`${lesson.concepts.length} ${arCount(lesson.concepts.length, 'مفهوم', 'مفاهيم')}، من الفكرة والسبب لحد الأمثلة والحسابات، ومعاها ورقة مراجعة.`}</span>
                    </div>
                    <Link className="btn btn--accent" to={`/${subject.id}/lesson/${lesson.slug}`}>
                        افتح الشرح
                    </Link>
                </div>
            ) : labModule ? (
                <div className="lesson-callout">
                    <div>
                        <b>اللاب ده مشروح بالكامل</b>
                        <span>الشرح في قسم شرح اللابات، بأقسامه وترتيبه من سلايدات الدكتور. واللي تحت خريطة سلايدات ملف اللاب نفسه.</span>
                    </div>
                    <Link className="btn btn--soft" to={`/${subject.id}/labs-guide/${labModule.slug}`}>
                        افتح شرح اللاب
                    </Link>
                </div>
            ) : (
                honest(
                    'الشرح المكتوب للملف ده لسه متعملش. اللي تحت هو خريطة السلايدات: عنوان كل سلايد بالترتيب زي ما هو في الملف، عشان تعرف الملف بيغطي إيه قبل ما تفتحه.',
                )
            )}

            <div className="row">
                <a className="btn" href={driveUrl(item.driveId)} target="_blank" rel="noreferrer">
                    افتح الملف الأصلي على الدرايف ↗
                </a>
                <button type="button" className={`btn${read ? ' is-done' : ''}`} onClick={() => toggle(key)}>
                    {read ? 'متعلّم كمقروء ✓' : 'علّمه كمقروء'}
                </button>
            </div>

            {item.outline?.length ? (
                <>
                    <h2>السلايدات بالترتيب</h2>
                    <div className="outline-list">
                        {item.outline.map((line) => (
                            <div className="outline-row" key={line.n}>
                                <span className="outline-n">{line.n}</span>
                                <span className="outline-t">{line.t || '—'}</span>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <p className="muted">الملف ده مش سلايدات (زيب أو أداة)، فمفيش خريطة سلايدات له.</p>
            )}

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}`}>
                    <span>رجوع</span>
                    <b>{subject.name}</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}
