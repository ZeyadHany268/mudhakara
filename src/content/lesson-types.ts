import type { Block } from './types';

/** Blocks the lesson format adds on top of the OS blocks: a text flow and a worked calculation. */
export type FlowBlock = { k: 'flow'; steps: { label: string; detail?: string }[]; caption?: string };
export type CalcBlock = {
    k: 'calc';
    title: string;
    given: string[];
    wanted: string;
    steps: { do: string; why: string }[];
    answer: string;
    mistakes?: string[];
};
export type StageBlock = { k: 'stage'; t: string };
export type ExampleBlock = { k: 'ex'; t: string; label?: string };
export type StepsBlock = { k: 'steps'; items: { label: string; detail?: string }[] };
/** What the doctor stressed: a gold panel, the one place emphasis is allowed. */
export type StressBlock = { k: 'stress'; t: string; label?: string };
/** A collapsible run of blocks: the long way, kept on the page but folded away. */
export type FoldBlock = { k: 'fold'; t: string; blocks: LBlock[] };
/** A picture on the page, with an optional caption under it. */
export type ImgBlock = { k: 'img'; src: string; caption?: string };
export type LBlock = Block | FlowBlock | CalcBlock | StageBlock | StepsBlock | ExampleBlock | FoldBlock | ImgBlock | StressBlock;

export type Concept = {
    id: string;
    /** Which part of the lecture this concept belongs to, when the lesson is read in parts. */
    part?: string;
    title: string;
    /** Arabic line under the English title. Arabic explains; the English name stays the title. */
    subtitle?: string;
    blocks: LBlock[];
    /** The one-line lead that opens the section, above the body. */
    lead?: string;
    /** One sentence that fixes the concept in memory. */
    fix: string;
};

/** A part of a lecture: the top level of the page's outline. */
export type LessonPart = { id: string; num: string; title: string; sub?: string };

export type DiscussionQ = { q: string; a: string; why: string };
export type ShortQ = { q: string; a: string };
export type TestQ = { q: string; options: string[]; correct: number; why: string };

export type ReviewDoc = {
    summary: { heading: string; points: string[] }[];
    terms: { en: string; ar: string }[];
    comparisons: { title: string; head: string[]; rows: string[][] }[];
    laws: { name: string; statement: string; why: string }[];
    discussion: DiscussionQ[];
    whyHow: ShortQ[];
    applied: ShortQ[];
    test: TestQ[];
};

export type Lesson = {
    slug: string;
    num: string;
    titleAr: string;
    titleEn: string;
    /** Where the lesson comes from: file name and what part of it it covers. */
    source: string;
    /** What the explanation was built from, when it is not the lecture file itself. */
    builtFrom?: string;
    /** Anything the file contains that the lesson cannot read or cover, stated plainly. */
    sourceGaps?: string[];
    slides: number;
    minutes: number;
    intro: string;
    /** When present the page is read in parts, with a contents rail. */
    parts?: LessonPart[];
    concepts: Concept[];
    close: string;
    review: ReviewDoc;
};
