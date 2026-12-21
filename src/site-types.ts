import type { Lecture, Sheet, Lab } from './content/types';
import type { SearchItem } from './content';
import type { Handbook } from './content/handbook-types';
import type { HandbookToc, ModulesToc } from './content/docToc';
import type { Revision } from './content/revision-types';
import type { OsModules } from './content/osModules-types';

export type SlideLine = { n: number; t: string };

/** One real file from the user's Drive, with the slide titles read out of it. */
export type SourceItem = {
    id: string;
    num?: string;
    title: string;
    file: string;
    driveId: string;
    pages: number;
    outline?: SlideLine[];
};

export type SourceGroup = {
    key: string;
    label: string;
    note?: string;
    items: SourceItem[];
};

export type FullSubject = {
    kind: 'full';
    id: string;
    name: string;
    nameEn: string;
    intro: string;
    sourceNote: string;
    lectures: Lecture[];
    sheets: Sheet[];
    labs: Lab[];
    /**
     * The big documents are fetched on demand: `toc` is the small table of contents the
     * sidebar and the home cards need, `load` fetches the document itself.
     */
    handbook?: { toc: HandbookToc; load: () => Promise<Handbook> };
    revision?: { load: () => Promise<Revision> };
    modules?: { toc: ModulesToc; load: () => Promise<OsModules> };
    labsDoc?: { toc: ModulesToc; load: () => Promise<OsModules> };
    /** Optional file map from the Drive folder, shown under the written content. */
    groups?: SourceGroup[];
    status?: string;
    /** Built on first search, not at page load: the index is large. */
    searchIndex: () => SearchItem[];
    driveFolder?: string;
};

/** What a doc page needs from its subject, so both kinds can render one. */
export type GroupedSubject = {
    id: string;
    name: string;
    sourceNote: string;
    groups: SourceGroup[];
    /** The written lab explanations, so a lab's file page can point at its explanation. */
    labsDoc?: { toc: ModulesToc };
};

export type OutlineSubject = {
    kind: 'outline';
    id: string;
    name: string;
    nameEn: string;
    intro: string;
    sourceNote: string;
    status: string;
    groups: SourceGroup[];
    /** Written lab explanations, shown at /<subject>/labs-guide. */
    labsDoc?: { toc: ModulesToc; load: () => Promise<OsModules> };
    /** Built on first search, not at page load: the index is large. */
    searchIndex: () => SearchItem[];
    driveFolder?: string;
};

export type Subject = FullSubject | OutlineSubject;

export type OutlineSubjectBase = Omit<OutlineSubject, 'searchIndex'>;

export type SearchHit = SearchItem & { subjectId: string; subjectName: string };
