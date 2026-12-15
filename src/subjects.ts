import { buildSearchIndex, labs as osLabs, lectures as osLectures, sheets as osSheets } from './content';
import type { SearchItem } from './content';
import { otherSubjects } from './data/other-subjects';
import type { FullSubject, OutlineSubject, OutlineSubjectBase, SearchHit, Subject } from './site-types';

export const osSubject: FullSubject = {
    kind: 'full',
    id: 'os',
    name: 'نظام التشغيل',
    nameEn: 'Operating Systems',
    intro:
        'شرح بالعربي البسيط مع المصطلحات بالإنجليزي، مبني على سلايدات المحاضرات وشيتات ولابات الكورس نفسها. كل صفحة بتقول مأخوذة من أنهي ملف وأنهي سلايدات، والسلايدات المخفية مش مشروحة.',
    sourceNote: 'فولدر OS من درايفك',
    driveFolder: '1XwQ3RO41wvrtbCrNvGKpUNcsq4rYYBQj',
    lectures: osLectures,
    sheets: osSheets,
    labs: osLabs,
    searchIndex: buildSearchIndex('/os', osLectures, osSheets, osLabs),
};

function outlineIndex(subject: OutlineSubjectBase): SearchItem[] {
    const items: SearchItem[] = [];
    subject.groups.forEach((group) => {
        group.items.forEach((item) => {
            const path = `/${subject.id}/doc/${item.id}`;
            items.push({
                title: item.title,
                path,
                kind: group.label,
                meta: item.file,
                hay: [item.title, item.file, group.label].join(' '),
            });
            item.outline?.forEach((line) => {
                if (!line.t) return;
                items.push({
                    title: line.t,
                    path,
                    kind: group.label,
                    meta: `${item.title} · سلايد ${line.n}`,
                    hay: [line.t, item.file, item.title].join(' '),
                });
            });
        });
    });
    return items;
}

export const subjects: Subject[] = [
    osSubject,
    ...otherSubjects.map((subject) => ({ ...subject, searchIndex: outlineIndex(subject) })),
];

export const defaultSubject: Subject = osSubject;

export function subjectById(id: string): Subject {
    return subjects.find((subject) => subject.id === id) ?? defaultSubject;
}

export const allSearchHits: SearchHit[] = subjects.flatMap((subject) =>
    subject.searchIndex.map((item) => ({ ...item, subjectId: subject.id, subjectName: subject.name })),
);

export function subjectSize(subject: Subject): string {
    if (subject.kind === 'full') {
        return `${subject.lectures.length} محاضرة · ${subject.sheets.length} شيت · ${subject.labs.length} لاب`;
    }
    const parts = subject.groups.map((group) => `${group.items.length} ${group.label}`);
    return parts.join(' · ');
}

export function driveUrl(id: string): string {
    return `https://drive.google.com/file/d/${id}/view`;
}

export function driveFolderUrl(id: string): string {
    return `https://drive.google.com/drive/folders/${id}`;
}
