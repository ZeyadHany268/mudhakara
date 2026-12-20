import React from 'react';

/**
 * "اسأل": open ChatGPT with this section's title and text already in the box.
 * The prefill is ChatGPT's own `?q=` parameter (verified in a browser: the
 * composer arrives filled and nothing is sent).
 */
const MAX_CHARS = 1400;

export function askUrl(title: string, text: string): string {
    const body = text.replace(/\s+/g, ' ').trim().slice(0, MAX_CHARS);
    const prompt = [
        `اشرح لي القسم ده من مذكرة الكلية: «${title}».`,
        '',
        'النص:',
        body,
        '',
        'اشرحه بأسلوبي: عربي بسيط والمصطلحات بالإنجليزي زي ما هي، خطوة خطوة، وبمثال بالأرقام لو ينفع، ومن غير أي حاجة مش موجودة في النص.',
    ].join('\n');
    return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

/** Pulls the readable text out of any block tree, whatever the block shape is. */
export function blocksText(blocks: unknown): string {
    const out: string[] = [];
    const seen = new Set<unknown>();
    const walk = (node: unknown) => {
        if (!node || seen.has(node)) return;
        if (typeof node === 'string') {
            out.push(node);
            return;
        }
        if (typeof node !== 'object') return;
        seen.add(node);
        if (Array.isArray(node)) {
            node.forEach(walk);
            return;
        }
        const obj = node as Record<string, unknown>;
        ['t', 'title', 'label', 'q', 'a', 'why', 'formula', 'caption', 'name', 'when', 'example', 'goal', 'intro'].forEach((key) => {
            const value = obj[key];
            if (typeof value === 'string') out.push(value);
        });
        Object.values(obj).forEach((value) => {
            if (Array.isArray(value)) value.forEach(walk);
        });
    };
    walk(blocks);
    return out.filter(Boolean).join(' ').replace(/\s+/g, ' ');
}

export function AskButton({ title, text, label = 'اسأل' }: { title: string; text: string; label?: string }) {
    const href = React.useMemo(() => askUrl(title, text), [title, text]);
    return (
        <a className="ask-btn" href={href} target="_blank" rel="noopener noreferrer" title="افتح ChatGPT بالنص ده جاهز">
            <span className="ask-glyph" aria-hidden="true">؟</span>
            {label}
        </a>
    );
}
