import React from 'react';
import { networkCommands, type NcExercise, type NcLab } from '../content/networkCommands';
import { rich } from './Blocks';
import { Link } from '../router';

function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function exAnchor(labId: string, index: number) {
    return `ex-${labId}-${index}`;
}

function hit(exercise: NcExercise, query: string) {
    const hay = [
        exercise.title,
        exercise.goal,
        exercise.topology || '',
        ...exercise.steps.map((step) => `${step.text} ${(step.cmds || []).join(' ')}`),
        ...(exercise.notes || []),
    ]
        .join(' ')
        .toLowerCase();
    return hay.includes(query);
}

function StepRow({ step, n }: { step: { text: string; cmds?: string[] }; n: number }) {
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
            </div>
        </li>
    );
}

function ExerciseCard({ labId, exercise, index }: { labId: string; exercise: NcExercise; index: number }) {
    return (
        <article className="fn-card nc-card" id={exAnchor(labId, index)}>
            <header className="nc-head">
                <h3 className="nc-title">{rich(exercise.title)}</h3>
            </header>

            <p className="nc-goal">{rich(exercise.goal)}</p>

            {exercise.topology ? (
                <p className="fn-sig nc-topo" dir="ltr">
                    <code>{exercise.topology}</code>
                </p>
            ) : null}

            {exercise.images && exercise.images.length ? (
                <div className="nc-topoimg">
                    {exercise.images.map((image) => (
                        <figure key={image.src + image.alt}>
                            <a href={image.src} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    width={image.w}
                                    height={image.h}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>
                            <figcaption className="nc-topohint">اسحب الصورة أو دوس عليها تكبير</figcaption>
                        </figure>
                    ))}
                </div>
            ) : null}

            <ol className="nc-steps">
                {exercise.steps.map((step, i) => (
                    <StepRow key={i} step={step} n={i + 1} />
                ))}
            </ol>

            {exercise.notes && exercise.notes.length ? (
                <ul className="fn-notes nc-notes">
                    {exercise.notes.map((note, i) => (
                        <li key={i}>{rich(note)}</li>
                    ))}
                </ul>
            ) : null}
        </article>
    );
}

export function NetworkCommandsPage({ subjectId }: { subjectId: string }) {
    const doc = networkCommands;
    const [raw, setRaw] = React.useState('');
    const query = raw.trim().toLowerCase();

    const labs: NcLab[] = doc.labs
        .map((lab) => ({
            ...lab,
            exercises: query ? lab.exercises.filter((exercise) => hit(exercise, query)) : lab.exercises,
        }))
        .filter((lab) => lab.exercises.length > 0);

    const total = doc.labs.reduce((n, lab) => n + lab.exercises.length, 0);
    const shown = labs.reduce((n, lab) => n + lab.exercises.length, 0);

    return (
        <article className="hb fn-page nc-page">
            <header className="hb-hero">
                <span className="hb-ghost" aria-hidden="true">NET</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">{doc.titleEn}</div>
                    <h1 className="hb-title">{doc.titleAr}</h1>
                    <p className="hb-source">{doc.intro}</p>

                    <nav className="rv-jump" aria-label="اللابات">
                        {doc.labs.map((lab) => (
                            <button key={lab.id} type="button" className="rv-jumpchip" onClick={() => jump(lab.id)}>
                                <b>Lab {lab.num}</b>
                            </button>
                        ))}
                    </nav>

                    <div className="fn-filter">
                        <input
                            type="search"
                            value={raw}
                            onChange={(event) => setRaw(event.target.value)}
                            placeholder="دوّر على أمر… مثال: ip route-static أو ospf أو vlan"
                            aria-label="بحث في الأوامر"
                        />
                        <span className="fn-count">
                            {query ? `${shown} من ${total} تمرين` : `${total} تمرين`}
                        </span>
                    </div>
                </div>
            </header>

            {labs.map((lab) => (
                <section className="fn-lab nc-lab" id={lab.id} key={lab.id}>
                    <div className="fn-labhead">
                        <span className="fn-labnum">Lab {lab.num}</span>
                        <div>
                            <h2 className="fn-labtitle">{lab.title}</h2>
                            <p className="fn-labsub">{rich(lab.subtitle)}</p>
                        </div>
                    </div>

                    <nav className="fn-quick" aria-label={`تمارين ${lab.title}`}>
                        {lab.exercises.map((exercise, i) => (
                            <button
                                key={exercise.title + i}
                                type="button"
                                onClick={() => jump(exAnchor(lab.id, i))}
                            >
                                {exercise.title.split('—')[0].trim()}
                            </button>
                        ))}
                    </nav>

                    {lab.exercises.map((exercise, i) => (
                        <ExerciseCard key={exercise.title + i} labId={lab.id} exercise={exercise} index={i} />
                    ))}
                </section>
            ))}

            {!labs.length ? (
                <p className="fn-empty">
                    مفيش أمر بالاسم ده. جرّب كلمة تانية، أو امسح البحث يرجع كل التمارين.
                </p>
            ) : null}

            <footer className="fn-foot">
                <p>{doc.sourceNote}</p>
                <p>
                    شرح كل لاب بأقسامه: <Link to={`/${subjectId}/labs-guide`}>صفحة اللابات</Link>
                </p>
            </footer>
        </article>
    );
}
