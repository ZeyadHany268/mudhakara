import type { Lecture } from './types';

/**
 * Database lecture 6: the ER-to-Relational mapping lecture, worked end to end on the
 * COMPANY schema. Deck: "lec4 db.pptx", chapter 7. Lecture 3 already taught the rules;
 * this page is the worked example with the resulting tables, which is how the exam asks
 * for it.
 */
export const dbL06: Lecture = {
    slug: 'l06',
    num: '6',
    titleAr: 'تحويل COMPANY من ER لجداول، خطوة بخطوة',
    titleEn: 'ER-to-Relational Mapping: the COMPANY Walkthrough',
    source: 'محاضرة 6 — الفصل 7، ملف lec4 db.pptx، التطبيق الكامل على COMPANY',
    slideCount: 63,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 63,
    minutes: 50,
    sections: [
        {
            id: 'plan',
            label: 'المحاضرة 6',
            title: 'إيه اللي بنعمله في المحاضرة دي',
            blocks: [
                {
                    k: 'p',
                    t: 'المحاضرة دي هي التطبيق الكامل لخوارزمية التحويل على مخطط COMPANY. القواعد نفسها اتشرحت في المحاضرة اللي قبلها، وهنا بنمشي خطوة خطوة ونطلع الجداول الفعلية بأعمدتها ومفاتيحها، وده اللي بيتطلب منك في الامتحان: متطلبات أو مخطط ER، وتطلع الجداول.',
                },
                {
                    k: 'p',
                    t: 'الخطوات السبع بالترتيب: تحويل الكيانات العادية، ثم الكيانات الضعيفة، ثم علاقات 1:1، ثم 1:N، ثم M:N، ثم الصفات المتعددة القيم، ثم العلاقات n-ary.',
                },
                {
                    k: 'table',
                    head: ['الخطوة', 'بتعمل إيه'],
                    rows: [
                        ['1', 'relation لكل كيان عادي، ومفتاحه من مفاتيح الكيان'],
                        ['2', 'relation لكل كيان ضعيف، ومفتاحه مفتاح المالك + المفتاح الجزئي'],
                        ['3', 'علاقة 1:1: foreign key أو دمج أو جدول ربط'],
                        ['4', 'علاقة 1:N: foreign key على ناحية N'],
                        ['5', 'علاقة M:N: جدول جديد بمفتاحين أجنبيين'],
                        ['6', 'صفة متعددة القيم: جدول بمفتاح = القيمة + مفتاح الكيان'],
                        ['7', 'علاقة n-ary: جدول بـ n مفاتيح أجنبية'],
                    ],
                    caption: 'الفصل 7 — الخطوات السبع.',
                },
            ],
            stops: [
                {
                    slides: '1-2',
                    title: 'الخطوات السبع',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد الأول فاصل، والتاني بيعيد الخطوات السبع اللي هتتطبق على COMPANY.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's1',
            label: 'الخطوة 1',
            title: 'الكيانات العادية: EMPLOYEE و DEPARTMENT و PROJECT',
            blocks: [
                {
                    k: 'p',
                    t: 'بنبدأ بالكيانات القوية التلاتة في COMPANY، وكل واحد بيطلع relation بأسمائها وصفاتها البسيطة، ومفتاحه من مفاتيح الكيان.',
                },
                {
                    k: 'table',
                    head: ['الكيان', 'الـ Relation', 'الـ Primary Key'],
                    rows: [
                        ['EMPLOYEE', 'EMPLOYEE(SSN, Bdate, Name, Sex, Address, Salary, …)', 'SSN'],
                        ['DEPARTMENT', 'DEPARTMENT(DNUMBER, Dname, …)', 'DNUMBER'],
                        ['PROJECT', 'PROJECT(PNUMBER, Pname, Plocation, …)', 'PNUMBER'],
                    ],
                    caption: 'الخطوة 1 على COMPANY — سلايد 7-2 وما بعده.',
                },
                {
                    k: 'note',
                    title: 'الصفات المركبة',
                    t: 'صفة زي Name لو مركبة (FirstName, MiddleName, LastName) بتتفك لمكوناتها البسيطة، وصفة العنوان كذلك. المبدأ: الصفات المركبة بتتحول لمجموعة صفات بسيطة في نفس الجدول.',
                },
            ],
            stops: [
                {
                    slides: '3-9',
                    title: 'Step 1 والرسم والنتيجة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات دي بتعرض القاعدة، وبعدها رسم COMPANY الأصلي، وبعدها النتيجة بعد الخطوة الأولى.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's2',
            label: 'الخطوة 2',
            title: 'الكيان الضعيف: DEPENDENT',
            blocks: [
                {
                    k: 'p',
                    t: 'DEPENDENT كيان ضعيف مالهوش مفتاح، فبيتحول لـ relation فيه صفاته البسيطة، ومفتاح EMPLOYEE (SSN) بيتحط فيه كـ foreign key وبيتسمى ESSN، والمفتاح الأساسي بيبقى مجموع الاتنين.',
                },
                {
                    k: 'table',
                    head: ['الـ Relation', 'الأعمدة', 'الـ Primary Key'],
                    rows: [
                        ['DEPENDENT', 'ESSN (FK من EMPLOYEE), DEPENDENT_NAME, Sex, Bdate, Relationship', '{ESSN, DEPENDENT_NAME}'],
                    ],
                    caption: 'الخطوة 2 — DEPENDENT.',
                },
                {
                    k: 'key',
                    t: 'لو نسيت المفتاح الجزئي في المفتاح الأساسي، الجدول بيسمح بتكرار اسم المعال جوه نفس الموظف، وده غلط.',
                },
            ],
            stops: [
                {
                    slides: '10-13',
                    title: 'Step 2 على DEPENDENT',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض القاعدة، والرسم، والنتيجة، والملاحظة إن مفتاح الكيان الضعيف = المفتاح الجزئي + المفتاح الأجنبي للمالك.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's3',
            label: 'الخطوة 3',
            title: 'علاقة 1:1: MANAGES وتلات اختيارات',
            blocks: [
                {
                    k: 'p',
                    t: 'MANAGES علاقة 1:1 بين EMPLOYEE و DEPARTMENT، وليها صفة StartDate. التلات اختيارات في السلايد بتطلع تلات أشكال مختلفة من الجداول:',
                },
                {
                    k: 'table',
                    head: ['الاختيار', 'الشكل الناتج'],
                    rows: [
                        ['Option 1: foreign key', 'DNO و StartDate بيتحطوا في EMPLOYEE (وتبقى قيم Null للموظفين اللي مش مديرين)، أو MSSN و StartDate في DEPARTMENT (مالهاش Null في الجانب الإلزامي)'],
                        ['Option 2: merged', 'لو المشاركتين كليتين، الجدولين بيتدمجوا في واحد، زي Accounts و STUD اللي بيطلعوا ID و Name و Username و Password'],
                        ['Option 3: cross-reference', 'جدول تالت اسمه DEPTMANAGER فيه SSN و DNO و StartDate'],
                    ],
                    caption: 'الخطوة 3 — التلات اختيارات بأمثلتها.',
                },
                {
                    k: 'p',
                    t: 'والسلايد بيديك مثال على الفرق العملي: في Option 1 لما المفتاح يتحط في EMPLOYEE، الموظف اللي مش بيدير قسم بيبقى عنده DNO و StartDate بـ Null، لكن لما يتحط في DEPARTMENT، كل قسم لازم يكون له مدير، فمفيش Null في الجانب ده.',
                },
                {
                    k: 'table',
                    head: ['DEPARTMENT بعد التحويل', 'القيمة'],
                    rows: [
                        ['DNO | Dname | MSSN | StartDate', '1 | HR | 9898 | 1-1-2005'],
                        ['', '5 | Sales | 1234 | 1-1-2000'],
                    ],
                    caption: 'الشكل اللي السلايد بيعتبره أفضل: المفتاح في DEPARTMENT.',
                    ltr: true,
                },
                {
                    k: 'key',
                    t: 'القاعدة العملية: حط المفتاح في ناحية المشاركة الكلية عشان تتجنب الـ Null.',
                },
            ],
            stops: [
                {
                    slides: '14-18',
                    title: 'Step 3 والتلات اختيارات',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض القاعدة، وبعدها Option 1 بالجداول والقيم، ثم Option 2 (الدمج)، ثم Option 3 (جدول الربط)، ثم رسم COMPANY والنتيجة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's4',
            label: 'الخطوة 4',
            title: 'علاقات 1:N: WORKS_FOR و CONTROLS و SUPERVISION',
            blocks: [
                {
                    k: 'p',
                    t: 'التلات علاقات دول 1:N، فالمفتاح بيتحط على ناحية N في كل واحدة:',
                },
                {
                    k: 'table',
                    head: ['العلاقة', 'فين بيتحط المفتاح', 'الشكل'],
                    rows: [
                        ['WORKS_FOR (N:1)', 'في EMPLOYEE', 'DNO كـ foreign key بيشير لـ DEPARTMENT.DNUMBER'],
                        ['CONTROLS (1:N)', 'في PROJECT', 'DNUM كـ foreign key بيشير لـ DEPARTMENT.DNUMBER'],
                        ['SUPERVISION (1:N)', 'في EMPLOYEE', 'SUPERSSN كـ foreign key بيشير لـ EMPLOYEE.SSN'],
                    ],
                    caption: 'الخطوة 4 — التلات علاقات.',
                },
                {
                    k: 'p',
                    t: 'والسلايد بيوضح إن SUPERVISION علاقة عودية، لكن التحويل واحد: المفتاح الأجنبي بيتحط في نفس الجدول EMPLOYEE باسم SUPERSNN وبيشير لمفتاح EMPLOYEE نفسه. وده مثال مهم لأن ناس بتتوه في العلاقات العودية.',
                },
            ],
            stops: [
                {
                    slides: '19-23',
                    title: 'Step 4 على التلات علاقات',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض القاعدة ومثال WORKS_FOR، وبعدها الرسم والنتيجة بعد الخطوة دي.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's5',
            label: 'الخطوة 5',
            title: 'علاقة M:N: WORKS_ON',
            blocks: [
                {
                    k: 'p',
                    t: 'WORKS_ON علاقة M:N بين EMPLOYEE و PROJECT، وليها صفة HOURS، فبتاخد جدول جديد فيه مفتاحين أجنبيين وصفة العلاقة:',
                },
                {
                    k: 'table',
                    head: ['الـ Relation', 'الأعمدة', 'الـ Primary Key'],
                    rows: [
                        ['WORKS_ON', 'ESSN (FK من EMPLOYEE), PNO (FK من PROJECT), HOURS', '{ESSN, PNO}'],
                    ],
                    caption: 'الخطوة 5 — WORKS_ON.',
                },
                {
                    k: 'key',
                    t: 'لو خليت الجدول ده مفتاحه ESSN بس، الموظف ما يقدرش يشتغل على أكتر من مشروع. ولو PNO بس، المشروع ما ياخدش أكتر من موظف.',
                },
            ],
            stops: [
                {
                    slides: '24-27',
                    title: 'Step 5 على WORKS_ON',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض القاعدة والمثال والنتيجة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 's6',
            label: 'الخطوة 6',
            title: 'الصفة المتعددة القيم: DEPT_LOCATIONS',
            blocks: [
                {
                    k: 'p',
                    t: 'DEPARTMENT فيه صفة LOCATIONS متعددة القيم (القسم ممكن يكون في أكتر من موقع)، فبتطلع جدول جديد:',
                },
                {
                    k: 'table',
                    head: ['الـ Relation', 'الأعمدة', 'الـ Primary Key'],
                    rows: [
                        ['DEPT_LOCATIONS', 'DNUMBER (FK من DEPARTMENT), DLOCATION', '{DNUMBER, DLOCATION}'],
                    ],
                    caption: 'الخطوة 6 — DEPT_LOCATIONS.',
                },
                {
                    k: 'p',
                    t: 'ولو الصفة المتعددة القيم مركبة، بنحط مكوناتها البسيطة كأعمدة، ومفتاح الجدول بيبقى كل المكونات مع مفتاح الكيان.',
                },
            ],
            stops: [
                {
                    slides: '28-31',
                    title: 'Step 6 على DEPT_LOCATIONS',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض القاعدة والمثال والنتيجة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'result',
            label: 'النتيجة',
            title: 'مخطط COMPANY النهائي',
            blocks: [
                {
                    k: 'p',
                    t: 'بعد الخطوات الستة (الخطوة السابعة للعلاقات n-ary ومش موجودة في COMPANY)، المخطط النهائي فيه ستة جداول، وده اللي بيتطلب في الامتحان:',
                },
                {
                    k: 'table',
                    head: ['الجدول', 'الـ Primary Key', 'المفاتيح الأجنبية'],
                    rows: [
                        ['EMPLOYEE', 'SSN', 'DNO → DEPARTMENT، SUPERSSN → EMPLOYEE'],
                        ['DEPARTMENT', 'DNUMBER', 'MGRSSN → EMPLOYEE'],
                        ['DEPT_LOCATIONS', '{DNUMBER, DLOCATION}', 'DNUMBER → DEPARTMENT'],
                        ['PROJECT', 'PNUMBER', 'DNUM → DEPARTMENT'],
                        ['WORKS_ON', '{ESSN, PNO}', 'ESSN → EMPLOYEE، PNO → PROJECT'],
                        ['DEPENDENT', '{ESSN, DEPENDENT_NAME}', 'ESSN → EMPLOYEE'],
                    ],
                    caption: 'مخطط COMPANY النهائي بعد التحويل.',
                },
                {
                    k: 'key',
                    t: 'ستة جداول، وكل مفتاح أجنبي بيتحط في الجانب اللي بيشير (referencing)، والمفتاح الأساسي بيتحط خط تحته.',
                },
            ],
            stops: [
                {
                    slides: '32-33',
                    title: 'FIGURE 7.2 النتيجة النهائية',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات دي بتعرض الرسم الأصلي والنتيجة النهائية جنب بعض، وده اللي بيتقارن في الامتحان.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'summary',
            label: 'الملخص',
            title: 'جدول التحويل والخطوة السابعة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 7-19 فيه جدول 7.1 اللي بيلخص كل التحويلات، وهو أهم سلايد للحفظ في الفصل:',
                },
                {
                    k: 'table',
                    head: ['في ER', 'في النموذج العلائقي'],
                    rows: [
                        ['Entity type', 'Relation باسم الكيان'],
                        ['علاقة 1:1 أو 1:N', 'Foreign key (أو relation للعلاقة)'],
                        ['علاقة M:N', 'Relation للعلاقة + مفتاحين أجنبيين'],
                        ['علاقة n-ary', 'Relation للعلاقة + n مفاتيح أجنبية'],
                        ['Simple attribute', 'Attribute'],
                        ['Composite attribute', 'مجموعة صفات بسيطة'],
                        ['Multivalued attribute', 'Relation + foreign key'],
                        ['Key attribute', 'Primary (أو secondary) key'],
                    ],
                    caption: 'جدول 7.1 — التحويل.',
                },
                {
                    k: 'p',
                    t: 'والخطوة السابعة بتشتغل زي الخامسة: العلاقة n-ary بتاخد جدول جديد بمفاتيح أنواع الكيانات المشاركة، ومجموعهم المفتاح الأساسي، وأي صفات للعلاقة بتتحط كأعمدة. مثال السلايد: SUPPLY بمفتاح {SNAME, PARTNO, PROJNAME}.',
                },
                {
                    k: 'note',
                    title: 'ملاحظة على العلاقات عالية الدرجة',
                    t: 'العلاقة n-ary مش مكافئة عموماً لـ n علاقة ثنائية، والقيود أصعب في تحديدها لما n أكبر من 2. والعلاقة الثنائية اللي ممكن تتشتق دايماً من علاقة أعلى درجة بتعتبر زايدة.',
                },
            ],
            stops: [
                {
                    slides: '34-63',
                    title: 'جدول 7.1 والخطوة السابعة والعلاقات عالية الدرجة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات بتعرض جدول 7.1، ثم ملخص الفصل، ثم العلاقات عالية الدرجة، ثم مثال SUPPLY والخطوة السابعة.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'المحاضرة دي هي نفس خوارزمية التحويل بس مطبقة بالكامل على COMPANY، وده الشكل اللي بيطلب منك في الامتحان. الخطوات: كيانات عادية، كيانات ضعيفة، 1:1، 1:N، M:N، صفات متعددة القيم، n-ary.',
            'النتيجة ستة جداول: EMPLOYEE بمفتاح SSN ومفاتيح أجنبية DNO و SUPERSSN، و DEPARTMENT بمفتاح DNUMBER ومفتاح MGRSSN، و DEPT_LOCATIONS بمفتاح {DNUMBER, DLOCATION}، و PROJECT بمفتاح PNUMBER ومفتاح DNUM، و WORKS_ON بمفتاح {ESSN, PNO} وصفة HOURS، و DEPENDENT بمفتاح {ESSN, DEPENDENT_NAME}.',
            'أهم نقطتين في التطبيق: علاقة 1:1 ليها تلات اختيارات ويفضل تحط المفتاح في ناحية المشاركة الكلية، وعلاقة M:N لازم تاخد جدول بمفتاحين أجنبيين ومجموعهم المفتاح الأساسي.',
            'وجدول 7.1 بيلخص كل التحويل في سلايد واحد: entity ← relation، و 1:1 و 1:N ← foreign key، و M:N ← relation بمفتاحين، و n-ary ← relation بـ n مفاتيح، والصفة البسيطة ← attribute، والمركبة ← مجموعة صفات، والمتعددة القيم ← relation + foreign key، والمفتاح ← primary key.',
        ],
        terms: [
            { en: 'Foreign key', ar: 'مفتاح أجنبي بيشير لمفتاح أساسي في جدول تاني.' },
            { en: 'Primary key', ar: 'المفتاح الأساسي، وبيتحط تحته خط.' },
            { en: 'Composite key', ar: 'مفتاح من أكتر من عمود زي {ESSN, PNO}.' },
            { en: 'Merged relation', ar: 'دمج جدولين وعلاقة 1:1 في جدول واحد.' },
            { en: 'Cross-reference relation', ar: 'جدول ربط زي DEPTMANAGER.' },
            { en: 'Recursive relationship mapping', ar: 'المفتاح الأجنبي بيتحط في نفس الجدول زي SUPERSSN.' },
            { en: 'Surrogate key', ar: 'مفتاح جديد يتعمل للـ category.' },
            { en: 'n-ary relationship', ar: 'علاقة بأكتر من نوعي كيانات، بتتحول لجدول بـ n مفاتيح.' },
        ],
        equations: [],
        questions: [
            'إيه الجداول الناتجة من تحويل COMPANY وإيه مفتاح كل واحد؟',
            'إزاي بتتحول علاقة MANAGES وإيه أفضل اختيار؟',
            'إزاي بتتحول علاقة WORKS_ON؟',
            'إزاي بتتحول الصفة LOCATIONS؟',
            'إزاي بتتحول SUPERVISION مع إنها علاقة عودية؟',
            'إيه اللي بيتحط في جدول التحويل لكل عنصر ER؟',
            'إزاي بتتحول العلاقة n-ary؟',
        ],
        quiz: [
            {
                q: 'المفتاح الأساسي لجدول WORKS_ON إيه؟',
                options: ['ESSN', 'PNO', '{ESSN, PNO}', 'HOURS'],
                correct: 2,
                why: 'WORKS_ON علاقة M:N، فمفتاحها مجموع المفتاحين الأجنبيين {ESSN, PNO}.',
            },
            {
                q: 'المفتاح الأساسي لجدول DEPENDENT إيه؟',
                options: ['ESSN', 'DEPENDENT_NAME', '{ESSN, DEPENDENT_NAME}', 'Relationship'],
                correct: 2,
                why: 'كيان ضعيف: مفتاح المالك + المفتاح الجزئي.',
            },
            {
                q: 'علاقة MANAGES لو حطينا المفتاح في DEPARTMENT، الجدول بيبقى فيه إيه زيادة؟',
                options: ['DNO', 'MSSN و StartDate', 'ESSN', 'PNO'],
                correct: 1,
                why: 'المفتاح الأجنبي للموظف (MSSN) وصفة العلاقة StartDate بيتحطوا في DEPARTMENT.',
            },
            {
                q: 'الصفة LOCATIONS المتعددة القيم بتطلع أنهي جدول؟',
                options: ['DEPARTMENT', 'DEPT_LOCATIONS', 'PROJECT', 'WORKS_ON'],
                correct: 1,
                why: 'DEPT_LOCATIONS بمفتاح {DNUMBER, DLOCATION}.',
            },
            {
                q: 'علاقة SUPERVISION العودية بيتحط مفتاحها الأجنبي فين؟',
                options: ['في DEPARTMENT', 'في EMPLOYEE نفسه باسم SUPERSSN', 'في جدول جديد', 'ما بتتحولش'],
                correct: 1,
                why: 'العلاقة 1:N على نفس الكيان، فالمفتاح الأجنبي بيتحط في EMPLOYEE وبيشير لـ SSN.',
            },
            {
                q: 'العلاقة n-ary بتتحول لإيه؟',
                options: [
                    'foreign key في ناحية N',
                    'relation فيه n مفاتيح أجنبية',
                    'دمج الجداول',
                    'ما بتتحولش',
                ],
                correct: 1,
                why: 'الخطوة السابعة: relation جديد بمفاتيح أنواع الكيانات المشاركة، زي SUPPLY.',
            },
        ],
    },
};
