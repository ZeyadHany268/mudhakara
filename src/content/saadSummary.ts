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
        '**SDLC** = منهجية تقليدية لتطوير وصيانة واستبدال نظم المعلومات، خمس مراحل.',
        '**Planning**: ليه هنبني النظام وإزاي، وناتجه **Project Plan**.',
        '**Feasibility** جوا التخطيط: 8 خطوات تخلص بـ **Formal System Proposal**، وأربع أنواع: Economic, Technical, Operational, Schedule.',
        '**Analysis**: النظام المفروض يعمل إيه (**What**) — وناتجه المتطلبات.',
        '**Design**: هيعمل الشغل ده إزاي (**How**)، و**Logical** قبل **Physical**.',
        '**Implementation**: Code, Validate, Install, Support — والاختبار جواها.',
        '**Maintenance**: الدورة بتتكرر، إصلاح وتحسين.',
        '**BA** بيفهم مشكلة المؤسسة ويجيب الـ **Actual needs** مش اللي على السطح، و**SA** بيحلها بالتكنولوجيا في الخمس مراحل.',
        '**BACCM**: Change, Need, Solution, Stakeholder, Value, Context.',
        '**CASE Tools** ست وظايف وقلبها **Central Repository**، و**Outsourcing** تسليم شغل IT لشركة برّه.',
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
                items: ['Analysis: What · Design: How'],
            },
            {
                tag: '04',
                title: 'BA → SA',
                sub: 'يفهم، وبعدين يحل',
                items: ['BA: الاحتياج · SA: الحل بالتكنولوجيا'],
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
                items: ['CASE: 6 وظايف، قلبها Repository', 'Outsourcing: 5 أسباب'],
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
            '**SDLC** زي بناء عمارة: ميزانية وترخيص (**Planning**)، أوض الشقة (**Analysis**)، الرسومات (**Design**)، البناء (**Implementation**)، وسباكة وكهربا بعد السكن (**Maintenance**). ودراسة الجدوى = قبل ما تحفر الأساس: هل نقدر نبني أصلًا؟',
        mistake:
            'أشهر غلطة: **Testing** مرحلة سادسة لوحدها، والصيانة آخر مرحلة بتقفل. الصح: الاختبار جوه **Implementation**، والصيانة بتعيد الدورة.',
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

const l02: LectureSummary = {
    slug: 'l02',
    num: '2',
    titleAr: 'تخطيط المشروع: التسعير، الخطة، الجدولة، والمسار الحرج',
    titleEn: 'Lecture 2 — Project Planning',
    bigIdea:
        'التخطيط = تقسم المشروع مهام، تسعّرها، وتحدد مين بيعملها وإمتى. والـ **Critical Path** هو اللي بيحكم: أطول مسار في الـ **Activity Network**، ومدته هي أقصر وقت المشروع يخلص فيه.',
    points: [
        '**Project Planning** = تقسيم المشروع لأجزاء، توزيعها على الفريق، وتوقع المشاكل قبل ما تحصل؛ وناتجه **Project Plan**.',
        'التخطيط تلات مراحل: **Proposal** قبل الاتفاق، **Startup** بعده، و**Development** أثناء التنفيذ.',
        '**Software Pricing** مش تكلفة + مكسب؛ خمسة عوامل: Contractual Terms, Cost Estimate Uncertainty, Financial Health, Market Opportunity, Requirements Volatility.',
        '**Underpricing** لدخول سوق جديد أو الحفاظ على الفريق، و**Overpricing** للعقد الثابت وتغطية المخاطر.',
        '**Plan-driven**: خطة مفصلة قبل التنفيذ؛ الـ **Project Plan** 7 عناصر، وخمس خطط مكملة (Configuration, Deployment, Maintenance, Quality, Validation).',
        'التخطيط دايري: خطة → تنفيذ → متابعة → تعديل؛ والافتراضات واقعية، والـ **Contingency** احتياطي جاهز، والـ **Risk Mitigation** إجراءات لما الخطر يظهر.',
        '**Scheduling** = المهام + مين بيعملها + إمتى؛ خطواته: قسّم، وازي، وقلّل الـ **Dependencies**.',
        'مشاكل الجدولة الأربعة: التقدير صعب، الإنتاجية مش بتزيد بعدد الناس، زيادة الناس بتأخر المتأخر، والمفاجآت بتحصل.',
        'الـ **Activity** ليها Duration وEffort وDeadline ونهاية محددة؛ والـ **Milestone** نقطة قياس، والـ **Deliverable** حاجة بتتسلم.',
        '**Bar Chart** بيوضح المدة، و**Activity Network** بيوضح الاعتماد؛ والـ **Slack** سماح للمهام اللي بره المسار الحرج.',
        'تقدير الوقت: **Most Likely** 50 يوم، **Optimistic** 43، **Pessimistic** 59؛ و**PERT** معادلته TE=(O+4M+P)/6 ≈ 50.33.',
    ],
    map: {
        hub: { label: 'L02', title: 'Project Planning', sub: 'بعد ما المشروع يتوافق عليه: تسعير، خطة، جدولة، وأقصر وقت يخلص فيه' },
        branches: [
            {
                tag: '01',
                title: 'Pricing',
                sub: 'تسعير البرمجيات',
                items: ['5 عوامل بتغيّر السعر', 'Underpricing · Overpricing'],
            },
            {
                tag: '02',
                title: 'Project Plan',
                sub: 'الخطة نفسها',
                items: ['7 عناصر + 5 خطط مكملة', 'Plan-driven مقابل Agile'],
            },
            {
                tag: '03',
                title: 'Planning process',
                sub: 'عملية التخطيط',
                items: ['دايري: خطة → متابعة → تعديل', 'Assumptions · Contingency'],
            },
            {
                tag: '04',
                title: 'Scheduling',
                sub: 'الجدولة ومشاكلها',
                items: ['قسّم · وازي · قلّل Dependencies', '4 مشاكل: تقدير · ناس · مفاجآت'],
            },
            {
                tag: '05',
                title: 'Critical Path',
                sub: 'القلب بتاع المحاضرة',
                items: ['أطول مسار = مدة المشروع', 'Slack: سماح اللي بره'],
            },
            {
                tag: '06',
                title: 'Time estimation',
                sub: 'PERT',
                items: ['O 43 · M 50 · P 59', 'TE=(O+4M+P)/6 ≈ 50.33'],
            },
        ],
    },
    arc: {
        note: 'المحاضرة دي بتاخد مرحلة **Planning** من محاضرة 1 وتفصّلها: خطة وجدول ومسار حرج.',
        nodes: [
            { num: 'L01', title: 'الأساس', note: 'المفاهيم ومراحل SDLC' },
            { num: 'L02', title: 'بتفصّل Planning', note: 'تسعير، خطة، جدولة، Critical Path', here: true },
            { num: 'L03', title: 'بتفصّل Analysis', note: 'المتطلبات وأنواعها' },
        ],
    },
    stick: {
        contrasts: [
            { a: 'Duration', b: 'Effort', line: 'وقت على الساعة · مجهود ناس (Person-Days)' },
            { a: 'Milestone', b: 'Deliverable', line: 'نقطة قياس تقدم · حاجة بتتسلم' },
            { a: 'Bar Chart', b: 'Activity Network', line: 'المهام مقابل الوقت · الاعتماد بين المهام' },
            { a: 'Plan-driven', b: 'Agile', line: 'خطة مفصلة من الأول · تعديل مستمر' },
        ],
        analogy:
            '**Critical Path** زي أطول طريق في رحلة ليها فروع: لو الطريق ده اتزحم، الوصول كله بيتأخر، والباقي عنده وقت سماح يتحرك فيه. وعشان كده بنحسب الوقت على المسار الحرج بس.',
        mistake:
            'أشهر غلطة: تفتكر **Critical Path** هو أقصر مسار، أو المسار اللي فيه أكبر عدد مهام. الصح: أطول مسار بالوقت، ومدته هي مدة المشروع. وغلطة تانية: تزوّد ناس على مشروع متأخر، فبيتأخر أكتر.',
        questions: [
            { q: 'ليه الـ Critical Path بيحدد مدة المشروع؟', a: 'لأنه أطول مسار بالوقت، والمشروع مش بيخلص غير لما كل المسارات تخلص.' },
            { q: 'إيه الفرق بين Duration وEffort؟', a: 'Duration وقت تقويمي للمهمة، وEffort مجهود الناس (Person-Days) = عدد الأشخاص × عدد الأيام.' },
            { q: 'عايز تختصر مدة المشروع، تختصر أنهي مهام؟', a: 'المهام اللي على الـ Critical Path؛ تقصير مهمة بره المسار مش بيقصّر المشروع.' },
            { q: 'إيه اللي يخلي الشركة تسعّر أقل من تكلفتها؟', a: 'تدخل سوق جديد، أو تحافظ على فريقها، أو حالتها المالية محتاجة Cash Flow (Underpricing).' },
            { q: 'إيه الفرق بين Contingency وRisk Mitigation؟', a: 'Contingency احتياطي محجوز مقدمًا في الخطة، وMitigation إجراءات بتتعمل لما الخطر يظهر.' },
        ],
    },
    quiz: [
        { q: 'مراحل التخطيط التلاتة؟', a: 'Proposal Planning، Project Startup Planning، Development Planning.' },
        { q: 'العوامل الخمسة اللي تأثر على سعر البرمجيات؟', a: 'Contractual Terms, Cost Estimate Uncertainty, Financial Health, Market Opportunity, Requirements Volatility.' },
        { q: 'عناصر Project Plan السبعة؟', a: 'Introduction, Project Organization, Risk Analysis, Resources, Work Breakdown, Project Schedule, Monitoring and Reporting.' },
        { q: 'مشاكل الجدولة الأربعة؟', a: 'صعوبة التقدير، الإنتاجية مش بتزيد بعدد الناس، زيادة الناس بتأخر المشروع، والمفاجآت بتحصل.' },
        { q: 'المسار الحرج في مثال المحاضرة؟', a: 'T4 → T8 → T10 → T12، بمدته 10+25+15+10 = 60 يوم.' },
    ],
};

const l03: LectureSummary = {
    slug: 'l03',
    num: '3',
    titleAr: 'هندسة المتطلبات (١): الأنواع، الـ FR والـ NFR، والـ Elicitation',
    titleEn: 'Lecture 3 — Requirements Engineering I',
    bigIdea:
        'الـ **Requirement** مش وظيفة بس: ممكن يكون هدف، أو احتياج، أو وظيفة، أو طريقة انتقال. وأهم تقسيمة: **Functional** (بيعمل إيه) و**Non-Functional** (بيشتغل بكفاءة إيه).',
    points: [
        'الـ **Requirement** ممكن يكون وظيفة أو خاصية أو قاعدة أو مستوى جودة، ولازم يكون واضح ومحدد.',
        'التصنيف أربعة أنواع: **Business** (ليه)، **Stakeholder** (محتاج إيه)، **Solution** (السيستم يعمل إيه)، **Transition** (إزاي ننتقل).',
        '**Solution** بتنقسم **FR** (What) و**NFR** (How well).',
        'المتطلب الغامض مشكلة (المستخدم والمبرمج يفهموه بطريقتين)، والحل **3Cs**: Clear, Complete, Consistent.',
        'أنواع الـ **FR** تسعة: Authentication, Authorization, Data Processing, UI/UX, Reporting, Integration, Transactions, Errors, Backup.',
        '**Functional Decomposition** بتقسّم الوظيفة الكبيرة لمهام، والـ **WBS** بتنظم التقسيم ده في هيكل شغل.',
        'الـ **NFR** لازم يكون **Verifiable** بمقياس؛ لو مش قابل للقياس فهو **Goal** مش Requirement. وتلات أنواع: Product, Organizational, External.',
        'مقاييس الـ **NFR**: سرعة، حجم، سهولة، اعتمادية، إتاحة؛ و**FURPS** خمسة، و**FURPS+** بيضيف أربع فئات.',
        '**Perfect Technology**: لو الشرط فضل موجود والتكنولوجيا مثالية يبقى **NFR**؛ ولو مش محتاجها يبقى **FR**.',
        '**Elicitation** = تجمع المتطلبات من الـ Stakeholders: List وMap وMatrix، و**Mind Map**، و**Persona** مقابل **Proto-Persona**.',
    ],
    map: {
        hub: { label: 'L03', title: 'Requirements Engineering', sub: 'مرحلة Analysis بتبدأ هنا: المتطلب إيه أنواعه، وإزاي نجمعه صح' },
        branches: [
            {
                tag: '01',
                title: 'Classification',
                sub: 'أربعة أنواع',
                items: ['Business · Stakeholder · Solution · Transition', 'Solution = FR + NFR'],
            },
            {
                tag: '02',
                title: 'Functional',
                sub: 'السيستم بيعمل إيه',
                items: ['9 أنواع للـ FR', 'Decomposition + WBS'],
            },
            {
                tag: '03',
                title: 'Non-Functional',
                sub: 'بيشتغل بكفاءة إيه',
                items: ['Verifiable مش Goal', 'Product · Organizational · External'],
            },
            {
                tag: '04',
                title: 'FURPS +',
                sub: 'مقياس ومصطلح',
                items: ['FURPS: 5 · FURPS+: 4', 'Perfect Technology: FR أم NFR'],
            },
            {
                tag: '05',
                title: 'Elicitation',
                sub: 'من الـ Stakeholders',
                items: ['List · Map · Matrix', 'Mind Map'],
            },
            {
                tag: '06',
                title: 'Persona',
                sub: 'مين المستخدم',
                items: ['Persona: بحث حقيقي', 'Proto-Persona: أقل دقة'],
            },
        ],
    },
    arc: {
        note: 'المحاضرة دي أول واحدة جوه مرحلة **Analysis**؛ ومحاضرة 4 بتكمّل نفس الموضوع.',
        nodes: [
            { num: 'L01', title: 'الأساس', note: 'المفاهيم ومراحل SDLC' },
            { num: 'L02', title: 'بتفصّل Planning', note: 'تسعير، خطة، جدولة' },
            { num: 'L03', title: 'بتفصّل Analysis', note: 'المتطلبات وأنواعها', here: true },
        ],
    },
    stick: {
        contrasts: [
            { a: 'Functional', b: 'Non-Functional', line: 'بيعمل إيه · بيشتغل بكفاءة إيه' },
            { a: 'Business', b: 'Stakeholder', line: 'هدف المؤسسة · احتياج طرف معين' },
            { a: 'Goal', b: 'Verifiable NFR', line: 'كلام عام · مقياس تقدر تختبره' },
            { a: 'Persona', b: 'Proto-Persona', line: 'بحث مستخدمين · معلومات محدودة' },
        ],
        analogy:
            'المتطلبات زي مواصفات شقة قبل التسليم: عدد الأوض ووظايفها (**Functional**)، والمساحة والضوء والتهوية (**NFR**). لو كتبت «الشقة حلوة» من غير مقاس، مش هتعرف تسلم ولا تستلم.',
        mistake:
            'أشهر غلطة: تكتب الـ **NFR** كلام عام («سهل الاستخدام»، «سريع») من غير رقم. الصح مقياس: بعد 4 ساعات تدريب، متوسط الأخطاء ما يزيدش عن 2 في الساعة.',
        questions: [
            { q: 'إيه الفرق بين Business وStakeholder Requirement؟', a: 'Business هدف المؤسسة (ليه المشروع)، وStakeholder احتياج شخص أو جهة معينة (محتاج إيه).' },
            { q: 'إمتى المتطلب يبقى NFR مش FR؟', a: 'لو بيحدد جودة أو قيد مش وظيفة، أو لو الشرط فضل موجود والتكنولوجيا مثالية.' },
            { q: 'عايز تحوّل متطلب وظيفي لوظيفة آمنة، تعمل إيه؟', a: 'تضيف شرط أمان بمقياس: البيانات متخزنة مشفرة، ومحدش يوصلها غير الموظفين المصرح لهم.' },
            { q: 'إيه اللي يخلي المتطلب Transition؟', a: 'إنه مؤقت وموجود بس عشان الانتقال: تدريب، ترحيل بيانات، أو تشغيل النظامين مع بعض.' },
            { q: 'إيه الفرق بين Persona وProto-Persona؟', a: 'Persona مبنية على بحث مستخدمين حقيقي، وProto-Persona بمعلومات محدودة: أسرع وأقل دقة.' },
        ],
    },
    quiz: [
        { q: 'أنواع المتطلبات الأربعة؟', a: 'Business, Stakeholder, Solution, Transition.' },
        { q: 'الـ 3Cs؟', a: 'Clear, Complete, Consistent.' },
        { q: 'أنواع الـ NFR التلاتة؟', a: 'Product, Organizational, External.' },
        { q: 'FURPS؟', a: 'Functionality, Usability, Reliability, Performance, Supportability.' },
        { q: 'مثال متطلب Transition؟', a: 'ترحيل بيانات المرضى من النظام القديم للجديد قبل التشغيل، أو تدريب الموظفين على النظام.' },
    ],
};

/** OS lecture 2: same four slots, filled from the lecture's own order. */
const osL02: LectureSummary = {
    slug: 'l02',
    num: '2',
    titleAr: 'إدارة العمليات: الحالات والتبديل والأقفال',
    titleEn: 'Lecture 2 — Process, Switch & Locks',
    bigIdea:
        'الـ **Process** كيان ليه حالة و**PCB**، والـ **CPU** بتتنقل بينه وبين غيره بـ **switch** بيمر على **PIC** و**IDT** و**trap frame**. والتبديل ده نفسه هو اللي بيخلق المشكلة: عمليتين على نفس البيانات بيدّوا نتيجة غلط — والحل **critical section** و**lock** بتعليمة **atomic**.',
    points: [
        'الـ **OS** بيدير العملية بخمس أدوار: احتكار الـ **processor**، التبديل، الموارد، **protection by default**، والـ **sharing** — والحماية والمشاركة مع بعض (زي **spell checker** واحد لـ **Word** و**Excel**).',
        '**Process** = **data structure** للـ **abstractions** + **program in execution** + **instance** من برنامج شغال؛ والـ **address space** = **code** + **global data** + **heap** + **stack**.',
        'الـ **PCB** خمس أجزاء: **general**، **scheduling** (فيه الـ **TCB**)، **memory**، **I/O & files**، **statistics** — وفي **FOS** هي `struct proc`.',
        '**5-State**: **New**، **Ready**، **Running**، **Blocked**، **Exit**؛ والطوابير **queue** (**first come, first out**)، والـ **blocked** طابور لكل **event**.',
        '**Running → Ready** من غير علم العملية (وقت خلص أو **preemption**)، و**Running → Blocked** بقرارها. والـ **New → Ready** محدودة بعدد.',
        'الـ **CPU** أسرع من الـ **I/O** ← الكل **blocked** والـ **processor** **idle**، والعدد محدود ← **7-State** بيضيف **Blocked/Suspended** و**Ready/Suspended** بـ **swap** على الديسك، والتمن إن الديسك أبطأ من الـ **memory** بـ 100 ألف لـ مليون مرة.',
        'تلات أسباب للـ **switch**: **system call**، **interrupt**، **exception**. و**PIC** بيختار مين يعدي (**mask** + **priority encoder**) ويبعت الرقم، والـ **CPU** بيقرا الـ **handler** من الـ **IDT** (256 entry × 8 bytes، مكانه **IDTR**).',
        'الهاردوير بيعمل **push** للـ **SS/SP/IP/flags** ويغيّر الـ **stack** من الـ **TSS**، والـ **OS** بيكمّل باقي الـ **registers**، والرجوع بـ **iret** — والمجموع **trap frame**.',
        '**Context** حاجة تانية: قيم الـ **registers** وقت الـ **context switch** (كيرنل ← كيرنل)، والـ **EIP** بيتحفظ أوتوماتيك كـ **return address**.',
        'حساب الوقت: أي وقت بتخدم فيه حد تاني مش على العملية — **interrupt** و**system call** مش عليها، والـ **exception** عليها.',
        '**Interleaving** ← **non-determinism** ← الـ **bug** ممكن يظهر مرة وما يتكررش ← لازم **design** صح من الأول. الإيداع: **1000+** أو **2000+** بدل **3000+**.',
        '**Critical section** + **lock**: **acquire** قبلها و**release** بعدها. **Disable interrupts** شغال بس من الكيرنل وعلى **single processor** ومش **real-time**؛ و**Exchange** **atomic** وشغال من اليوزر وعلى **multiprocessor** بس عيبه **busy waiting**.',
    ],
    map: {
        hub: { label: 'L02', title: 'Process, Switch & Locks', sub: 'من العملية ككيان، للتبديل بالهاردوير، للمشكلة اللي التبديل بيخلقها' },
        branches: [
            {
                tag: '01',
                title: 'OS role',
                sub: 'خمس أدوار',
                items: ['احتكار · تبديل · موارد', 'حماية + مشاركة مع بعض'],
            },
            {
                tag: '02',
                title: 'Process & PCB',
                sub: 'الكيان وسجله',
                items: ['code · global · heap · stack', 'PCB: عام · جدولة · ذاكرة · I/O · إحصاء'],
            },
            {
                tag: '03',
                title: '5-State',
                sub: 'الحالات والطوابير',
                items: ['New · Ready · Running · Blocked · Exit', 'Ready واحدة، وBlocked طابور لكل event'],
            },
            {
                tag: '04',
                title: '7-State',
                sub: 'لما الـ CPU يقعد فاضي',
                items: ['Blocked/Suspended · Ready/Suspended', 'التمن: وقت الديسك'],
            },
            {
                tag: '05',
                title: 'Switch',
                sub: 'إزاي بيحصل',
                items: ['PIC → IDT → handler', 'trap frame مقابل context'],
            },
            {
                tag: '06',
                title: 'Concurrency & Lock',
                sub: 'المشكلة والحل',
                items: ['interleaving · non-determinism', 'critical section + lock atomic'],
            },
        ],
    },
    arc: {
        note: 'المحاضرة دي هي اللي بتفتح ملف التزامن والأقفال. اللي بعدها بيدخل الذاكرة الوهمية — وهي امتداد طبيعي للـ **suspend** اللي شوفناه هنا.',
        nodes: [
            { num: 'L01', title: 'الأساس', note: 'OS، الـ modes، والـ process' },
            { num: 'L02', title: 'الحالات والتبديل والأقفال', note: 'المحاضرة دي', here: true },
            { num: 'L03', title: 'الذاكرة الوهمية', note: 'الـ swap وترقيم الذاكرة' },
        ],
    },
    stick: {
        contrasts: [
            { a: 'Trap frame', b: 'Context', line: 'حالة الـ user عند الدخول · حالة الكيرنل عند التبديل' },
            { a: 'Running → Ready', b: 'Running → Blocked', line: 'من غير علمها (وقت أو preemption) · بقرارها هي' },
            { a: '5-State', b: '7-State', line: 'وصف التنفيذ · حل ضغط الـ memory' },
            { a: 'Disable interrupts', b: 'Exchange', line: 'كيرنل و single processor · يوزر و multiprocessor، بس busy waiting' },
        ],
        analogy:
            'المحاضرة زي مطبخ واحد (**CPU**) وأوردرات كتير: اللي بيتطبخ **Running**، اللي مستني دوره **Ready**، واللي مستني مقادير توصل **Blocked**. ولما المطبخ يفضل فاضي والكل مستني، بتحط أوردرات التلاجة (**suspend**) وتفتح مكان لأوردر جديد. والقفل زي مفتاح أوضة واحدة: **acquire** تقفله و**release** تسيبه — وممنوع تقفل المبنى كله عشان أوضة.',
        mistake:
            'أشهر غلطة: تفتكر **disable interrupts** حل كامل. هو شغال من الـ **kernel** وعلى **single processor** بس، وبيقفل المبنى كله عشان أوضة واحدة — والبديل الصح تعليمة **atomic** زي **exchange**.',
        questions: [
            { q: 'ليه الهاردوير هو اللي بيعمل push للـ IP والـ flags؟', a: 'لأنه أسرع، والأهم إن الـ OS كود — وأول ما يشتغل الـ IP بتاعه بيتغيّر، فمش هيعرف يحفظ القديم.' },
            { q: 'إيه الفرق بين Trap frame وContext؟', a: 'الـ trap frame قيم الـ registers وقت الـ user mode (دخول للكيرنل)، والـ context قيمها وقت الـ kernel mode (وقت التبديل بين عمليتين).' },
            { q: 'مين له أولوية: اللي blocked في الـ memory ولا اللي ready/suspended على الديسك؟', a: 'اللي في الـ memory، لأن اللي على الديسك هيكلف وقت قراءة — إلا لو اللي في الـ suspend أعلى في الـ priority.' },
            { q: 'ليه وقت الـ system call مش بيتحسب على العملية؟', a: 'لأنها بتخدمها هي، ومش معقول تتحاسب على وقت خدمة نفسها — وكمان الـ interrupts لازم تبقى شغالة جواها.' },
            { q: 'إزاي أبعت parameters لـ function جوه الكيرنل؟', a: 'عبر الـ registers (أسرع)، أو الـ memory، أو الـ stack — والكيرنل لازم يعمل validate للعناوين قبل ما يستخدمها.' },
        ],
    },
    quiz: [
        { q: 'الـ address space بيتكوّن من إيه؟', a: 'code، global data، heap، stack.' },
        { q: 'أجزاء الـ PCB الخمسة؟', a: 'general info، scheduling info (TCB)، memory info، I/O & files info، statistics.' },
        { q: 'إيه الحالتين الزيادة في 7-State؟', a: 'Blocked/Suspended و Ready/Suspended — عمليات مركونة على الديسك.' },
        { q: 'الـ IDT كام entry وحجمها كام وفين مكانها؟', a: '256 entry، كل واحدة 8 bytes، ومكانها في register اسمه IDTR.' },
        { q: 'مزايا وعيوب Exchange؟', a: 'شغال من اليوزر وعلى multiprocessor ومش محتاج interrupts؛ عيبه busy waiting ومينفعش غير في critical section قصيرة.' },
    ],
};

/** Keyed by `${subjectId}/${lectureSlug}`, so any subject can carry summaries. */
const summaries: Record<string, LectureSummary> = {
    'saad/l01': l01,
    'saad/l02': l02,
    'saad/l03': l03,
    'os/l02': osL02,
};

export function summaryFor(subjectId: string, slug: string): LectureSummary | undefined {
    return summaries[`${subjectId}/${slug}`];
}

export function summariesFor(subjectId: string): LectureSummary[] {
    return Object.entries(summaries)
        .filter(([key]) => key.startsWith(`${subjectId}/`))
        .map(([, summary]) => summary);
}
