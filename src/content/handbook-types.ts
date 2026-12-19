/** The handbook's own block shapes: the study site's blocks plus the few the handbook needs. */

export type HbBlock =
    | { k: 'h2'; t: string }
    | { k: 'h3'; t: string }
    | { k: 'p'; t: string }
    | { k: 'ul'; items: string[] }
    | { k: 'ol'; items: string[] }
    | { k: 'steps'; items: { label: string; body: string[]; subs: string[] }[] }
    | { k: 'note'; title: string; t: string; tone: 'note' | 'warn' }
    | { k: 'code'; t: string }
    | { k: 'table'; head: string[]; rows: string[][]; ltr: boolean }
    | { k: 'math'; html: string }
    | { k: 'qa'; items: { id: string; q: string; body: HbBlock[] }[] }
    | { k: 'quiz'; items: { n: string; q: string; opts: string[]; ok: number; ans: string; exp: string }[] }
    | { k: 'flow'; rows: { title: string; chips: string[]; note: string }[] }
    | { k: 'grid'; cards: { num: string; title: string; body: string }[] }
    | { k: 'formula'; t: string }
    | { k: 'cards'; title: string; items: { label: string; title: string; body: string }[] }
    | { k: 'rule' };

export type HbSection = {
    slug: string;
    n: string;
    title: string;
    titleEn: string;
    source: string;
    blocks: HbBlock[];
};

export type Handbook = {
    slug: string;
    titleAr: string;
    titleEn: string;
    intro: string;
    sections: HbSection[];
};
