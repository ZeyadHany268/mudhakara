import React from 'react';
import { networkExams, type NeQuestion, type NeStep } from '../content/networkExams';
import { rich } from './Blocks';
import { Link } from '../router';

function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hit(question: NeQuestion, query: string) {
    const hay = [
        question.label,
        question.title,
        question.summary,
        ...question.topics,
        ...question.steps.map((step) => `${step.text} ${(step.cmds || []).join(' ')} ${step.note || ''}`),
        ...(question.notes || []),
    ]
        .join(' ')
        .toLowerCase();
    return hay.includes(query);
}

function StepRow({ step, n }: { step: NeStep; n: number }) {
    return (
        <li className="nc-step">
            <span className="nc-stepnum">{n}</span>
            <div className="nc-stepbody">
                <p className="nc-steptext">{rich(step.text)}</p>
                {step.cmds && step.cmds.length ? (
                    <figure className="hb-code">
                        <div className="hb-code-bar" aria-hidden="true" />
                        <pre dir="ltr">{step.cmds.join('\n')}</pre>
                    </figure>
                ) : null}
                {step.note ? <p className="ne-note">{rich(step.note)}</p> : null}
            </div>
        </li>
    );
}

function QuestionCard({
    question,
    onZoom,
}: {
    question: NeQuestion;
    onZoom: (image: { src: string; alt: string }) => void;
}) {
    return (
        <article className="fn-card nc-card ne-card" id={question.id}>
            <header className="nc-head">
                <div className="ne-tags">
                    <span className="ne-q">{question.label}</span>
                    {question.topics.map((topic) => (
                        <span className="ne-tag" key={topic}>
                            {topic}
                        </span>
                    ))}
                </div>
                <h2 className="nc-title ne-title">{question.title}</h2>
            </header>

            <p className="nc-goal">{rich(question.summary)}</p>

            <figure className="ne-paper">
                <button
                    type="button"
                    className="ne-paperbtn"
                    onClick={() => onZoom({ src: question.image.src, alt: question.image.alt })}
                    aria-label={`تكبير صورة ${question.label}`}
                >
                    <img
                        src={question.image.src}
                        alt={question.image.alt}
                        width={question.image.w}
                        height={question.image.h}
                        loading="lazy"
                        decoding="async"
                    />
                </button>
                <figcaption className="ne-paperhint">دوس على الصورة تكبّرها · ورقة الامتحان زي ما هي</figcaption>
            </figure>

            <p className="ne-sollabel">الحل</p>
            <ol className="nc-steps">
                {question.steps.map((step, i) => (
                    <StepRow key={i} step={step} n={i + 1} />
                ))}
            </ol>

            {question.notes && question.notes.length ? (
                <ul className="fn-notes nc-notes">
                    {question.notes.map((note, i) => (
                        <li key={i}>{rich(note)}</li>
                    ))}
                </ul>
            ) : null}
        </article>
    );
}

export function NetworkExamsPage({ subjectId }: { subjectId: string }) {
    const doc = networkExams;
    const ordered = React.useMemo(
        () =>
            [...doc.questions].sort(
                (a, b) => Number(a.label.replace(/\D/g, '')) - Number(b.label.replace(/\D/g, '')),
            ),
        [doc],
    );
    const [raw, setRaw] = React.useState('');
    const [zoom, setZoom] = React.useState<{ src: string; alt: string } | null>(null);
    const query = raw.trim().toLowerCase();

    React.useEffect(() => {
        if (!zoom) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setZoom(null);
        };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [zoom]);

    const shown = query ? ordered.filter((question) => hit(question, query)) : ordered;
    const total = doc.questions.length;

    return (
        <article className="hb fn-page nc-page ne-page">
            <header className="hb-hero">
                <span className="hb-ghost" aria-hidden="true">NET</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">{doc.titleEn}</div>
                    <h1 className="hb-title">{doc.titleAr}</h1>
                    <p className="hb-source">{doc.intro}</p>

                    <nav className="rv-jump" aria-label="الأسئلة">
                        {ordered.map((question) => (
                            <button key={question.id} type="button" className="rv-jumpchip" onClick={() => jump(question.id)}>
                                <b>{question.label.replace('Question ', 'Q')}</b>
                            </button>
                        ))}
                    </nav>

                    <div className="fn-filter">
                        <input
                            type="search"
                            value={raw}
                            onChange={(event) => setRaw(event.target.value)}
                            placeholder="دوّر على حاجة… مثال: ftp أو ospf أو dhcp"
                            aria-label="بحث في الأسئلة والحلول"
                        />
                        <span className="fn-count">
                            {query ? `${shown.length} من ${total} سؤال` : `${total} أسئلة`}
                        </span>
                    </div>
                </div>
            </header>

            {shown.map((question) => (
                <QuestionCard key={question.id} question={question} onZoom={setZoom} />
            ))}

            {!shown.length ? (
                <p className="fn-empty">
                    مفيش سؤال فيه الكلمة دي. جرّب كلمة تانية، أو امسح البحث يرجع السبعة.
                </p>
            ) : null}

            <footer className="fn-foot">
                <p>{doc.sourceNote}</p>
                <p>
                    أوامر اللابات كاملة: <Link to={`/${subjectId}/commands`}>صفحة الأوامر</Link> · شرح كل لاب:{' '}
                    <Link to={`/${subjectId}/labs-guide`}>صفحة اللابات</Link>
                </p>
            </footer>

            {zoom ? (
                <div
                    className="ne-zoom"
                    role="dialog"
                    aria-modal="true"
                    aria-label={zoom.alt}
                    onClick={() => setZoom(null)}
                >
                    <button type="button" className="ne-zoomclose" onClick={() => setZoom(null)}>
                        إغلاق
                    </button>
                    <img src={zoom.src} alt={zoom.alt} />
                </div>
            ) : null}
        </article>
    );
}
