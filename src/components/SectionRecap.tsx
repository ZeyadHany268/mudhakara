import React from 'react';
import type { Block, Section } from '../content/types';
import { scrollToId } from '../router';
import { rich } from './Blocks';

type Recap = {
    key: string | null;
    points: string[];
    terms: { en: string; ar: string }[];
    q: string;
    a: string;
};

const PROMPTS: Record<string, string> = {
    what: 'من غير ما تبص فوق: عرّف الموضوع ده في جملتين، وقول إحنا محتاجينه ليه أصلاً.',
    zero: 'اشرح الفكرة من الصفر لصاحبك اللي مش في الكورس، بمثال من حياته اليومية.',
    slides: 'عدّ الأجزاء اللي فاكرها من السلايدات بالترتيب، وقول كل جزء بيحل أنهي مشكلة.',
    math: 'اكتب القانون أو الخطوات اللي بتحل مسألة زي اللي فوق، من دماغك، وبعدين قارن بالحل.',
    examples: 'حل المثال الأول لوحده على ورقة قبل ما تبص على الحل اللي فوق.',
    wrap: 'قول خلاصة المحاضرة في 3 نقط من غير ما تفتح حاجة.',
};

function allBlocks(section: Section): Block[] {
    return [...section.blocks, ...(section.stops ?? []).flatMap((stop) => stop.blocks)];
}

function derive(section: Section): Recap {
    const blocks = allBlocks(section);
    const keyBlock = blocks.find((b) => b.k === 'key');
    const noteBlock = blocks.find((b) => b.k === 'note');
    const derivedKey = keyBlock && 't' in keyBlock ? keyBlock.t : noteBlock && 't' in noteBlock ? noteBlock.t : null;
    const points: string[] = [];
    const terms: { en: string; ar: string }[] = [];
    blocks.forEach((b) => {
        if (b.k === 'ul' || b.k === 'ol') points.push(...b.items);
        if (b.k === 'terms') terms.push(...b.items);
    });
    const uniqueTerms = terms.filter((t, i) => terms.findIndex((x) => x.en === t.en) === i);
    const key = section.summary ?? derivedKey;
    const q = section.check?.q ?? PROMPTS[section.id] ?? `اشرح "${section.title}" في 3 نقط من دماغك.`;
    const answerParts = [key, ...points.slice(0, 3)].filter(Boolean) as string[];
    const a =
        section.check?.a ??
        (answerParts.length ? answerParts.join(' — ') : 'راجع الجزء اللي فوق تاني، وبعدين قوله بصوتك من غير ما تبص.');
    return { key, points: points.slice(0, 4), terms: uniqueTerms.slice(0, 6), q, a };
}

export function SectionRecap({
    section,
    next,
    done,
    onToggle,
}: {
    section: Section;
    next?: { id: string; title: string };
    done: boolean;
    onToggle: () => void;
}) {
    const recap = React.useMemo(() => derive(section), [section]);
    const [open, setOpen] = React.useState(false);
    return (
        <div className="recap">
            <p className="recap-h">تثبيت الجزء</p>
            {recap.key ? <p className="recap-key">{rich(recap.key)}</p> : null}
            {recap.points.length ? (
                <ul className="recap-points">
                    {recap.points.map((point, i) => (
                        <li key={i}>{rich(point)}</li>
                    ))}
                </ul>
            ) : null}
            {recap.terms.length ? (
                <div className="recap-terms">
                    {recap.terms.map((term) => (
                        <span className="term-chip" key={term.en}>
                            <b>{term.en}</b>
                            <span>{term.ar}</span>
                        </span>
                    ))}
                </div>
            ) : null}
            <div className="check">
                <p className="check-q">{rich(`سؤال تحقق: ${recap.q}`)}</p>
                <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                    {open ? 'اخفي الإجابة' : 'شوف الإجابة'}
                </button>
                {open ? <p className="check-a">{rich(recap.a)}</p> : null}
            </div>
            <div className="recap-foot">
                <button type="button" className={`btn${done ? ' is-done' : ''}`} onClick={onToggle}>
                    {done ? 'الجزء ده خلص ✓' : 'علّم الجزء ده كـ خلص'}
                </button>
                {next ? (
                    <button type="button" className="next-link" onClick={() => scrollToId(`s-${next.id}`)}>
                        {`اللي بعده: ${next.title} ↓`}
                    </button>
                ) : null}
            </div>
        </div>
    );
}
