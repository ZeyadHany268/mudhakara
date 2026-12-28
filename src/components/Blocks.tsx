import React from 'react';
import type { Block } from '../content/types';
import { Diagram } from '../Diagrams';

/**
 * A run of Latin letters/digits and the punctuation that travels with them.
 * Arabic letters end the run, and so does Arabic punctuation (، ؛): a comma that
 * belongs to the Arabic sentence must not be pulled inside a Latin isolate,
 * where it lands on the wrong side of the English term and splits the word
 * after it.
 */
const LTR_RUN = /[A-Za-z0-9][A-Za-z0-9 .,:;?=+\-*/()[\]{}<>_%#&|~^$@!'"×÷→←≥≤α-ωΑ-Ω]*/g;
const RUN_TRAIL = /[ ]+$/;

/**
 * Wraps every Latin run in a bidi isolate, so English terms, identifiers and
 * numbers keep their own order inside an Arabic sentence instead of being
 * reordered by the RTL paragraph direction.
 */
function isolateLatin(text: string, keyBase: string): React.ReactNode[] {
    const out: React.ReactNode[] = [];
    let last = 0;
    const re = new RegExp(LTR_RUN.source, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        const run = m[0];
        /* a full stop that ends the sentence is Arabic sentence punctuation, not
           part of the English term: left inside the isolate it is drawn at the
           term's right edge and swallows the word that follows it */
        const core = run.replace(RUN_TRAIL, '').replace(/[.]+$/, '');
        const trail = run.slice(core.length);
        if (m.index > last) {
            /* "و Segmentation": the conjunction belongs to the term it introduces,
               so it never breaks onto a line of its own or sits on the wrong side */
            out.push(text.slice(last, m.index).replace(/(^|[\s])(و|أو|ثم|ثمّ)[ ]+$/, '$1$2\u00A0'));
        }
        if (core) {
            /* Unicode isolates beat CSS isolates here: Chrome mis-places an
               inline isolated span mid-line in RTL paragraphs, which drew the
               English term on top of the Arabic word next to it. */
            out.push(`\u2066${core}\u2069`);
        }
        if (trail) out.push(trail);
        last = m.index + run.length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
}

/** Renders **term** as bold and `code` as a chip, and keeps Latin runs intact inside Arabic. */
export function rich(text: string): React.ReactNode {
    const parts = text.includes('**') || text.includes('`') ? text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g) : [text];
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={i}>
                    {isolateLatin(part.slice(2, -2), `s${i}`)}
                </strong>
            );
        }
        if (part.length > 1 && part.startsWith('`') && part.endsWith('`')) {
            return (
                <code key={i} className="inline-code">
                    {part.slice(1, -1)}
                </code>
            );
        }
        return <React.Fragment key={i}>{isolateLatin(part, `p${i}`)}</React.Fragment>;
    });
}

export function BlockView({ block }: { block: Block }) {
    switch (block.k) {
        case 'p':
            return <p>{rich(block.t)}</p>;
        case 'key':
            return <div className="keyline">{rich(block.t)}</div>;
        case 'ul':
            return (
                <ul>
                    {block.items.map((item, i) => (
                        <li key={i}>{rich(item)}</li>
                    ))}
                </ul>
            );
        case 'ol': {
            const english = !block.items.some((s) => /[\u0600-\u06FF]/.test(s));
            return (
                <ol dir={english ? 'ltr' : undefined}>
                    {block.items.map((item, i) => (
                        <li key={i}>{rich(item)}</li>
                    ))}
                </ol>
            );
        }
        case 'note':
            return (
                <div className={`callout${block.tone === 'warning' ? ' callout--warning' : ''}`}>
                    <b>{rich(block.title)}</b>
                    {rich(block.t)}
                </div>
            );
        case 'terms':
            return (
                <div className="term-list">
                    {block.items.map((item) => (
                        <div className="term" key={item.en}>
                            <b>{item.en}</b>
                            <span>{item.ar}</span>
                        </div>
                    ))}
                </div>
            );
        case 'fig':
            return (
                <figure className="figure fig">
                    <Diagram id={block.id} data={block.data} />
                    {block.caption ? <figcaption>{rich(block.caption)}</figcaption> : null}
                </figure>
            );
        case 'code':
            return (
                <figure className="code-block">
                    <pre dir="ltr">{block.t}</pre>
                    {block.caption ? <figcaption>{rich(block.caption)}</figcaption> : null}
                </figure>
            );
        case 'table':
            return (
                <figure className="table-wrap">
                    <div className="scroll" dir={block.ltr ? 'ltr' : undefined}>
                        <table className="data" dir={block.ltr ? 'ltr' : undefined}>
                            <thead>
                                <tr>
                                    {block.head.map((h) => (
                                        <th key={h} scope="col">
                                            {rich(h)}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {block.rows.map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j} data-label={block.head[j] ?? ''}>
                                                {rich(cell)}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {block.caption ? <figcaption>{rich(block.caption)}</figcaption> : null}
                </figure>
            );
        default:
            return null;
    }
}

export function BlockList({ blocks }: { blocks: Block[] }) {
    return (
        <>
            {blocks.map((block, i) => (
                <BlockView key={i} block={block} />
            ))}
        </>
    );
}
