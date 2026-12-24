import lab1 from './netCmd/lab1.json';
import lab2 from './netCmd/lab2.json';
import lab3 from './netCmd/lab3.json';
import lab4 from './netCmd/lab4.json';
import lab5 from './netCmd/lab5.json';
import lab6 from './netCmd/lab6.json';
import lab7 from './netCmd/lab7.json';
import lab8 from './netCmd/lab8.json';
import lab9 from './netCmd/lab9.json';

export type NcStep = {
    text: string;
    cmds?: string[];
};

export type NcTopoImage = {
    src: string;
    alt: string;
    w: number;
    h: number;
};

export type NcExercise = {
    title: string;
    goal: string;
    topology?: string;
    images?: NcTopoImage[];
    steps: NcStep[];
    notes?: string[];
};

export type NcLab = {
    id: string;
    num: string;
    title: string;
    subtitle: string;
    exercises: NcExercise[];
};

export type NcDoc = {
    titleAr: string;
    titleEn: string;
    intro: string;
    sourceNote: string;
    labs: NcLab[];
};

/** Every hands-on exercise in Network labs 1-9, with the steps and the VRP commands. */
export const networkCommands = {
    titleAr: 'أوامر لابات الشبكات — كل تمرين عملي بخطواته وأوامره',
    titleEn: 'NETWORK — HANDS-ON & COMMANDS',
    intro:
        'كل تمرين عملي في لابات الشبكات 1 لـ 9 في صفحة واحدة: المطلوب منك، الخطوات بالترتيب، والأوامر اللي بتكتبها بالحرف. الأوامر هي أوامر VRP زي ما هي مكتوبة في سلايدات اللاب نفسه.',
    sourceNote:
        'المحتوى مأخوذ من سلايدات لابات الشبكات 1–9 في فولدر Network على درايفك، سلايد بسلايد. مفيش أوامر مكتوبة من الذاكرة.',
    labs: [lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8, lab9] as NcLab[],
} as NcDoc;
