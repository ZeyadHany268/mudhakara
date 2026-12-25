import React from 'react';
import type { Handbook, HbBlock, HbSection } from '../content/handbook-types';
import type { FullSubject } from '../site-types';
import { rich } from './Blocks';
import { Link, scrollToId } from '../router';
import { AskButton, blocksText } from './AskButton';

/** The seven task chips that sit in every hero, with the current section lit. */
function Chips({ active }: { active: number }) {
    return (
        <div className="hb-chips" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
                <span key={i} className={`hb-chip${i + 1 === active ? ' is-on' : ''}`}>
                    {String(i + 1).padStart(2, '0')}
                </span>
            ))}
        </div>
    );
}

function Hero({ section, index }: { section: HbSection; index: number }) {
    return (
        <header className="hb-hero">
            <span className="hb-ghost" aria-hidden="true">{section.n}</span>
            <div className="hb-hero-body">
                <div className="hb-kicker">{`SECTION ${section.n}`}</div>
                <h1 className="hb-title" dir="auto">
                    {rich(section.titleEn || section.title)}
                </h1>
                {section.source ? <p className="hb-source">{rich(section.source)}</p> : null}
                <div className="sec-actions">
                    <AskButton title={section.title} text={blocksText(section.blocks)} />
                </div>
                <Chips active={index} />
            </div>
        </header>
    );
}

function Math({ html }: { html: string }) {
    return <div className="hb-math" dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />;
}

function Steps({ items }: { items: { label: string; body: string[]; subs: string[] }[] }) {
    return (
        <ol className="hb-steps">
            {items.map((item, i) => (
                <li key={i}>
                    {item.label ? (
                        <code className="hb-step-code" dir="ltr">
                            {item.label}
                        </code>
                    ) : null}
                    {item.body.map((t, j) => (
                        <p key={j}>{rich(t)}</p>
                    ))}
                    {item.subs.length ? (
                        <ul>
                            {item.subs.map((t, j) => (
                                <li key={j}>{rich(t)}</li>
                            ))}
                        </ul>
                    ) : null}
                </li>
            ))}
        </ol>
    );
}

export function HbBlockView({ block }: { block: HbBlock }) {
    switch (block.k) {
        case 'h2':
            return (
                <h2 className="hb-h2">
                    {rich(block.t)}
                </h2>
            );
        case 'h3':
            return (
                <h3 className="hb-h3">
                    {rich(block.t)}
                </h3>
            );
        case 'p':
            return <p className="hb-p">{rich(block.t)}</p>;
        case 'ul':
            return (
                <ul className="hb-ul">
                    {block.items.map((item, i) => (
                        <li key={i}>{rich(item)}</li>
                    ))}
                </ul>
            );
        case 'ol':
            return (
                <ol className="hb-ol">
                    {block.items.map((item, i) => (
                        <li key={i}>{rich(item)}</li>
                    ))}
                </ol>
            );
        case 'steps':
            return <Steps items={block.items} />;
        case 'note':
            return (
                <div className={`hb-note${block.tone === 'warn' ? ' hb-note--warn' : ''}`}>
                    {block.title ? <b className="hb-note-title">{rich(block.title)}</b> : null}
                    <div className="hb-note-body">{rich(block.t)}</div>
                </div>
            );
        case 'code':
            return (
                <figure className="hb-code">
                    <div className="hb-code-bar" aria-hidden="true" />
                    <pre dir="ltr">{block.t}</pre>
                </figure>
            );
        case 'table':
            return (
                <div className="hb-table">
                    <table dir={block.ltr ? 'ltr' : 'rtl'}>
                        <thead>
                            <tr>
                                {block.head.map((h, i) => (
                                    <th key={i} scope="col">
                                        {rich(h)}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {block.rows.map((row, i) => (
                                <tr key={i}>
                                    {row.map((cell, j) => (
                                        <td key={j}>{rich(cell)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case 'math':
            return <Math html={block.html} />;
        case 'qa':
            return (
                <div className="hb-qa">
                    {block.items.map((item, i) => (
                        <div className="hb-qcard" key={i}>
                            <div className="hb-qhead">
                                <span className="hb-qid">{item.id}</span>
                                <span className="hb-qtext" dir="auto">{rich(item.q)}</span>
                            </div>
                            <div className="hb-qbody" dir="auto">
                                {item.body.map((b, j) => (
                                    <HbBlockView key={j} block={b} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            );
        case 'quiz':
            return (
                <div className="hb-quiz">
                    {block.items.map((item, i) => (
                        <div className="hb-qcard hb-qcard--quiz" key={i}>
                            <div className="hb-qhead">
                                <span className="hb-qid">{item.n}</span>
                                <span className="hb-qtext">{rich(item.q)}</span>
                            </div>
                            <ol className="hb-opts">
                                {item.opts.map((opt, j) => (
                                    <li key={j} className={j === item.ok ? 'is-ok' : ''}>
                                        {rich(opt)}
                                    </li>
                                ))}
                            </ol>
                            <p className="hb-qans">
                                <b>الإجابة</b>
                                {rich(item.ans)}
                            </p>
                            {item.exp ? <p className="hb-qexp">{rich(item.exp)}</p> : null}
                        </div>
                    ))}
                </div>
            );
        case 'flow':
            return (
                <div className="hb-flow">
                    {block.rows.map((row, i) => (
                        <div className="hb-flowrow" key={i}>
                            <div className="hb-flowtitle">{rich(row.title)}</div>
                            <div className="hb-flowchain">
                                {row.chips.map((chip, j) => (
                                    <React.Fragment key={j}>
                                        {j ? <span className="hb-farrow">↓</span> : null}
                                        <span className="hb-fchip" dir="ltr">
                                            {chip}
                                        </span>
                                    </React.Fragment>
                                ))}
                            </div>
                            {row.note ? <div className="hb-flownote">{rich(row.note)}</div> : null}
                        </div>
                    ))}
                </div>
            );
        case 'grid':
            return (
                <div className="hb-grid">
                    {block.cards.map((card, i) => (
                        <div className="hb-gridcard" key={i}>
                            <span className="hb-gridnum">{card.num}</span>
                            <div>
                                <b>{rich(card.title)}</b>
                                <p>{rich(card.body)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            );
        case 'formula':
            return (
                <div className="hb-formula" dir="ltr">
                    {block.t}
                </div>
            );
        case 'cards':
            return (
                <div className="hb-cards">
                    {block.title ? <b className="hb-cards-title" dir="auto">{rich(block.title)}</b> : null}
                    {block.items.map((item, i) => (
                        <div className="hb-card" key={i}>
                            {item.label ? <span className="hb-card-label" dir="auto">{item.label}</span> : null}
                            {item.title ? <b className="hb-card-title" dir="auto">{rich(item.title)}</b> : null}
                            {item.body ? <p className="hb-card-body" dir="auto">{rich(item.body)}</p> : null}
                        </div>
                    ))}
                </div>
            );
        case 'rule':
            return <hr className="hb-rule" />;
        default:
            return null;
    }
}

export function HandbookIndex({ subject, handbook }: { subject: FullSubject; handbook: Handbook }) {
    return (
        <article className="hb">
            <header className="hb-hero hb-hero--index">
                <span className="hb-ghost" aria-hidden="true">DSP</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">DSP PRACTICAL HANDBOOK</div>
                    <h1 className="hb-title">{handbook.titleAr}</h1>
                    <p className="hb-source">{handbook.intro}</p>
                    <Chips active={0} />
                </div>
            </header>

            <nav className="hb-toc" aria-label="أقسام المذكرة">
                {handbook.sections.map((section) => (
                    <Link key={section.slug} className="hb-tocitem" to={`/${subject.id}/handbook/${section.slug}`}>
                        <span className="hb-tocnum">{section.n}</span>
                        <span className="hb-toctext">
                            <b dir="auto">{section.titleEn || section.title}</b>
                            {section.source ? <i>{section.source}</i> : null}
                        </span>
                        <span className="hb-tocmeta">{`${section.blocks.length} block`}</span>
                    </Link>
                ))}
            </nav>
        </article>
    );
}

export function HandbookSectionPage({
    subject,
    handbook,
    section,
}: {
    subject: FullSubject;
    handbook: Handbook;
    section: HbSection;
}) {
    const index = handbook.sections.findIndex((item) => item.slug === section.slug);
    const prev = handbook.sections[index - 1];
    const next = handbook.sections[index + 1];

    return (
        <article className="hb">
            <nav className="crumb">
                <Link to={`/${subject.id}`}>{subject.name}</Link>
                <span>/</span>
                <Link to={`/${subject.id}/handbook`}>{handbook.titleAr}</Link>
                <span>/</span>
                <span>{`قسم ${section.n}`}</span>
            </nav>

            <Hero section={section} index={index + 1} />

            <nav className="hb-jump" aria-label="أقسام المذكرة">
                {handbook.sections.map((item) => (
                    <button
                        key={item.slug}
                        type="button"
                        className={`hb-jumpchip${item.slug === section.slug ? ' is-on' : ''}`}
                        onClick={() => scrollToId(`hb-${item.slug}`)}
                        title={item.titleEn || item.title}
                    >
                        {item.n}
                    </button>
                ))}
            </nav>

            <div className="hb-body">
                {section.blocks.map((block, i) => (
                    <HbBlockView key={i} block={block} />
                ))}
            </div>

            <nav className="pager">
                {prev ? (
                    <Link className="pager-link" to={`/${subject.id}/handbook/${prev.slug}`}>
                        <span>السابق</span>
                        <b dir="auto">{prev.titleEn || prev.title}</b>
                    </Link>
                ) : (
                    <Link className="pager-link" to={`/${subject.id}/handbook`}>
                        <span>رجوع</span>
                        <b>كل الأقسام</b>
                    </Link>
                )}
                {next ? (
                    <Link className="pager-link pager-link--next" to={`/${subject.id}/handbook/${next.slug}`}>
                        <span>التالي</span>
                        <b dir="auto">{next.titleEn || next.title}</b>
                    </Link>
                ) : (
                    <span />
                )}
            </nav>
        </article>
    );
}
