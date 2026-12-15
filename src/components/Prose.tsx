import React from 'react';
import { rich } from './Blocks';

/**
 * A line that labels an alternative: "1)", "(أ)", "b." and so on.
 * Such lines are rendered one per row with the label in its own LTR slot,
 * because four options inline in an Arabic paragraph are unreadable whichever
 * way the bidi algorithm orders them.
 */
const OPT_LINE = /^(\(?[أ-يa-zA-Z0-9]{1,3}\)|[أ-يa-zA-Z0-9]{1,3}[).])\s+(.+)$/;

type Group = { kind: 'p'; text: string } | { kind: 'opts'; items: { label: string; body: string }[] };

function group(text: string): Group[] {
    const lines = text
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
    const out: Group[] = [];
    for (const line of lines) {
        const m = OPT_LINE.exec(line);
        if (m) {
            const last = out[out.length - 1];
            const item = { label: m[1], body: m[2] };
            if (last && last.kind === 'opts') last.items.push(item);
            else out.push({ kind: 'opts', items: [item] });
        } else {
            out.push({ kind: 'p', text: line });
        }
    }
    return out;
}

/** Renders text that may carry labelled alternatives on their own lines. */
export function Prose({ text }: { text: string }) {
    const groups = group(text);
    if (groups.length === 1 && groups[0].kind === 'p') return <p>{rich(groups[0].text)}</p>;
    if (groups.length === 0) return <p>{rich(text)}</p>;
    return (
        <div className="prose-multi">
            {groups.map((g, i) =>
                g.kind === 'p' ? (
                    <p key={i}>{rich(g.text)}</p>
                ) : (
                    <ul className="opts" key={i}>
                        {g.items.map((item, j) => (
                            <li key={j}>
                                <span className="opt-label">{item.label}</span>
                                <span className="opt-body">{rich(item.body)}</span>
                            </li>
                        ))}
                    </ul>
                ),
            )}
        </div>
    );
}
