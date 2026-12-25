import { buildSearchIndex, labs as osLabs, lectures as osLectures, sheets as osSheets } from './content';
import { dspLab } from './content/dsp';
import { dspLectures } from './content/dspLectures';
import { handbookToc, networkLabsToc, osLabsToc, osModulesToc, saadLabsToc } from './content/docToc';
import { rwL01, rwL02, rwL03, rwL04 } from './content/reportLectures';
import { rwL05 } from './content/reportL05';
import { rwL06 } from './content/reportL06';
import { rwL07 } from './content/reportL07';
import { rwL08 } from './content/reportL08';
import { dbL01 } from './content/databaseLectures';
import { dbL02 } from './content/databaseL02';
import { dbL03 } from './content/databaseL03';
import { dbL04 } from './content/databaseL04';
import { dbL05 } from './content/databaseL05';
import { dbL06 } from './content/databaseL06';
import { dbL07 } from './content/databaseL07';
import { dbL08 } from './content/databaseL08';
import { dbL09 } from './content/databaseL09';
import { dbL10 } from './content/databaseL10';
import type { SearchItem } from './content';
import type { Handbook } from './content/handbook-types';
import { otherSubjects } from './data/other-subjects';
import { networkExams } from './content/networkExams';
import type { FullSubject, OutlineSubject, OutlineSubjectBase, SearchHit, Subject } from './site-types';
import { arCount } from './stats';


/* The documents themselves are fetched only when their page is opened. */
const loadHandbook = () => import('./content/handbook').then((module) => module.handbook);
const loadRevision = () => import('./content/revision').then((module) => module.revision);
const loadOsModules = () => import('./content/osModules').then((module) => module.osModules);
const loadOsLabs = () => import('./content/osLabs').then((module) => module.osLabs);
const loadSaadLabs = () => import('./content/saadLabs').then((module) => module.saadLabs);
const loadNetworkLabs = () => import('./content/networkLabs').then((module) => module.networkLabs);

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
    searchIndex: () => [
        ...buildSearchIndex('/os', osLectures, osSheets, osLabs),

    ],
    modules: { toc: osModulesToc, load: loadOsModules },
    labsDoc: { toc: osLabsToc, load: loadOsLabs },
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

function handbookItems(base: string, hb: Handbook): SearchItem[] {
    return hb.sections.map((section) => {
        const text: string[] = [section.title, section.titleEn];
        section.blocks.forEach((block) => {
            if ('t' in block && typeof block.t === 'string') text.push(block.t);
            if ('items' in block && Array.isArray(block.items)) {
                block.items.forEach((item) => {
                    if (typeof item === 'string') text.push(item);
                    else if (item && typeof item === 'object') {
                        if ('label' in item && typeof item.label === 'string') text.push(item.label);
                        if ('body' in item && Array.isArray(item.body)) text.push(...item.body.filter((line) => typeof line === 'string'));
                        if ('q' in item && typeof item.q === 'string') text.push(item.q);
                        if ('title' in item && typeof item.title === 'string') text.push(item.title);
                    }
                });
            }
        });
        return {
            title: section.title,
            path: `${base}/handbook/${section.slug}`,
            kind: 'المذكرة',
            meta: `قسم ${section.n}`,
            hay: text.join(' '),
        };
    });
}

function modulesItems(base: string, path: string, modules: { title: string; sections: { title: string }[] }[], kind: string): SearchItem[] {
    return modules.flatMap((module) => [
        { title: module.title, path: `${base}${path}`, kind, meta: 'شرح الكود', hay: module.title },
        ...module.sections.map((section) => ({
            title: section.title,
            path: `${base}${path}`,
            kind,
            meta: module.title,
            hay: `${module.title} ${section.title}`,
        })),
    ]);
}

const dspBase = otherSubjects.find((subject) => subject.id === 'dsp');

export const dspSubject: FullSubject = {
    kind: 'full',
    id: 'dsp',
    name: dspBase?.name ?? 'معالجة الإشارات الرقمية',
    nameEn: dspBase?.nameEn ?? 'Digital Signal Processing',
    intro:
        'العملي بتاع DSP مبني على الـ framework اللي التاسكات بتشتغل عليه: كل تاسك بدالته الحقيقية، بتاخد إيه وبترجع إيه، مثال بالأرقام من الكود نفسه، والتست اللي بيثبت إنه صح، وتحتها خريطة ملفات المادة على الدرايف.',
    sourceNote: 'signal_framework.zip — التاسكات من 1 لـ 7، وخريطة فولدر المادة من درايفك',
    driveFolder: dspBase?.driveFolder,
    lectures: dspLectures,
    sheets: [],
    labs: [dspLab],
    handbook: { toc: handbookToc, load: loadHandbook },
    revision: { load: loadRevision },
    groups: dspBase?.groups,
    status: 'المحاضرات التسعة مشروحة، ومعاها مذكرة العملي (16 قسم)، والمراجعة السريعة، وصفحة العملي بالتاسكات من 1 لـ 7. المحاضرات والعروض كلها مرتبة فوق، وتحتها خريطة ملفات المادة على الدرايف.',
    searchIndex: () => [
        ...buildSearchIndex('/dsp', dspLectures, [], [dspLab]),

        ...(dspBase ? outlineIndex(dspBase) : []),
    ],
};

const saadBase = otherSubjects.find((subject) => subject.id === 'saad');

export const saadSubject: OutlineSubject = {
    ...(saadBase as OutlineSubjectBase),
    intro:
        'SAAD: عشر محاضرات وعشر لابات (Git، Jira، Trello، Scrum، Refactoring) وامتحانات ميدتيرم. لابات 1 لـ 9 مشروحة بالكامل على ترتيب سلايدات الدكتور، ومحاضرات 1 لـ 3 مشروحة بالكامل كمان (Introduction to BA، Project Planning، Requirements Engineering I)، وتحتها خريطة المحاضرات واللابات والامتحانات.',
    status: 'لابات 1 لـ 9 مشروحة (Git من الأول لـ CI/CD، Trello، Jira، Working on Jira، Refactoring)، ومحاضرات 1 و2 و3 مشروحة بالكامل بمفاهيمها وورقة مراجعة وكويز. لاب 10 وباقي المحاضرات لسه، والامتحانات بترتيب سلايداتها كلينكات.',
    labsDoc: { toc: saadLabsToc, load: loadSaadLabs },
    searchIndex: () => (saadBase ? outlineIndex(saadBase) : []),
};

const networkBase = otherSubjects.find((subject) => subject.id === 'network');

export const networkSubject: OutlineSubject = {
    ...(networkBase as OutlineSubjectBase),
    intro:
        'شبكات الحاسب: المحاضرات التسعة واللابات التسعة. لابات 1 لـ 9 مشروحة بالكامل على ترتيب سلايدات الدكتور، وتحتها خريطة كل محاضرة وكل لاب من الملف نفسه.',
    status: 'لابات 1 لـ 9 مشروحة (eNSP، VLSM، Routing، OSPF، FTP و DHCP). المحاضرات لسه بترتيب سلايداتها كلينكات.',
    labsDoc: { toc: networkLabsToc, load: loadNetworkLabs },
    searchIndex: () => [
        ...(networkBase ? outlineIndex(networkBase) : []),
        ...networkExams.questions.map((question) => ({
            title: `${question.label} — ${question.title}`,
            path: '/network/exams',
            kind: 'امتحانات العملي',
            meta: question.topics.join(' · '),
            hay: [
                question.label,
                question.title,
                question.summary,
                ...question.topics,
                ...question.steps.map((step) => `${step.text} ${(step.cmds || []).join(' ')}`),
            ].join(' '),
            anchor: question.id,
        })),
    ],
};

export const reportSubject: FullSubject = {
    kind: 'full',
    id: 'report',
    name: 'كتابة التقارير',
    nameEn: 'Report Writing',
    intro:
        'Report Writing مع د. سالي سعد: كل محاضرة مشروحة سلايد بسلايد على ترتيب ملف الدكتور، بالمصطلح الإنجليزي زي ما هو في السلايد ومعاه تفسيره بالعربي. المحاضرات اللي نزلت: 1 المهارات الشخصية والكتابة التقنية، واللي جاي ورا بعضه.',
    sourceNote: "فولدر Studs_Report Writing 25-26 من درايفك",
    driveFolder: '1AcCE_W4VPnU_PqjuXoD2Yplxv_jvJ7Hd',
    lectures: [rwL01, rwL02, rwL03, rwL04, rwL05, rwL06, rwL07, rwL08],
    sheets: [],
    labs: [],
    status: 'المحاضرات الثمانية كلها مشروحة ومحللة ومنشورة.',
    searchIndex: () => buildSearchIndex('/report', [rwL01, rwL02, rwL03, rwL04, rwL05, rwL06, rwL07, rwL08], [], []),
};

export const databaseSubject: FullSubject = {
    kind: 'full',
    id: 'database',
    name: 'قواعد البيانات',
    nameEn: 'Database Management Systems',
    intro:
        'Database من أول محاضرة: المصطلحات (Database و DBMS و Schema و State)، ووظايف الـ DBMS، وخصايصه، ومستخدميه، ومزاياه، ونماذج البيانات، ولغات DDL و DML، والمعماريات. الشرح سلايد بسلايد على ملف الدكتور، والمصطلح الإنجليزي زي ما هو مع تفسيره بالعربي.',
    sourceNote: 'فولدر Lectures في Database Management System من درايفك',
    driveFolder: '1-F7yMxiItWgwWyzyr_7F5kONJB6-a9mQ',
    lectures: [dbL01, dbL02, dbL03, dbL04, dbL05, dbL06, dbL07, dbL08, dbL09, dbL10],
    sheets: [],
    labs: [],
    status: 'المحاضرات العشرة كلها مشروحة ومحللة ومنشورة.',
    searchIndex: () => buildSearchIndex('/database', [dbL01, dbL02, dbL03, dbL04, dbL05, dbL06, dbL07, dbL08, dbL09, dbL10], [], []),
};

export const subjects: Subject[] = [
    reportSubject,
    databaseSubject,
    osSubject,
    dspSubject,
    saadSubject,
    networkSubject,
    ...otherSubjects
        .filter((subject) => subject.id !== 'dsp' && subject.id !== 'saad' && subject.id !== 'network')
        .map((subject) => ({ ...subject, searchIndex: () => outlineIndex(subject) })),
];

export const defaultSubject: Subject = osSubject;


let docHitsPromise: Promise<SearchHit[]> | null = null;

/**
 * The searchable text inside the big documents. Fetched the first time search opens,
 * so a normal page load never pays for the handbook or the lab write-ups.
 */
export function loadDocHits(): Promise<SearchHit[]> {
    if (!docHitsPromise) {
        const tag = (items: SearchItem[], subjectId: string): SearchHit[] => {
            const subject = subjects.find((item) => item.id === subjectId);
            return items.map((item) => ({ ...item, subjectId, subjectName: subject?.name ?? subjectId }));
        };
        docHitsPromise = Promise.all([loadHandbook(), loadOsModules(), loadOsLabs(), loadSaadLabs(), loadNetworkLabs()]).then(
            ([hb, osMods, osLabsData, saadData, networkData]) => [
                ...tag(handbookItems('/dsp', hb), 'dsp'),
                ...tag(modulesItems('/os', '/modules', osMods.modules, 'وحدات OS'), 'os'),
                ...tag(modulesItems('/os', '/labs-guide', osLabsData.modules, 'شرح اللابات'), 'os'),
                ...tag(modulesItems('/saad', '/labs-guide', saadData.modules, 'شرح اللابات'), 'saad'),
                ...tag(modulesItems('/network', '/labs-guide', networkData.modules, 'شرح اللابات'), 'network'),
            ],
        );
    }
    return docHitsPromise;
}

export function subjectById(id: string): Subject {
    return subjects.find((subject) => subject.id === id) ?? defaultSubject;
}

let hitsCache: SearchHit[] | null = null;

/**
 * Every searchable item across every subject. Built on first use: the index is
 * large, and most page loads never open the search box.
 */
export function searchHits(): SearchHit[] {
    if (!hitsCache) {
        hitsCache = subjects.flatMap((subject) =>
            subject.searchIndex().map((item) => ({ ...item, subjectId: subject.id, subjectName: subject.name })),
        );
    }
    return hitsCache;
}

export function subjectSize(subject: Subject): string {
    if (subject.kind === 'full') {
        return [
            subject.lectures.length ? `${subject.lectures.length} ${arCount(subject.lectures.length, 'محاضرة', 'محاضرات')}` : '',
            subject.sheets.length ? `${subject.sheets.length} ${arCount(subject.sheets.length, 'شيت', 'شيتات')}` : '',
            subject.labs.length ? `${subject.labs.length} ${arCount(subject.labs.length, 'لاب', 'لابات')}` : '',
        ]
            .filter(Boolean)
            .join(' · ');
    }
    const counter: Record<string, [string, string]> = {
        'المحاضرات': ['محاضرة', 'محاضرات'],
        'اللابات': ['لاب', 'لابات'],
        'السكاشن': ['سكشن', 'سكاشن'],
        'الكويزات': ['كويز', 'كويزات'],
        'امتحانات': ['امتحان', 'امتحانات'],
        'امتحانات وميدتيرم': ['امتحان', 'امتحانات'],
        'ملحقات': ['ملف', 'ملفات'],
    };
    const parts = subject.groups.map((group) => {
        const [one, few] = counter[group.label] ?? [group.label, group.label];
        return `${group.items.length} ${arCount(group.items.length, one, few)}`;
    });
    return parts.join(' · ');
}

export function driveUrl(id: string): string {
    return `https://drive.google.com/file/d/${id}/view`;
}

export function driveFolderUrl(id: string): string {
    return `https://drive.google.com/drive/folders/${id}`;
}
