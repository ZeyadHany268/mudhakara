import data from './osFunctions.json';

export type FnParam = [string, string];

export type FnEntry = {
    name: string;
    cmd: string | null;
    sig: string;
    file: string;
    tag: string;
    what: string;
    params: FnParam[];
    ret: string;
    code: string | null;
    notes: string[];
};

export type FnLab = {
    id: string;
    num: string;
    title: string;
    subtitle: string;
    functions: FnEntry[];
};

export type FnDoc = {
    titleAr: string;
    titleEn: string;
    intro: string;
    sourceNote: string;
    labs: FnLab[];
};

/** Every function in OS labs 1-6, with its code and what it does. */
export const osFunctions = data as unknown as FnDoc;
