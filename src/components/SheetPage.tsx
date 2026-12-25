import React from 'react';
import type { Lab, Sheet } from '../content/types';
import type { FullSubject } from '../site-types';
import { BlockList } from '../components/Blocks';
import { LessonBlock } from './LessonPage';
import { rich } from './Blocks';
import { Prose } from './Prose';
import { bidi } from '../bidi';
import { Link, scrollToId } from '../router';
import { AskButton, blocksText } from './AskButton';

export function SheetPage({ subject, sheet }: { subject: FullSubject; sheet: Sheet }) {
    return (
        <article className="prose">
            <header className="page-head">
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/sheets`}>الشيتات</Link>
                    <span>/</span>
                    <span>{`شيت ${sheet.num}`}</span>
                </div>
                <h1>{sheet.titleAr}</h1>
                <p className="sub">{sheet.titleEn}</p>
                <div className="page-meta">
                    <span>
                        <b>{sheet.problems.length}</b> مسألة محلولة
                    </span>
                </div>
            </header>

            <div className="callout">
                <b>المصدر</b>
                {bidi(`${sheet.source} — ${sheet.covers}`)}
            </div>


            <nav className="chips" aria-label="مسائل الشيت">
                {sheet.problems.map((p) => (
                    <button key={p.n} type="button" className="chip" onClick={() => scrollToId(`p-${p.n}`)}>
                        {`مسألة ${p.n}`}
                    </button>
                ))}
            </nav>

            {sheet.problems.map((p) => (
                <section id={`p-${p.n}`} className="section" key={p.n}>
                    <h2>{`مسألة ${p.n}`}</h2>
                    <Prose text={p.q} />
                    {p.qBlocks && <BlockList blocks={p.qBlocks} />}
                    <p className="idea">{rich(`الفكرة: ${p.idea}`)}</p>
                    <ol>
                        {p.steps.map((step, i) => (
                            <li key={i}>{rich(step)}</li>
                        ))}
                    </ol>
                    <div className="callout">
                        <b>الإجابة</b>
                        <Prose text={p.answer} />
                        {p.answerBlocks && <BlockList blocks={p.answerBlocks} />}
                    </div>
                </section>
            ))}

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/sheets`}>
                    <span>رجوع</span>
                    <b>كل الشيتات</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}

export function LabPage({ subject, lab, task }: { subject: FullSubject; lab: Lab; task?: string }) {
    const active = lab.tasks.find((item) => String(item.n) === task) ?? null;
    const shown = active ? [active] : lab.tasks;
    return (
        <article className="prose">
            <header className="book-hero">
                <span className="ghost" aria-hidden="true">
                    {lab.num}
                </span>
                <div className="crumb">
                    <Link to={`/${subject.id}`}>{subject.name}</Link>
                    <span>/</span>
                    <Link to={`/${subject.id}/labs`}>اللابات</Link>
                    <span>/</span>
                    <span>{`لاب ${lab.num}`}</span>
                </div>
                <p className="kick">{`لاب ${lab.num} · ${subject.name}`}</p>
                <h1>{lab.titleAr}</h1>
                <p className="en">{lab.titleEn}</p>
                <div className="page-meta">
                    <span>{lab.language}</span>
                    <span>
                        <b>{lab.tasks.length}</b> تاسكات
                    </span>
                </div>
                <div className="sec-actions">
                    <AskButton title={lab.titleAr} text={blocksText([lab.introBlocks, lab.goal])} label="اسأل عن اللاب" />
                </div>
            </header>

            <div className="callout">
                <b>المصدر</b>
                {bidi(`${lab.source} — ${lab.goal}`)}
            </div>

            {!active && lab.introBlocks?.length ? (
                <section className="section">
                    {lab.introBlocks.map((block, bi) => (
                        <LessonBlock key={bi} block={block} />
                    ))}
                </section>
            ) : null}


            {shown.map((t) => (
                <section id={`t-${t.n}`} className="section" key={t.n}>
                    <p className="sec-label">{`تاسك ${t.n}`}</p>
                    <h2>{t.title}</h2>
                    {t.blocks.map((block, bi) => (
                        <LessonBlock key={bi} block={block} />
                    ))}
                    {t.fix ? (
                        <p className="fix">
                            <span className="fix-label">الجملة اللي تثبّت الفكرة</span>
                            {rich(t.fix)}
                        </p>
                    ) : null}
                </section>
            ))}

            {!active ? (
            <section id="gotchas" className="section">
                <div className="section-rule" />
                <p className="sec-label">قبل التسليم</p>
                <h2>أخطاء بتتكرر</h2>
                <ul>
                    {lab.gotchas.map((g, i) => (
                        <li key={i}>{g}</li>
                    ))}
                </ul>
            </section>
            ) : null}

            <nav className="pager">
                <Link className="pager-link" to={`/${subject.id}/labs`}>
                    <span>رجوع</span>
                    <b>كل اللابات</b>
                </Link>
                <span />
            </nav>
        </article>
    );
}
