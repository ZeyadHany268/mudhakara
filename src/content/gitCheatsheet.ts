import data from './gitCheatsheet.json';

export type CheatRow = { cmd: string; fn: string };
export type CheatLab = { slug: string; title: string; commands: CheatRow[] };
export type GitCheatsheet = {
    titleAr: string;
    titleEn: string;
    intro: string;
    sourceNote: string;
    labs: CheatLab[];
};

export const gitCheatsheet = data as GitCheatsheet;
