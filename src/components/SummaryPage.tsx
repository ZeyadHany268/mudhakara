import React from 'react';
import type { LectureSummary, SumBranch } from '../content/saadSummary';
import type { Subject } from '../site-types';
import { rich } from './Blocks';
import { Link, scrollToId } from '../router';

/**
 * The quick summary: one page per lecture, four fixed slots and a self-test.
 * Everything is DOM and inline SVG, so the map stays sharp, follows the theme
 * tokens in both modes, and reflows instead of shrinking on a phone.
 */

const ARABIC = /[\u0600-\u06FF]/;

/**
 * Text inside the map and the other dense cards. A line with no Arabic letters
 * gets its own LTR base direction, so separators like · and : keep their place
 * and no Latin word can be reordered or split by the RTL card around it.
 */
function sumText(text: string): React.ReactNode {
    if (ARABIC.test(text) || text.includes('**') || text.includes('`')) return rich(text);
    /* keep the · separator on the line of the word before it, so a wrapped
       line never opens with a lone dot */
    const kept = text.replace(/ · /g, '\u00A0· ');
    return (
        <span className="sum-ltr" dir="ltr">
            {kept}
        </span>
    );
}

/** A full subject keeps its lectures under /lecture, an outline subject under /lesson. */
function lectureBase(subject: Subject): string {
    return `/${subject.id}/${subject.kind === 'full' ? 'lecture' : 'lesson'}`;
}

function Hero({ subject, summary }: { subject: Subject; summary: LectureSummary }) {
    return (
        <header className="hb-hero rv-hero">
            <span className="hb-ghost" aria-hidden="true">
                {`L${summary.num}`}
            </span>
            <div className="hb-hero-body">
                <div className="hb-kicker">{`${subject.id.toUpperCase()} · LECTURE ${summary.num} · ملخص سريع`}</div>
                <h1 className="hb-title">{summary.titleAr}</h1>
                <p className="hb-source">
                    الفكرة الكبيرة، النقاط اللي تهم، خريطة المفاهيم، واللي يثبتها — صفحة واحدة تتقري في أقل من دقيقة.
                </p>
                <nav className="rv-jump" aria-label="أقسام الملخص">
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('sum-idea')}>
                        <b>00</b> الفكرة الكبيرة
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('sum-points')}>
                        <b>01</b> النقاط
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('sum-map')}>
                        <b>02</b> الخريطة
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('sum-stick')}>
                        <b>03</b> اللي يثبتها
                    </button>
                    <button type="button" className="rv-jumpchip" onClick={() => scrollToId('sum-quiz')}>
                        <b>04</b> اختبر نفسك
                    </button>
                </nav>
                <div className="sec-actions">
                    <Link className="btn btn--soft" to={`${lectureBase(subject)}/${summary.slug}`}>
                        الشرح الكامل
                    </Link>
                    <Link className="btn btn--soft" to={`${lectureBase(subject)}/${summary.slug}/review`}>
                        ورقة المراجعة الكاملة
                    </Link>
                </div>
            </div>
        </header>
    );
}

function Head({ n, title }: { n: string; title: string }) {
    return (
        <div className="rv-lhead">
            <span className="rv-lnum">{n}</span>
            <h2 className="rv-h2">{title}</h2>
        </div>
    );
}

function Branch({ branch }: { branch: SumBranch }) {
    return (
        <li className="sum-branch">
            <div className="sum-node">
                <span className="sum-tag">{branch.tag}</span>
                <b>{sumText(branch.title)}</b>
                <em>{sumText(branch.sub)}</em>
                {branch.items?.length ? (
                    <ul className="sum-items">
                        {branch.items.map((item, i) => (
                            <li key={i}>{sumText(item)}</li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </li>
    );
}

function Map({ summary }: { summary: LectureSummary }) {
    const { hub, branches } = summary.map;
    const { note, nodes } = summary.arc;
    return (
        <>
            <figure className="sum-map">
                <div className="sum-hub">
                    <span>{hub.label}</span>
                    <b>{sumText(hub.title)}</b>
                    <p>{sumText(hub.sub)}</p>
                </div>
                <ul className="sum-branches">
                    {branches.map((branch) => (
                        <Branch key={branch.tag} branch={branch} />
                    ))}
                </ul>
            </figure>

            <div className="sum-arc">
                <p className="sum-arcnote">{sumText(note)}</p>
                <div className="sum-arcrow">
                    {nodes.map((node, i) => (
                        <React.Fragment key={node.num}>
                            {i > 0 ? (
                                <span className="sum-arcsep" aria-hidden="true">
                                    <svg viewBox="0 0 30 12" width="30" height="12" fill="none">
                                        <path d="M30 6H5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                                        <path
                                            d="M9 2 5 6l4 4"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </span>
                            ) : null}
                            <span className={`sum-arcnode${node.here ? ' is-here' : ''}`}>
                                <span className="sum-arcnum">{node.num}</span>
                                <b>{sumText(node.title)}</b>
                                <em>{sumText(node.note)}</em>
                            </span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </>
    );
}

export function SummaryPage({ subject, summary }: { subject: Subject; summary: LectureSummary }) {
    return (
        <article className="hb sum">
            <Hero subject={subject} summary={summary} />

            <section className="rv-layer" id="sum-idea">
                <Head n="00" title="الفكرة الكبيرة" />
                <p className="sum-idea">{rich(summary.bigIdea)}</p>
            </section>

            <section className="rv-layer" id="sum-points">
                <Head n="01" title="النقاط اللي تهم" />
                <ol className="sum-points">
                    {summary.points.map((point, i) => (
                        <li key={i}>
                            <span className="sum-pnum">{String(i + 1).padStart(2, '0')}</span>
                            <span>{rich(point)}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="rv-layer" id="sum-map">
                <Head n="02" title="الخريطة" />
                <p className="rv-note">الفكرة في النص، وحواليها أجزاء المحاضرة. والرابط تحت بيقول المحاضرة دي فين من اللي قبلها.</p>
                <Map summary={summary} />
            </section>

            <section className="rv-layer" id="sum-stick">
                <Head n="03" title="اللي يثبتها" />
                <div className="sum-stick">
                    <div className="sum-card">
                        <span className="sum-ctitle">فروق تثبّت</span>
                        <ul className="sum-contrasts">
                            {summary.stick.contrasts.map((row) => (
                                <li key={`${row.a}-${row.b}`}>
                                    <span className="sum-cpair">
                                        <b>{sumText(row.a)}</b>
                                        <i>≠</i>
                                        <b>{sumText(row.b)}</b>
                                    </span>
                                    <span className="sum-cline">{rich(row.line)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="sum-card">
                        <span className="sum-ctitle">تشبيه</span>
                        <p className="sum-cbody">{rich(summary.stick.analogy)}</p>
                    </div>

                    <div className="sum-card sum-card--warn">
                        <span className="sum-ctitle">الغلطة الشائعة</span>
                        <p className="sum-cbody">{rich(summary.stick.mistake)}</p>
                    </div>

                    <div className="sum-card">
                        <span className="sum-ctitle">أسئلة الدكتور</span>
                        <div className="sum-qa">
                            {summary.stick.questions.map((qa, i) => (
                                <details className="qa" key={i}>
                                    <summary>{rich(qa.q)}</summary>
                                    <p>{sumText(qa.a)}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="rv-layer" id="sum-quiz">
                <Head n="04" title="اختبر نفسك" />
                <p className="rv-note">جاوب بصوت عالي قبل ما تفتح. اللي تلاقيه مش طالع، ده اللي ترجعله.</p>
                <div className="sum-qa sum-qa--quiz">
                    {summary.quiz.map((qa, i) => (
                        <details className="qa" key={i}>
                            <summary>
                                <span className="sum-qnum">{String(i + 1).padStart(2, '0')}</span>
                                {rich(qa.q)}
                            </summary>
                            <p>{sumText(qa.a)}</p>
                        </details>
                    ))}
                </div>
            </section>

            <nav className="pager">
                <Link className="pager-link" to={`${lectureBase(subject)}/${summary.slug}`}>
                    <span>رجوع</span>
                    <b>الشرح الكامل</b>
                </Link>
                <Link className="pager-link is-next" to={`${lectureBase(subject)}/${summary.slug}/review`}>
                    <span>محتاج أعمق؟</span>
                    <b>ورقة المراجعة الكاملة</b>
                </Link>
            </nav>
        </article>
    );
}
