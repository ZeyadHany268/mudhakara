import { buildSearchIndex, labs as osLabs, lectures as osLectures, sheets as osSheets } from './content';
import { dspLab } from './content/dsp';
import { dspLectures } from './content/dspLectures';
import { handbook } from './content/handbook';
import { revision } from './content/revision';
import { osModules } from './content/osModules';
import { osLabs as osLabsDoc } from './content/osLabs';
import { saadLabs } from './content/saadLabs';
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
    modules: osModules,
    labsDoc: osLabsDoc,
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

const dspBase = otherSubjects.find((subject) => subject.id === 'dsp');

export const dspSubject: FullSubject = {
    kind: 'full',
    id: 'dsp',
    name: dspBase?.name ?? 'معالجة الإشارات الرقمية',
    nameEn: dspBase?.nameEn ?? 'Digital Signal Processing',
    intro:
        'العملي بتاع DSP مبني على الـ framework اللي التاسكات بتشتغل عليه: كل تاسك بدالته الحقيقية، بتاخد إيه وبترجع إيه، مثال بالأرقام من الكود نفسه، والتست اللي بيثبت إنه صح، وتحتها خريطة ملفات المادة على الدرايف.',
    sourceNote: 'signal_framework.zip — التاسكات من 3 لـ 7، وخريطة فولدر المادة من درايفك',
    driveFolder: dspBase?.driveFolder,
    lectures: dspLectures,
    sheets: [],
    labs: [dspLab],
    handbook,
    revision,
    groups: dspBase?.groups,
    status: dspBase?.status,
    searchIndex: [
        ...buildSearchIndex('/dsp', dspLectures, [], [dspLab]),
        ...(dspBase ? outlineIndex(dspBase) : []),
    ],
};

const saadBase = otherSubjects.find((subject) => subject.id === 'saad');

function saadLabItems(): SearchItem[] {
    const path = '/saad/labs-guide';
    return saadLabs.modules.flatMap((module) => [
        {
            title: module.title,
            path,
            kind: 'شرح اللابات',
            meta: 'SAAD',
            hay: [module.title, module.sections.map((section) => section.title).join(' ')].join(' '),
        },
        ...module.sections.map((section) => ({
            title: section.title,
            path,
            kind: 'شرح اللابات',
            meta: module.title,
            hay: [module.title, section.title].join(' '),
        })),
    ]);
}

export const saadSubject: OutlineSubject = {
    ...(saadBase as OutlineSubjectBase),
    intro:
        'SAAD: عشر محاضرات وعشر لابات (Git، Scrum، Requirements، Refactoring) وامتحانات ميدتيرم. لابات 1 لـ 5 مشروحة بالكامل على ترتيب سلايدات الدكتور، وتحتها خريطة المحاضرات واللابات والامتحانات.',
    status: 'لابات 1 لـ 5 مشروحة (Version Control، Branching & Merging، Conflicts/Rebase/Stash، Collaboration، CI/CD). باقي المحاضرات والامتحانات بترتيب سلايداتها كلينكات لحد ما تشرح.',
    labsDoc: saadLabs,
    searchIndex: [...(saadBase ? outlineIndex(saadBase) : []), ...saadLabItems()],
};

export const subjects: Subject[] = [
    osSubject,
    dspSubject,
    saadSubject,
    ...otherSubjects
        .filter((subject) => subject.id !== 'dsp' && subject.id !== 'saad')
        .map((subject) => ({ ...subject, searchIndex: outlineIndex(subject) })),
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
        return [
            subject.lectures.length ? `${subject.lectures.length} محاضرة` : '',
            subject.sheets.length ? `${subject.sheets.length} شيت` : '',
            subject.labs.length ? `${subject.labs.length} لاب` : '',
        ]
            .filter(Boolean)
            .join(' · ');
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
