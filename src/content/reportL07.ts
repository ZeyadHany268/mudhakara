import type { Lecture } from './types';

/**
 * Report Writing lecture 7: Reporting in Software Houses (Dr. Sally Saad).
 * Deck: "[RW'26] Lec7_Reporting in SW Houses.pdf", 55 pages.
 */
export const rwL07: Lecture = {
    slug: 'l07',
    num: '7',
    titleAr: 'التقارير في شركات السوفتوير',
    titleEn: 'Reporting in Software Houses',
    source: "محاضرة 7 — ملف [RW'26] Lec7_Reporting in SW Houses.pdf، 55 صفحة",
    slideCount: 55,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 55,
    minutes: 60,
    sections: [
        {
            id: 'wsr',
            label: 'المحاضرة 7',
            title: 'التقرير الأسبوعي (Weekly Status Report)',
            blocks: [
                {
                    k: 'p',
                    t: 'الأجندة (سلايد 2): التقرير الأسبوعي، وشيت وقت المشروع، والـ Release Notes، ودليل النشر (Deployment Guide)، ودليل المستخدم (User Manual)، وطلبات الخدمة والحوادث وطلبات التغيير.',
                },
                {
                    k: 'key',
                    t: 'التقرير الأسبوعي (WSR) لازم تعمله بشكل منتظم عشان تحدّث أصحاب المصلحة (stakeholders) بتقدم المشروع. وهو بيلتقط كل الأنشطة الحرجة للعمل والتطورات والمخاطر المرتبطة بالمشروع، وبدّي صورة شاملة عن تقدم المشروع: بيتابع الميزانية، وبيوضّح المعالم (milestones)، وبيعدّد المخاطر.',
                },
                {
                    k: 'p',
                    t: 'والتقرير بيتعمل حسب الإطار الزمني والجمهور: أعضاء الفريق والمديرين عادةً بياخدوا تقارير أسبوعية بتفاصيل أكتر، أما الإدارة العليا (executives) فبتاخد أهم النقط (highlights) بوتيرة أقل.',
                },
                {
                    k: 'ul',
                    items: [
                        'بيساعد في تحديد المشاكل والمخاطر عشان التصحيح (course correction) يحصل بسرعة.',
                        'بيحدد تقدم الشغل لكل فرد وفريق ومورد، فتقدر تخرج وتدخل أفراد في الوقت المناسب.',
                        'بيمنع المفاجآت غير السارة لأعضاء الفريق والعملاء وأصحاب المصلحة.',
                        'بيخلي أعضاء المشروع وقادته مسؤولين (accountable).',
                        'بيوفّر أثر ورقي (paper trail).',
                    ],
                },
                {
                    k: 'note',
                    title: 'مثال التقرير',
                    t: 'السلايد 6 مثال على شكل التقرير الأسبوعي، وهو صورة في الملف؛ افتح الملف لو محتاج الشكل بالتفصيل.',
                },
            ],
            stops: [
                { slides: '2-6', title: 'الأجندة والتقرير الأسبوعي ومزاياه', blocks: [{ k: 'p', t: '2 الأجندة. 3 عنوان القسم. 4 تعريف الـ WSR. 5 المزايا الخمسة. 6 مثال التقرير.' }] },
            ],
            summary: 'الـ WSR بيحدّث أصحاب المصلحة بتقدم المشروع وبيتابع الميزانية والمعالم والمخاطر، وبيتقسم حسب الجمهور: تفاصيل للفريق والمديرين، وأهم النقط للإدارة العليا. ومزاياه: تحديد المخاطر، تتبع التقدم، منع المفاجآت، المسؤولية، وأثر ورقي.',
            check: {
                q: 'إيه الفرق في التقرير بين الفريق والمديرين والإدارة العليا؟',
                a: 'الفريق والمديرين بياخدوا تقارير أسبوعية بتفاصيل أكتر، والإدارة العليا بتاخد أهم النقط بس وبوتيرة أقل.',
            },
        },
        {
            id: 'timesheet',
            label: 'المحاضرة 7',
            title: 'شيت وقت المشروع (Project Time Sheet)',
            blocks: [
                {
                    k: 'key',
                    t: 'تتبع الوقت (time tracking) هو تسجيل الساعات اللي إنت وأعضاء فريقك بتقضوها في شغل المشروع، والأداة الأساسية فيه هي الـ time sheet.',
                },
                {
                    k: 'ul',
                    items: [
                        'لو مش عارف المهمة خدت وقت قد إيه وتقارنه بالوقت المخطط، هيبقى صعب جداً تفهم أداء مشروعك.',
                        'لازم يتسجل يوم بيوم؛ لو أجلته لآخر الأسبوع مش هتفتكر المهام والاجتماعات بالظبط.',
                        'لو عايز تحاسب بوحدات الوقت، لازم تسجل الساعات القابلة للفوترة (billable hours).',
                    ],
                },
                {
                    k: 'ol',
                    items: [
                        'بناء قاعدة معلومات تاريخية عن الوقت اللي بتاخده المهام — كتير من المهام هتتكرر في المستقبل، فالبيانات الحقيقية بتخليك تقدّر أحسن.',
                        'الفوترة للعملاء (billing clients) — مهم جداً في المنتجات المخصصة، ولما العميل يسأل عن الفواتير، ولما الشغل ياخد وقت أطول بسبب تغييرات طلبها العميل.',
                        'إدارة حجم شغلك (workload) — الشيتات بتوضّح ليه إنت مش قد كفاءتك المتوقعة، فبتساعدك تدير شغلك أحسن خلال اليوم وعلى المدى الطويل.',
                    ],
                },
                {
                    k: 'note',
                    title: 'أمثلة الشيت',
                    t: 'السلايدات 10 و 11 و 12 فيها تلات أمثلة على شيت الوقت، والسلايدات 13 لـ 16 مثال شيت وقت للإدارة العليا على 4 صفحات. كلها صور في الملف، فارجع للملف لو محتاج شكل الجدول بالتفصيل.',
                },
            ],
            stops: [
                { slides: '7-16', title: 'تعريف الشيت وليه يومي ومزاياه والأمثلة', blocks: [{ k: 'p', t: '7 عنوان. 8 تعريف تتبع الوقت. 9 المزايا التلاتة. 10 و 11 و 12 أمثلة. 13-16 مثال الإدارة العليا 4 صفحات.' }] },
            ],
            summary: 'شيت الوقت بيسجل ساعات الشغل يوم بيوم، ومزاياه: قاعدة بيانات تاريخية للتقدير، الفوترة للعملاء، وإدارة حجم الشغل. والتسجيل لازم يكون يومي.',
            check: {
                q: 'ليه تسجيل الوقت لازم يكون يومي؟',
                a: 'لأنك لو أجلته لآخر الأسبوع مش هتفتكر المهام والاجتماعات بالظبط، فالبيانات تبقى غلط والتقدير يبقى غلط.',
            },
        },
        {
            id: 'release-notes',
            label: 'المحاضرة 7',
            title: 'الـ Release Notes',
            blocks: [
                {
                    k: 'key',
                    t: 'الـ Release Notes مستندات بتتوزع مع كل نسخة من المنتج: كل ما نسخة سوفتوير جديدة تتنزل، بيتولد release note بيوفّر المعلومات اللازمة عن التغييرات الأخيرة والتحسينات وإصلاحات الأخطاء والميزات الجديدة والحلول المؤقتة (workarounds) والمشاكل المعروفة.',
                },
                {
                    k: 'ul',
                    items: [
                        'في حالات كتير بيتطلب release notes اتنين: خاص داخلي (private/internal) لاستخدام الشركة نفسها، وعام (public) للعملاء والمستخدمين النهائيين.',
                        'الـ release notes مش بديل عن الـ user manuals.',
                        'الـ release notes لازم تكون واضحة وصحيحة وكاملة.',
                        'في بعض الأعمال، الـ release notes هي الطريقة الوحيدة اللي بيتوصل بيها تحسينات المنتج للعملاء.',
                        'مفيش فورمات قياسي للـ release notes في كل المؤسسات.',
                        'بتتكتب غالباً من فريق التطوير أو الـ technical writers.',
                        'المحتوى بيختلف حسب نوع الإصدار: المنتجات اللي في مرحلة الاختبار والجديدة بيكون محتواها وصفي أكتر، أما إصدارات إصلاح الأخطاء والتحسينات فبتكون مختصرة.',
                    ],
                },
                {
                    k: 'table',
                    head: ['القسم', 'محتواه (سلايد 21)'],
                    rows: [
                        ['Header', 'اسم المستند، اسم المنتج، رقم الإصدار، تاريخ الإصدار، تاريخ المذكرة، نسخة المذكرة.'],
                        ['Overview', 'نظرة مختصرة على المنتج والتغييرات.'],
                        ['Purpose', 'نظرة مختصرة على هدف الـ release note مع قائمة الجديد فيه، بما فيها إصلاحات الأخطاء والميزات الجديدة.'],
                        ['Issue Summary', 'وصف قصير للخطأ أو التحسين في الإصدار.'],
                        ['Steps to Reproduce', 'الخطوات اللي اتبعتت لما ظهر الخطأ.'],
                        ['Resolution', 'وصف قصير للتعديل أو التحسين اللي اتعمل لإصلاح الخطأ.'],
                        ['End-User Impact', 'الإجراءات المختلفة اللي المستخدم النهائي لازم يعملها، وهل فيه وظايف تانية اتأثرت.'],
                        ['Support Impacts', 'التغييرات المطلوبة في العملية اليومية لإدارة السوفتوير.'],
                        ['Notes', 'ملاحظات عن تركيب السوفتوير أو الهاردوير، والترقيات، وتوثيق المنتج.'],
                        ['Disclaimers', 'رسايل الشركة والمنتج القياسية: freeware، مقاومة القرصنة، النسخ.'],
                        ['Contact', 'بيانات التواصل مع الدعم.'],
                    ],
                    caption: 'أقسام الـ release note الأحد عشر — سلايد 21، ودي أهم سلايد في القسم ده.',
                },
                {
                    k: 'note',
                    title: 'التمبلت والمثال',
                    t: 'السلايد 22 تمبلت الـ release notes، والسلايد 25 مثال عليه. الاتنين صور في الملف.',
                },
            ],
            stops: [
                { slides: '17-25', title: 'تعريف الـ release notes وأقسامه', blocks: [{ k: 'p', t: '17 عنوان. 18 التعريف. 19 الخاص والعام وعلاقته بالـ manual. 20 الفورمات والكاتب ونوع الإصدار. 21 الأقسام الأحد عشر. 22 التمبلت. 25 مثال.' }] },
            ],
            summary: 'الـ release notes مستند بيتوزع مع كل نسخة وبيوضح التغييرات والتحسينات وإصلاحات الأخطاء والمشاكل المعروفة، وليه نسخة داخلية ونسخة عامة، ومش بديل للـ user manual. وأقسامه: Header، Overview، Purpose، Issue Summary، Steps to Reproduce، Resolution، End-User Impact، Support Impacts، Notes، Disclaimers، Contact.',
            check: {
                q: 'إيه الفرق بين الـ release note الخاص والعام؟',
                a: 'الخاص (داخلي) للاستخدام جوه الشركة، والعام للعملاء والمستخدمين النهائيين.',
            },
        },
        {
            id: 'deployment',
            label: 'المحاضرة 7',
            title: 'دليل النشر (Deployment Guide)',
            blocks: [
                {
                    k: 'key',
                    t: 'نشر السوفتوير (software deployment) هو كل الأنشطة اللي بتخلي نظام سوفتوير متاح للاستخدام، وبيحصل عند المنتج (producer) أو المستهلك (consumer) أو الاتنين. ودليل النشر بيوفّر المعلومات المتعلقة بالنشر والإعداد (configuration) وإدارة النظام.',
                },
                {
                    k: 'ul',
                    items: [
                        'دليل النشر لازم يتجرّب عشان تتأكد إنه صحيح تقنياً وإنه ينفع تركّب وتنشر السوفتوير أو النظام في البيئة المستهدفة، والنتيجة نظام شغال وصالح للاستخدام.',
                        'غالباً بيتكتب من فريق التطوير أو الـ technical writer.',
                    ],
                },
                {
                    k: 'ol',
                    items: [
                        'Introduction',
                        'Hardware and Software Configuration',
                        'Installation/Deployment Software',
                        'Licensing',
                        'Performance Tuning Tips',
                        'Technical Support',
                        'Additional Resources',
                    ],
                },
                {
                    k: 'note',
                    title: 'الأمثلة',
                    t: 'السلايدات 29 و 30 فيهم مثالين لدليل النشر، والمحاضرة بتقول إن المستند الكامل موجود مع ملف المحاضرة نفسه.',
                },
            ],
            stops: [
                { slides: '26-30', title: 'تعريف النشر وعناصر الدليل', blocks: [{ k: 'p', t: '26 عنوان. 27 التعريف ومين بيكتبه. 28 العناصر السبعة. 29 و 30 أمثلة.' }] },
            ],
            summary: 'دليل النشر بيغطي التركيب والإعداد وإدارة النظام، ولازم يتجرّب قبل النشر. وعناصره: مقدمة، إعداد الهاردوير والسوفتوير، سوفتوير التركيب، الترخيص، نصائح تحسين الأداء، الدعم التقني، وموارد إضافية.',
            check: {
                q: 'إيه عناصر دليل النشر السبعة؟',
                a: 'Introduction، Hardware and Software Configuration، Installation/Deployment Software، Licensing، Performance Tuning Tips، Technical Support، Additional Resources.',
            },
        },
        {
            id: 'user-manual',
            label: 'المحاضرة 7',
            title: 'دليل المستخدم (User Manual)',
            blocks: [
                {
                    k: 'key',
                    t: 'دليل المستخدم مستند تواصل تقني (technical communication document) هدفه مساعدة الناس اللي بيستخدموا نظام معيّن، وبيشرح إزاي تستخدم تطبيق سوفتوير بلغة شخص غير تقني يقدر يفهمها.',
                },
                {
                    k: 'ul',
                    items: [
                        'بيحتوي على دليل مكتوب مع الصور المرتبطة بيه، وعادةً بيتضمن سكرين شوتس لواجهة الإنسان-الآلة، وأدلة الهاردوير فيها رسومات واضحة ومبسطة.',
                        'اللغة بتتظبط على حسب الجمهور المستهدف، والمصطلحات التقنية (jargon) بتقل لأقل حد أو تتشرح بالكامل.',
                        'غالباً بيتكتب من الـ technical writers بمساعدة فريق العمل (business team).',
                    ],
                },
                {
                    k: 'ul',
                    items: [
                        'مين مستخدمينك؟ وفيه مجموعات مختلفة منهم؟',
                        'هل المجموعات المختلفة هتعمل مهام مختلفة؟',
                        'إيه مستوى الخبرة التقنية عند المستخدمين؟',
                        'هيستثمروا قد إيه وقت في قراءة الدليل؟',
                        'إيه المهام اللي المستخدمين عادةً هيعملوها بالسوفتوير؟',
                    ],
                },
                {
                    k: 'ol',
                    items: [
                        'Preface: تستخدمه عشان تشير لمستندات تانية مرتبطة بالسوفتوير، ولو محتاج تضيف قسم «How to use this guide».',
                        'Table of contents.',
                        'Body/Procedures.',
                        'Reference Materials: رسايل الأخطاء اللي ممكن تظهر، ونصايح حل المشاكل (troubleshooting)، والأسئلة الشايعة (FAQ).',
                        'Glossary: كل الاختصارات والمصطلحات في المستند.',
                        'Index: تلاقي بند معين بسرعة من غير ما تدوّر في المستند كله.',
                    ],
                },
                {
                    k: 'p',
                    t: 'الإجراءات (Procedures) بتساعد المستخدم يعمل مهام معينة: إمتى وليه وإزاي تعمل المهمة، والشاشة هتعرض إيه بعد ما تعملها، وأمثلة على المهام وتشغيل البرنامج. والمهام بتشمل: تحديد المهام الرئيسية، وتقسيم كل مهمة لمهام فرعية، وكتابة خطوات بتمشي بالمستخدم في كل مهمة فرعية، واستخدام أسلوب «if-then» في شرح القرارات اللي المستخدم ممكن ياخدها.',
                },
                {
                    k: 'ul',
                    items: [
                        'اتأكد إن التعليمات مطابقة للمنتج في كل حاجة.',
                        'ضيف دليل بداية سريعة (quick start guide) في صفحة واحدة.',
                        'اعرض التعليمات في شكل خطوات (step-by-step).',
                        'قول للمستخدم إيه الوظايف الموجودة وإيه هدفها، مش بس إزاي يستخدمها.',
                        'ابعد عن الفقرات الطويلة.',
                        'استخدم كلمات ومصطلحات يومية.',
                        'اشرح الرموز والأيقونات والأكواد بدري.',
                        'متفترضش إن المستخدم عنده خبرة سابقة أو معرفة بالمنتج.',
                        'اكتب بصيغة المضارع (present tense) والمبني للمعلوم (active voice).',
                    ],
                },
                {
                    k: 'note',
                    title: 'الأمثلة',
                    t: 'السلايدات 38 و 39 فيهم أمثلة على دليل المستخدم، والمستند الكامل موجود مع ملف المحاضرة.',
                },
            ],
            stops: [
                {
                    slides: '31-39',
                    title: 'تعريف الدليل والجمهور والمحتوى والإرشادات',
                    blocks: [
                        { k: 'p', t: '31 عنوان. 32 التعريف والخصايص. 33 أسئلة تحديد الجمهور. 34 المحتوى الستة أجزاء. 35 الإجراءات. 36 و 37 الإرشادات. 38 و 39 أمثلة.' },
                    ],
                },
            ],
            summary: 'دليل المستخدم بيشرح السوفتوير بلغة غير تقنية، بمحتوى: preface وفهرس ومتن وإجراءات ومراجع (أخطاء وtroubleshooting وFAQ) وglossary وindex. والإرشادات: مطابقة للمنتج، خطوات، وضوح، لغة يومية، شرح الرموز بدري، مضارع ومبني للمعلوم، ومن غير افتراض خبرة سابقة.',
            check: {
                q: 'إيه الأجزاء الستة لمحتوى دليل المستخدم؟',
                a: 'Preface، Table of contents، Body/Procedures، Reference Materials، Glossary، Index.',
            },
        },
        {
            id: 'requests',
            label: 'المحاضرة 7',
            title: 'Service Request و Incident و Change Request ونظام التذاكر',
            blocks: [
                {
                    k: 'key',
                    t: 'طلب الخدمة (Service Request) طلب لخدمة معتمدة مقدماً المؤسسة بتقدمها لمستخدميها، وطلب رسمي من مستخدم لحاجة تتقدم له، زي استخدام جهاز أو تحديث ترخيص. مثال: مستخدم نسي الباسورد وطلب إعادة تعيينه.',
                },
                {
                    k: 'ul',
                    items: [
                        'الموافقة بتتمنح تلقائياً من السلطة المفوّضة (delegated authority).',
                        'المهام معروفة وموثّقة ومجرّبة.',
                        'السلطة معطاة فعلياً مقدماً للتغيير.',
                        'الطلب داخل ضمن عرض الخدمة (service offering).',
                        'المخاطرة عادةً منخفضة ومفهومة.',
                    ],
                },
                {
                    k: 'key',
                    t: 'الحادثة (Incident) انقطاع غير مخطط لخدمة IT أو نقص في جودتها، يعني مشكلة break/fix محتاجة حل: حاجة مش شغالة صح أو ممكن تكون بايظة. أمثلتها: طابعة بايظة، تطبيق مش بيفتح صح، أو شخص مصرّح له مش قادر يوصل لخدمات المفروض متاحة له (الإنترنت مش شغال في المكتب).',
                },
                {
                    k: 'key',
                    t: 'طلب التغيير (Change Request) اقتراح رسمي لتعديل أو إضافة في المنتج أو النظام، وبيظهر غالباً لما العميل عايز إضافة أو تعديل في المُسلّمات المتفق عليها، وده ممكن يكون ميزة إضافية أو تخصيص أو امتداد للخدمة. ولأنه خارج نطاق الاتفاق، العميل عادةً بيدفع موارد إضافية، وبيتعامل معاه فريق دعم المنتج اللي بيحلها أو يحوّلها للمطورين أو مسؤولي القواعد.',
                },
                {
                    k: 'p',
                    t: 'نظام التذاكر (IT Ticketing System): وظيفته الأساسية إدارة كل الطلبات الواردة من الأقسام التانية جوه الشركة والطلبات الخارجية من العملاء. ولأن أقسام IT عندها حجم طلبات كبير، محتاجة نظام يدير دورة حياة كل طلب من التقديم لحد الحل، وهدفه الأساسي تواصل أحسن وأسرع بين مرسل التذكرة ومحلّل المشكلة.',
                },
                {
                    k: 'key',
                    t: 'التذكرة (Ticket): لما أي حاجة تحصل، بتتقدم تذكرة، والـ service desk بيشتغل عليها حسب الـ workflows اللي المؤسسة عاملاها. وببساطة: الحادثة هي الحدث، والتذكرة هي توثيق الحدث، وهي الطريقة اللي الـ service desk بيتنبّه بيها للحادثة ويرد عليها.',
                },
                {
                    k: 'ul',
                    items: [
                        'Self Service Portal: مكان واحد (one-stop shop) العمال والعملاء يقدروا يقدموا تذاكرهم بسهولة.',
                        'Ticket Log: ترتيب التذاكر حسب نوع المشكلة، وتحويل الطلبات للفرد المناسب، وتتبع التذاكر.',
                        'Assigning Tickets: التذكرة بتتسند لمالك واحد (owner) بيشتغل عليها من الأول للآخر.',
                        'Live Support: مكتب دعم أو شات 24/7.',
                        'Multiple Channel Support: تليفون أو إيميل أو تطبيق موبايل.',
                        'File Attachments: المستخدمين يرفقوا سكرين شوتس للمشكلة أو مستندات مرتبطة.',
                        'Multi-lingual systems: أنظمة متعددة اللغات.',
                    ],
                },
            ],
            stops: [
                {
                    slides: '40-49',
                    title: 'طلب الخدمة والحادثة وطلب التغيير ونظام التذاكر',
                    blocks: [
                        { k: 'p', t: '40 عنوان. 41 و 42 طلب الخدمة وخصايصه. 43 الحادثة وأمثلتها. 44 طلب التغيير. 45 نظام التذاكر. 46 التذكرة. 47 الخصايص السبعة. 48 و 49 صور.' },
                    ],
                },
            ],
            summary: 'طلب الخدمة خدمة معتمدة مقدماً بمخاطرة منخفضة، والحادثة انقطاع غير مخطط لخدمة IT، وطلب التغيير تعديل خارج نطاق الاتفاق بيتكلف موارد إضافية. ونظام التذاكر بيدير دورة حياة كل طلب، والحادثة هي الحدث والتذكرة توثيقه.',
            check: {
                q: 'إيه الفرق بين الحادثة والتذكرة؟',
                a: 'الحادثة هي الحدث نفسه (انقطاع أو نقص في الخدمة)، والتذكرة هي توثيق الحدث والطريقة اللي الـ service desk بيتنبّه بيها ويرد عليها.',
            },
        },
        {
            id: 'exercises',
            label: 'المحاضرة 7',
            title: 'تمارين المحاضرة بإجاباتها',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايدات 50 و 51 تمرين «Complete» بنصوص ناقصة، والسلايد 52 و 53 تمرين «Replace With Key Term»، والسلايد 54 تمرين «Differentiate». الإجابات تحت كلها من تعريفات المحاضرة نفسها.',
                },
                {
                    k: 'table',
                    head: ['النص الناقص', 'الإجابة'],
                    rows: [
                        ['IT ticketing system manages ----- from other departments and ----- from customers.', 'requests / requests (الطلبات من الأقسام والطلبات الخارجية من العملاء)'],
                        ['Assessing the performance of your project team members and monitoring their workload is easier using -----.', 'Project Time Sheet'],
                        ['Incident is the event, and the ticket is ----- of the event.', 'the documentation'],
                        ['Hardware and software configuration, installation, licensing, performance tuning tips are parts of -----.', 'Deployment Guide'],
                        ['----- is issued for a pre-approved service that your organization can offer to its end users.', 'Service Request'],
                        ['----- explains how to use a software in language that a non-technical person can understand.', 'User Manual / User Guide'],
                        ['Self service portal, file attachments and multi-lingual are characteristics of -----.', 'IT Ticketing System'],
                        ['----- pinpoint the progress of the work done by individuals, teams, and resources, so you can bring in staff in a timely manner.', 'Weekly Status Reports'],
                        ['For -----, approval is automatically granted by authority and tasks are known and documented.', 'Service Requests'],
                        ['----- assumes the user has no prior experience or product knowledge and keeps jargon to minimum.', 'User Manual'],
                        ['Issues, steps to reproduce and resolutions are part of -----.', 'Release Notes'],
                        ['Because ----- are beyond the scope of agreement, they generally mean that client will have to pay for extra resources.', 'Change Requests'],
                        ['The ----- provides relevant information regarding the SW installation, configuration and administration.', 'Deployment Guide'],
                        ['----- is an unplanned interruption of an IT service or reduction in the quality of an IT service.', 'Incident'],
                        ['----- present instructions as step-by-step procedures and tell the user what functions there are, and what they are for.', 'User Manual guidelines'],
                    ],
                    caption: 'إجابات تمرين Complete (سلايدات 50 و 51).',
                },
                {
                    k: 'table',
                    head: ['الوصف', 'المصطلح'],
                    rows: [
                        ['System that manages the lifecycle of every individual IT request from submission to resolution.', 'IT Ticketing System'],
                        ['Technical communication document intended to give assistance to people using a particular system.', 'User Manual / User Guide'],
                        ['Include all of the activities that make a software system available for use.', 'Software Deployment'],
                        ['Documents that are distributed with every version of the product.', 'Release Notes'],
                        ['A one-stop shop where workers and customers can quickly and easily submit their problems with SW.', 'Self Service Portal'],
                        ['Provide the necessary information about recent changes, enhancements, bug fixes, new features and workarounds.', 'Release Notes'],
                        ['Used to update stakeholders on project progress, which includes the business-critical activities, developments and risks.', 'Weekly Status Report'],
                        ['Arise when client wants an addition/alteration to agreed-upon deliverables for a project.', 'Change Request'],
                    ],
                    caption: 'إجابات تمرين Replace With Key Term (سلايدات 52 و 53).',
                },
                {
                    k: 'ul',
                    items: [
                        'Service request و Change request: طلب الخدمة خدمة معتمدة مقدماً وموثّقة ومخاطرها منخفضة وداخل نطاق عرض الخدمة؛ وطلب التغيير تعديل أو إضافة خارج نطاق الاتفاق وبيتكلف موارد إضافية من العميل.',
                        'Incident و Ticket: الحادثة هي الحدث (انقطاع أو نقص جودة خدمة)؛ والتذكرة توثيق الحدث والوسيلة اللي الـ service desk بيتنبّه ويرد بيها.',
                        'Release notes و User manual و Deployment guide: الـ release notes مستند بيتوزع مع كل نسخة ويوضح التغييرات والميزات والمشاكل المعروفة؛ والـ user manual بيشرح إزاي تستخدم التطبيق بلغة غير تقنية؛ والـ deployment guide بيغطي التركيب والإعداد والإدارة والترخيص وتحسين الأداء.',
                    ],
                },
            ],
            stops: [
                { slides: '50-55', title: 'تمارين المحاضرة وإجاباتها', blocks: [{ k: 'p', t: '50 و 51 Complete. 52 و 53 Replace With Key Term. 54 Differentiate. 55 نهاية الملف.' }] },
            ],
            summary: 'المحاضرة بتقفل بتمارين على المصطلحات: التقرير الأسبوعي، شيت الوقت، الـ release notes، دليل النشر، دليل المستخدم، وطلبات الخدمة والحوادث والتغيير ونظام التذاكر.',
            check: {
                q: 'إيه المصطلح: «مستندات بتتوزع مع كل نسخة من المنتج»؟',
                a: 'Release Notes.',
            },
        },
    ],
    review: {
        summary: [
            'التقرير الأسبوعي (WSR) بيحدّث أصحاب المصلحة بتقدم المشروع وبيتابع الميزانية والمعالم والمخاطر، وبيتفصّل حسب الجمهور، ومزاياه: تحديد المخاطر، تتبع التقدم، منع المفاجآت، المسؤولية، وأثر ورقي.',
            'شيت وقت المشروع بيسجل الساعات يوم بيوم، ومزاياه: قاعدة بيانات تاريخية للتقدير، الفوترة للعملاء، وإدارة حجم الشغل.',
            'الـ Release Notes مستند بيتوزع مع كل نسخة، وليه نسخة داخلية ونسخة عامة، ومش بديل للـ user manual، وأقسامه 11 قسم من Header لـ Contact.',
            'دليل النشر (Deployment Guide) بيغطي النشر والإعداد والإدارة، ولازم يتجرّب، وعناصره سبعة: مقدمة، إعداد الهاردوير والسوفتوير، سوفتوير التركيب، الترخيص، تحسين الأداء، الدعم التقني، وموارد إضافية.',
            'دليل المستخدم بيشرح التطبيق بلغة غير تقنية، ومحتواه ستة أجزاء: preface، فهرس، متن/إجراءات، مراجع، glossary، index، وإرشاداته بتأكد على الخطوات والوضوح والمضارع والمبني للمعلوم.',
            'طلب الخدمة خدمة معتمدة مقدماً ومخاطرها منخفضة، والحادثة انقطاع غير مخطط لخدمة IT، وطلب التغيير تعديل خارج نطاق الاتفاق بيتكلف موارد إضافية.',
            'نظام التذاكر بيدير دورة حياة كل طلب من التقديم للحل، وخصايصه: self service portal، ticket log، assigning، live support، multiple channels، attachments، multi-lingual. والحادثة حدث والتذكرة توثيقه.',
        ],
        terms: [
            { en: 'Weekly Status Report (WSR)', ar: 'تقرير أسبوعي لتحديث أصحاب المصلحة بتقدم المشروع.' },
            { en: 'Stakeholders', ar: 'أصحاب المصلحة في المشروع.' },
            { en: 'Milestones', ar: 'المعالم المهمة في المشروع.' },
            { en: 'Paper trail', ar: 'أثر ورقي يوثّق الشغل.' },
            { en: 'Time tracking', ar: 'تسجيل ساعات الشغل.' },
            { en: 'Time sheet', ar: 'الأداة اللي بتتسجل فيها الساعات.' },
            { en: 'Billable hours', ar: 'ساعات قابلة للفوترة.' },
            { en: 'Release Notes', ar: 'مستند بيتوزع مع كل نسخة ويوضح التغييرات.' },
            { en: 'Workarounds', ar: 'حلول مؤقتة للمشاكل.' },
            { en: 'Known issues', ar: 'مشاكل معروفة في الإصدار.' },
            { en: 'Technical writer', ar: 'اللي بيكتب المستندات التقنية.' },
            { en: 'Deployment Guide', ar: 'دليل التركيب والإعداد والإدارة.' },
            { en: 'User Manual', ar: 'دليل المستخدم بلغة غير تقنية.' },
            { en: 'Glossary', ar: 'قائمة المصطلحات والاختصارات.' },
            { en: 'Troubleshooting', ar: 'حل المشاكل.' },
            { en: 'Service Request', ar: 'طلب خدمة معتمدة مقدماً.' },
            { en: 'Incident', ar: 'انقطاع غير مخطط لخدمة IT أو نقص جودتها.' },
            { en: 'Change Request', ar: 'طلب تعديل أو إضافة خارج نطاق الاتفاق.' },
            { en: 'IT Ticketing System', ar: 'نظام بيدير دورة حياة كل طلب.' },
            { en: 'Self Service Portal', ar: 'بوابة واحدة لتقديم التذاكر.' },
        ],
        equations: [],
        questions: [
            'إيه التقرير الأسبوعي وإيه اللي بيغطيه؟',
            'إيه مزايا التقرير الأسبوعي الخمسة؟',
            'إيه شيت وقت المشروع وليه بيتسجل يومي؟',
            'إيه مزايا شيت الوقت التلاتة؟',
            'إيه الـ release notes وإيه الفرق بين الخاص والعام؟',
            'إيه أقسام الـ release note الأحد عشر؟',
            'إيه دليل النشر وعناصره السبعة؟',
            'إيه دليل المستخدم وإيه أسئلة تحديد الجمهور؟',
            'إيه أجزاء محتوى دليل المستخدم الستة؟',
            'إيه إرشادات كتابة دليل المستخدم؟',
            'إيه طلب الخدمة وخصائصه؟',
            'إيه الحادثة وأمثلتها؟',
            'إيه طلب التغيير وليه بيتكلف فلوس زيادة؟',
            'إيه نظام التذاكر وخصائصه؟',
            'إيه الفرق بين الحادثة والتذكرة؟',
        ],
        quiz: [
            {
                q: 'إيه التقرير اللي بيحدّث أصحاب المصلحة بتقدم المشروع شهرياً/أسبوعياً؟',
                options: ['Release Notes', 'Weekly Status Report', 'Deployment Guide', 'Change Request'],
                correct: 1,
                why: 'سلايد 4: التقرير الأسبوعي بيحدّث أصحاب المصلحة بتقدم المشروع وبيتابع الميزانية والمعالم والمخاطر.',
            },
            {
                q: 'ليه شيت الوقت لازم يتسجل يوم بيوم؟',
                options: [
                    'لأن الإدارة بتحبه',
                    'لأنك لو أجلته مش هتفتكر المهام والاجتماعات بالظبط',
                    'لأنه أرخص',
                    'لأن العميل بيطلبه',
                ],
                correct: 1,
                why: 'سلايد 8: should be recorded daily، وإلا مش هتفتكر المهام والاجتماعات بالظبط.',
            },
            {
                q: 'الـ release notes ممكن تكون كام نسخة في حالات كتير؟',
                options: ['واحدة', 'اتنين: داخلية وعامة', 'تلاتة', 'خمسة'],
                correct: 1,
                why: 'سلايد 19: private (internal) للشركة، و public للعملاء والمستخدمين النهائيين.',
            },
            {
                q: 'أنهي قسم في الـ release note بيوصف الخطوات اللي اتبعتت لما ظهر الخطأ؟',
                options: ['Overview', 'Issue Summary', 'Steps to Reproduce', 'Resolution'],
                correct: 2,
                why: 'سلايد 21: Steps to Reproduce = the steps that were followed when bug was encountered.',
            },
            {
                q: 'الـ release notes بديل عن الـ user manual؟',
                options: ['أيوه', 'لأ، مش بديل عنه', 'أيوه في المنتجات الصغيرة', 'بيختلف'],
                correct: 1,
                why: 'سلايد 19: Release notes are not substitute for user manuals.',
            },
            {
                q: 'أنهي عنصر مش من عناصر دليل النشر؟',
                options: ['Licensing', 'Performance Tuning Tips', 'Glossary', 'Technical Support'],
                correct: 2,
                why: 'سلايد 28: العناصر السبعة مقدمة وإعداد وتركيب وترخيص وتحسين أداء ودعم تقني وموارد إضافية. والـ Glossary من محتوى دليل المستخدم.',
            },
            {
                q: 'دليل المستخدم بيتكتب بأي أسلوب؟',
                options: [
                    'مبني للمجهول وماضي',
                    'مضارع ومبني للمعلوم',
                    'بلغة تقنية متقدمة',
                    'بفقرات طويلة',
                ],
                correct: 1,
                why: 'سلايد 37: write in the present tense and the active voice، مع لغة يومية وشرح الرموز بدري.',
            },
            {
                q: 'طلب إعادة تعيين الباسورد ده مثال على إيه؟',
                options: ['Incident', 'Service Request', 'Change Request', 'Release Note'],
                correct: 1,
                why: 'سلايد 41: if a user forgets his password and calls for a password reset, that would be a Service Request.',
            },
            {
                q: 'طلب التغيير ليه بيتكلف موارد إضافية؟',
                options: [
                    'لأنه صعب',
                    'لأنه خارج نطاق الاتفاق (beyond the scope of the agreement)',
                    'لأنه بيحتاج ترخيص',
                    'لأنه حادثة',
                ],
                correct: 1,
                why: 'سلايد 44: لأنها خارج نطاق الاتفاق، فمعناها إن العميل يدفع الموارد الإضافية اللازمة.',
            },
            {
                q: 'إيه الفرق بين الحادثة والتذكرة؟',
                options: [
                    'مفيش فرق',
                    'الحادثة الحدث والتذكرة توثيقه',
                    'التذكرة الحدث والحادثة توثيقه',
                    'الحادثة للعملاء والتذكرة للأقسام',
                ],
                correct: 1,
                why: 'سلايد 46: the incident is the event, and the ticket is the documentation of the event.',
            },
        ],
    },
};
