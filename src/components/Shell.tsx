import React from 'react';
import type { SourceGroup, Subject } from '../site-types';
import type { Lab } from '../content/types';
import { lectureKey, useProgress } from '../progress';
import { lessonForDeck } from '../lessons';
import { isActive, Link, navigate, navigateTo } from '../router';
import { driveFolderUrl, loadDocHits, searchHits, subjects } from '../subjects';
import { subjectProgress } from '../stats';
import { THEMES, useTheme } from '../theme';
import { useInstallPrompt } from '../pwa';
import { pad2 } from '../format';

function IconInstall() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 4v10" strokeLinecap="round" />
            <path d="m7.5 10 4.5 4.5L16.5 10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 19h14" strokeLinecap="round" />
        </svg>
    );
}

function IconSearch() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
    );
}

function IconMenu() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
    );
}



function IconPalette() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="9" cy="9" r="1.6" fill="currentColor" stroke="none" />
            <circle cx="15" cy="9" r="1.6" fill="currentColor" stroke="none" />
            <circle cx="9.5" cy="15" r="1.6" fill="currentColor" stroke="none" />
            <circle cx="15" cy="15" r="1.6" fill="currentColor" stroke="none" />
        </svg>
    );
}

/** How far down the current page the reader is, for the bar under the navbar. */
function useReadingProgress(): number {
    const [pct, setPct] = React.useState(0);

    React.useEffect(() => {
        const measure = () => {
            const pane = document.querySelector('.main') as HTMLElement | null;
            const scrolled = pane ? pane.scrollTop : window.scrollY;
            const total = pane ? pane.scrollHeight - pane.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
            setPct(total > 40 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0);
        };
        const pane = document.querySelector('.main') as HTMLElement | null;
        const target: HTMLElement | Window = pane ?? window;
        target.addEventListener('scroll', measure, { passive: true });
        window.addEventListener('resize', measure);
        window.addEventListener('hashchange', measure);
        const timer = window.setTimeout(measure, 120);
        measure();
        return () => {
            target.removeEventListener('scroll', measure);
            window.removeEventListener('resize', measure);
            window.removeEventListener('hashchange', measure);
            window.clearTimeout(timer);
        };
    }, []);

    return pct;
}

const TEXT_SIZES = [1, 1.07, 1.15];
const SIZE_KEY = 'mudhakara.textsize';

/** A+ cycles the reading size; the choice is remembered on this device. */
function useTextSize(): [number, () => void] {
    const [step, setStep] = React.useState(() => {
        try {
            const raw = Number(localStorage.getItem(SIZE_KEY));
            return Number.isFinite(raw) && raw >= 0 && raw < TEXT_SIZES.length ? raw : 0;
        } catch {
            return 0;
        }
    });

    React.useEffect(() => {
        document.documentElement.style.setProperty('--fs-base', `${TEXT_SIZES[step]}rem`);
        try {
            localStorage.setItem(SIZE_KEY, String(step));
        } catch {
            /* ignore */
        }
    }, [step]);

    return [step, () => setStep((value) => (value + 1) % TEXT_SIZES.length)];
}

export function Navbar({
    subject,
    onOpenSearch,
    onToggleSidebar,
    sidebarHidden,
}: {
    subject: Subject;
    onOpenSearch: () => void;
    onToggleSidebar: () => void;
    sidebarHidden?: boolean;
}) {
    const { theme, setTheme } = useTheme();
    const { canInstall, install } = useInstallPrompt();
    const [themeOpen, setThemeOpen] = React.useState(false);
    const themeRef = React.useRef<HTMLDivElement>(null);
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef<HTMLDivElement>(null);
    const progress = useReadingProgress();
    const [sizeStep, bumpSize] = useTextSize();

    React.useEffect(() => {
        if (!themeOpen) return;
        const onDown = (event: MouseEvent) => {
            if (themeRef.current && !themeRef.current.contains(event.target as Node)) setThemeOpen(false);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setThemeOpen(false);
        };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [themeOpen]);

    React.useEffect(() => {
        if (!open) return;
        const onDown = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <header className="nav">
            <span className="nav-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
            <button
                type="button"
                className="nav-burger"
                onClick={onToggleSidebar}
                aria-label={sidebarHidden ? 'اظهر القايمة' : 'اخفي القايمة'}
                aria-pressed={!sidebarHidden}
            >
                <IconMenu />
            </button>
            <Link to="/" className="brand" aria-label="مذكرة — الرئيسية">
                <span className="brand-mark">م</span>
                <span className="brand-text">
                    مذكرة
                    <em>شرح موادك من ملفاتك</em>
                </span>
            </Link>

            <div className="switcher" ref={ref}>
                <button
                    type="button"
                    className="switcher-btn"
                    aria-expanded={open}
                    aria-haspopup="menu"
                    onClick={() => setOpen((v) => !v)}
                >
                    <b className="sw-full">{subject.name}</b>
                    <b className="sw-short">{shortName(subject)}</b>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                {open ? (
                    <div className="switcher-menu" role="menu">
                        <p className="switcher-head">المواد</p>
                        {subjects.map((item) => (
                            <Link
                                key={item.id}
                                to={`/${item.id}`}
                                className={`switcher-item${item.id === subject.id ? ' is-current' : ''}`}
                                onClick={() => setOpen(false)}
                                role="menuitem"
                            >
                                <b>{item.name}</b>
                                <span>{item.nameEn}</span>
                            </Link>
                        ))}
                    </div>
                ) : null}
            </div>

            <span className="nav-spacer" />

            {canInstall ? (
                <button type="button" className="nav-install" onClick={install} aria-label="نزّل مذكرة كتطبيق">
                    <IconInstall />
                    <span>نزّله كتطبيق</span>
                </button>
            ) : null}
            <button type="button" className="nav-search" onClick={onOpenSearch} aria-label="ابحث في المحتوى">
                <IconSearch />
                <span>بحث</span>
                <kbd>⌘K</kbd>
            </button>
            <button
                type="button"
                className="nav-search nav-print"
                onClick={() => window.print()}
                aria-label="طباعة الصفحة أو حفظها PDF"
                title="طباعة / PDF"
            >
                <span>PDF</span>
            </button>
            <button
                type="button"
                className="nav-size"
                onClick={bumpSize}
                aria-label={`حجم الخط: ${Math.round(TEXT_SIZES[sizeStep] * 100)}٪`}
                title="كبّر أو صغّر الخط"
            >
                A+
            </button>
            <div className="theme-wrap" ref={themeRef}>
                <button
                    type="button"
                    className="nav-icon theme-btn"
                    onClick={() => setThemeOpen((v) => !v)}
                    aria-label="بدّل شكل الموقع"
                    aria-expanded={themeOpen}
                >
                    <span className="theme-dots">
                        {(THEMES.find((item) => item.id === theme)?.swatch ?? []).map((color) => (
                            <span key={color} className="theme-dot" style={{ background: color }} />
                        ))}
                    </span>
                </button>
                {themeOpen ? (
                    <div className="theme-pop" role="menu">
                        <p className="theme-pop-title">شكل الموقع</p>
                        {THEMES.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="menuitemradio"
                                aria-checked={item.id === theme}
                                className="theme-opt"
                                onClick={() => {
                                    setTheme(item.id);
                                    setThemeOpen(false);
                                }}
                            >
                                <span className="theme-dots">
                                    {item.swatch.map((color) => (
                                        <span key={color} className="theme-dot" style={{ background: color }} />
                                    ))}
                                </span>
                                <span className="theme-name">{item.label}</span>
                                {item.id === theme ? <span className="theme-tick">✓</span> : null}
                            </button>
                        ))}
                    </div>
                ) : null}
            </div>
        </header>
    );
}

/** "lab-3" / "lab3" → "3", so a lab page and its guide section match up. */
function labNumber(slug: string): string | null {
    const match = /lab-?(\d+)/i.exec(slug);
    return match ? String(Number(match[1])) : null;
}
export function Sidebar({
    subject,
    path,
    open,
    onClose,
}: {
    subject: Subject;
    path: string;
    open: boolean;
    onClose: () => void;
}) {
    const { marks } = useProgress();
    const progress = subjectProgress(subject, marks);
    const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    const others = subjects.filter((item) => item.id !== subject.id);
    /* One entry per lab: the lab page when the subject has one, its guide section otherwise. */
    const labPages: Lab[] = subject.kind === 'full' ? subject.labs : [];
    const guideModules = subject.labsDoc ? subject.labsDoc.toc.modules : [];
    const pageByNumber = new Map<string, Lab>();
    const guideByNumber = new Map<string, { slug: string; title: string }>();
    labPages.forEach((lab) => {
        const n = labNumber(lab.slug);
        if (n) pageByNumber.set(n, lab);
    });
    guideModules.forEach((module) => {
        const n = labNumber(module.slug);
        if (n) guideByNumber.set(n, module);
    });
    const labNumbers = Array.from(new Set([...pageByNumber.keys(), ...guideByNumber.keys()])).sort((a, b) => Number(a) - Number(b));
    const lectureNumbers = new Set(
        (subject.kind === 'full' ? subject.lectures : []).map((lecture) => String(Number(lecture.num))),
    );
    const guideExtras = guideModules.filter((module) => !labNumber(module.slug));
    const labCount = labNumbers.length + guideExtras.length;
    /* One entry per page: a lab page beats its guide section, a written lecture beats its deck file. */
    const visibleGroupItems = (group: SourceGroup) =>
        group.items.filter((item) => {
            const n = group.key === 'labs' ? labNumber(item.id) : null;
            if (n && guideByNumber.has(n)) return false;
            const deck = /^deck-(\d+)$/.exec(item.id);
            if (deck && lectureNumbers.has(String(Number(deck[1])))) return false;
            /* an outline subject has no lecture list, so its deck entry is the way in */
            return subject.kind !== 'full' || !lessonForDeck(subject.id, item.id);
        });

    return (
        <aside className="side" data-open={open ? 'true' : 'false'} aria-label={`تصفح ${subject.name}`}>
            <div className="side-head">
                <Link className="side-subject" to={`/${subject.id}`} onClick={onClose}>
                    {subject.name}
                    <span>{subject.nameEn}</span>
                </Link>
                <div className="side-progress">
                    <div className="bar">
                        <i style={{ width: `${pct}%` }} />
                    </div>
                    <span>{progress.total ? `${progress.done} من ${progress.total} متعلّم · ${pct}%` : 'خريطة المادة من ملفاتك'}</span>
                </div>
                {subject.driveFolder ? (
                    <a
                        className="side-drive"
                        href={driveFolderUrl(subject.driveFolder)}
                        target="_blank"
                        rel="noreferrer"
                    >
                        فولدر المادة على الدرايف ↗
                    </a>
                ) : null}
            </div>

            <nav>
                {subject.kind === 'full' ? (
                    <>
                        {subject.lectures.length ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>المحاضرات</span>
                                <i>{subject.lectures.length}</i>
                            </p>
                            {subject.lectures.map((lecture) => {
                                const to = `/${subject.id}/lecture/${lecture.slug}`;
                                const done = Boolean(marks[lectureKey(subject.id, lecture.slug)]);
                                return (
                                    <Link
                                        key={lecture.slug}
                                        to={to}
                                        className={`side-link${isActive(path, to, true) ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                                        onClick={onClose}
                                    >
                                        <span className="side-num">{pad2(lecture.num)}</span>
                                        <span className="side-txt">{lecture.titleAr}</span>
                                        <span className="side-tick">✓</span>
                                    </Link>
                                );
                            })}
                        </div>
                        ) : null}
                        {subject.modules ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>شرح الجروب موديولز</span>
                                <i>{subject.modules.toc.modules.length}</i>
                            </p>
                            <Link
                                to={`/${subject.id}/modules`}
                                className={`side-link${isActive(path, `/${subject.id}/modules`, true) ? ' is-active' : ''}`}
                                onClick={onClose}
                            >
                                <span className="side-num">★</span>
                                <span className="side-txt" dir="auto">{subject.modules.toc.titleAr}</span>
                            </Link>
                        </div>
                        ) : null}
                        {subject.revision ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>المراجعة السريعة</span>
                                <i>قبل الامتحان</i>
                            </p>
                            <Link
                                to={`/${subject.id}/revision`}
                                className={`side-link${isActive(path, `/${subject.id}/revision`, true) ? ' is-active' : ''}`}
                                onClick={onClose}
                            >
                                <span className="side-num">★</span>
                                <span className="side-txt" dir="auto">كل القوانين والفنكشنات</span>
                            </Link>
                        </div>
                        ) : null}
                        {subject.handbook ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>{subject.handbook.toc.titleAr}</span>
                                <i>{subject.handbook.toc.sections.length}</i>
                            </p>
                            {subject.handbook.toc.sections.map((section) => {
                                const to = `/${subject.id}/handbook/${section.slug}`;
                                return (
                                    <Link
                                        key={section.slug}
                                        to={to}
                                        className={`side-link${isActive(path, to, true) ? ' is-active' : ''}`}
                                        onClick={onClose}
                                    >
                                        <span className="side-num">{pad2(section.n)}</span>
                                        <span className="side-txt" dir="auto">{section.titleEn || section.title}</span>
                                    </Link>
                                );
                            })}
                        </div>
                        ) : null}
                        {subject.sheets.length ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>الشيتات</span>
                                <i>{subject.sheets.length}</i>
                            </p>
                            {subject.sheets.map((sheet) => {
                                const to = `/${subject.id}/sheet/${sheet.slug}`;
                                return (
                                    <Link
                                        key={sheet.slug}
                                        to={to}
                                        className={`side-link${isActive(path, to, true) ? ' is-active' : ''}`}
                                        onClick={onClose}
                                    >
                                        <span className="side-num">{pad2(sheet.num)}</span>
                                        <span className="side-txt">{sheet.titleAr}</span>
                                    </Link>
                                );
                            })}
                        </div>
                        ) : null}
                        {labCount ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>اللابات</span>
                                <i>{labCount}</i>
                            </p>
                            {subject.id === 'os' ? (
                                <Link
                                    to={`/${subject.id}/functions`}
                                    className={`side-link${isActive(path, `/${subject.id}/functions`) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">ƒ</span>
                                    <span className="side-txt" dir="auto">مرجع الدوال</span>
                                </Link>
                            ) : null}
                            {subject.id === 'network' ? (
                                <Link
                                    to={`/${subject.id}/commands`}
                                    className={`side-link${isActive(path, `/${subject.id}/commands`) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">&gt;_</span>
                                    <span className="side-txt" dir="auto">أوامر اللابات</span>
                                </Link>
                            ) : null}
                            {subject.id === 'network' ? (
                                <Link
                                    to={`/${subject.id}/exams`}
                                    className={`side-link${isActive(path, `/${subject.id}/exams`) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">؟</span>
                                    <span className="side-txt" dir="auto">امتحانات العملي</span>
                                </Link>
                            ) : null}
                            {guideExtras.map((module, i) => {
                                const to = `/${subject.id}/labs-guide/${module.slug}`;
                                return (
                                    <Link
                                        key={module.slug}
                                        to={to}
                                        className={`side-link${isActive(path, to, true) ? ' is-active' : ''}`}
                                        onClick={onClose}
                                    >
                                        {splitNumber(module.title).n ? (
                                            <span className="side-num">{pad2(Number(splitNumber(module.title).n))}</span>
                                        ) : null}
                                        <span className="side-txt" dir="auto">{splitNumber(module.title).text}</span>
                                    </Link>
                                );
                            })}
                            {labNumbers.map((n) => {
                                const lab = pageByNumber.get(n);
                                const guide = guideByNumber.get(n);
                                const to = lab ? `/${subject.id}/lab/${lab.slug}` : `/${subject.id}/labs-guide/${guide!.slug}`;
                                const guideTo = guide ? `/${subject.id}/labs-guide/${guide.slug}` : null;
                                const inside = isActive(path, to);
                                return (
                                    <React.Fragment key={n}>
                                        <Link
                                            to={to}
                                            className={`side-link${inside ? ' is-active' : ''}`}
                                            onClick={onClose}
                                        >
                                            {splitNumber(lab ? lab.titleAr : guide!.title).n ? (
                                                <span className="side-num">
                                                    {pad2(Number(splitNumber(lab ? lab.titleAr : guide!.title).n))}
                                                </span>
                                            ) : null}
                                            <span className="side-txt">{splitNumber(lab ? lab.titleAr : guide!.title).text}</span>
                                        </Link>
                                        {inside ? (
                                            <div className="side-sub">
                                                <Link
                                                    to={to}
                                                    className={`side-link${isActive(path, to, true) ? ' is-active' : ''}`}
                                                    onClick={onClose}
                                                >
                                                    <span className="side-txt">المقدمة</span>
                                                </Link>
                                                {lab
                                                    ? lab.tasks.map((task) => {
                                                          const taskTo = `${to}/${task.n}`;
                                                          return (
                                                              <Link
                                                                  key={task.n}
                                                                  to={taskTo}
                                                                  className={`side-link${isActive(path, taskTo, true) ? ' is-active' : ''}`}
                                                                  onClick={onClose}
                                                              >
                                                                  <span className="side-num">{pad2(task.n)}</span>
                                                                  <span className="side-txt">{`تاسك ${task.n}`}</span>
                                                              </Link>
                                                          );
                                                      })
                                                    : null}
                                                {guideTo ? (
                                                    <Link
                                                        to={guideTo}
                                                        className={`side-link${isActive(path, guideTo, true) ? ' is-active' : ''}`}
                                                        onClick={onClose}
                                                    >
                                                        <span className="side-txt" dir="auto">شرح اللاب في دليل اللابات</span>
                                                    </Link>
                                                ) : null}
                                            </div>
                                        ) : null}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                        ) : null}
                        {subject.groups?.map((group) => {
                            const items = visibleGroupItems(group);
                            if (!items.length) return null;
                            return (
                                <div className="side-group" key={group.key}>
                                    <p className="side-label">
                                        <span>{group.label}</span>
                                        <i>{items.length}</i>
                                    </p>
                                    {items.map((item) => {
                                        const to = `/${subject.id}/doc/${item.id}`;
                                        const done = Boolean(marks[`deck:${subject.id}/${item.id}`]);
                                        return (
                                            <Link
                                                key={item.id}
                                                to={to}
                                                className={`side-link${isActive(path, to, true) ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                                                onClick={onClose}
                                            >
                                                <span className="side-txt">{item.title}</span>
                                                <span className="side-tick">✓</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </>
                ) : (
                    <>
                        {subject.labsDoc ? (
                        <div className="side-group">
                            <p className="side-label">
                                <span>شرح اللابات</span>
                                <i>{subject.labsDoc.toc.modules.length}</i>
                            </p>
                            {subject.id === 'network' ? (
                                <Link
                                    to={`/${subject.id}/commands`}
                                    className={`side-link${isActive(path, `/${subject.id}/commands`, true) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">&gt;_</span>
                                    <span className="side-txt" dir="auto">أوامر اللابات</span>
                                </Link>
                            ) : null}
                            {subject.id === 'network' ? (
                                <Link
                                    to={`/${subject.id}/exams`}
                                    className={`side-link${isActive(path, `/${subject.id}/exams`, true) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">؟</span>
                                    <span className="side-txt" dir="auto">امتحانات العملي</span>
                                </Link>
                            ) : null}
                            {subject.id === 'saad' ? (
                                <Link
                                    to={`/${subject.id}/cheatsheet`}
                                    className={`side-link${isActive(path, `/${subject.id}/cheatsheet`, true) ? ' is-active' : ''}`}
                                    onClick={onClose}
                                >
                                    <span className="side-num">★</span>
                                    <span className="side-txt" dir="auto">شيت أوامر Git</span>
                                </Link>
                            ) : null}
                            {subject.labsDoc.toc.modules.map((group, gi) => {
                                const to = `/${subject.id}/labs-guide/${group.slug}`;
                                return (
                                    <Link
                                        key={group.slug}
                                        to={to}
                                        className={`side-link${isActive(path, to, true) ? ' is-active' : ''}`}
                                        onClick={onClose}
                                    >
                                        {splitNumber(group.title).n ? (
                                            <span className="side-num">{pad2(Number(splitNumber(group.title).n))}</span>
                                        ) : null}
                                        <span className="side-txt" dir="auto">{splitNumber(group.title).text}</span>
                                    </Link>
                                );
                            })}
                        </div>
                        ) : null}
                    {subject.groups.map((group) => {
                        const items = visibleGroupItems(group);
                        if (!items.length) return null;
                        return (
                            <div className="side-group" key={group.key}>
                                <p className="side-label">
                                    <span>{group.label}</span>
                                    <i>{items.length}</i>
                                </p>
                                {items.map((item) => {
                                    const to = `/${subject.id}/doc/${item.id}`;
                                    const done = Boolean(marks[`deck:${subject.id}/${item.id}`]);
                                    return (
                                        <Link
                                            key={item.id}
                                            to={to}
                                            className={`side-link${isActive(path, to, true) ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                                            onClick={onClose}
                                        >
                                            <span className="side-txt">{item.title}</span>
                                            <span className="side-tick">✓</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        );
                    })}
                    </>
                )}

                <div className="side-group">
                    <p className="side-label">
                        <span>مواد تانية</span>
                    </p>
                    {others.map((item) => (
                        <Link
                            key={item.id}
                            to={`/${item.id}`}
                            className={`side-link${item.id === subject.id ? ' is-active' : ''}`}
                            onClick={onClose}
                        >
                            <span className="side-txt">{item.name}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <p className="side-foot">التقدم بيتحفظ على الجهاز ده لوحده. المحتوى كله من ملفات موادك.</p>
        </aside>
    );
}

/* A row already numbered by its own title ("محاضرة 0", "Lab 3") must not also
   carry a list index: two numbers for one row is what made SAAD read 01 محاضرة 0. */
/* the phone chip needs a label that is short AND tells the subjects apart:
   two of them start with «تحليل», so the first word is not enough */
const SHORT_NAME: Record<string, string> = {
    os: 'تشغيل',
    network: 'شبكات',
    dsp: 'DSP',
    database: 'داتا',
    saad: 'SAAD',
    report: 'تقرير',
    analysis: 'نظم',
    numerical: 'عددي',
};
function shortName(subject: { id: string; name: string }): string {
    return SHORT_NAME[subject.id] ?? subject.name.split(' ')[0];
}

const NUMBERED_TITLE = /^\s*(محاضرة|محاضرات|لاب|لابات|Lab|Lecture|Sheet|شيت|امتحان|Exam)\s*[\d٠-٩]/i;
/* titles carry bidi control marks: strip them before asking whether the title numbers itself */
const hasOwnNumber = (title: string) => NUMBERED_TITLE.test(title.replace(/[\u200e\u200f\u2066-\u2069]/g, ''));

/* A row carries one number. When the title already numbers itself ("Lab 3 – X",
   "محاضرة 0"), that number is the row's number: the title keeps the words, the
   badge keeps the digit, and nothing prints twice. */
const SELF_NUMBER = /^\s*(?:Lab|Lecture|Sheet|محاضرة|محاضرات|لاب|لابات|شيت|امتحان|Exam)\s*(\d+)\s*(?:[–—:-]\s*)?(.*)$/i;
function splitNumber(title: string): { n: string | null; text: string } {
    const clean = title.replace(/[\u200e\u200f\u2066-\u2069]/g, '').trim();
    const m = SELF_NUMBER.exec(clean);
    if (!m) return { n: null, text: title };
    return { n: m[1], text: m[2] || title };
}

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
    const [query, setQuery] = React.useState('');
    const [active, setActive] = React.useState(0);
    const inputRef = React.useRef<HTMLInputElement>(null);

    // the documents' own text arrives after the palette opens; the rest of the index is instant
    const [docHits, setDocHits] = React.useState<Awaited<ReturnType<typeof loadDocHits>>>([]);
    React.useEffect(() => {
        if (!open) return;
        let alive = true;
        loadDocHits()
            .then((items) => {
                if (alive) setDocHits(items);
            })
            .catch(() => undefined);
        return () => {
            alive = false;
        };
    }, [open]);

    const hits = React.useMemo(() => {
        if (!open) return [];
        const all = [...searchHits(), ...docHits];
        const text = query.trim().toLowerCase();
        if (!text) return all.slice(0, 8);
        const words = text.split(/\s+/).filter(Boolean);
        return all
            .map((hit) => {
                const hay = `${hit.hay} ${hit.title} ${hit.meta}`.toLowerCase();
                let score = 0;
                words.forEach((word) => {
                    if (hit.title.toLowerCase().includes(word)) score += 6;
                    if (hay.includes(word)) score += 2;
                });
                return { hit, score };
            })
            .filter((row) => row.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 30)
            .map((row) => row.hit);
    }, [query, open, docHits]);

    React.useEffect(() => {
        if (!open) return;
        setQuery('');
        setActive(0);
        const t = window.setTimeout(() => inputRef.current?.focus(), 30);
        return () => window.clearTimeout(t);
    }, [open]);

    React.useEffect(() => {
        setActive(0);
    }, [query]);

    if (!open) return null;

    const go = (index: number) => {
        const hit = hits[index];
        if (!hit) return;
        navigateTo(hit.path, hit.anchor);
        onClose();
    };

    return (
        <div
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="بحث"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="search-box">
                <div className="search-input">
                    <IconSearch />
                    <input
                        ref={inputRef}
                        value={query}
                        placeholder="ابحث في كل المواد: page fault، جدولة، Scrum، z-transform…"
                        onChange={(event) => setQuery(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'ArrowDown') {
                                event.preventDefault();
                                setActive((i) => Math.min(i + 1, hits.length - 1));
                            } else if (event.key === 'ArrowUp') {
                                event.preventDefault();
                                setActive((i) => Math.max(i - 1, 0));
                            } else if (event.key === 'Enter') {
                                event.preventDefault();
                                go(active);
                            } else if (event.key === 'Escape') {
                                onClose();
                            }
                        }}
                        aria-label="كلمة البحث"
                    />
                    <kbd>esc</kbd>
                </div>
                <div className="search-results">
                    {hits.length === 0 ? (
                        <p className="search-empty">مفيش نتيجة. جرّب كلمة أقصر أو المصطلح الإنجليزي.</p>
                    ) : (
                        hits.map((hit, index) => (
                            <button
                                key={`${hit.path}-${hit.title}-${index}`}
                                type="button"
                                className={`search-hit${index === active ? ' is-active' : ''}`}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => go(index)}
                            >
                                <b>{hit.title}</b>
                                <span>{`${hit.subjectName} · ${hit.kind} · ${hit.meta}`}</span>
                            </button>
                        ))
                    )}
                </div>
                <div className="search-foot">
                    <span>↑↓ للتنقل</span>
                    <span>Enter للفتح</span>
                    <span>Esc للخروج</span>
                </div>
            </div>
        </div>
    );
}
