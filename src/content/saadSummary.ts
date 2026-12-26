/**
 * Quick revision summaries: one page per lecture, the same four slots every time.
 *
 * The shape is fixed on purpose. Slot 00 holds the lecture in one or two lines,
 * 01 lists the points in the doctor's order, 02 is the concept map with the
 * lecture's place in the course, 03 is what makes it stick, 04 is the self-test.
 * A new lecture fills the same slots; nothing here is specific to one subject.
 */

export type SumBranch = {
    /** the number that sits on the node, matching the lecture's own order */
    tag: string;
    title: string;
    /** the relationship to the hub, written on the connector */
    sub: string;
    items?: string[];
};

export type SumMap = {
    hub: { label: string; title: string; sub: string };
    branches: SumBranch[];
};

export type SumArcNode = { num: string; title: string; note: string; here?: boolean };

export type SumContrast = { a: string; b: string; line: string };

export type SumQa = { q: string; a: string };

export type LectureSummary = {
    slug: string;
    num: string;
    titleAr: string;
    titleEn: string;
    /** the big idea, one or two lines */
    bigIdea: string;
    /** the points that matter, in the doctor's order */
    points: string[];
    map: SumMap;
    arc: { note: string; nodes: SumArcNode[] };
    stick: { contrasts: SumContrast[]; analogy: string; mistake: string; questions: SumQa[] };
    quiz: SumQa[];
};

const l01: LectureSummary = {
    slug: 'l01',
    num: '1',
    titleAr: 'مقدمة تحليل وتصميم النظم: SDLC، دراسة الجدوى، ومكان الـ Business Analyst',
    titleEn: 'Lecture 1 — Introduction to Business Analysis',
    bigIdea:
        'النظام بيتعمل في دورة حياة **SDLC** من التخطيط للصيانة، وكل مرحلة فيها بتجاوب سؤال مختلف. الـ **Business Analyst** بيفهم المشكلة، والـ **System Analyst** بيحلها بالتكنولوجيا.',
    points: [
        '**SDLC** = منهجية تقليدية لتطوير وصيانة واستبدال نظم المعلومات، خمس مراحل بالترتيب.',
        '**Planning**: ليه هنبني النظام وإزاي، وناتجه **Project Plan**.',
        '**Feasibility Study** جوا التخطيط: 8 خطوات تخلص بـ **Formal System Proposal**، وأربع أنواع: Economic, Technical, Operational, Schedule.',
        '**Analysis**: النظام المفروض يعمل إيه (**What**) — وناتجه المتطلبات.',
        '**Design**: هيعمل الشغل ده إزاي (**How**)، و**Logical** قبل **Physical**.',
        '**Implementation**: Code, Validate, Install, Support — الاختبار جواها مش مرحلة لوحدها.',
        '**Maintenance**: مش آخر مرحلة وخلاص، الدورة بتتكرر: إصلاح وتحسين.',
        '**Business Analysis** = فهم مشكلة المؤسسة واقتراح حل يحقق قيمة؛ والـ **BA** بيجيب الـ **Actual needs** مش اللي على السطح.',
        '**System Analyst** بيستخدم التكنولوجيا نفسها لحل مشكلة الأعمال، وموجود في الخمس مراحل.',
        '**BACCM** ستة مفاهيم: Change, Need, Solution, Stakeholder, Value, Context — و**Stakeholder** أي حد ليه مصلحة في المشروع.',
        '**CASE Tools** وظايفها ستة وقلبها **Central Repository**، و**Outsourcing** تسليم شغل IT لشركة برّه بخمسة أسباب.',
    ],
    map: {
        hub: { label: 'L01', title: 'Business Analysis & SDLC', sub: 'المادة بتبدأ هنا: النظام بيتعمل إزاي، ومين بيفهم المشكلة' },
        branches: [
            {
                tag: '01',
                title: 'SDLC',
                sub: 'الترتيب اللي بيتسأل عليه',
                items: ['Planning → Analysis → Design → Implementation → Maintenance'],
            },
            {
                tag: '02',
                title: 'Feasibility',
                sub: 'جوا Planning',
                items: ['8 خطوات → Formal System Proposal', 'Economic · Technical · Operational · Schedule'],
            },
            {
                tag: '03',
                title: 'Analysis ≠ Design',
                sub: 'سؤالين مختلفين',
                items: ['Analysis: What', 'Design: How — Logical ثم Physical'],
            },
            {
                tag: '04',
                title: 'BA → SA',
                sub: 'يفهم، وبعدين يحل',
                items: ['BA: احتياج الأعمال', 'SA: الحل بالتكنولوجيا في الخمس مراحل'],
            },
            {
                tag: '05',
                title: 'BACCM + Stakeholders',
                sub: 'أدوات فهم السياق',
                items: ['Change · Need · Solution · Stakeholder · Value · Context'],
            },
            {
                tag: '06',
                title: 'CASE + Outsourcing',
                sub: 'أدوات الشغل ومين ينفذه',
                items: ['6 وظايف، قلبها Central Repository', 'Outsourcing: 5 أسباب'],
            },
        ],
    },
    arc: {
        note: 'المحاضرة دي هي الخريطة الكبيرة؛ اللي بعدها بتفتح مرحلة واحدة منها وتفصّلها.',
        nodes: [
            { num: 'L01', title: 'الأساس', note: 'المفاهيم والمراحل', here: true },
            { num: 'L02', title: 'بتفصّل Planning', note: 'تسعير، خطة، جدولة، Critical Path' },
            { num: 'L03', title: 'بتفصّل Analysis', note: 'المتطلبات وأنواعها' },
        ],
    },
    stick: {
        contrasts: [
            { a: 'Analysis', b: 'Design', line: 'النظام يعمل إيه · يعمله إزاي' },
            { a: 'Logical design', b: 'Physical design', line: 'مستقل عن التكنولوجيا · مربوط بتفاصيل التنفيذ' },
            { a: 'Business Analyst', b: 'System Analyst', line: 'احتياج الأعمال · الحل بالتكنولوجيا' },
            { a: 'Economic', b: 'Technical', line: 'الفلوس · إمكانية التكنولوجيا' },
        ],
        analogy:
            '**SDLC** زي بناء عمارة: ميزانية وترخيص (**Planning**)، وبعدها تحدد الشقة عايزة كام أوضة (**Analysis**)، وبعدها الرسومات (**Design**)، وبعدها البناء (**Implementation**)، وبعدها سباكة وكهربا كل ما حاجة تبوظ (**Maintenance**). ودراسة الجدوى = قبل ما تحفر الأساس: هل نقدر نبني أصلًا؟',
        mistake:
            'أشهر غلطة: يحسبوا **Testing** مرحلة سادسة لوحدها، والصيانة آخر مرحلة بتقفل. الصح: الاختبار جوه **Implementation**، والصيانة بتعيد الدورة كلها.',
        questions: [
            { q: 'إيه الفرق بين Analysis وDesign؟', a: 'Analysis بيقول النظام المفروض يعمل إيه (What)، وDesign بيقول هيعمله إزاي (How).' },
            { q: 'ليه دراسة الجدوى بتتعمل قبل التصميم؟', a: 'عشان تحدد المشكلة وحدودها وتقرر إذا كان المشروع يستاهل أصلًا قبل ما تصرف وقت وتكلفة على حل.' },
            { q: 'مين بيحدد المتطلبات: BA ولا SA؟', a: 'الـ BA بيفهم الاحتياج الحقيقي ويحوّله لمتطلبات، والـ SA بيترجمها لتصميم نظام.' },
            {
                q: 'الموظفين رافضين النظام الجديد — ده أنهي نوع Feasibility؟',
                a: 'Operational، لأنه عن قبول المستخدمين. الفلوس = Economic، والوقت = Schedule.',
            },
            { q: 'إيه وظيفة الـ Central Repository في CASE Tools؟', a: 'مكان مركزي واحد بيتخزن فيه كل معلومات المشروع، وباقي الأدوات بتقرا منه.' },
        ],
    },
    quiz: [
        { q: 'مراحل SDLC الخمسة بالترتيب؟', a: 'Planning → Analysis → Design → Implementation → Maintenance.' },
        { q: 'أنواع الـ Feasibility الأربعة؟', a: 'Economic, Technical, Operational, Schedule.' },
        { q: 'ناتج مرحلة التخطيط إيه؟', a: 'Project Plan، وجواها دراسة الجدوى اللي بتخلص بـ Formal System Proposal.' },
        { q: 'مفاهيم BACCM الستة؟', a: 'Change, Need, Solution, Stakeholder, Value, Context.' },
        {
            q: 'إمتى الشركة تلجأ لـ Outsourcing؟',
            a: 'لما التطوير يبقى مش نشاطها الأساسي، أو عايزة تقلل التكلفة أو وقت السوق، أو تفضى مواردها الداخلية.',
        },
    ],
};

/** Keyed by `${subjectId}/${lectureSlug}`, so any subject can carry summaries. */
const summaries: Record<string, LectureSummary> = {
    'saad/l01': l01,
};

export function summaryFor(subjectId: string, slug: string): LectureSummary | undefined {
    return summaries[`${subjectId}/${slug}`];
}

export function summariesFor(subjectId: string): LectureSummary[] {
    return Object.entries(summaries)
        .filter(([key]) => key.startsWith(`${subjectId}/`))
        .map(([, summary]) => summary);
}
