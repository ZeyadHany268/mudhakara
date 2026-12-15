import React from 'react';
import type { Block } from '../content/types';
import { Diagram } from '../Diagrams';

/** Renders **term** as bold so a technical term can be emphasised the first time it appears. */
export function rich(text: string): React.ReactNode {
    if (!text.includes('**') && !text.includes('`')) return text;
    return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.length > 1 && part.startsWith('`') && part.endsWith('`')) return <code key={i} className="inline-code">{part.slice(1, -1)}</code>;
        return <React.Fragment key={i}>{part}</React.Fragment>;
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
        case 'ol':
            return (
                <ol>
                    {block.items.map((item, i) => (
                        <li key={i}>{rich(item)}</li>
                    ))}
                </ol>
            );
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
                    <div className="scroll">
                        <table className="data">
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
                                            <td key={j}>{rich(cell)}</td>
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
