/** Table-of-contents data for the big documents, kept small so the sidebar and the
 *  home cards can render before the full document is fetched. Generated from the
 *  JSON sources; the document itself loads on demand. */

export type HandbookToc = { titleAr: string; sections: { slug: string; n: string; title: string; titleEn: string }[] };
export type ModulesToc = { titleAr: string; modules: { slug: string; title: string }[] };

export const handbookToc: HandbookToc = {
    titleAr: "المذكرة",
    sections: [
        { slug: "intro", n: "01", title: "المقدمة", titleEn: "المقدمة" },
        { slug: "task-1-arithmetic", n: "02", title: "TASK 1 — Arithmetic Operations", titleEn: "TASK 1 — Arithmetic Operations" },
        { slug: "task-2-operations", n: "03", title: "TASK 2 — Other Signal Operations", titleEn: "TASK 2 — Other Signal Operations" },
        { slug: "task-3-quantization", n: "04", title: "TASK 3 — Quantization", titleEn: "TASK 3 — Quantization" },
        { slug: "task-4", n: "05", title: "TASK 4 — Fourier Transform & Signal Processing", titleEn: "TASK 4 — Fourier Transform & Signal Processing" },
        { slug: "task-4-part-1-dft", n: "06", title: "TASK 4 — PART 1: Fourier Transform (DFT & FFT)", titleEn: "TASK 4 — PART 1: Fourier Transform (DFT & FFT)" },
        { slug: "task-4-part-2-frequency", n: "07", title: "PART 2 — Frequency Domain Operations", titleEn: "PART 2 — Frequency Domain Operations" },
        { slug: "task-4-part-3-smoothing", n: "08", title: "TASK 4 — PART 3: Signal Smoothing & Sharpening", titleEn: "TASK 4 — PART 3: Signal Smoothing & Sharpening" },
        { slug: "task-4-part-4-time", n: "09", title: "TASK 4 — PART 4: Time Operations", titleEn: "TASK 4 — PART 4: Time Operations" },
        { slug: "task-5-convolution", n: "10", title: "TASK 5 — Convolution", titleEn: "TASK 5 — Convolution" },
        { slug: "task-6-correlation", n: "11", title: "TASK 6 — Cross Correlation, Auto Correlation & Time Delay", titleEn: "TASK 6 — Cross Correlation, Auto Correlation & Time Delay" },
        { slug: "task-7-fir", n: "12", title: "TASK 7 — FIR Filter Design & Application", titleEn: "TASK 7 — FIR Filter Design & Application" },
        { slug: "final-part-code-review", n: "13", title: "FINAL PART — Code Review & Practical Understanding", titleEn: "FINAL PART — Code Review & Practical Understanding" },
        { slug: "final-revision-laws", n: "14", title: "FINAL REVISION — قوانين كل التاسكات", titleEn: "FINAL REVISION — قوانين كل التاسكات" },
        { slug: "comparisons", n: "15", title: "أهم المقارنات اللي لازم تكون حافظها", titleEn: "أهم المقارنات اللي لازم تكون حافظها" },
        { slug: "self-test", n: "16", title: "اختبار نفسك قبل المناقشة", titleEn: "اختبار نفسك قبل المناقشة" },
    ],
};

export const osModulesToc: ModulesToc = {
    titleAr: "شرح ملف OS’26-27 — Part II: Group Modules",
    modules: [
        { slug: "dynamic-allocator", title: "Module 1: Dynamic Allocator" },
        { slug: "kernel-heap", title: "Module 2: Kernel Heap" },
        { slug: "fault-handler-1", title: "Module 3: Fault Handler I (Placement)" },
        { slug: "blocking", title: "Module 4: Blocking" },
        { slug: "essay-questions", title: "أسئلة مقالية بالإنجليزي" },
        { slug: "review", title: "مراجعة سريعة" },
    ],
};

export const osLabsToc: ModulesToc = {
    titleAr: "شرح لابات OS — من Lab 1 لـ Lab 6",
    modules: [
        { slug: "overview", title: "نظرة عامة على اللابات" },
        { slug: "lab-1", title: "Lab 1 – Environment & Kernel I" },
        { slug: "lab-2", title: "Lab 2 – Getting Familiar with FOS II" },
        { slug: "lab-3", title: "Lab 3 – Intel Memory Management" },
        { slug: "lab-4", title: "Lab 4 – Intel Memory Management II" },
        { slug: "lab-5", title: "Lab 5" },
        { slug: "lab-6", title: "Lab 6 – Intel Memory Management IV" },
    ],
};

export const saadLabsToc: ModulesToc = {
    titleAr: "شرح لابات SAAD — من Lab 1 لـ Lab 9",
    modules: [
        { slug: "overview", title: "نظرة عامة على لابات SAAD" },
        { slug: "lab1", title: "Lab 1 – Version Control Using Git" },
        { slug: "lab2", title: "Lab 2 – Branching & Merging Using Git" },
        { slug: "lab3", title: "Lab 3 – Resolving Conflicts, Delete Branch, Rebase & Stash" },
        { slug: "lab4", title: "Lab 4 – Collaboration with GitHub" },
        { slug: "lab5", title: "Lab 5 – CI/CD with GitHub Actions" },
        { slug: "lab6", title: "Lab 6 – Trello" },
        { slug: "lab7", title: "Lab 7 – Introduction to Jira" },
        { slug: "lab8", title: "Lab 8 – Working on Jira" },
        { slug: "lab9", title: "Lab 9 – Refactoring" },
        { slug: "review", title: "مراجعة نهائية للـ Labs الأربعة" },
    ],
};

export const networkLabsToc: ModulesToc = {
    titleAr: "شرح لابات الشبكات — من Lab 1 لـ Lab 9",
    modules: [
        { slug: "overview", title: "نظرة عامة على لابات الشبكات" },
        { slug: "lab1", title: "Lab 1 – Building Basic IP Networks with eNSP" },
        { slug: "lab2", title: "Lab 2 – VLSM & Subnetting" },
        { slug: "lab3", title: "Lab 3 – Basic Configuration & Connectivity" },
        { slug: "lab4", title: "Lab 4 – Transport Layer Protocols & Telnet" },
        { slug: "lab5", title: "Lab 5 – ARP & Establishing a Switched Network" },
        { slug: "lab6", title: "Lab 6 – IP Routing & Static Routes" },
        { slug: "lab7", title: "Lab 7 – Link State Routing with OSPF" },
        { slug: "lab8", title: "Lab 8 – FTP & DHCP" },
        { slug: "lab9", title: "Lab 9 – Basic Configuration, Routing & OSPF" },
    ],
};
