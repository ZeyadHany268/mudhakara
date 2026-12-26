import React from 'react';
import { Home, FullSubjectHome, GroupIndex, LabsIndex, LecturesIndex, NotFound, SheetsIndex, SubjectsPage } from './components/Home';
import { LecturePage } from './components/LecturePage';
import { OutlineDocPage, OutlineSubjectPage } from './components/OutlinePage';
import { LabPage, SheetPage } from './components/SheetPage';
import { LessonPage, ReviewPage } from './components/LessonPage';
import { SummaryPage } from './components/SummaryPage';
import { summaryFor } from './content/saadSummary';
import { HandbookIndex, HandbookSectionPage } from './components/HandbookPage';
import { RevisionPage } from './components/RevisionPage';
import { OsModulesPage } from './components/OsModulesPage';
import { FunctionsRefPage } from './components/FunctionsRefPage';
import { NetworkCommandsPage } from './components/NetworkCommandsPage';
import { NetworkExamsPage } from './components/NetworkExamsPage';
import { CheatSheetPage } from './components/CheatSheetPage';
import { gitCheatsheet } from './content/gitCheatsheet';
import { lessonDeck, lessonFor, lessonForDeck } from './lessons';
import { Navbar, SearchPalette, Sidebar } from './components/Shell';
import { defaultSubject, subjects } from './subjects';
import type { Subject } from './site-types';
import { scrollPaneTop, scrollToId, takePendingAnchor, usePath } from './router';

const SIDE_KEY = 'mudhakara.sidebar';

function readSidebar(): boolean {
    try {
        return localStorage.getItem(SIDE_KEY) === 'hidden';
    } catch {
        return false;
    }
}

function SearchPage() {
    return (
        <article className="prose">
            <header className="page-head">
                <h1>بحث</h1>
                <p className="sub">دوس ⌘K أو Ctrl+K من أي مكان، أو اكتب في خانة البحث فوق.</p>
            </header>
        </article>
    );
}


/** Loads one of the big documents on demand and shows a small waiting state until it lands. */
function AsyncDoc<T>({ load, children }: { load: () => Promise<T>; children: (doc: T) => React.ReactNode }) {
    const [doc, setDoc] = React.useState<T | null>(null);
    React.useEffect(() => {
        let alive = true;
        setDoc(null);
        load()
            .then((value) => {
                if (alive) setDoc(value);
            })
            .catch(() => undefined);
        return () => {
            alive = false;
        };
    }, [load]);
    if (!doc) {
        return (
            <article className="prose">
                <header className="page-head">
                    <h1>لحظة</h1>
                    <p className="sub">بيحمّل الصفحة…</p>
                </header>
            </article>
        );
    }
    return <>{children(doc)}</>;
}

function renderRoute(path: string): { subject: Subject; node: React.ReactNode } {
    const segments = path.split('/').filter(Boolean);
    if (segments.length === 0) {
        return { subject: defaultSubject, node: <Home /> };
    }
    if (segments[0] === 'subjects') {
        return { subject: defaultSubject, node: <SubjectsPage /> };
    }
    if (segments[0] === 'search') {
        return { subject: defaultSubject, node: <SearchPage /> };
    }

    const subject = subjects.find((item) => item.id === segments[0]);
    if (!subject) return { subject: defaultSubject, node: <NotFound /> };

    if (segments.length === 1) {
        return {
            subject,
            node: subject.kind === 'full' ? <FullSubjectHome subject={subject} /> : <OutlineSubjectPage subject={subject} />,
        };
    }

    if (subject.kind === 'full') {
        const [, section, slug, extra] = segments;
        if (section === 'handbook') {
            const hb = subject.handbook;
            if (!hb) return { subject, node: <NotFound /> };
            return {
                subject,
                node: (
                    <AsyncDoc load={hb.load}>
                        {(doc) => {
                            if (!slug) return <HandbookIndex subject={subject} handbook={doc} />;
                            const found = doc.sections.find((item) => item.slug === slug);
                            return found ? <HandbookSectionPage subject={subject} handbook={doc} section={found} /> : <NotFound />;
                        }}
                    </AsyncDoc>
                ),
            };
        }
        if (section === 'cheatsheet' && subject.id === 'saad') {
            return { subject, node: <CheatSheetPage sheet={gitCheatsheet} /> };
        }
        if (section === 'functions') {
            return { subject, node: <FunctionsRefPage subjectId={subject.id} /> };
        }
        if (section === 'labs-guide') {
            const lab = subject.labsDoc;
            return {
                subject,
                node: lab ? (
                    <AsyncDoc load={lab.load}>
                        {(doc) => <OsModulesPage modules={doc} subjectId={subject.id} only={slug} />}
                    </AsyncDoc>
                ) : <NotFound />,
            };
        }
        if (section === 'modules') {
            const osm = subject.modules;
            return {
                subject,
                node: osm ? <AsyncDoc load={osm.load}>{(doc) => <OsModulesPage modules={doc} />}</AsyncDoc> : <NotFound />,
            };
        }
        if (section === 'revision') {
            const rev = subject.revision;
            return {
                subject,
                node: rev ? <AsyncDoc load={rev.load}>{(doc) => <RevisionPage subject={subject} revision={doc} />}</AsyncDoc> : <NotFound />,
            };
        }
        if (section === 'lectures') return { subject, node: <LecturesIndex subject={subject} /> };
        if (section === 'sheets') {
            const has = subject.kind === 'full' && subject.sheets.length > 0;
            return { subject, node: has ? <SheetsIndex subject={subject} /> : <NotFound /> };
        }
        if (section === 'labs') {
            const has = subject.kind === 'full' && subject.labs.length > 0;
            return { subject, node: has ? <LabsIndex subject={subject} /> : <NotFound /> };
        }
        if (section === 'lecture' && slug) {
            const lesson = lessonFor(subject.id, slug);
            if (lesson) {
                const back = { href: `/${subject.id}/lectures`, label: 'كل المحاضرات' };
                const summary = summaryFor(subject.id, lesson.slug);
                return {
                    subject,
                    node:
                        extra === 'review' ? (
                            <ReviewPage subject={subject} lesson={lesson} />
                        ) : extra === 'summary' && summary ? (
                            <SummaryPage subject={subject} summary={summary} />
                        ) : (
                            <LessonPage
                                subject={subject}
                                lesson={lesson}
                                back={back}
                                reviewHref={`/${subject.id}/lecture/${lesson.slug}/review`}
                                summaryHref={summary ? `/${subject.id}/lecture/${lesson.slug}/summary` : undefined}
                            />
                        ),
                };
            }
            const index = subject.lectures.findIndex((lecture) => lecture.slug === slug);
            const lecture = subject.lectures[index];
            if (!lecture) return { subject, node: <NotFound /> };
            return {
                subject,
                node: (
                    <LecturePage
                        subject={subject}
                        lecture={lecture}
                        prev={subject.lectures[index - 1]}
                        next={subject.lectures[index + 1]}
                    />
                ),
            };
        }
        if (section === 'sheet' && slug) {
            const sheet = subject.sheets.find((item) => item.slug === slug);
            return { subject, node: sheet ? <SheetPage subject={subject} sheet={sheet} /> : <NotFound /> };
        }
        if (section === 'lab' && slug) {
            const lab = subject.labs.find((item) => item.slug === slug);
            const task = segments[3];
            return { subject, node: lab ? <LabPage subject={subject} lab={lab} task={task} /> : <NotFound /> };
        }
        if (subject.groups?.length) {
            const grouped = {
                id: subject.id,
                name: subject.name,
                sourceNote: subject.sourceNote,
                groups: subject.groups,
                labsDoc: subject.labsDoc,
            };
            if (section === 'g' && slug) return { subject, node: <GroupIndex subject={grouped} groupKey={slug} /> };
            if (section === 'doc' && slug) {
                for (const group of subject.groups) {
                    const item = group.items.find((entry) => entry.id === slug);
                    if (item) return { subject, node: <OutlineDocPage subject={grouped} item={item} /> };
                }
            }
        }
        return { subject, node: <NotFound /> };
    }

    const [, section, value, extra] = segments;
    if (section === 'commands' && subject.id === 'network') {
        return { subject, node: <NetworkCommandsPage subjectId={subject.id} /> };
    }
    if (section === 'exams' && subject.id === 'network') {
        return { subject, node: <NetworkExamsPage subjectId={subject.id} /> };
    }
    if (section === 'cheatsheet' && subject.id === 'saad') {
        return { subject, node: <CheatSheetPage sheet={gitCheatsheet} /> };
    }
    if (section === 'labs-guide') {
        const labsDoc = subject.labsDoc;
        return {
            subject,
            node: labsDoc ? (
                <AsyncDoc load={labsDoc.load}>
                    {(doc) => <OsModulesPage modules={doc} subjectId={subject.id} only={value} />}
                </AsyncDoc>
            ) : <NotFound />,
        };
    }
    if (section === 'lesson' && value) {
        const lesson = lessonFor(subject.id, value);
        if (!lesson) return { subject, node: <NotFound /> };
        const deckId = Object.keys(lessonDeck).find((key) => key === `${subject.id}/${lessonDeck[key]}` && lessonDeck[key] === value);
        const itemId = deckId ? deckId.split('/')[1] : '';
        const summary = summaryFor(subject.id, lesson.slug);
        return {
            subject,
            node:
                extra === 'review' ? (
                    <ReviewPage subject={subject} lesson={lesson} />
                ) : extra === 'summary' && summary ? (
                    <SummaryPage subject={subject} summary={summary} />
                ) : (
                    <LessonPage
                        subject={subject}
                        lesson={lesson}
                        back={{ href: `/${subject.id}/doc/${itemId}`, label: `محاضرة ${lesson.num}` }}
                        reviewHref={`/${subject.id}/lecture/${lesson.slug}/review`}
                        summaryHref={summary ? `/${subject.id}/lecture/${lesson.slug}/summary` : undefined}
                    />
                ),
        };
    }
    if (section === 'g' && value) {
        return { subject, node: <GroupIndex subject={subject} groupKey={value} /> };
    }
    if (section === 'doc' && value) {
        for (const group of subject.groups) {
            const item = group.items.find((entry) => entry.id === value);
            if (item)
                return {
                    subject,
                    node: (
                        <OutlineDocPage subject={subject} item={item} lesson={lessonForDeck(subject.id, item.id)} />
                    ),
                };
        }
    }
    return { subject, node: <NotFound /> };
}

export function App() {
    const path = usePath();
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const [collapsed, setCollapsed] = React.useState<boolean>(() => readSidebar());
    const toggleSidebar = React.useCallback(() => {
        if (window.matchMedia('(max-width: 1080px)').matches) {
            setSidebarOpen((value) => !value);
            return;
        }
        setCollapsed((value) => {
            const next = !value;
            try {
                localStorage.setItem(SIDE_KEY, next ? 'hidden' : 'shown');
            } catch {
                /* ignore */
            }
            return next;
        });
    }, []);
    const [searchOpen, setSearchOpen] = React.useState(false);
    const { subject, node } = renderRoute(path);

    /* The subject sets the page's accent, so every subject reads as its own colour. */
    React.useEffect(() => {
        document.documentElement.setAttribute('data-subject', subject ? subject.id : 'home');
    }, [subject]);

    React.useEffect(() => {
        setSidebarOpen(false);
        const anchor = takePendingAnchor();
        if (anchor) {
            const timer = window.setTimeout(() => scrollToId(anchor), 80);
            return () => window.clearTimeout(timer);
        }
        scrollPaneTop();
    }, [path]);

    /* The drawer covers the page on small screens: freeze the page behind it and
       let Escape close it, the way a real sheet behaves. */
    React.useEffect(() => {
        document.body.classList.toggle('side-open', sidebarOpen);
        if (!sidebarOpen) return () => document.body.classList.remove('side-open');
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSidebarOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.classList.remove('side-open');
        };
    }, [sidebarOpen]);

    React.useEffect(() => {
        const isTyping = (target: EventTarget | null) => {
            const el = target as HTMLElement | null;
            if (!el) return false;
            return el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable;
        };
        const onKey = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setSearchOpen((value) => !value);
                return;
            }
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            if (event.key === '/' && !isTyping(event.target)) {
                event.preventDefault();
                setSearchOpen(true);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <>
            <Navbar
                subject={subject}
                onOpenSearch={() => setSearchOpen(true)}
                onToggleSidebar={toggleSidebar}
                sidebarHidden={collapsed}
            />
            <a className="skip-link" href="#main">تخطَّ إلى المحتوى</a>
            <div className="layout" data-side={collapsed ? 'hidden' : 'shown'}>
                <Sidebar subject={subject} path={path} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                {sidebarOpen ? <div className="backdrop" onClick={() => setSidebarOpen(false)} /> : null}
                <main className="main" id="main" tabIndex={-1}>
                    <div className="page">{node}</div>
                </main>
            </div>
            <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
    );
}
