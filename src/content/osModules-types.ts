import type { HbBlock } from './handbook-types';

export type OsSection = { title: string; blocks: HbBlock[] };
export type OsModule = { slug: string; title: string; blocks: HbBlock[]; sections: OsSection[] };
export type OsModules = {
    titleAr: string;
    titleEn: string;
    intro: string;
    sourceNote: string;
    modules: OsModule[];
};
