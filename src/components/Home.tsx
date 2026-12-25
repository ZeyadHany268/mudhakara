import React from 'react';
import type { FullSubject, GroupedSubject, Subject } from '../site-types';
import { useProgress } from '../progress';
import { Link } from '../router';
import { subjectById, subjects, subjectSize } from '../subjects';
import { arCount, lectureProgress, subjectProgress, totalSlides } from '../stats';
import { bidi } from '../bidi';
import { pad2 } from '../format';
function Continue({ subject }: { subject?: Subject }) {
    const { last } = useProgress();
    if (!last) return null;
    /* a subject page offers the way back into that subject, not into whatever
       was opened last: an OS lecture under a DSP banner is a wrong turn */
    if (subject && !last.path.startsWith(`/${subject.id}/`) && last.path !== `/${subject.id}`) return null;
    return (
        <Link className="continue" to={last.path}>
            <b>كمّل من هنا</b>
            <span>{last.title}</span>
            <i>{`${last.sub} · آخر مرة فتحتها ${new Date(last.at).toLocaleDateString('ar-EG')}`}</i>
        </Link>
    );
}

export function Home() {
    const { marks } = useProgress();
    const totalFiles = subjects.reduce((sum, subject) => {
        if (subject.kind === 'full') return sum + subject.lectures.length + subject.sheets.length + subject.labs.length;
        return sum + subject.groups.reduce((s, group) => s + group.items.length, 0);
    }, 0);
    const slides = subjects.reduce((sum, subject) => sum + totalSlides(subject), 0);

    return (
        <article className="prose prose-home">
            <header className="book-cover">
                <span className="bits" aria-hidden="true">
                    {subjects.map((item) => `${item.name} · ${item.nameEn} · `).join('').repeat(8)}
                </span>
                <p className="kick">مذكرة · شرح موادك من ملفاتك</p>
                <h1>مذكرة</h1>
                <p className="serif">Study Book</p>
                <p className="sub">شرح موادك من ملفاتك — مكتوب بالعربي، مربوط بالسلايدات الأصلية.</p>
            </header>

            <div className="stat-row">
                <div className="stat">
                    <b>{subjects.length}</b>
                    <span>مواد</span>
                </div>
                <div className="stat">
                    <b>{totalFiles}</b>
                    <span>ملف في الخريطة</span>
                </div>
                <div className="stat">
                    <b>{slides}</b>
                    <span>سلايد مفهرس</span>
                </div>
            </div>

            <Continue />

            <h2>المواد</h2>
            <div className="card-grid">
                {subjects.map((subject) => {
                    const progress = subjectProgress(subject, marks);
                    const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
                    return (
                        <Link key={subject.id} className="card" data-subject={subject.id} data-glyph={subject.nameEn.slice(0, 1)} to={`/${subject.id}`}>
                            <b>{subject.name}</b>
                            <span>{subject.nameEn}</span>
                            <span style={{ marginTop: 8 }}>{subjectSize(subject)}</span>
                            <span style={{ marginTop: 8, color: 'var(--accent)' }}>
                                {progress.total
                                    ? `${pct}% من المحتوى متعلّم`
                                    : subject.kind === 'full'
                                      ? 'الشرح مكتوب بالكامل'
                                      : subject.labsDoc
                                        ? 'شرح اللابات مكتوب'
                                        : 'لسه محتاج شرح'}
                            </span>
                        </Link>
                    );
                })}
            </div>

            <section className="home-status">
                <p className="home-status-label">الوضع بصراحة</p>
                <ul>
                    <li>
                        <b>نظام التشغيل</b>
                        <span>{bidi('مكتوب بالكامل: 10 محاضرات جزء جزء، و7 شيتات محلولة، و8 لابات خطوة خطوة، وحزمة مراجعة وكويز في آخر كل محاضرة.')}</span>
                    </li>
                    <li>
                        <b>معالجة الإشارات الرقمية</b>
                        <span>{bidi('9 محاضرات، ومذكرة العملي، والمراجعة السريعة، وصفحة العملي بالتاسكات من 1 لـ 7.')}</span>
                    </li>
                    <li>
                        <b>كتابة التقارير وقواعد البيانات</b>
                        <span>{bidi('الشرح المكتوب فيهم كامل سلايد بسلايد: 8 محاضرات و10 محاضرات.')}</span>
                    </li>
                    <li>
                        <b>تحليل وتصميم النظم وشبكات الحاسب</b>
                        <span>{bidi('شرح اللابات من 1 لـ 9، وخريطة كاملة من ملفاتك: كل محاضرة وكل لاب بعدد سلايداته وعنوان كل سلايد ولينك الملف على الدرايف.')}</span>
                    </li>
                    <li className="is-pending">
                        <b>اللي لسه</b>
                        <span>{bidi('المحاضرات المكتوبة لتحليل وتصميم النظم وشبكات الحاسب، والحساب العددي اللي عنده الخريطة بس. ودي الحقيقة من غير تجميل.')}</span>
                    </li>
                </ul>
            </section>

            <p className="footer-note">
                المحتوى كله مبني على ملفات المواد بتاعتك. السلايدات المخفية مش مشروحة. التقدم بيتحفظ على الجهاز اللي بتفتح منه بس.
            </p>
        </article>
    );
}

export function SubjectsPage() {
    const { marks } = useProgress();
    return (
        <article className="prose">
            <header className="page-head">
                <h1>كل المواد</h1>
                <p className="sub">كل مادة بنفس الشكل: محاضرات، شيتات، لابات، وتقدم.</p>
            </header>
            <div className="list">
                {subjects.map((subject) => {
                    const progress = subjectProgress(subject, marks);
                    return (
                        <Link key={subject.id} className="list-row" to={`/${subject.id}`}>
                            <span className="list-name">{subject.name}</span>
                            <span className="list-detail">{subject.nameEn}</span>
                            <span className="list-value">
                                {progress.total ? `${progress.done}/${progress.total}` : 'خريطة'}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </article>
    );
}

export function FullSubjectHome({ subject }: { subject: FullSubject }) {
    const { marks } = useProgress();
    const progress = subjectProgress(subject, marks);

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
                    {subject.lectures.length ? <span>{`${subject.lectures.length} ${arCount(subject.lectures.length, 'محاضرة', 'محاضرات')}`}</span> : null}
                    {subject.sheets.length ? <span>{`${subject.sheets.length} ${arCount(subject.sheets.length, 'شيت', 'شيتات')}`}</span> : null}
                    {subject.labs.length ? <span>{`${subject.labs.length} ${arCount(subject.labs.length, 'لاب', 'لابات')}`}</span> : null}
                    {progress.total ? <span>{`${progress.done} من ${progress.total} جزء متعلّم`}</span> : null}
                </div>
            </header>

            <p className="lead">{bidi(subject.intro)}</p>
            <Continue subject={subject} />

            {subject.labsDoc ? (
                <>
                    <h2>شرح اللابات</h2>
                    <div className="list">
                        <Link className="list-row" to={`/${subject.id}/labs-guide`}>
                            <span className="list-num">★</span>
                            <span className="list-name">{bidi(subject.labsDoc.toc.titleAr)}</span>
                            <span className="list-detail">{`${subject.labsDoc.toc.modules.length} ${arCount(subject.labsDoc.toc.modules.length, 'قسم', 'أقسام')}`}</span>
                            <span className="list-value">افتح ←</span>
                        </Link>
                    </div>
                </>
            ) : null}

            {subject.modules ? (
                <>
                    <h2>شرح الجروب موديولز</h2>
                    <div className="list">
                        <Link className="list-row" to={`/${subject.id}/modules`}>
                            <span className="list-num">★</span>
                            <span className="list-name">{bidi(subject.modules.toc.titleAr)}</span>
                            <span className="list-detail">{`${subject.modules.toc.modules.length} ${arCount(subject.modules.toc.modules.length, 'قسم', 'أقسام')}`}</span>
                            <span className="list-value">افتح ←</span>
                        </Link>
                    </div>
                </>
            ) : null}

            {subject.revision ? (
                <>
                    <h2>المراجعة السريعة</h2>
                    <div className="list">
                        <Link className="list-row" to={`/${subject.id}/revision`}>
                            <span className="list-num">★</span>
                            <span className="list-name">المراجعة السريعة قبل الامتحان</span>
                            <span className="list-detail">قوانين + ترتيب الفنكشن + الكود</span>
                            <span className="list-value">افتح ←</span>
                        </Link>
                        {subject.handbook ? (
                            <Link className="list-row" to={`/${subject.id}/handbook`}>
                                <span className="list-num">★</span>
                                <span className="list-name">{bidi(subject.handbook.toc.titleAr)}</span>
                                <span className="list-detail">{`${subject.handbook.toc.sections.length} قسم`}</span>
                                <span className="list-value">افتح ←</span>
                            </Link>
                        ) : null}
                    </div>
                </>
            ) : null}

            {subject.lectures.length ? <h2>المحاضرات</h2> : null}
            <div className="list">
                {subject.lectures.map((lecture) => {
                    const p = lectureProgress(subject.id, lecture, marks);
                    return (
                        <Link key={lecture.slug} className="list-row" to={`/${subject.id}/lecture/${lecture.slug}`}>
                            <span className="list-num">{pad2(lecture.num)}</span>
                            <span className="list-name">{bidi(lecture.titleAr)}</span>
                            <span className="list-detail">{`${lecture.visibleCount} سلايد`}</span>
                            <span className="list-value">
                                {p.complete ? 'خلصت ✓' : p.done ? `${p.done}/${p.total}` : `${lecture.minutes} د`}
                            </span>
                        </Link>
                    );
                })}
            </div>

            {subject.sheets.length ? <h2>الشيتات</h2> : null}
            {subject.sheets.length ? <div className="list">
                {subject.sheets.map((sheet) => (
                    <Link key={sheet.slug} className="list-row" to={`/${subject.id}/sheet/${sheet.slug}`}>
                        <span className="list-num">{pad2(sheet.num)}</span>
                        <span className="list-name">{bidi(sheet.titleAr)}</span>
                        <span className="list-detail">{`${sheet.problems.length} ${arCount(sheet.problems.length, 'مسألة', 'مسائل')}`}</span>
                        <span className="list-value">حل ←</span>
                    </Link>
                ))}
            </div> : null}

            {subject.labs.length ? <h2>اللابات</h2> : null}
            {subject.id === 'os' ? (
                <div className="callout callout--warning">
                    <b>Lab 5</b>
                    ملف لاب 5 مش موجود في فولدر المادة على الدرايف، فمش مكتوب هنا. باقي اللابات كلها موجودة بالترتيب.
                </div>
            ) : null}
            {subject.labs.length ? (
            <div className="list">
                {subject.labs.map((lab) => (
                    <Link key={lab.slug} className="list-row" to={`/${subject.id}/lab/${lab.slug}`}>
                        <span className="list-num">{lab.num}</span>
                        <span className="list-name">{bidi(lab.titleAr)}</span>
                        <span className="list-detail">{lab.language}</span>
                        <span className="list-value">فتح ←</span>
                    </Link>
                ))}
            </div>
            ) : null}

            {subject.groups?.length ? (
                <>
                    <h2>ملفات المادة على الدرايف</h2>
                    {subject.status ? <p className="muted">{subject.status}</p> : null}
                    {subject.groups.map((group) => (
                        <div key={group.key}>
                            <h3>{group.label}</h3>
                            <div className="list">
                                {group.items.map((item) => (
                                    <Link key={item.id} className="list-row" to={`/${subject.id}/doc/${item.id}`}>
                                        <span className="list-name">{item.title}</span>
                                        <span className="list-detail">
                                            {item.outline?.length ? `${item.outline.length} سلايد` : 'ملف'}
                                        </span>
                                        <span className="list-value">فتح ←</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </>
            ) : null}

            <p className="footer-note">
                {`المحتوى مبني على ${subject.sourceNote}. السلايدات المخفية مش مشروحة، والشيتات محلولة من نص الشيت.`}
            </p>
        </article>
    );
}

export function LecturesIndex({ subject }: { subject: FullSubject }) {
    const { marks } = useProgress();
    const progress = subjectProgress(subject, marks);
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <span>المحاضرات</span>
                </div>
                <h1>المحاضرات بالترتيب</h1>
                <p className="sub">{`${progress.done} من ${progress.total} جزء متعلّم`}</p>
            </header>
            <div className="list">
                {subject.lectures.map((lecture) => {
                    const p = lectureProgress(subject.id, lecture, marks);
                    return (
                        <Link key={lecture.slug} className="list-row" to={`/${subject.id}/lecture/${lecture.slug}`}>
                            <span className="list-num">{pad2(lecture.num)}</span>
                            <span className="list-name">{bidi(lecture.titleAr)}</span>
                            <span className="list-detail">{lecture.titleEn}</span>
                            <span className="list-value">{p.complete ? 'خلصت ✓' : p.done ? `${p.done}/${p.total}` : `${lecture.minutes} د`}</span>
                        </Link>
                    );
                })}
            </div>
        </article>
    );
}

export function SheetsIndex({ subject }: { subject: FullSubject }) {
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <span>الشيتات</span>
                </div>
                <h1>الشيتات وحلها</h1>
                <p className="sub">كل شيت مقسوم مسائل: السؤال، الفكرة، الخطوات، والإجابة.</p>
            </header>
            <div className="list">
                {subject.sheets.map((sheet) => (
                    <Link key={sheet.slug} className="list-row" to={`/${subject.id}/sheet/${sheet.slug}`}>
                        <span className="list-num">{pad2(sheet.num)}</span>
                        <span className="list-name">{bidi(sheet.titleAr)}</span>
                        <span className="list-detail">{sheet.titleEn}</span>
                        <span className="list-value">{`${sheet.problems.length} ${arCount(sheet.problems.length, 'مسألة', 'مسائل')}`}</span>
                    </Link>
                ))}
            </div>
        </article>
    );
}

export function LabsIndex({ subject }: { subject: FullSubject }) {
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <span>اللابات</span>
                </div>
                <h1>اللابات</h1>
                <p className="sub">كل لاب: المطلوب بالظبط، وإزاي تعمله خطوة خطوة، والأخطاء اللي بتضيّع وقت.</p>
            </header>
            {subject.id === 'os' ? (
                <Link className="fn-banner" to={`/${subject.id}/functions`}>
                    <b>مرجع دوال اللابات</b>
                    <span>كل دالة في Lab 1 لـ Lab 6 في صفحة واحدة: الكود، والـ parameters، والـ return.</span>
                </Link>
            ) : null}
            {subject.id === 'os' ? (
                <div className="callout callout--warning">
                    <b>Lab 5</b>
                    ملف لاب 5 مش موجود في فولدر المادة على الدرايف، فمش مكتوب هنا. باقي اللابات كلها موجودة بالترتيب.
                </div>
            ) : null}
            {subject.labs.length ? (
            <div className="list">
                {subject.labs.map((lab) => (
                    <Link key={lab.slug} className="list-row" to={`/${subject.id}/lab/${lab.slug}`}>
                        <span className="list-num">{lab.num}</span>
                        <span className="list-name">{bidi(lab.titleAr)}</span>
                        <span className="list-detail">{lab.titleEn}</span>
                        <span className="list-value">{lab.language}</span>
                    </Link>
                ))}
            </div>
            ) : null}
        </article>
    );
}

export function GroupIndex({ subject, groupKey }: { subject: GroupedSubject; groupKey: string }) {
    const { marks } = useProgress();
    const group = subject.groups.find((g) => g.key === groupKey);
    if (!group) return <NotFound />;
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <span>{group.label}</span>
                </div>
                <h1>{group.label}</h1>
                <p className="sub">{`${group.items.length} ملف · ${subject.sourceNote}`}</p>
            </header>
            {group.note ? <p className="lead">{group.note}</p> : null}
            <div className="list">
                {group.items.map((item) => (
                    <Link key={item.id} className="list-row" to={`/${subject.id}/doc/${item.id}`}>
                        <span className="list-name">{item.title}</span>
                        <span className="list-detail">{item.outline?.length ? `${item.outline.length} سلايد` : 'ملف'}</span>
                        <span className="list-value">{marks[`deck:${subject.id}/${item.id}`] ? 'مقروء ✓' : 'فتح ←'}</span>
                    </Link>
                ))}
            </div>
        </article>
    );
}

export function NotFound() {
    return (
        <article className="prose">
            <header className="page-head">
                <h1>الصفحة دي مش موجودة</h1>
                <p className="sub">يمكن اللينك قديم أو اتكتب غلط.</p>
            </header>
            <div className="row">
                <Link className="btn btn--accent" to="/">
                    رجوع للرئيسية
                </Link>
            </div>
        </article>
    );
}

export function subjectOr404(id: string): Subject | undefined {
    return subjects.find((subject) => subject.id === id);
}

export { subjectById };
