import type { Lecture } from './types';

/**
 * Database lecture 9: The Relational Algebra (chapter 6). Deck: "lec9.pdf", 56 pages.
 */
export const dbL09: Lecture = {
    slug: 'l09',
    num: '9',
    titleAr: 'الجبر العلائقي',
    titleEn: 'The Relational Algebra',
    source: 'محاضرة 9 — الفصل 6، ملف lec9.pdf، 56 صفحة',
    slideCount: 56,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 56,
    minutes: 75,
    sections: [
        {
            id: 'overview',
            label: 'المحاضرة 9',
            title: 'نظرة عامة على الجبر العلائقي',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6-3 بيعرض خطة الفصل: الجبر العلائقي، والعمليات الأحادية (unary)، وعمليات نظرية المجموعات، والعمليات الثنائية (binary)، وعمليات إضافية، وأمثلة استعلامات بالجبر العلائقي.',
                },
                {
                    k: 'key',
                    t: 'الجبر العلائقي هو مجموعة العمليات الأساسية للنموذج العلائقي، وبيخلي المستخدم يحدد طلبات استرجاع أساسية (queries). ونتيجة أي عملية علاقة جديدة، وده اللي بيخلي الجبر مغلق (closed) لأن كل الكائنات فيه علاقات.',
                },
                {
                    k: 'p',
                    t: 'السلايد 6-5: العمليات بتطلع علاقات جديدة، وينفع تتعامل عليها بعمليات نفس الجبر، فتسلسل العمليات بيكوّن تعبير جبر علائقي (relational algebra expression)، ونتيجته علاقة بتمثل نتيجة استعلام على القاعدة.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 6-6 بيحكي أصل الكلمة: محمد بن موسى الخوارزمي (800-847م) كتب كتاب «الجبر» عن حساب المتغيرات، والترجمة اللاتينية هي اللي إدّت Algebra اسمها. والخوارزمي سمّى المتغيرات «شيء»، والإسبان كتبوها xay، واتقصّرت لـ x. وكلمة Algorithm نفسها جاية من الخوارزمي.',
                },
                {
                    k: 'table',
                    head: ['المجموعة', 'العمليات'],
                    rows: [
                        ['Unary', 'SELECT (σ)، PROJECT (π)، RENAME (ρ)'],
                        ['Set theory', 'UNION ∪، INTERSECTION ∩، DIFFERENCE / MINUS −، CARTESIAN PRODUCT ×'],
                        ['Binary', 'JOIN (وله أكتر من صيغة)'],
                        ['Additional', 'OUTER JOINS، OUTER UNION، AGGREGATE FUNCTIONS (SUM, COUNT, AVG, MIN, MAX)'],
                    ],
                    caption: 'السلايد 6-7 — تقسيم العمليات زي ما هو في المحاضرة.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 6-8 بيعرض حالة قاعدة COMPANY اللي كل الأمثلة بعد كده بتشتغل عليها: EMPLOYEE و DEPARTMENT و DEPT_LOCATIONS و PROJECT و WORKS_ON و DEPENDENT.',
                },
            ],
            stops: [
                {
                    slides: '6-3 → 6-8',
                    title: 'خطة الفصل والتعريف ومجموعات العمليات',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-3 الخطة. 6-4 التعريف والإغلاق. 6-5 التعبيرات. 6-6 أصل كلمة Algebra. 6-7 تقسيم العمليات. 6-8 حالة COMPANY.',
                        },
                    ],
                },
            ],
            summary: 'الجبر العلائقي مجموعة عمليات بترجع علاقات، فبيبقى مغلق وينفع تتركّب تعبيرات. وعملياته أربع مجموعات: أحادية، ونظرية مجموعات، وثنائية (JOIN)، وإضافية (outer و aggregate).',
            check: {
                q: 'ليه الجبر العلائقي بيوصفوه إنه closed؟',
                a: 'لأن نتيجة أي عملية علاقة، فينفع تطبق عليها عمليات تانية من نفس الجبر وتكوّن تعبير نتيجته كمان علاقة.',
            },
        },
        {
            id: 'select',
            label: 'المحاضرة 9',
            title: 'SELECT (σ): اختيار صفوف',
            blocks: [
                {
                    k: 'key',
                    t: 'عملية SELECT (الرمز σ سيجمa) بتختار مجموعة جزئية من الـ tuples من العلاقة على أساس شرط اختيار (selection condition). الشرط بيشتغل كفلتر: بيسيب الـ tuples اللي بتحقق الشرط ويرمي الباقي.',
                },
                {
                    k: 'ul',
                    items: [
                        'σ DNO = 4 (EMPLOYEE) — الموظفين اللي رقم قسمهم 4.',
                        'σ SALARY > 30,000 (EMPLOYEE) — الموظفين اللي مرتبهم أكبر من 30 ألف.',
                        'الشكل العام: σ <selection condition>(R)، والشرط تعبير منطقي (Boolean) على صفات العلاقة R.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 6-11 بيحط خصايص SELECT: النتيجة S ليها نفس الـ schema (نفس الصفات) بتاع R، والعملية commutative يعني σ cond1 (σ cond2 (R)) = σ cond2 (σ cond1 (R))، وعشان كده تسلسل أكتر من SELECT ينفع يتنفذ بأي ترتيب. والتسلسل ده ينفع يتحول لاختيار واحد بشرط فيه كل الشروط مربوطة بـ AND. وعدد tuples النتيجة أقل من أو يساوي عدد tuples المدخل.',
                },
            ],
            stops: [
                {
                    slides: '6-9 → 6-12',
                    title: 'تعريف SELECT وخصايصه',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-9 تعريف SELECT ومثالين. 6-10 الشكل العام. 6-11 الخصايص: نفس الـ schema، commutative، الدمج بـ AND، عدد أقل من أو يساوي. 6-12 نتايج الاستعلامات على حالة القاعدة.',
                        },
                    ],
                },
            ],
            summary: 'σ بتفلتر صفوف: نفس الصفات، عدد صفوف أقل أو يساوي، وcommutative، وتسلسلها بيتحول لشرط واحد بـ AND.',
            check: {
                q: 'ليه σ cond1 (σ cond2 (R)) = σ cond2 (σ cond1 (R))؟',
                a: 'لأن SELECT commutative: الترتيب مش بيأثر على النتيجة، وده اللي بيسمح بدمج التسلسل في شرط واحد بـ AND.',
            },
        },
        {
            id: 'project',
            label: 'المحاضرة 9',
            title: 'PROJECT (π): اختيار أعمدة',
            blocks: [
                {
                    k: 'key',
                    t: 'عملية PROJECT (الرمز π باي) بتحتفظ بأعمدة معينة (صفات) من العلاقة وترمي الباقي، يعني بتعمل تقسيم رأسي (vertical partitioning). والشكل العام π <attribute list>(R).',
                },
                {
                    k: 'ul',
                    items: [
                        'مثال: π LNAME, FNAME, SALARY (EMPLOYEE) بيعرض الاسم الأول والأخير والمرتب.',
                        'PROJECT بتشيل الـ tuples المكررة، لأن نتيجة العملية لازم تكون مجموعة (set) من الـ tuples، والمجموعات رياضياً ما بتسمحش بالتكرار.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 6-15 بيحط خصايص PROJECT: عدد tuples النتيجة دايماً أقل من أو يساوي عدد tuples في R، إلا لو قائمة الصفات فيها مفتاح R فالعدد بيساوي العدد الأصلي. و PROJECT مش commutative، بس π list1 (π list2 (R)) = π list1 (R) بشرط إن list2 تحتوي صفات list1.',
                },
                {
                    k: 'note',
                    title: 'فرق مهم بين SELECT و PROJECT',
                    t: 'SELECT بتشتغل على الصفوف (أفقياً) وبتحافظ على كل الأعمدة، و PROJECT بتشتغل على الأعمدة (رأسياً) وبتحافظ على كل الصفوف بعد شيل المكرر. الاتنين مابيغيروش قيم البيانات، بس بيغيروا الشكل.',
                },
            ],
            stops: [
                {
                    slides: '6-13 → 6-16',
                    title: 'تعريف PROJECT وخصايصه',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-13 التعريف والتقسيم الرأسي والمثال. 6-14 الشكل العام وشيل التكرار. 6-15 الخصايص: عدد أقل أو يساوي، والمساواة لو فيه مفتاح، ومش commutative. 6-16 أمثلة على SELECT و PROJECT.',
                        },
                    ],
                },
            ],
            summary: 'π بتختار أعمدة وتشيل التكرار، فعدد الصفوف بيقل إلا لو القائمة فيها مفتاح. ومش commutative إلا لو القائمة الخارجية بتشمل الداخلية.',
            check: {
                q: 'إمتى عدد tuples نتيجة PROJECT يساوي عدد tuples العلاقة الأصلية؟',
                a: 'لما قائمة الصفات المختارة تحتوي مفتاح R، لأن كل صف هيبقى مميز فمفيش تكرار يتشال.',
            },
        },
        {
            id: 'expressions-rename',
            label: 'المحاضرة 9',
            title: 'تعبيرات الجبر و RENAME (ρ)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6-17: لما نيجي نطبق أكتر من عملية ورا بعض، إما نكتبهم تعبير واحد متداخل (nested)، أو نطبق عملية عملية ونعمل علاقات نتيجة وسيطة، وفي الحالة دي لازم ندي أسماء للعلاقات الوسيطة.',
                },
                {
                    k: 'p',
                    t: 'مثال السلايد 6-18: عايزين الاسم الأول والأخير والمرتب لكل موظف في قسم رقم 5. تعبير واحد: π FNAME, LNAME, SALARY (σ DNO=5 (EMPLOYEE)). أو بالتسلسل: DEP5_EMPS ← σ DNO=5 (EMPLOYEE) وبعدها RESULT ← π FNAME, LNAME, SALARY (DEP5_EMPS).',
                },
                {
                    k: 'key',
                    t: 'RENAME (الرمز ρ رو) بتغيّر أسماء صفات العلاقة أو اسم العلاقة أو الاتنين، ودي مهمة لما الاستعلام فيه أكتر من عملية، وضرورية في حالات زي الـ JOIN.',
                },
                {
                    k: 'ul',
                    items: [
                        'ρ S (B1, B2, …, Bn) (R) — بتغيّر اسم العلاقة لـ S وأسماء الأعمدة لـ B1 … Bn.',
                        'ρ S (R) — بتغيّر اسم العلاقة بس لـ S.',
                        'ρ (B1, B2, …, Bn) (R) — بتغيّر أسماء الأعمدة بس.',
                        'اختصار شايع: RESULT (F, M, L, S, B, A, SX, SAL, SU, DNO) ← ρ RESULT (…)(DEP5_EMPS) بيسمّي العشر صفات بأسمائهم الجديدة بالترتيب.',
                    ],
                },
            ],
            stops: [
                {
                    slides: '6-17 → 6-22',
                    title: 'التعبيرات المتداخلة والتسلسل و RENAME',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-17 التعبير الواحد مقابل التسلسل. 6-18 المثال DEP5_EMPS و RESULT. 6-19 و 6-20 و 6-21 أشكال RENAME والاختصار. 6-22 مثال عمليات متعددة مع RENAME.',
                        },
                    ],
                },
            ],
            summary: 'ينفع تكتب الاستعلام تعبير واحد متداخل أو سلسلة عمليات بأسماء وسيطة، و RENAME بتغيّر اسم العلاقة و/أو أسماء صفاتها وبتستخدم في الحالات اللي محتاجة تمييز.',
            check: {
                q: 'إيه الفرق بين ρ S(R) و ρ (B1,…,Bn)(R)؟',
                a: 'الأولى بتغيّر اسم العلاقة بس، والتانية بتغيّر أسماء الأعمدة بس، والثالثة (بالاتنين مع بعض) بتغيّر الاتنين.',
            },
        },
        {
            id: 'setops',
            label: 'المحاضرة 9',
            title: 'عمليات نظرية المجموعات: UNION و INTERSECTION و DIFFERENCE',
            blocks: [
                {
                    k: 'key',
                    t: 'UNION (∪) عملية ثنائية، و R ∪ S بترجع كل tuples الموجودة في R أو في S أو في الاتنين، مع شيل التكرار.',
                },
                {
                    k: 'p',
                    t: 'وشرطها الأساسي إن R و S يكونوا متوافقين في النوع (type compatible أو UNION compatible): نفس عدد الصفات، وكل زوج صفات متقابل متوافق في النوع (نفس الـ domain أو domains متوافقة). والشرط ده مطلوب كمان في INTERSECTION و SET DIFFERENCE.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 6-26 بيضيف إن العلاقة الناتجة من R1 ∪ R2 (وكمان R1 ∩ R2 و R1 − R2) بتاخد أسماء صفات أول علاقة R1 بالاتفاق (by convention).',
                },
                {
                    k: 'ul',
                    items: [
                        'INTERSECTION (∩): R ∩ S بترجع الـ tuples الموجودة في R و S مع بعض، وأسماء الصفات في النتيجة زي R.',
                        'SET DIFFERENCE (وتسمى MINUS أو EXCEPT، رمزها −): R − S بترجع الـ tuples الموجودة في R ومش موجودة في S، وأسماء الصفات زي R.',
                    ],
                },
                {
                    k: 'p',
                    t: 'مثال UNION في المحاضرة (سلايد 6-24): عايزين SSN لكل الموظفين اللي في قسم 5 أو اللي بيشرفوا مباشرة على موظف في قسم 5. الحل: DEP5_EMPS ← σ DNO=5 (EMPLOYEE)، و RESULT1 ← π SSN (DEP5_EMPS)، و RESULT2(SSN) ← π SUPERSSN (DEP5_EMPS)، و RESULT ← RESULT1 ∪ RESULT2.',
                },
                {
                    k: 'p',
                    t: 'خصائص السلايد 6-30: UNION و INTERSECTION الاتنين commutative، يعني R ∪ S = S ∪ R و R ∩ S = S ∩ R. والاتنين associative فينفعوا كعمليات n-ary على أي عدد من العلاقات: R ∪ (S ∪ T) = (R ∪ S) ∪ T و (R ∩ S) ∩ T = R ∩ (S ∩ T). أما الـ minus مش commutative، يعني عموماً R − S ≠ S − R.',
                },
            ],
            stops: [
                {
                    slides: '6-23 → 6-30',
                    title: 'UNION والتوافق في النوع و INTERSECTION و DIFFERENCE',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-23 تعريف UNION والتوافق. 6-24 مثال SSN. 6-25 نتيجة الـ UNION. 6-26 التوافق في النوع وقاعدة أسماء النتيجة. 6-27 INTERSECTION. 6-28 SET DIFFERENCE. 6-29 مثال على التلاتة. 6-30 الخصايص: commutative و associative والـ minus مش commutative.',
                        },
                    ],
                },
            ],
            summary: '∪ و ∩ و − كلهم محتاجين توافق في النوع، والنتيجة بتاخد أسماء صفات R1. ∪ و ∩ commutative و associative، والـ minus مش commutative.',
            check: {
                q: 'إيه شروط التوافق في النوع بين R1(A1…An) و R2(B1…Bn)؟',
                a: 'نفس عدد الصفات، وكل زوج متقابل dom(Ai) = dom(Bi) يعني domains متوافقة، والنتيجة بتاخد أسماء صفات R1.',
            },
        },
        {
            id: 'cross',
            label: 'المحاضرة 9',
            title: 'CARTESIAN PRODUCT (×)',
            blocks: [
                {
                    k: 'key',
                    t: 'CARTESIAN PRODUCT (أو CROSS PRODUCT) بتركّب tuples من علاقتين بشكل توافقي (combinatorial). الشكل: R(A1…An) × S(B1…Bm)، والنتيجة Q بدرجة n + m صفة بالترتيب Q(A1…An, B1…Bm).',
                },
                {
                    k: 'ul',
                    items: [
                        'النتيجة فيها tuple واحد لكل تركيبة من tuple في R و tuple في S.',
                        'لو R فيها nR tuples و S فيها nS tuples، يبقى R × S فيها nR × nS tuples.',
                        'العمليتين مش لازم يكونوا متوافقين في النوع، عكس عمليات المجموعات.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 6-32: الضرب الديكارتي في العادة مش عملية ذات معنى لوحده، بس بيبقى له معنى لما يتبعه عمليات تانية. مثال بلا معنى: FEMALE_EMPS ← σ SEX = «F» (EMPLOYEE)، و EMPNAMES ← π FNAME, LNAME, SSN (FEMALE_EMPS)، و EMP_DEPENDENTS ← EMPNAMES × DEPENDENT — النتيجة فيها كل تركيبة سواء كانوا مرتبطين فعلاً أو لأ.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 6-33 بيحوّله لمثال له معنى بإضافة SELECT: ACTUAL_DEPS ← σ SSN=ESSN (EMP_DEPENDENTS) وبعدها RESULT ← π FNAME, LNAME, DEPENDENT_NAME (ACTUAL_DEPS)، فالنتيجة بقت أسماء الموظفات وتوابعهم بس.',
                },
            ],
            stops: [
                {
                    slides: '6-31 → 6-34',
                    title: 'الضرب الديكارتي واستخدامه مع SELECT',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-31 التعريف والدرجة والعدد. 6-32 إنه مش ذو معنى لوحده والمثال بلا معنى. 6-33 المثال اللي له معنى مع SELECT. 6-34 شكل النتيجة.',
                        },
                    ],
                },
            ],
            summary: '× بيعمل كل التركيبات: درجة n+m وعدد nR × nS، ومش محتاج توافق نوع، وبيبقى مفيد لما يتبعه SELECT بشرط الربط.',
            check: {
                q: 'لو R فيها 4 tuples و S فيها 3، الـ R × S فيها كام tuple وكام صفة؟',
                a: 'عدد tuples = 4 × 3 = 12، وعدد الصفات = مجموع صفات العلاقتين (n + m).',
            },
        },
        {
            id: 'join',
            label: 'المحاضرة 9',
            title: 'JOIN: theta و equijoin و natural',
            blocks: [
                {
                    k: 'key',
                    t: 'تسلسل CARTESIAN PRODUCT وبعده SELECT بيتكرر كتير عشان نلاقي tuples مرتبطة من علاقتين، فعملوا عملية خاصة اسمها JOIN بتدمج التسلسل ده في عملية واحدة. الشكل العام: R <join condition> S.',
                },
                {
                    k: 'p',
                    t: 'مثال السلايد 6-36: عايزين اسم مدير كل قسم. بنوصل كل tuple في DEPARTMENT مع tuple EMPLOYEE اللي SSN بتاعه بيساوي MGRSSN في القسم: DEPT_MGR ← DEPARTMENT ⋈ MGRSSN=SSN EMPLOYEE. و MGRSSN=SSN هي شرط الربط (join condition)، وينفع يتكتب DEPARTMENT.MGRSSN = EMPLOYEE.SSN.',
                },
                {
                    k: 'p',
                    t: 'خصائص السلايد 6-38: النتيجة Q بدرجة n + m صفة بالترتيب Q(A1…An, B1…Bm)، وفيها tuple لكل تركيبة r من R و s من S بتحقق الشرط r[Ai] = s[Bj]. فلو R فيها nR و S فيها nS، النتيجة عموماً أقل من nR × nS، ومش بيظهر فيها غير الـ tuples المرتبطة.',
                },
                {
                    k: 'ul',
                    items: [
                        'Theta-join: الحالة العامة للـ JOIN، وشرط الربط اسمه theta، وينفع يكون أي تعبير منطقي على صفات R و S، زي R.Ai < S.Bj AND (R.Ak = S.Bl OR R.Ap < S.Bq).',
                        'EQUIJOIN: الحالة اللي شرط الربط فيها مقارنات مساواة بس (=). وفي نتيجتها دايماً فيه زوج أو أكتر من الصفات اللي ليهم نفس القيمة في كل tuple، وأسماءهم مش لازم تكون متطابقة.',
                        'NATURAL JOIN (الرمز ∗): بيشيل الصفة الزيادة (superfluous) من زوج صفات الـ EQUIJOIN. وتعريفه القياسي بيشترط إن صفات الربط (أو كل زوج صفات متقابل) لهم نفس الاسم في العلاقتين، ولو مش كده بيتعمل RENAME الأول.',
                    ],
                },
                {
                    k: 'p',
                    t: 'أمثلة NATURAL JOIN (سلايد 6-42): DEPT_LOCS ← DEPARTMENT ∗ DEPT_LOCATIONS، والصفة الوحيدة اللي بنفس الاسم هي DNUMBER فبيتكوّن شرط ربط ضمني DEPARTMENT.DNUMBER = DEPT_LOCATIONS.DNUMBER. ومثال تاني: Q ← R(A,B,C,D) ∗ S(C,D,E) بيتحوّل لشرط R.C = S.C AND R.D = S.D، والنتيجة Q(A,B,C,D,E) بتحتفظ بصفة واحدة من كل زوج.',
                },
                {
                    k: 'key',
                    t: 'المجموعة الكاملة (سلايد 6-44): SELECT و PROJECT و UNION و DIFFERENCE و RENAME و CARTESIAN PRODUCT بيكوّنوا مجموعة كاملة، لأن أي تعبير جبر علائقي ينفع يتعبّر بمزيج منهم. مثال: R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R))، و R ⋈ cond S = σ cond (R × S).',
                },
            ],
            stops: [
                {
                    slides: '6-35 → 6-45',
                    title: 'JOIN و theta و equijoin و natural والمجموعة الكاملة',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-35 تعريف JOIN. 6-36 مثال مدير القسم. 6-37 شكل النتيجة. 6-38 خصايص JOIN. 6-39 theta-join. 6-40 EQUIJOIN. 6-41 و 6-42 NATURAL JOIN وأمثلته. 6-43 مثال. 6-44 المجموعة الكاملة. 6-45 مراجعة العمليات.',
                        },
                    ],
                },
            ],
            summary: 'JOIN = ضرب ديكارتي + اختيار بشرط الربط. theta أي شرط، equijoin مساواة بس، natural بيشيل الصفة المكررة ويشترط نفس الأسماء. والعمليات الخمسة الأساسية كافية لتعبير أي استعلام.',
            check: {
                q: 'إيه الفرق بين EQUIJOIN و NATURAL JOIN؟',
                a: 'الاتنين بيربطوا بالمساواة، بس NATURAL JOIN بيشيل الصفة الزيادة من الزوج المتساوي ويشترط نفس الاسم في العلاقتين (أو RENAME الأول)، فالنتيجة بتحتفظ بصفة واحدة من كل زوج.',
            },
        },
        {
            id: 'aggregate',
            label: 'المحاضرة 9',
            title: 'دوال التجميع والتجميع (Aggregate Functions and Grouping)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6-46: فيه نوع طلبات ما ينفعش يتعبّر بالجبر العلائقي الأساسي، وهو تحديد دوال تجميع رياضية على مجموعات قيم من القاعدة، زي متوسط أو مجموع مرتبات الموظفين أو عدد tuples. والدوال الشايعة على القيم الرقمية: SUM و AVERAGE و MAXIMUM و MINIMUM، و COUNT لعد الـ tuples أو القيم.',
                },
                {
                    k: 'ul',
                    items: [
                        'ℱ MAX Salary (EMPLOYEE) — أقصى مرتب.',
                        'ℱ MIN Salary (EMPLOYEE) — أقل مرتب.',
                        'ℱ SUM Salary (EMPLOYEE) — مجموع المرتبات.',
                        'ℱ COUNT SSN, AVERAGE Salary (EMPLOYEE) — عدد الموظفين ومتوسط المرتب، و COUNT بيعد الصفوف من غير شيل التكرار.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 6-48: التجميع بيندمج مع دوال التجميع، وصفة التجميع بتتحط على شمال الرمز والدوال على يمينه. مثال: لكل قسم، DNO وعدد الموظفين ومتوسط المرتب: DNO ℱ COUNT SSN, AVERAGE Salary (EMPLOYEE)، فالعملية بتجمّع الموظفين حسب DNO وتحسب العدد والمتوسط لكل قسم.',
                },
            ],
            stops: [
                {
                    slides: '6-46 → 6-50',
                    title: 'الدوال والتجميع',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-46 ليه محتاجين دوال تجميع والدوال الشايعة. 6-47 استخدام ℱ بأمثلته. 6-48 التجميع مع ℱ. 6-49 و 6-50 أمثلة ورسومات للنتايج.',
                        },
                    ],
                },
            ],
            summary: 'دوال التجميع (SUM, AVG, MAX, MIN, COUNT) ما ينفعش تتعبّر بالعمليات الأساسية، وبتتكتب بـ ℱ، ولو عايز لكل مجموعة تحط صفة التجميع على شمال ℱ.',
            check: {
                q: 'إزاي تكتب استعلام عدد الموظفين ومتوسط المرتب لكل قسم؟',
                a: 'DNO ℱ COUNT SSN, AVERAGE Salary (EMPLOYEE) — صفة التجميع DNO على شمال ℱ والدوال على يمينه.',
            },
        },
        {
            id: 'outer',
            label: 'المحاضرة 9',
            title: 'الـ OUTER JOIN والـ OUTER UNION',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6-51: في NATURAL JOIN و EQUIJOIN الـ tuples اللي ملهاش tuple مطابق بتتشال من النتيجة، والـ tuples اللي فيها null في صفات الربط كمان بتتشال، وده ضياع معلومة. عشان كده فيه عمليات اسمها OUTER joins بتحافظ على كل tuples R، أو كل tuples S، أو الاتنين، سواء ليهم مطابق أو لأ.',
                },
                {
                    k: 'ul',
                    items: [
                        'Left outer join: بيحتفظ بكل tuple في العلاقة اليسرى R، ولو مفيش مطابق في S بتتحط صفات S بقيم null.',
                        'Right outer join: بيحتفظ بكل tuple في العلاقة اليمنى S في النتيجة.',
                        'Full outer join: بيحتفظ بكل tuples العلاقتين، وبيكمّل بالـ null حسب الحاجة.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 6-54 بيعرض OUTER UNION على علاقتين سكيماتهم مختلفة: STUDENT(Name, SSN, Department, Advisor) و INSTRUCTOR(Name, SSN, Department, Rank). الـ tuples بتتقابل على القيم المشتركة (Name و SSN و Department)، ولو الطالب مدرّس كمان بيبقى Advisor و Rank ليهم قيمة، وغير كده واحد منهم بيبقى null. النتيجة STUDENT_OR_INSTRUCTOR(Name, SSN, Department, Advisor, Rank).',
                },
            ],
            stops: [
                {
                    slides: '6-51 → 6-54',
                    title: 'أنواع الـ outer والـ outer union',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-51 مشكلة ضياع الـ tuples في الـ join العادي. 6-52 left و right و full outer join. 6-53 رسم توضيحي. 6-54 مثال OUTER UNION.',
                        },
                    ],
                },
            ],
            summary: 'الـ outer joins بتحافظ على الـ tuples اللي ملهاش مطابق بملء صفات العلاقة التانية بـ null: left بيحافظ على R، right على S، full على الاتنين. والـ outer union بتقابل علاقتين بسكيمات مختلفة.',
            check: {
                q: 'إيه اللي بيحصل في left outer join لو tuple في R ملهاش مطابق في S؟',
                a: 'الـ tuple بتفضل في النتيجة، وصفات S فيها بتتملى بقيم null (padding).',
            },
        },
        {
            id: 'queries',
            label: 'المحاضرة 9',
            title: 'أمثلة استعلامات كاملة (Q1 و Q6)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6-55 بيعرض الاستعلامات بالصيغة الإجرائية (تسلسل عمليات بأسماء وسيطة).',
                },
                {
                    k: 'code',
                    caption: 'Q1: اسم وعنوان كل موظف شغال في قسم Research',
                    t: 'RESEARCH_DEPT ← σ DNAME = «Research» (DEPARTMENT)\nRESEARCH_EMPS ← (RESEARCH_DEPT ⋈ DNUMBER=DNO EMPLOYEE)\nRESULT ← π FNAME, LNAME, ADDRESS (RESEARCH_EMPS)',
                },
                {
                    k: 'code',
                    caption: 'Q6: أسماء الموظفين اللي ملهمش توابع',
                    t: 'ALL_EMPS ← π SSN (EMPLOYEE)\nEMPS_WITH_DEPS(SSN) ← π ESSN (DEPENDENT)\nEMPS_WITHOUT_DEPS ← (ALL_EMPS − EMPS_WITH_DEPS)\nRESULT ← π LNAME, FNAME (EMPS_WITHOUT_DEPS ∗ EMPLOYEE)',
                },
                {
                    k: 'p',
                    t: 'والسلايد 6-56 بيكتب نفس الاستعلامين كتعبير واحد:',
                },
                {
                    k: 'code',
                    caption: 'نفس الاستعلامين كتعبير واحد',
                    t: 'Q1: π Fname, Lname, Address (σ Dname = «Research» (DEPARTMENT ⋈ Dnumber=Dno EMPLOYEE))\n\nQ6: π Lname, Fname ((π Ssn (EMPLOYEE) − ρ Ssn (π Essn (DEPENDENT))) ∗ EMPLOYEE)',
                },
                {
                    k: 'note',
                    title: 'نصيحة حل',
                    t: 'في سؤال «الموظفين اللي ملهمش X» الحل دايماً فرق (difference): كل المفاتيح ناقص المفاتيح اللي لها X، وبعدها natural join مع الجدول الأصلي عشان تجيب الأسماء. و RENAME في Q6 ضروري عشان الصفة تتسمى SSN قبل الـ difference.',
                },
            ],
            stops: [
                {
                    slides: '6-55 → 6-56',
                    title: 'Q1 و Q6 بالطريقتين',
                    blocks: [
                        {
                            k: 'p',
                            t: '6-55 الصيغة الإجرائية بتسلسل العمليات. 6-56 نفس الاستعلامين كتعبير واحد.',
                        },
                    ],
                },
            ],
            summary: 'الاستعلام ينفع يتكتب تسلسل عمليات بأسماء وسيطة أو تعبير واحد متداخل، والاتنين بيعطوا نفس النتيجة. واستعلامات «ملهمش» بتتحل بالفرق.',
            check: {
                q: 'إزاي بنجاوب على «الموظفين اللي ملهمش توابع» بالجبر العلائقي؟',
                a: 'بناخد كل الـ SSN من EMPLOYEE، ونطرح منهم ESSN اللي في DEPENDENT (بعد RENAME لـ SSN)، ونعمل natural join للناتج مع EMPLOYEE وناخد الأسماء.',
            },
        },
    ],
    review: {
        summary: [
            'الجبر العلائقي مجموعة عمليات نتيجتها دايماً علاقة، فبيبقى مغلق وينفع تتركّب تعبيرات، ونتيجة التعبير هي نتيجة الاستعلام.',
            'σ بتختار صفوف بشرط منطقي: نفس الصفات، عدد أقل أو يساوي، commutative، وتسلسلها بيتحول لشرط واحد بـ AND.',
            'π بتختار أعمدة (تقسيم رأسي) وبتشيل التكرار: عدد أقل أو يساوي، ويساوي لو القائمة فيها مفتاح، ومش commutative إلا لو القائمة الخارجية بتشمل الداخلية.',
            'ρ بتغيّر اسم العلاقة و/أو أسماء صفاتها، وبيستخدم لما الاستعلام فيه عمليات متعددة أو أسماء متطابقة.',
            '∪ و ∩ و − محتاجين توافق في النوع (نفس عدد الصفات وdomains متوافقة)، والنتيجة بتاخد أسماء صفات R1. ∪ و ∩ commutative و associative، والـ minus مش commutative.',
            '× بيعمل كل التركيبات: درجة n+m و nR × nS tuple، ومش محتاج توافق نوع، وبيبقى مفيد مع SELECT بعده.',
            'JOIN = ضرب ديكارتي + اختيار بشرط. theta أي شرط منطقي، equijoin مساواة بس، natural بيشيل الصفة المكررة ويشترط نفس الأسماء.',
            'العمليات الخمسة (σ, π, ∪, −, ρ) مع × بيكوّنوا مجموعة كاملة، ومنهم: R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R)).',
            'دوال التجميع (SUM, AVG, MAX, MIN, COUNT) بتتكتب بـ ℱ، والتجميع بيحط صفة التجميع على شمال ℱ زي DNO ℱ COUNT SSN (EMPLOYEE).',
            'الـ outer joins بتحافظ على الـ tuples بلا مطابق بملء null: left (R)، right (S)، full (الاتنين). والـ outer union بتقابل سكيمات مختلفة.',
        ],
        terms: [
            { en: 'Relational algebra', ar: 'مجموعة العمليات الأساسية للنموذج العلائقي.' },
            { en: 'Closed', ar: 'نتيجة أي عملية علاقة، فينفع تتركّب.' },
            { en: 'SELECT (σ)', ar: 'اختيار صفوف بشرط منطقي.' },
            { en: 'PROJECT (π)', ar: 'اختيار أعمدة مع شيل التكرار.' },
            { en: 'RENAME (ρ)', ar: 'تغيير اسم العلاقة أو أسماء صفاتها.' },
            { en: 'Type compatible', ar: 'نفس عدد الصفات وdomains متوافقة.' },
            { en: 'UNION (∪)', ar: 'كل tuples R أو S أو الاتنين.' },
            { en: 'INTERSECTION (∩)', ar: 'الـ tuples المشتركة بين R و S.' },
            { en: 'SET DIFFERENCE (−)', ar: 'tuples في R ومش في S.' },
            { en: 'CARTESIAN PRODUCT (×)', ar: 'كل التركيبات بين العلاقتين.' },
            { en: 'Theta-join', ar: 'join بشرط أي تعبير منطقي.' },
            { en: 'EQUIJOIN', ar: 'join بشرط مساواة بس.' },
            { en: 'NATURAL JOIN (∗)', ar: 'join بيشيل الصفة المكررة ويشترط نفس الأسماء.' },
            { en: 'Complete set', ar: 'العمليات اللي تكفي لتعبير أي استعلام.' },
            { en: 'Aggregate function (ℱ)', ar: 'دالة تجميع زي SUM و AVG و COUNT.' },
            { en: 'Outer join', ar: 'join بيحافظ على الـ tuples بلا مطابق بـ null.' },
            { en: 'Outer union', ar: 'اتحاد علاقتين بسكيمات مختلفة.' },
        ],
        equations: [
            {
                name: 'SELECT',
                formula: 'σ <condition>(R)',
                symbols: [{ sym: 'condition', mean: 'تعبير منطقي على صفات R' }],
                when: 'لفلترة الصفوف.',
                example: 'σ DNO = 4 (EMPLOYEE)',
            },
            {
                name: 'PROJECT',
                formula: 'π <attribute list>(R)',
                symbols: [{ sym: 'attribute list', mean: 'الأعمدة المطلوبة' }],
                when: 'لاختيار أعمدة مع شيل التكرار.',
                example: 'π LNAME, FNAME, SALARY (EMPLOYEE)',
            },
            {
                name: 'Cartesian product cardinality',
                formula: '|R × S| = nR × nS، والدرجة = n + m',
                symbols: [
                    { sym: 'nR, nS', mean: 'عدد tuples كل علاقة' },
                    { sym: 'n, m', mean: 'عدد صفات كل علاقة' },
                ],
                when: 'لحساب حجم النتيجة قبل التنفيذ.',
                example: '4 tuples × 3 tuples = 12 tuple.',
            },
            {
                name: 'JOIN as product plus select',
                formula: 'R ⋈ cond S = σ cond (R × S)',
                symbols: [{ sym: 'cond', mean: 'شرط الربط بين صفات العلاقتين' }],
                when: 'ده تعريف الـ JOIN وبيفسر عدد صفوفه (أقل من nR × nS).',
                example: 'DEPARTMENT ⋈ MGRSSN=SSN EMPLOYEE',
            },
            {
                name: 'INTERSECTION from difference',
                formula: 'R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R))',
                symbols: [],
                when: 'بيبين إن العمليات الأساسية كافية (مجموعة كاملة).',
                example: 'أي تقاطع ينفع يتكتب بالفرق والاتحاد.',
            },
            {
                name: 'Aggregate with grouping',
                formula: '<grouping attrs> ℱ <functions>(R)',
                symbols: [{ sym: 'grouping attrs', mean: 'صفة أو أكتر بنجمّع عليها' }],
                when: 'لحساب ملخص لكل مجموعة.',
                example: 'DNO ℱ COUNT SSN, AVERAGE Salary (EMPLOYEE)',
            },
        ],
        questions: [
            'إيه معنى إن الجبر العلائقي closed؟',
            'إيه الرمز والمعنى لكل من SELECT و PROJECT و RENAME؟',
            'إيه خصايص SELECT وليه ينفع تدمج تسلسلها؟',
            'إيه خصايص PROJECT وإمتى العدد بيفضل زي ما هو؟',
            'إيه أشكال RENAME التلاتة؟',
            'إيه شروط التوافق في النوع وإيه العمليات اللي بتحتاجها؟',
            'إيه خصايص UNION و INTERSECTION و DIFFERENCE؟',
            'إزاي تحسب درجة وعدد tuples الـ CARTESIAN PRODUCT؟',
            'إيه الفرق بين theta-join و equijoin و natural join؟',
            'إيه العمليات اللي بتكوّن المجموعة الكاملة؟',
            'إزاي تكتب دوال التجميع والتجميع برمز ℱ؟',
            'إيه أنواع الـ outer join والفرق بينهم؟',
        ],
        quiz: [
            {
                q: 'SELECT (σ) بتعمل إيه؟',
                options: ['تختار أعمدة', 'تختار صفوف بشرط', 'تغيّر الأسماء', 'تجمع قيم'],
                correct: 1,
                why: 'سلايد 6-9: SELECT بتختار مجموعة جزئية من الـ tuples على أساس شرط اختيار، والشرط بيشتغل كفلتر.',
            },
            {
                q: 'ليه PROJECT بتشيل التكرار؟',
                options: [
                    'لأنها أسرع',
                    'لأن النتيجة لازم تكون مجموعة والرياضيات ما بتسمحش بالتكرار',
                    'لأنها بتحافظ على المفاتيح',
                    'لأنها commutative',
                ],
                correct: 1,
                why: 'سلايد 6-14: the result must be a set of tuples، والمجموعات ما بتسمحش بعناصر مكررة.',
            },
            {
                q: 'إيه شكل RENAME اللي بيغيّر اسم العلاقة بس؟',
                options: ['ρ (B1,…,Bn)(R)', 'ρ S (R)', 'ρ S (B1,…,Bn)(R)', 'π S (R)'],
                correct: 1,
                why: 'سلايد 6-20: ρ S (R) بيغيّر اسم العلاقة لـ S بس، والشكل اللي فيه قائمة بغيّر الأعمدة.',
            },
            {
                q: 'شرط التوافق في النوع (type compatible) إيه؟',
                options: [
                    'نفس أسماء الصفات',
                    'نفس عدد الصفات وdomains متوافقة',
                    'نفس عدد الـ tuples',
                    'نفس المفتاح الأساسي',
                ],
                correct: 1,
                why: 'سلايد 6-26: same number of attributes، وdom(Ai) = dom(Bi) لكل زوج متقابل.',
            },
            {
                q: 'أنهي عملية مش commutative؟',
                options: ['UNION', 'INTERSECTION', 'SET DIFFERENCE', 'كلهم commutative'],
                correct: 2,
                why: 'سلايد 6-30: minus is not commutative، عموماً R − S ≠ S − R.',
            },
            {
                q: 'R فيها 5 tuples و S فيها 4، الـ R × S فيها كام tuple؟',
                options: ['9', '20', '5', '1'],
                correct: 1,
                why: 'سلايد 6-31: النتيجة tuple لكل تركيبة، يعني nR × nS = 5 × 4 = 20.',
            },
            {
                q: 'الـ NATURAL JOIN بيعمل إيه زيادة عن الـ EQUIJOIN؟',
                options: [
                    'بيحافظ على كل الصفوف',
                    'بيشيل الصفة الزيادة من زوج الصفات المتساوية',
                    'بيستخدم شروط أكبر من',
                    'بيجمّع القيم',
                ],
                correct: 1,
                why: 'سلايد 6-41: natural join اتعمل عشان يشيل الصفة الثانية الزيادة، ويشترط نفس الأسماء في العلاقتين.',
            },
            {
                q: 'R ⋈ cond S بتساوي إيه بالعمليات الأساسية؟',
                options: ['σ cond (R × S)', 'π cond (R × S)', 'R ∪ S', 'R − S'],
                correct: 0,
                why: 'سلايد 6-44: R ⋈ cond S = σ cond (R × S)، وده اللي بيخلي العمليات الخمسة مجموعة كاملة.',
            },
            {
                q: 'DNO ℱ COUNT SSN, AVERAGE Salary (EMPLOYEE) بتعمل إيه؟',
                options: [
                    'تجمع كل الموظفين في صف واحد',
                    'تجمّع حسب DNO وتحسب العدد والمتوسط لكل قسم',
                    'تحذف صفة DNO',
                    'ترتب حسب المرتب',
                ],
                correct: 1,
                why: 'سلايد 6-48: صفة التجميع على شمال ℱ بتجمّع حسب القسم، والدوال على اليمين بتتحسب لكل مجموعة.',
            },
            {
                q: 'الـ full outer join بيعمل إيه؟',
                options: [
                    'بيحافظ على tuples العلاقة اليسرى بس',
                    'بيحافظ على tuples العلاقة اليمنى بس',
                    'بيحافظ على tuples الاتنين ويكمّل بـ null',
                    'بيشيل كل الـ null',
                ],
                correct: 2,
                why: 'سلايد 6-52: full outer join بيحتفظ بكل tuples الاتنين، وبيكمّل بالـ null لما مفيش مطابق.',
            },
        ],
    },
};
