import type { Lesson } from './content/lesson-types';
import { networkL01 } from './content/lessons/network-l01';

/** Keyed by `${subjectId}/${slug}`. A deck with a lesson here is explained, not just mapped. */
export const lessons: Record<string, Lesson> = {
    'network/l01': networkL01,
};

export function lessonFor(subjectId: string, slug: string): Lesson | undefined {
    return lessons[`${subjectId}/${slug}`];
}

/** Deck id -> lesson slug, so a file page can point at its written explanation. */
export const lessonDeck: Record<string, string> = {
    'network/deck-1': 'l01',
};

export function lessonForDeck(subjectId: string, itemId: string): Lesson | undefined {
    const slug = lessonDeck[`${subjectId}/${itemId}`];
    return slug ? lessonFor(subjectId, slug) : undefined;
}
