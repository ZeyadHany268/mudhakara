import type { Lecture, Sheet, Lab } from './types';
import { L01 } from './lectures/L01';
import { L02 } from './lectures/L02';
import { L03 } from './lectures/L03';
import { L04 } from './lectures/L04';
import { L05 } from './lectures/L05';
import { L06 } from './lectures/L06';
import { L07 } from './lectures/L07';
import { L08 } from './lectures/L08';
import { L09 } from './lectures/L09';
import { L10 } from './lectures/L10';
import { L11 } from './lectures/L11';
import { sheets as sheetsA } from './sheets';
import { sheetsB } from './sheetsB';
import { sheetsC } from './sheetsC';
import { labs as labsAll } from './labs';

export const lectures: Lecture[] = [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11];
export const sheets: Sheet[] = [...sheetsA, ...sheetsB, ...sheetsC];
export const labs: Lab[] = labsAll;

export type SearchItem = { title: string; path: string; kind: string; meta: string; hay: string; anchor?: string };

function lectureItems(base: string, lecture: Lecture): SearchItem[] {
    const path = `${base}/lecture/${lecture.slug}`;
    const kind = `محاضرة ${lecture.num}`;
    const items: SearchItem[] = [
        {
            title: lecture.titleAr,
            path,
            kind,
            meta: lecture.titleEn,
            hay: [lecture.titleAr, lecture.titleEn].join(' '),
        },
    ];
    lecture.sections.forEach((section) => {
        items.push({
            title: section.title,
            path,
            kind,
            meta: `${lecture.titleAr} · ${section.label}`,
            anchor: `s-${section.id}`,
            hay: [section.title, section.label, ...section.blocks.map((b) => ('t' in b ? b.t : ''))].join(' '),
        });
        section.stops?.forEach((stop) => {
            items.push({
                title: stop.title,
                path,
                kind,
                meta: `${lecture.titleAr} · سلايد ${stop.slides}`,
                anchor: `s-${section.id}`,
                hay: [stop.title, ...stop.blocks.flatMap((b) => ('t' in b ? [b.t] : 'items' in b ? b.items.map((i) => (typeof i === 'string' ? i : `${i.en} ${i.ar}`)) : []))].join(' '),
            });
        });
    });
    lecture.review.terms.forEach((term) => {
        items.push({
            title: term.en,
            path,
            kind,
            meta: `${lecture.titleAr} · مصطلح`,
            anchor: 'review',
            hay: `${term.en} ${term.ar}`,
        });
    });
    return items;
}

function sheetItems(base: string, sheet: Sheet): SearchItem[] {
    return sheet.problems.map((p) => ({
        title: `${sheet.titleAr} — مسألة ${p.n}`,
        path: `${base}/sheet/${sheet.slug}`,
        kind: `شيت ${sheet.num}`,
        meta: p.idea,
        hay: [sheet.titleAr, sheet.titleEn, p.q, p.idea, p.answer].join(' '),
    }));
}

function labItems(base: string, lab: Lab): SearchItem[] {
    return lab.tasks.map((t) => ({
        title: `${lab.titleAr} — ${t.title}`,
        path: `${base}/lab/${lab.slug}`,
        kind: `لاب ${lab.num}`,
        meta: lab.titleEn,
        hay: [lab.titleAr, lab.titleEn, t.title].join(' '),
    }));
}

/** Builds the search index for one subject. `base` is the subject's URL prefix, e.g. '/os'. */
export function buildSearchIndex(base: string, subjectLectures: Lecture[], subjectSheets: Sheet[], subjectLabs: Lab[]): SearchItem[] {
    return [
        ...subjectLectures.flatMap((lecture) => lectureItems(base, lecture)),
        ...subjectSheets.flatMap((sheet) => sheetItems(base, sheet)),
        ...subjectLabs.flatMap((lab) => labItems(base, lab)),
    ];
}
