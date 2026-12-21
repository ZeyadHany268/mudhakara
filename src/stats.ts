import { countDone, deckKey, lectureKey, sectionKey } from './progress';
import type { Subject } from './site-types';

/**
 * Arabic count agreement: 3–10 take the plural, 1 and 11+ take the singular.
 * Keeps "11 قسم" and "7 مسائل" right instead of "11 أقسام" and "7 مسألة".
 */
export function arCount(n: number, one: string, few: string): string {
    return n >= 3 && n <= 10 ? few : one;
}

export function subjectKeys(subject: Subject): string[] {
    if (subject.kind === 'full') {
        return subject.lectures.flatMap((lecture) =>
            lecture.sections.map((section) => sectionKey(subject.id, lecture.slug, section.id)),
        );
    }
    return subject.groups.flatMap((group) =>
        group.items.filter((item) => (item.outline?.length ?? 0) > 0).map((item) => deckKey(subject.id, item.id)),
    );
}

export function subjectProgress(subject: Subject, marks: Record<string, boolean>) {
    const keys = subjectKeys(subject);
    return { done: countDone(marks, keys), total: keys.length };
}

export function lectureProgress(
    subjectId: string,
    lecture: { slug: string; sections: { id: string }[] },
    marks: Record<string, boolean>,
) {
    const keys = lecture.sections.map((section) => sectionKey(subjectId, lecture.slug, section.id));
    return { done: countDone(marks, keys), total: keys.length, complete: Boolean(marks[lectureKey(subjectId, lecture.slug)]) };
}

export function totalSlides(subject: Subject): number {
    if (subject.kind === 'full') {
        return subject.lectures.reduce((sum, lecture) => sum + lecture.slideCount, 0);
    }
    return subject.groups.reduce(
        (sum, group) => sum + group.items.reduce((s, item) => s + (item.outline?.length ?? 0), 0),
        0,
    );
}
