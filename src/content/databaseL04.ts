import type { Lecture } from './types';

/**
 * Database lecture 4: Enhanced ER Model (chapter 4) and the EER-to-relational options
 * (chapter 7 steps 8 and 9). Deck: "lec5 db.pptx", 51 slides. The deck in the Drive
 * folder is named lec5 while the course order puts this content fourth; the source line
 * on the page names the file so nothing is ambiguous.
 */
export const dbL04: Lecture = {
    slug: 'l04',
    num: '4',
    titleAr: 'نموذج ER الموسّع (EER)',
    titleEn: 'Enhanced ER Model: Specialization, Categories & EER Mapping',
    source: 'محاضرة 4 — الفصل 4 (EER) والفصل 7 خطوتين 8 و9، ملف lec5 db.pptx، 51 سلايد',
    slideCount: 51,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 51,
    minutes: 60,
    sections: [
        {
            id: 'special',
            label: 'المحاضرة 4',
            title: 'التخصص والتعميم (Specialization و Generalization)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 1 بيعرّف الـ Specialization: إنها عملية تعريف مجموعة subclasses من superclass، والمجموعة دي بتبنى على خصايص مميزة في الكيانات اللي جوه الـ superclass. مثال السلايد: {SECRETARY, ENGINEER, TECHNICIAN} تخصص لـ EMPLOYEE على أساس نوع الوظيفة، وممكن يكون لنفس الـ superclass أكتر من تخصص.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 2 بيكمل بمثال تاني لنفس EMPLOYEE بس على أساس طريقة الدفع: {SALARIED_EMPLOYEE, HOURLY_EMPLOYEE}. وبيعرف إن صفات الـ subclass اسمها specific أو local attributes، زي TypingSpeed لـ SECRETARY، وإن الـ subclass ممكن يشارك في أنواع علاقات خاصة بيه، زي BELONGS_TO لـ HOURLY_EMPLOYEE.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 4 بيعرّف الـ Generalization: إنها عكس الـ specialization، بمعنى إن عدة classes ليها خصايص مشتركة بتعمم في superclass، والـ classes الأصلية بتبقى subclasses. مثال: CAR و TRUCK بيتعمموا في VEHICLE، ويمكن ننظر لـ {CAR, TRUCK} كتخصص لـ VEHICLE أو VEHICLE كتعميم للاتنين.',
                },
                {
                    k: 'table',
                    head: ['Specialization', 'Generalization'],
                    rows: [
                        ['من فوق لتحت (top down)', 'من تحت لفوق (bottom up)'],
                        ['تبدأ بكيان وتعرّف subclasses بالتدريج', 'تبدأ بكيانات كتير وتعمّم المشترك'],
                        ['conceptual refinement', 'conceptual synthesis'],
                    ],
                    caption: 'سلايد 6 — الاتجاه في الاتنين.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 7 بيقول إن بعض النماذج بترسم سهم للتمييز بين التعميم والتخصص، لكن في الـ ERD إحنا ما بنستخدمش الرسمة دي لأنها مسألة نسبية (أي عملية أنسب للحالة)، وبيوصي إنك ما ترسمش أسهم.',
                },
                {
                    k: 'key',
                    t: 'Specialization = فوق لتحت. Generalization = تحت لفوق. والنتيجة واحدة في الرسم: superclass و subclasses.',
                },
            ],
            stops: [
                {
                    slides: '1-7',
                    title: 'Specialization و Generalization',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 1 التخصص. 2 مثال تاني والصفات المحلية. 3 رسمة. 4 التعميم. 5 رسمة. 6 الاتجاه. 7 مسألة الأسهم.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'member',
            label: 'الجزء 1',
            title: 'إزاي العضوية بتتحدد: predicate و attribute و user-defined',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 8 بيقول: لو نقدر نحدد بالظبط الكيانات اللي هتبقى عضو في كل subclass بشرط، فالـ subclasses دي اسمها predicate-defined أو condition-defined. والشرط ده قيد بيحدد الأعضاء، وبيتعرض في الرسم بكتابة الشرط جنب الخط اللي بيوصل الـ subclass بالـ superclass.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 9 بيكمل: لو كل الـ subclasses في تخصص معين ليها شرط عضوية على نفس الصفة في الـ superclass، فالتخصص اسمه attribute-defined specialization، والصفة دي اسمها defining attribute. مثال السلايد: JobType هي الـ defining attribute لتخصص {SECRETARY, TECHNICIAN, ENGINEER} من EMPLOYEE. ولو مفيش شرط بيحدد العضوية، الـ subclass اسمها user-defined، والعضوية بتتحدد من مستخدمي القاعدة بإضافة الكيان للـ subclass بشكل فردي.',
                },
                {
                    k: 'table',
                    head: ['النوع', 'إزاي بتتحدد العضوية'],
                    rows: [
                        ['Predicate-defined (condition-defined)', 'بشرط بيتكتب جنب الخط في الرسم'],
                        ['Attribute-defined', 'شرط على نفس الصفة في الـ superclass (زي JobType)'],
                        ['User-defined', 'المستخدم بيضيف الكيان بنفسه'],
                    ],
                    caption: 'سلايد 8-10 — أنواع العضوية.',
                },
            ],
            stops: [
                {
                    slides: '8-10',
                    title: 'Predicate و attribute و user-defined',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 8 الشرط. 9 أنواع العضوية. 10 رسمة التخصص المعرّف بصفة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'disjoint',
            label: 'الجزء 2',
            title: 'قيدا Disjointness و Completeness والأربع أنواع',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 11 بيقول إن فيه قيدين أساسيين بيتطبقوا على أي specialization أو generalization: قيد الانفصال (disjointness) وقيد الاكتمال (completeness). والسلايدات 12 و13 بيفصلوهم:',
                },
                {
                    k: 'table',
                    head: ['القيد', 'القيم', 'الرمز في الرسم'],
                    rows: [
                        ['Disjointness', 'disjoint: الكيان عضو في subclass واحد بالكتير. overlapping: ممكن يكون عضو في أكتر من subclass', 'd للانفصال و o للتداخل'],
                        ['Completeness', 'total: كل كيان في الـ superclass لازم يكون عضو في subclass. partial: ممكن كيان ما ينتميش لأي subclass', 'خط مزدوج للـ total وخط فردي للـ partial'],
                    ],
                    caption: 'سلايد 12-13 — القيدين.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 14 بيطلع من الاتنين أربع أنواع: disjoint total، و disjoint partial، و overlapping total، و overlapping partial. وبيضيف ملاحظة مهمة: التعميم عادةً بيكون total لأن الـ superclass أصلاً مستخرج من الـ subclasses. والسلايدات 15 لـ 18 بيرسموا مثال لكل نوع من الأربعة.',
                },
                {
                    k: 'key',
                    t: 'd أو o = الانفصال أو التداخل. الخط المزدوج أو الفردي = الاكتمال. أربع تركيبات بس.',
                },
            ],
            stops: [
                {
                    slides: '11-18',
                    title: 'القيدين والأربع أنواع بأمثلتها',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 11 القيدين. 12 الانفصال. 13 الاكتمال. 14 الأربع أنواع. 15-18 مثال لكل نوع.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'hierarchy',
            label: 'الجزء 3',
            title: 'الهرميات والشبكات والوراثة المتعددة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 19 بيقول إن الـ superclass نفسه ممكن يكون له subclasses تانية، والـ subclass بيورث صفات مش بس من الـ superclass المباشر، لكن من كل الـ superclasses اللي قبله، وده بيكوّن hierarchy أو lattice.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 20 بيفرق: الـ hierarchy قيدها إن كل subclass ليها superclass واحدة بس، ودي اسمها single inheritance وشكلها شجرة. أما الـ lattice فالـ subclass ممكن تكون subclass لأكتر من superclass، ودي اسمها multiple inheritance، والـ subclass اللي ليها أكتر من superclass اسمها shared subclass.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 21 بيديك مثال shared subclass اسمه Engineering_Manager، والسلايد 23 بيديك مثال lattice كامل على قاعدة جامعة. والسلايد 22 بيضيف إن الـ specialization والـ generalization ممكن يكوّنوا hierarchies أو lattices، والمصطلح المستخدم عادةً هو specialization للتعبير عن النتيجة النهائية للاتنين.',
                },
                {
                    k: 'table',
                    head: ['Hierarchy', 'Lattice'],
                    rows: [
                        ['كل subclass ليها superclass واحدة', 'الـ subclass ممكن ليها أكتر من superclass'],
                        ['single inheritance', 'multiple inheritance'],
                        ['شكل شجرة', 'شبكة'],
                    ],
                    caption: 'سلايد 19-23.',
                },
            ],
            stops: [
                {
                    slides: '19-23',
                    title: 'Hierarchies و Lattices و Shared Subclasses',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 19 الوراثة. 20 الفرق. 21 مثال. 22 الملخص. 23 مثال الجامعة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'union',
            label: 'الجزء 4',
            title: 'الفئات (Categories / Union Types)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 24 بيقول إن كل علاقات superclass/subclass اللي شفناها ليها superclass واحدة. والـ shared subclass هي subclass في أكتر من علاقة superclass/subclass، كل واحدة منها ليها superclass واحدة، وده بيقود للوراثة المتعددة. لكن في حالات محتاجين نمثل علاقة superclass/subclass واحدة بأكتر من superclass، والـ superclasses دي ممكن تمثل أنواع كيانات مختلفة، والـ subclass دي اسمها category أو UNION TYPE، لأنها اتحاد لكذا superclass.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 25 بيديك المثال: في قاعدة تسجيل عربيات، مالك العربية ممكن يكون PERSON أو BANK (بيمتلك حق على العربية) أو COMPANY. فبتتعمل category اسمها OWNER بتمثل مجموعة جزئية من اتحاد التلات superclasses COMPANY و BANK و PERSON، وعضو الـ category لازم يكون موجود في واحدة بس من الـ superclasses.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 26 و27 بيفرقوا بين الـ shared subclass والـ union type، والفرق ده بيتسأل:',
                },
                {
                    k: 'table',
                    head: ['الفرق', 'Shared subclass', 'Category (Union type)'],
                    rows: [
                        ['عدد العلاقات', 'أكتر من علاقة، كل واحدة superclass واحدة', 'علاقة واحدة بأكتر من superclass'],
                        ['شرط العضوية', 'العضو لازم يكون موجود في كل الـ superclasses (AND)', 'العضو لازم يكون موجود في واحدة على الأقل (OR)'],
                        ['المجموعة', 'جزء من تقاطع الـ superclasses', 'جزء من اتحاد الـ superclasses'],
                        ['الوراثة', 'بيرث كل صفات كل الـ superclasses', 'بيرث صفات الـ superclass اللي بينتمي ليه بس'],
                    ],
                    caption: 'سلايد 25-27 — الفرق بين shared subclass والـ union type.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 29 بيلخص الفرق بجمل: Engineering manager هو engineer و manager و salaried employee (AND)، لكن Owner هو person أو bank أو company (OR). والسلايد 30 بيضيف إن الـ category ممكن تكون total أو partial: الـ total بتحمل اتحاد كل الكيانات في الـ superclasses، والـ partial ممكن تحمل مجموعة جزئية، والـ total بتترسم بخط مزدوج بين الـ category والدوايرة، والـ partial بخط فردي.',
                },
                {
                    k: 'key',
                    t: 'shared subclass = AND (كل الـ superclasses). category/union = OR (واحدة على الأقل).',
                },
            ],
            stops: [
                {
                    slides: '24-31',
                    title: 'Categories و UNION TYPES والفرق عن shared subclass',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 24 التعريف. 25 مثال OWNER. 26 الوراثة. 27 الفرق. 28 و29 الرسم والتوضيح. 30 total و partial. 31 مقارنة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'map-intro',
            label: 'الجزء 5',
            title: 'تحويل الـ EER لجداول: الخطوتين 8 و9',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 32 بيعيد الخطوات السبع اللي في المحاضرة اللي قبلها، وبيضيف عليهم خطوتين خاصين بالـ EER: Step 8 لخيارات تحويل الـ specialization أو الـ generalization، و Step 9 لتحويل الـ union types (categories).',
                },
                {
                    k: 'p',
                    t: 'والسلايد 33 بيحط صياغة الخطوة 8: عندك specialization فيه m subclasses {S1, S2, … Sm} و superclass معمم C بصفات {k, a1, … an} و k هو المفتاح، وفيه أربع خيارات للتحويل: 8A و 8B و 8C و 8D. الخيارات دي هي أهم جزء في المحاضرة من ناحية الأسئلة.',
                },
                {
                    k: 'table',
                    head: ['الخيار', 'الشكل'],
                    rows: [
                        ['8A', 'Multiple relations: جدول للـ superclass وجدول لكل subclass'],
                        ['8B', 'Multiple relations: جداول الـ subclasses بس'],
                        ['8C', 'Single relation مع type attribute واحد'],
                        ['8D', 'Single relation مع multiple type attributes'],
                    ],
                    caption: 'سلايد 33 — الخيارات الأربعة.',
                },
            ],
            stops: [
                {
                    slides: '32-33',
                    title: 'الخطوات السبع + 8 و9 والخيارات الأربعة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 32 قايمة الخطوات. 33 صياغة الخطوة 8 والخيارات.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'opt8a',
            label: 'الجزء 6',
            title: 'Option 8A: جدول للـ superclass وجدول لكل subclass',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 34: بتعمل relation L للـ superclass C بصفاته {k, a1, … an} ومفتاحه k، وبتعمل relation Li لكل subclass Si بصفات {k} مع صفات Si، ومفتاحه k. والخيار ده بيشتغل مع أي specialization، سواء total أو partial، وسواء disjoint أو overlapping.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 35 بيديك المثال: أربع جداول بتتعمل في الخيار ده، واحد للـ superclass وتلاتة للـ subclasses، وقيم المفتاح الأساسي في الـ subclass لازم تكون من قيم المفتاح الأساسي في الـ superclass.',
                },
                {
                    k: 'key',
                    t: '8A = أوسع خيار (بيشتغل مع كل الحالات) وأكتر عدد جداول. المفتاح في الـ subclass هو نفسه المفتاح في الـ superclass.',
                },
            ],
            stops: [
                {
                    slides: '34-35',
                    title: 'Option 8A',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 34 القاعدة. 35 المثال والجداول الأربعة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'opt8b',
            label: 'الجزء 7',
            title: 'Option 8B: جداول الـ subclasses بس',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 36: بتعمل relation Li لكل subclass Si بصفات {صفات Si} مع {k, a1, … an}، ومفتاحه k. والخيار ده بيشتغل بس مع specialization الـ subclasses بتاعتها total، يعني كل كيان في الـ superclass لازم ينتمي لواحد على الأقل من الـ subclasses.',
                },
                {
                    k: 'p',
                    t: 'والسبب إن الخيار ده مابيعملش جدول للـ superclass، فلو فيه كيان مش تابع لأي subclass، مش هيبقى له مكان في القاعدة.',
                },
                {
                    k: 'key',
                    t: '8B = جداول subclasses بس، وبس لو التخصص total. لو partial، الكيانات اللي بره الـ subclasses هتضيع.',
                },
            ],
            stops: [
                {
                    slides: '36-37',
                    title: 'Option 8B',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 36 القاعدة والشرط. 37 المثال.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'opt8c',
            label: 'الجزء 8',
            title: 'Option 8C: جدول واحد و type attribute',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 38: بتعمل relation واحد L بصفات {k, a1, … an} مع صفات كل الـ subclasses {S1…Sm} مع صفة t، والمفتاح هو k. والصفة t اسمها type أو discriminating attribute، وبتقول كل صف بينتمي لأنهي subclass.',
                },
                {
                    k: 'p',
                    t: 'والشرط: الخيار ده بيشتغل بس مع specialization الـ subclasses بتاعتها disjoint، وفيه احتمال كبير لتوليد قيم NULL كتير لو الصفات الخاصة بالـ subclasses كتيرة.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 40 بيديك المثال: الصفة المميزة هي JobType (مكتوبة JobTybe في السلايد)، وده مربوط بالتخصص attribute-defined على JobType، وبيتكتب جنبه d للانفصال.',
                },
                {
                    k: 'key',
                    t: '8C = جدول واحد + عمود نوع، للـ disjoint بس، ومشكلته الـ NULL لما الصفات الخاصة كتيرة.',
                },
            ],
            stops: [
                {
                    slides: '38-40',
                    title: 'Option 8C',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 38 القاعدة والشرط. 39 و40 المثال والصفة المميزة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'opt8d',
            label: 'الجزء 9',
            title: 'Option 8D: جدول واحد و multiple type attributes',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 41: بتعمل relation واحد L بصفات {k, a1, … an} مع صفات كل الـ subclasses مع صفات {t1, t2, … tm}، والمفتاح k. وكل ti صفة Boolean بتقول إذا كان الصف بينتمي لـ subclass معينة Si ولا لأ.',
                },
                {
                    k: 'p',
                    t: 'والخيار ده بيستخدم مع specialization الـ subclasses بتاعتها overlapping، وبيشتغل كمان مع disjoint. والسلايد 43 بيديك المثال بصفات Boolean اسمها Mflag و Pflag.',
                },
                {
                    k: 'table',
                    head: ['الخيار', 'عدد الجداول', 'شرطه', 'مشكلته'],
                    rows: [
                        ['8A', 'جدول للـ superclass + جدول لكل subclass', 'أي حالة', 'عدد جداول كبير'],
                        ['8B', 'جداول الـ subclasses بس', 'total بس', 'الكيانات اللي بره الـ subclasses بتضيع'],
                        ['8C', 'جدول واحد + عمود نوع', 'disjoint بس', 'NULL كتير'],
                        ['8D', 'جدول واحد + عمود Boolean لكل subclass', 'overlapping (وبيشتغل مع disjoint)', 'NULL كتير'],
                    ],
                    caption: 'سلايد 34-43 — ملخص الخيارات الأربعة.',
                },
            ],
            stops: [
                {
                    slides: '41-43',
                    title: 'Option 8D',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 41 القاعدة والشرط. 42 الرسمة. 43 المثال بـ Mflag و Pflag.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'lattice',
            label: 'الجزء 10',
            title: 'التحويل في الـ lattice والوراثة المتعددة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 44 بيقول إنه في حالة multilevel specialization أو hierarchy أو lattice، مش لازم تتبع نفس الخيار في كل التخصصات، ممكن تستخدم خيار في جزء وخيار تاني في جزء تاني. والـ shared subclass زي STUDENT_ASSISTANT (وراثة متعددة) لازم كل الـ classes بتاعتها يكون لها نفس المفتاح، وإلا كان لازم تتعامل كـ category.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 45 لـ 48 بيعرضوا lattice كامل على قاعدة جامعة، وبيستخدموا فيه: Option 8A لـ PERSON/{EMPLOYEE, ALUMNUS, STUDENT}، و Option 8C لـ EMPLOYEE/{STAFF, FACULTY, STUDENT_ASSISTANT} بصفة Employee_type، و Option 8D لـ STUDENT_ASSISTANT/{RESEARCH_ASSISTANT, TEACHING_ASSISTANT} بصفات Ta_flag و Ra_flag، وكمان لـ STUDENT/{GRADUATE_STUDENT, UNDERGRADUATE_STUDENT} بصفات Grad_flag و Undergrad_flag.',
                },
                {
                    k: 'note',
                    title: 'الفكرة العملية',
                    t: 'المخطط الكبير بيتحول بخيارات مختلفة على مستويات مختلفة، وده عادي. السؤال في الامتحان بيكون: أنهي خيار يصلح لهذا التخصص، والسبب (total/partial و disjoint/overlapping).',
                },
            ],
            stops: [
                {
                    slides: '44-48',
                    title: 'الخيارات المتعددة في الـ lattice',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 44 القاعدة والـ shared subclass. 45-48 مثال UNIVERSITY بكل خياراته.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'step9',
            label: 'الجزء 11',
            title: 'Step 9: تحويل الفئات (Union Types)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 49: لتحويل category الـ superclasses بتاعتها ليها مفاتيح مختلفة، العرف إنك تحدد مفتاح جديد اسمه surrogate key وقت إنشاء الـ relation اللي بيمثل الـ category. والمثال: relation اسمه OWNER بيمثل category اسمها OWNER وفيه صفاتها، ومفتاحه الأساسي هو الـ surrogate key اللي اسمه OwnerId.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 50 و51 بيرسموا الفئتين OWNER و REGISTERED_VEHICLE والتحويل النهائي، وبيوضحوا إن العلاقة M:N بتتحول بجدول ربط زي ما اتعلمنا، وإن الـ surrogate key هو اللي بيميز الـ category.',
                },
                {
                    k: 'key',
                    t: 'الـ category مفاتيح superclasses بتاعتها مختلفة، فمحتاجة مفتاح جديد (surrogate key) زي OwnerId.',
                },
            ],
            stops: [
                {
                    slides: '49-51',
                    title: 'Step 9 والـ surrogate key',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 49 القاعدة والمثال. 50 و51 الرسم والتحويل.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'الـ EER بيضيف على الـ ER حاجتين: التخصص والتعميم (superclass و subclasses)، والفئات (categories). التخصص من فوق لتحت والتعميم من تحت لفوق، والنتيجة نفس الشكل: subclasses بترث صفات وعلاقات الـ superclass.',
            'العضوية في الـ subclass ممكن تكون بشرط (predicate-defined)، أو بشرط على صفة معينة (attribute-defined زي JobType)، أو يحددها المستخدم (user-defined). وفيه قيدين: الانفصال (d = disjoint، o = overlapping) والاكتمال (total بخط مزدوج، partial بخط فردي)، ومنهم أربع أنواع للتخصص.',
            'الهرمية كل subclass فيها superclass واحدة (single inheritance)، والشبكة فيها وراثة متعددة (shared subclass). والـ category أو union type مختلفة: علاقة واحدة بأكتر من superclass، وعضوها موجود في واحدة على الأقل (OR)، وترث صفات اللي بتنتمي ليه بس. والـ shared subclass عكسها (AND، وترث الكل).',
            'وفي التحويل للجداول خطوتين زيادة: الخطوة 8 بأربع خيارات (8A جدول للـ superclass وجداول للـ subclasses ويشتغل مع أي حالة، 8B جداول الـ subclasses بس ويشترط total، 8C جدول واحد بعمود نوع ويشترط disjoint ومشكلته NULL، 8D جدول واحد بأعمدة Boolean ويشتغل مع overlapping). والخطوة 9 للفئات: مفتاح جديد (surrogate key) لأن مفاتيح الـ superclasses مختلفة.',
        ],
        terms: [
            { en: 'Specialization', ar: 'تعريف subclasses من superclass، من فوق لتحت.' },
            { en: 'Generalization', ar: 'تعميم classes مشتركة في superclass، من تحت لفوق.' },
            { en: 'Subclass / Superclass', ar: 'الفرع والأصل، والعلاقة بينهم IS-A.' },
            { en: 'Specific (local) attribute', ar: 'صفة خاصة بالـ subclass زي TypingSpeed.' },
            { en: 'Attribute inheritance', ar: 'الـ subclass بترث صفات وعلاقات الـ superclass.' },
            { en: 'Predicate-defined subclass', ar: 'عضوية بشرط بيتكتب جنب الخط.' },
            { en: 'Attribute-defined specialization', ar: 'شرط على نفس الصفة، زي JobType.' },
            { en: 'User-defined subclass', ar: 'المستخدم بيحدد العضوية.' },
            { en: 'Disjointness constraint', ar: 'd للانفصال و o للتداخل.' },
            { en: 'Completeness constraint', ar: 'total بخط مزدوج و partial بخط فردي.' },
            { en: 'Hierarchy / Lattice', ar: 'وراثة واحدة (شجرة) / وراثة متعددة (شبكة).' },
            { en: 'Shared subclass', ar: 'subclass بأكتر من superclass، وبتورث الكل (AND).' },
            { en: 'Category (Union type)', ar: 'subclass باتحاد superclasses مختلفة (OR).' },
            { en: 'Surrogate key', ar: 'مفتاح جديد للـ category زي OwnerId.' },
            { en: 'Type (discriminating) attribute', ar: 'عمود بيقول الصف بينتمي لأنهي subclass في 8C.' },
            { en: 'Boolean type attributes', ar: 'أعمدة true/false لكل subclass في 8D.' },
        ],
        equations: [],
        questions: [
            'إيه الفرق بين specialization و generalization؟',
            'إيه أنواع تحديد العضوية في الـ subclass؟',
            'إيه الفرق بين قيد الانفصال وقيد الاكتمال، وإيه الأربع أنواع الناتجة؟',
            'إيه الفرق بين hierarchy و lattice؟',
            'إيه الفرق بين shared subclass و category (union type)؟',
            'إيه الخيارات الأربعة لتحويل التخصص، وشرط كل واحد؟',
            'أنهي خيار بيشتغل مع overlapping؟',
            'أنهي خيار بيشتغل مع partial؟',
            'إيه مشكلة الخيارين 8C و 8D؟',
            'إزاي بتتحول الـ category وليه محتاجة surrogate key؟',
        ],
        quiz: [
            {
                q: 'التعميم (generalization) بيتحرك في أي اتجاه؟',
                options: ['من فوق لتحت', 'من تحت لفوق', 'أفقي', 'مفيش اتجاه'],
                correct: 1,
                why: 'سلايد 6: generalization = bottom up conceptual synthesis، و specialization = top down.',
            },
            {
                q: 'الحرف d في الـ EER diagram معناه إيه؟',
                options: ['disjoint', 'derived', 'double', 'dependent'],
                correct: 0,
                why: 'سلايد 12: d للانفصال (disjoint) و o للتداخل (overlapping).',
            },
            {
                q: 'الـ total completeness بيتعرض إزاي؟',
                options: ['خط فردي', 'خط مزدوج', 'حرف d', 'حرف o'],
                correct: 1,
                why: 'سلايد 13: total shown by a double line، و partial by a single line.',
            },
            {
                q: 'عضو الـ category (union type) لازم يكون موجود فين؟',
                options: ['كل الـ superclasses', 'واحدة على الأقل من الـ superclasses', 'مفيش superclass', 'اتنين بالظبط'],
                correct: 1,
                why: 'سلايد 27: العضو موجود في واحدة على الأقل (OR)، والـ shared subclass لازم في الكل (AND).',
            },
            {
                q: 'أنهي خيار تحويل بيشتغل مع أي specialization (total أو partial و disjoint أو overlapping)؟',
                options: ['8A', '8B', '8C', '8D'],
                correct: 0,
                why: 'سلايد 34: 8A works for any specialization. و 8B للـ total بس، و 8C للـ disjoint بس.',
            },
            {
                q: 'أنهي خيار بيستخدم type attribute واحد؟',
                options: ['8A', '8B', '8C', '8D'],
                correct: 2,
                why: 'سلايد 38: 8C = single relation with one type attribute (discriminating attribute).',
            },
            {
                q: 'الخيار 8B بيشتغل بس لما الـ specialization يكون إيه؟',
                options: ['partial', 'total', 'overlapping', 'disjoint'],
                correct: 1,
                why: 'سلايد 36: 8B بيشتغل بس لو الـ subclasses total، لأن مفيش جدول للـ superclass.',
            },
            {
                q: 'الـ category محتاجة إيه في التحويل؟',
                options: ['مفتاح المالك', 'surrogate key جديد', 'عمود Boolean', 'ما بتتحولش'],
                correct: 1,
                why: 'سلايد 49: مفاتيح الـ superclasses مختلفة، فبيتعمل surrogate key زي OwnerId.',
            },
        ],
    },
};
