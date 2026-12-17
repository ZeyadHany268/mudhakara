import type { Handbook } from './handbook-types';
import data from './handbook.json';

/**
 * The DSP handbook, section for section in the same order as the PDF:
 * the intro, the seven tasks, then the final part, the revision, the comparisons
 * and the self-test. Generated from the handbook source, so the code inside is
 * his code verbatim and the formulas are the same KaTeX that the PDF renders.
 */
export const handbook = data as unknown as Handbook;

export function handbookSection(slug: string) {
    return handbook.sections.find((section) => section.slug === slug);
}
