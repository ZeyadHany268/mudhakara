import React from 'react';
import type { Block } from '../content/types';
import { Diagram } from '../Diagrams';

export function BlockView({ block }: { block: Block }) {
    switch (block.k) {
        case 'p':
            return <p>{block.t}</p>;
        case 'key':
            return <div className="keyline">{block.t}</div>;
        case 'ul':
            return (
                <ul>
                    {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        case 'ol':
            return (
                <ol>
                    {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ol>
            );
        case 'note':
            return (
                <div className={`callout${block.tone === 'warning' ? ' callout--warning' : ''}`}>
                    <b>{block.title}</b>
                    {block.t}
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
                    {block.caption ? <figcaption>{block.caption}</figcaption> : null}
                </figure>
            );
        case 'code':
            return (
                <figure className="code-block">
                    <pre dir="ltr">{block.t}</pre>
                    {block.caption ? <figcaption>{block.caption}</figcaption> : null}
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
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {block.rows.map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j}>{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {block.caption ? <figcaption>{block.caption}</figcaption> : null}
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
