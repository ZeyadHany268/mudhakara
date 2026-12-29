import type { Concept, Lesson } from './content/lesson-types';
import { networkL01 } from './content/lessons/network-l01';
import { osL01 } from './content/lessons/os-l01';
import { osL01CoreConcepts, osL01CoreReview } from './content/lessons/os-l01-core';
import { osL01Concepts } from './content/lessons/os-l01-v2';
import { osL02 } from './content/lessons/os-l02';
import { osL03 } from './content/lessons/os-l03';
import { osL04 } from './content/lessons/os-l04';
import { osL05 } from './content/lessons/os-l05';
import { osL06 } from './content/lessons/os-l06';
import { osL07 } from './content/lessons/os-l07';
import { osL08 } from './content/lessons/os-l08';
import { osL09 } from './content/lessons/os-l09';
import { osL10 } from './content/lessons/os-l10';
import { osL11 } from './content/lessons/os-l11';
import { saadL01 } from './content/lessons/saad-l01';
import { saadL02 } from './content/lessons/saad-l02';
import { saadL03 } from './content/lessons/saad-l03';

function pick(list: Concept[], id: string): Concept {
    const found = list.find((concept) => concept.id === id);
    if (!found) throw new Error(`missing concept ${id}`);
    return found;
}

const osBase = osL01Concepts;
const osOrder = ['problem', 'illusionist', 'governor', 'history', 'evolution', 'process', 'addressspace', 'thread', 'kernel', 'switch'];

/** OS lecture 1 in the teaching format: the old slide-by-slide text is replaced, not appended to. */
export const osL01Lesson: Lesson = {
    ...osL01,
    concepts: osOrder.map((id) => pick(osBase, id)),
    review: {
        ...osL01.review,
        terms: [...osL01.review.terms, ...(osL01CoreReview.terms ?? [])],
        comparisons: [...osL01.review.comparisons, ...(osL01CoreReview.comparisons ?? [])],
        discussion: [...osL01.review.discussion, ...(osL01CoreReview.discussion ?? [])],
        whyHow: [...osL01.review.whyHow, ...(osL01CoreReview.whyHow ?? [])],
        applied: [...osL01.review.applied, ...(osL01CoreReview.applied ?? [])],
        test: [...osL01.review.test, ...(osL01CoreReview.test ?? [])],
    },
};

/** Keyed by `${subjectId}/${slug}`. A deck with a lesson here is explained, not just mapped. */
export const lessons: Record<string, Lesson> = {
    'os/l01': osL01Lesson,
    'os/l02': osL02,
    'os/l03': osL03,
    'os/l04': osL04,
    'os/l05': osL05,
    'os/l06': osL06,
    'os/l07': osL07,
    'os/l08': osL08,
    'os/l09': osL09,
    'os/l10': osL10,
    'os/l11': osL11,
    'network/l01': networkL01,
    'saad/l01': saadL01,
    'saad/l02': saadL02,
    'saad/l03': saadL03,
};

export function lessonFor(subjectId: string, slug: string): Lesson | undefined {
    return lessons[`${subjectId}/${slug}`];
}

/** Deck id -> lesson slug, so a file page can point at its written explanation. */
export const lessonDeck: Record<string, string> = {
    'network/deck-1': 'l01',
    'saad/deck-1': 'l01',
    'saad/deck-2': 'l02',
    'saad/deck-3': 'l03',
};

export function lessonForDeck(subjectId: string, itemId: string): Lesson | undefined {
    const slug = lessonDeck[`${subjectId}/${itemId}`];
    return slug ? lessonFor(subjectId, slug) : undefined;
}
