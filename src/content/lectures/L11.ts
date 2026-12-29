import type { Lecture } from '../types';

export const L11: Lecture = {
    slug: 'l11',
    num: '11',
    titleAr: 'المراجعة النهائية: خريطة الامتحان والأجزاء الناقصة',
    titleEn: 'L11: Summary, Missing Parts & Revision',
    source: 'ملف [OS\'27] Lec11 - REVISION [ANN].pptx من فولدر [OS27] L11 في الدرايف، والفيديوهين: L11 Part I (Summary & Missing Parts) و Part II (Revision)',
    slideCount: 84,
    hiddenCount: 0,
    hiddenList: 'لا يوجد',
    visibleCount: 84,
    minutes: 214,
    sections: [
        {
            id: 'exam',
            label: 'الجزء 1',
            title: 'شكل الامتحان ووزن كل جزء',
            blocks: [
                { k: 'p', t: 'السلايد 14 هي أهم سلايد في المحاضرة: الدكتور بيقسّم الامتحان لأربع أجزاء بنسب واضحة. النسب دي هي اللي المفروض تحدد مذاكرتك.' },
                {
                    k: 'table',
                    head: ['الجزء', 'النسبة'],
                    rows: [
                        ['PART 1: OS & Process Management', '~15%'],
                        ['PART 2: Memory Management', '~25%'],
                        ['PART 3: CPU Scheduling', '~20%'],
                        ['PART 4: Concurrency', '~40%'],
                    ],
                },
            ],
        },
        {
            id: 'summary',
            label: 'الجزء 2',
            title: 'ملخص الكورس: الأعمدة الثلاثة',
            blocks: [
                { k: 'p', t: 'السلايدات 9-13 بتلخص الكورس: المعالج، والذاكرة، والعمليات اللي بتشتغل مع بعض. وكل حاجة ليها abstraction، وطريقة تنفيذ، ومشاكل وحلول.' },
            ],
        },
        {
            id: 'missing',
            label: 'الجزء 3',
            title: 'الأجزاء الناقصة: thread scheduling و check & go وفلاسفة المائدة',
            blocks: [
                { k: 'p', t: 'المحاضرة بتكمّل تلات حاجات: Dedicated Processor Assignment في جدولة الـ threads، وCheck & Go كمشكلة concurrency جديدة، ومثال فلاسفة المائدة في الجمود.' },
            ],
        },
        {
            id: 'problems',
            label: 'الجزء 4',
            title: 'مسائل المراجعة على كل شابتر',
            blocks: [
                { k: 'p', t: 'بعد الملخص الدكتور بيحل مسائل على كل جزء: OS، الذاكرة، جدولة المعالج الواحد، تعدد المعالجات، التزامن، والجمود.' },
            ],
        },
    ],
    review: {
        summary: [
            'شكل الامتحان أربع أجزاء: OS 15%، الذاكرة 25%، الجدولة 20%، التزامن 40%.',
            'التزامن أكبر جزء، والذاكرة اللي بعده.',
            'المحاضرة بتكمّل تلات أجزاء ناقصة وتقفل الكورس بمسائل مراجعة.',
        ],
        terms: [
            { en: 'Exam structure', ar: 'توزيع درجات الامتحان على الأجزاء.' },
            { en: 'Dedicated processor assignment', ar: 'تخصيص معالج لكل thread طول عمر التطبيق.' },
            { en: 'Check & Go', ar: 'بدل ما تستنى، تفحص وتخرج لو مفيش مكان.' },
            { en: 'Revision', ar: 'مراجعة نهائية بمسائل على كل شابتر.' },
        ],
        equations: [],
        questions: [
            'إيه نسب الأجزاء الأربعة في الامتحان؟',
            'إيه الفرق بين gang scheduling و dedicated assignment؟',
            'إزاي Check & Go بيحل مشكلة العميل اللي بيستنى مكان فاضي؟',
        ],
        quiz: [
            { q: 'أكبر جزء في الامتحان هو:', options: ['OS', 'الذاكرة', 'الجدولة', 'التزامن'], correct: 3, why: 'التزامن ~40%.' },
            { q: 'الذاكرة نسبتها:', options: ['15%', '20%', '25%', '40%'], correct: 2, why: 'PART 2 ~25%.' },
            { q: 'الجدولة نسبتها:', options: ['15%', '20%', '25%', '40%'], correct: 1, why: 'PART 3 ~20%.' },
        ],
    },
};
