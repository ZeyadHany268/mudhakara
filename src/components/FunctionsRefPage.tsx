import React from 'react';
import { osFunctions, type FnEntry, type FnLab } from '../content/osFunctions';
import { rich } from './Blocks';
import { Link } from '../router';

const TAGS: Record<string, string> = {
    given: 'كود جاهز',
    write: 'بتكتبها انت',
};

const SHORT: Record<string, string> = {
    lab1: 'البيئة والـ Shell',
    lab2: 'التعامل مع الذاكرة',
    lab3: 'الـ Paging',
    lab4: 'مساحة المستخدم',
    lab5: 'تمرين',
    lab6: 'تشغيل البرامج',
};

/**
 * The page keeps only what he writes by hand in the lab, plus the one function
 * that comes right before it in the same lab (the thing it builds on).
 */
function handsOnOnly(lab: FnLab): FnLab {
    const keep = new Set<number>();
    lab.functions.forEach((fn, i) => {
        if (fn.tag !== 'write') return;
        if (i > 0) keep.add(i - 1);
        keep.add(i);
    });
    return { ...lab, functions: lab.functions.filter((_, i) => keep.has(i)) };
}

function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function anchor(name: string, index: number) {
    return `fn-${name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()}-${index}`;
}

function hit(fn: FnEntry, q: string) {
    const hay = [fn.name, fn.cmd || '', fn.sig, fn.what, fn.file, fn.ret, ...fn.notes, fn.code || '']
        .join(' ')
        .toLowerCase();
    return hay.includes(q);
}

function FunctionCard({ fn, index }: { fn: FnEntry; index: number }) {
    return (
        <article className="fn-card" id={anchor(fn.name, index)}>
            <header className="fn-head">
                <h3 className="fn-name" dir="ltr">{fn.name}</h3>
                {fn.cmd ? <code className="fn-cmd" dir="ltr">{fn.cmd}</code> : null}
                <span className={`fn-tag fn-tag--${fn.tag}`}>{TAGS[fn.tag] || fn.tag}</span>
            </header>

            <p className="fn-sig" dir="ltr"><code>{fn.sig}</code></p>
            <p className="fn-what">{rich(fn.what)}</p>

            {fn.params.length ? (
                <div className="fn-params">
                    <h4>الـ parameters</h4>
                    <ul>
                        {fn.params.map(([name, desc]) => (
                            <li key={name}>
                                <code dir="ltr">{name}</code>
                                <span>{rich(desc)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}

            {fn.ret ? (
                <p className="fn-ret"><b>الـ return:</b> {rich(fn.ret)}</p>
            ) : null}

            {fn.code ? (
                <figure className="hb-code">
                    <div className="hb-code-bar" aria-hidden="true" />
                    <pre dir="ltr">{fn.code}</pre>
                </figure>
            ) : null}

            {fn.notes.length ? (
                <ul className="fn-notes">
                    {fn.notes.map((note, i) => (
                        <li key={i}>{rich(note)}</li>
                    ))}
                </ul>
            ) : null}

            <p className="fn-file" dir="ltr">{fn.file}</p>
        </article>
    );
}

export function FunctionsRefPage({ subjectId }: { subjectId: string }) {
    const doc = osFunctions;
    const [raw, setRaw] = React.useState('');
    const query = raw.trim().toLowerCase();

    const trimmed: FnLab[] = doc.labs.map(handsOnOnly).filter((lab) => lab.functions.length > 0);

    const labs: FnLab[] = trimmed
        .map((lab) => ({
            ...lab,
            functions: query ? lab.functions.filter((fn) => hit(fn, query)) : lab.functions,
        }))
        .filter((lab) => lab.functions.length > 0);

    const total = trimmed.reduce((n, lab) => n + lab.functions.length, 0);
    const shown = labs.reduce((n, lab) => n + lab.functions.length, 0);

    return (
        <article className="hb fn-page">
            <header className="hb-hero">
                <span className="hb-ghost" aria-hidden="true">OS</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">{doc.titleEn}</div>
                    <h1 className="hb-title">{doc.titleAr}</h1>
                    <p className="hb-source">{doc.intro}</p>

                    <nav className="rv-jump" aria-label="اللابات">
                        {trimmed.map((lab) => (
                            <button
                                key={lab.id}
                                type="button"
                                className="rv-jumpchip"
                                onClick={() => jump(lab.id)}
                            >
                                <b>{lab.num}</b> {SHORT[lab.id] || lab.title}
                            </button>
                        ))}
                    </nav>

                    <div className="fn-filter">
                        <input
                            type="search"
                            value={raw}
                            onChange={(event) => setRaw(event.target.value)}
                            placeholder="دوّر على دالة أو أمر… مثال: env_free أو sm"
                            aria-label="بحث في الدوال"
                        />
                        <span className="fn-count">
                            {query ? `${shown} من ${total} دالة` : `${total} دالة`}
                        </span>
                    </div>
                </div>
            </header>

            {labs.map((lab) => (
                <section className="fn-lab" id={lab.id} key={lab.id}>
                    <div className="fn-labhead">
                        <span className="fn-labnum">{lab.num}</span>
                        <div>
                            <h2 className="fn-labtitle">{lab.title}</h2>
                            <p className="fn-labsub">{lab.subtitle}</p>
                        </div>
                    </div>

                    <nav className="fn-quick" aria-label={`دوال ${lab.title}`}>
                        {lab.functions.map((fn, i) => (
                            <button
                                key={fn.name + i}
                                type="button"
                                dir="ltr"
                                onClick={() => jump(anchor(fn.name, i))}
                            >
                                {fn.cmd || fn.name.replace(/\(\)$/, '')}
                            </button>
                        ))}
                    </nav>

                    {lab.functions.map((fn, i) => (
                        <FunctionCard key={fn.name + i} fn={fn} index={i} />
                    ))}
                </section>
            ))}

            {!labs.length ? (
                <p className="fn-empty">
                    مفيش دالة بالاسم ده. جرّب كلمة تانية، أو امسح البحث ترجع كل الدوال.
                </p>
            ) : null}

            <footer className="fn-foot">
                <p>{doc.sourceNote}</p>
                <p>
                    الشرح الكامل لكل لاب: <Link to={`/${subjectId}/labs`}>صفحة اللابات</Link>
                </p>
            </footer>
        </article>
    );
}
