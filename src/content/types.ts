import type { LBlock } from './lesson-types';

export type DiagramId =
    | 'os-layers'
    | 'os-roles'
    | 'process-states'
    | 'thread-vs-process'
    | 'memory-map'
    | 'addr-translate'
    | 'dual-mode'
    | 'interrupt-cycle'
    | 'pcb-switch'
    | 'gantt'
    | 'gantt-multi'
    | 'page-table'
    | 'tlb-path'
    | 'page-fault'
    | 'replace-steps'
    | 'producer-consumer'
    | 'semaphore'
    | 'deadlock-rag'
    | 'bankers'
    | 'sync-hw'
    | 'thread-cs'
    | 'multi-cpu'
    | 'lab-thread'
    | 'l02-states5'
    | 'l02-states7'
    | 'l02-switch'
    | 'l02-pic-idt'
    | 'l02-trap-entry'
    | 'l02-printf'
    | 'l02-context'
    | 'l02-lock-exchange'
    | 'l03-virtphys'
    | 'l03-paging-map'
    | 'l03-free-frames'
    | 'l03-seg-layout'
    | 'l03-placement'
    | 'l03-fault'
    | 'l03-locality'
    | 'l03-translate';

export type Block =
    | { k: 'p'; t: string }
    | { k: 'key'; t: string }
    | { k: 'ul'; items: string[] }
    | { k: 'ol'; items: string[] }
    | { k: 'note'; title: string; t: string; tone?: 'note' | 'warning' }
    | { k: 'terms'; items: { en: string; ar: string }[] }
    | { k: 'fig'; id: DiagramId; caption?: string; data?: any }
    | { k: 'code'; t: string; caption?: string }
    | { k: 'table'; head: string[]; rows: string[][]; caption?: string; ltr?: boolean };

export type Stop = { slides: string; title: string; blocks: Block[] };

export type Section = {
    id: string;
    label: string;
    title: string;
    blocks: Block[];
    stops?: Stop[];
    /** Optional hand-written recap. When absent the page derives it from the section's own blocks. */
    summary?: string;
    /** Optional hand-written check question. When absent the page asks a recall prompt for the section type. */
    check?: { q: string; a: string };
};

export type Equation = {
    name: string;
    formula: string;
    symbols: { sym: string; mean: string }[];
    when: string;
    example: string;
};

export type QuizQ = { q: string; options: string[]; correct: number; why: string };

export type Lecture = {
    slug: string;
    num: string;
    titleAr: string;
    titleEn: string;
    source: string;
    slideCount: number;
    hiddenCount: number;
    hiddenList: string;
    visibleCount: number;
    minutes: number;
    sections: Section[];
    review: {
        summary: string[];
        terms: { en: string; ar: string }[];
        equations: Equation[];
        questions: string[];
        quiz: QuizQ[];
    };
};

export type Sheet = {
    slug: string;
    num: string;
    titleAr: string;
    titleEn: string;
    source: string;
    covers: string;
    problems: {
        n: number;
        q: string;
        /** The question exactly as it stands in the sheet, in English. */
        qEn?: string;
        /** What the question is asking for, in one or two lines of Egyptian Arabic. */
        qWant?: string;
        /** The given data and values, itemised, in English. */
        qGiven?: string[];
        /** Optional blocks shown right after the question (code, tables). */
        qBlocks?: Block[];
        idea: string;
        steps: string[];
        answer: string;
        /** Optional blocks shown inside the answer box (tables, traces). */
        answerBlocks?: Block[];
        /** The trap in this question, shown in its own callout after the answer. */
        trap?: string;
    }[];
};

export type Lab = {
    slug: string;
    num: string;
    titleAr: string;
    titleEn: string;
    source: string;
    goal: string;
    language: string;
    /** Blocks shown once at the top, before the tasks: file format, framework, rules. */
    introBlocks?: LBlock[];
    tasks: { n: number; title: string; blocks: LBlock[]; fix?: string }[];
    gotchas: string[];
};
