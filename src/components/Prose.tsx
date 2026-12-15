import React from 'react';
import { rich } from './Blocks';

/**
 * A line that labels an alternative: "1)", "(أ)", "b." and so on.
 * Such lines are rendered one per row with the label in its own LTR slot,
 * because four options inline in an Arabic paragraph are unreadable whichever
 * way the bidi algorithm orders them.
 */
const OPT_LINE = /^(\(?[أ-يa-zA-Z0-9]{1,3}\)|[أ-يa-zA-Z0-9]{1,3}[).])\s+(.+)$/;

type Group =
    | { kind: 'p'; text: string }
    | { kind: 'seq'; text: string }
    | { kind: 'opts'; items: { label: string; body: string }[] };

/** Arabic letters (not the comma, not the semicolon: those are safe inside an LTR line). */
const ARABIC_LETTER = /[\u0621-\u064A\u0660-\u0669]/;

function group(text: string): Group[] {
    const lines = text
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
    const out: Group[] = [];
    for (const line of lines) {
        if (!ARABIC_LETTER.test(line) && /[A-Za-z0-9]/.test(line)) {
            out.push({ kind: 'seq', text: line });
            continue;
        }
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
    if (groups.length === 1 && groups[0].kind === 'seq')
        return (
            <div className="seq" dir="ltr">
                {rich(groups[0].text)}
            </div>
        );
    if (groups.length === 0) return <p>{rich(text)}</p>;
    return (
        <div className="prose-multi">
            {groups.map((g, i) =>
                g.kind === 'p' ? (
                    <p key={i}>{rich(g.text)}</p>
                ) : g.kind === 'seq' ? (
                    <div className="seq" dir="ltr" key={i}>
                        {rich(g.text)}
                    </div>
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
