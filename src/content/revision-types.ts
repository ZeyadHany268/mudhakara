/** One function of the practical, as the revision sheet shows it. */
export interface RevFunction {
    /** his function name, as in the code */
    name: string;
    /** one line: what the function does */
    purpose: string;
    /** the law or laws of this function, from the laws summary */
    laws: RevLaw[];
    /** the order to write it in, step by step */
    steps: string[];
    /** his code, verbatim from the handbook source */
    code: string;
}

export interface RevTask {
    n: string;
    slug: string;
    titleEn: string;
    titleAr: string;
    functions: RevFunction[];
}

export interface RevLaw {
    /** the operation name, as the handbook's revision table names it */
    op: string;
    /** the formula cell, the same KaTeX the PDF renders */
    html: string;
}

export interface Revision {
    titleAr: string;
    titleEn: string;
    intro: string;
    lawsNote: string;
    laws: RevLaw[];
    tasks: RevTask[];
}
