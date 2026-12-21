import type { Lecture } from './types';

/**
 * Report Writing (HUM 113), Dr. Sally Saad. Built from the doctor's own deck
 * ([RW'26] Lec1_Soft Skills.pdf, 53 slides) and the full explanation of it.
 * Every slide of the deck is covered, including the admin slides, the matching
 * exercise and the numbers the doctor gives for sentence length.
 */
export const rwL01: Lecture = {
    slug: 'l01',
    num: '1',
    titleAr: 'المهارات الشخصية والكتابة التقنية',
    titleEn: 'Soft Skills & Technical Writing',
    source: "محاضرة 1 — [RW'26] Lec1_Soft Skills.pdf، د. سالي سعد، 53 سلايد. الملف 54 صفحة في الـ PDF، وأرقام السلايدات في الشرح هي الأرقام المطبوعة على الشريحة نفسها، فممكن تفرق عن رقم الصفحة اللي القارئ بيوريه.",
    slideCount: 53,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 53,
    minutes: 45,
    sections: [
        {
            id: 'course',
            label: 'المحاضرة 1',
            title: 'المحاضرة دي إيه، وبتقعد فين في الكورس',
            blocks: [
                {
                    k: 'p',
                    t: 'دي أول محاضرة في مادة Report Writing، د. سالي سعد، والملف 53 سلايد. المحاضرة نفسها بتقسم نصين واضحين: نص إداري عن الكورس والتقييم، ونص علمي عن الـ Soft Skills والـ Technical Writing وأسلوب الكتابة.',
                },
                {
                    k: 'p',
                    t: 'أهداف الكورس زي ما هي مكتوبة في السلايد 7: تجهيزك إنك تكتب واجباتك ومشاريعك في شكل تقرير، تعرف الأشكال المختلفة لتنظيم التقرير، تكتب كل جزء من أجزاء التقرير صح، تحسّن أسلوبك في الكتابة، وتتدرب على تجهيز التقرير وتحليل محتواه.',
                },
                {
                    k: 'ul',
                    items: [
                        'أهداف مرتبطة (سلايد 8): إن مفهوم تحسين مهارات الكتابة جزء من مهارات التواصل، وإنك تنفّذ التفكير المنطقي خلال عملية الكتابة، وإنك تعرف طرق متقدمة للبحث عن المصادر الرقمية على الإنترنت.',
                        'سلايد 3 و4 و5 و6 إداري: مواعيد المحاضرة (الثلاثاء 10-12 والخميس 2-4)، والساعات المكتبية (الثلاثاء 12-1)، وإيميل الدكتورة SallySaad@cis.asu.edu.eg، وقواعد السلوك المتوقع، والكتب المرجعية، ونتائج التعلّم (ILOs). دي مش محتوى للامتحان.',
                    ],
                },
                {
                    k: 'p',
                    t: 'سؤال «What does a Report mean?» في السلايد 9 إجابته إن التقرير مش لازم يكون بحث علمي طويل. التقرير ممكن يكون أي واحد من دول:',
                },
                {
                    k: 'table',
                    head: ['الشكل', 'المعنى'],
                    rows: [
                        ['Email', 'بريد إلكتروني'],
                        ['Business Letter', 'خطاب رسمي'],
                        ['Project Proposal', 'مقترح مشروع'],
                        ['Project Documentation', 'توثيق مشروع'],
                        ['Minutes of Meeting', 'محضر اجتماع'],
                        ['Technical Report', 'تقرير تقني'],
                    ],
                    caption: 'سلايد 9 — أشكال التقرير. السلايد بيقول «Others…» يعني القائمة مش حصرية.',
                },
                {
                    k: 'p',
                    t: 'السلايد 12 بيرسم خريطة الكورس كله في عشرة موضوعات، والمحاضرة اللي إحنا فيها هي أول موضوع فيهم. السلايد 13 بيحط التقييم.',
                },
                {
                    k: 'table',
                    head: ['التقييم', 'الدرجة'],
                    rows: [
                        ['Year work (أسايمنت + بريزنتيشن + كويز + حضور)', '25'],
                        ['Midterm', '15'],
                        ['Final', '60'],
                        ['الإجمالي', '100'],
                    ],
                    caption: 'سلايد 13 — توزيع الدرجات زي ما هو في السلايد.',
                },
                {
                    k: 'note',
                    title: 'آخر سلايد في المحاضرة',
                    t: 'السلايد 53 بيقول إن المحاضرة الجاية هي Email Etiquette، وبيطلب منك تفكر وتقرا عنها عشان فيه بونص. يعني المحاضرة دي أساس اللي بعدها.',
                },
            ],
            stops: [
                {
                    slides: '1-13',
                    title: 'العنوان، الإداري، الأهداف، أشكال التقرير، خريطة الكورس، التقييم',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات 1 و2 عنوان ومقدمة. 3 إدارة الكورس والمواعيد. 4 قواعد السلوك. 5 الكتب المرجعية. 6 نتائج التعلّم. 7 أهداف الكورس الخمسة. 8 الأهداف المرتبطة. 9 أشكال التقرير الستة. 10 و11 «Writing Skills Matter» ونقاش مفتوح. 12 موضوعات الكورس العشرة. 13 توزيع الدرجات.',
                        },
                        {
                            k: 'p',
                            t: 'موضوعات الكورس العشرة في السلايد 12 بالترتيب: (1) إزاي تبقى كاتب تقني كويس ومهارات الكتابة، (2) Email Etiquette، (3) Reports 1 و2 و3، (4) Presentation Skills، (5) كتابة CV زي المحترفين، (6) Minutes of Meeting، (7) Business Letters، (8) الكتابة في مجال علوم الحاسب، (9) Persuasive Writing، (10) الكتابة في شركات السوفتوير. والسلايد بيقول إن الترتيب ممكن يتغير.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'soft',
            label: 'الجزء 1',
            title: 'الـ Soft Skills: تعريفها، والـ EQ، والعناصر الثمانية',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 15 بيحط التعريف اللي بيتسأل عليه: «Soft skills are personal attributes that enhance an individual interactions, career prospects and job performance». يعني صفات شخصية بتزوّد تفاعلك مع الناس وفرصك المهنية وأداءك في الشغل.',
                },
                {
                    k: 'p',
                    t: 'ونفس السلايد بيربطها بمصطلح تاني: الـ Soft Skills هي مصطلح سوسيولوجي مرتبط بـ EQ، يعني Emotional Intelligence Quotient أو الذكاء العاطفي. والـ EQ ده تجميعة من: personality traits (الصفات الشخصية)، social graces (اللباقة الاجتماعية)، communication (التواصل)، language (اللغة)، personal habits (العادات الشخصية)، friendliness (الود)، و optimism (التفاؤل). الصفات دي هي اللي بتميّز علاقتك بالناس.',
                },
                {
                    k: 'key',
                    t: 'التعريف + كلمة EQ + السبع حاجات اللي جوه الـ EQ: دي أكثر حاجة في المحاضرة معرّضة لسؤال تعريف أو اختيار من متعدد.',
                },
                {
                    k: 'p',
                    t: 'السلايدات 17 و18 بيعرضوا نفس القايمة مرتين، وده معناه إن الدكتور بيعتبرها قايمة أساسية لازم تتحفظ بالترتيب. العناصر الثمانية هي:',
                },
                {
                    k: 'ol',
                    items: [
                        'Communication skills — مهارات التواصل.',
                        'Time management — إدارة الوقت.',
                        'Organizational skills — المهارات التنظيمية.',
                        'Analytical skills — المهارات التحليلية.',
                        'Problem solving / Critical Thinking — حل المشكلات والتفكير النقدي.',
                        'Creativity — الإبداع.',
                        'Motivating — التحفيز.',
                        'Writing Skills — مهارات الكتابة.',
                    ],
                },
                {
                    k: 'note',
                    title: 'توضيح مش من السلايد',
                    t: 'الفرق اللي بيتقال دايماً في الشرح بين Hard Skills (زي البرمجة واستخدام قواعد البيانات) والـ Soft Skills (زي التواصل وإدارة الوقت) مش مكتوب في السلايدات. خليه في دماغك كمثال بس، وما تنسبهوش للسلايد.',
                    tone: 'note',
                },
            ],
            stops: [
                {
                    slides: '14-18',
                    title: 'فاصل Soft skills، التعريف، والـ EQ، والقايمة الثمانية',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 14 فاصل بعنوان Soft skills. 15 التعريف والـ EQ. 16 صورة توضيحية للـ Soft Skills. 17 و18 قايمة العناصر الثمانية مكررة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'comm',
            label: 'الجزء 2',
            title: 'مهارات التواصل: سبع حاجات تحت الـ Communication',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 19 بيفكّ أول عنصر من العناصر الثمانية وهو Communication Skills، ويحط تحته سبع حاجات. دي كمان قايمة بتتسأل زي ما هي:',
                },
                {
                    k: 'table',
                    head: ['العنصر', 'المعنى'],
                    rows: [
                        ['Listening and speaking', 'الاستماع والتحدث: تسمع قبل ما ترد'],
                        ['Reading and Writing', 'القراءة والكتابة: فهم المكتوب وتوصيل الأفكار كتابة'],
                        ['Non verbal communication', 'التواصل من غير كلام: تعبيرات الوجه، لغة الجسد، الإشارات'],
                        ['Presentation skills', 'العرض: توصيل فكرة أو مشروع قدام مجموعة بشكل منظم'],
                        ['Teamwork', 'العمل الجماعي وتقسيم المسؤوليات'],
                        ['Customer service', 'خدمة العملاء وفهم احتياجاتهم'],
                        ['Professional behaviour', 'السلوك المهني: الالتزام والاحترام وقواعد الشغل'],
                    ],
                    caption: 'سلايد 19 — العناصر السبعة تحت Communication Skills. السلايد نفسه بيعرض الأسماء بس؛ الشرح تحت كل اسم هو توضيح.',
                },
                {
                    k: 'p',
                    t: 'بعد القايمة السلايد 20 بيسأل سؤال نقاش: «Soft Skills for technical writing — Why do we Care?» الإجابة اللي المحاضرة بتبنيها بعد كده إن الكتابة التقنية نفسها مهارة تواصل، فلو مش عارف توصل المعلومة للقارئ، الكتابة بتبقى مكتوبة ومش مفهومة.',
                },
            ],
            stops: [
                {
                    slides: '19-20',
                    title: 'العناصر السبعة، وسؤال النقاش',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 19 القايمة السبعة. السلايد 20 سؤال نقاش ليه بنهتم بالـ Soft Skills في الكتابة التقنية.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'tech',
            label: 'الجزء 3',
            title: 'الـ Technical Writing: تعريفها، وبتمسك إيه',
            blocks: [
                {
                    k: 'p',
                    t: 'التعريف في السلايد 21: «Technical writing involves communicating complex information to those who need it to accomplish some task or goal». يعني الكتابة التقنية هي توصيل معلومة معقّدة لشخص محتاجها عشان ينفّذ مهمة أو يوصل لهدف. مش المهم إنك تبان ذكي، المهم إن القارئ يقدر يعمل حاجة بعد ما يقرا.',
                },
                {
                    k: 'key',
                    t: 'الكتابة التقنية = معلومة معقّدة + قارئ محتاجها + هدف عملي. لو واحد من التلاتة مش موجود، مش كتابة تقنية.',
                },
                {
                    k: 'p',
                    t: 'السلايد 23 بيحط قايمة طويلة بالأشكال اللي بتدخل تحت Technical Writing. القايمة دي بيتسأل منها «إيه اللي يعتبر technical writing وإيه اللي لأ»:',
                },
                {
                    k: 'table',
                    head: ['الشكل', 'المعنى'],
                    rows: [
                        ['Contracts', 'العقود'],
                        ['Design documents', 'مستندات التصميم'],
                        ['FAQs', 'الأسئلة الشائعة'],
                        ['How-to videos', 'فيديوهات بتشرح إزاي تعمل حاجة'],
                        ['Instructions', 'التعليمات'],
                        ['Online help', 'المساعدة اللي جوه البرنامج'],
                        ['Websites', 'المواقع'],
                        ['Emails and Memos', 'الإيميلات والمذكرات الداخلية'],
                        ['Project documents', 'مستندات المشروع'],
                        ['Product catalogues', 'كتالوجات المنتجات'],
                        ['Requirements specifications', 'مواصفات المتطلبات'],
                        ['Training course materials', 'مواد كورسات التدريب'],
                        ['User manuals', 'أدلة المستخدم'],
                        ['Business Letters', 'الخطابات الرسمية'],
                    ],
                    caption: 'سلايد 23 — 14 شكل داخلين تحت الكتابة التقنية.',
                },
                {
                    k: 'note',
                    title: 'الفكرة اللي تحت القايمة',
                    t: 'القايمة فيها إيميل وخطاب وكتالوج، يعني الكتابة التقنية مش بس توثيق برامج. وأي حاجة بتوصل معلومة معقّدة لحد محتاجها بتدخل تحت المسمى ده.',
                },
            ],
            stops: [
                {
                    slides: '21-23',
                    title: 'التعريف، وصورة توضيحية، وقايمة الـ 14 شكل',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 21 التعريف. 22 صورة توضيحية. 23 القايمة الكاملة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'good',
            label: 'الجزء 4',
            title: 'إزاي تبقى كاتب تقني كويس',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 24 بيبدأ بالرسالة الأساسية: «Good writing can be learned» — الكتابة الجيدة بتتعلم، مش موهبة بس. والنصيحة اللي معاها: «Read, pay attention, and imitate» اقرا، وخد بالك، وقلّد النماذج الجيدة.',
                },
                {
                    k: 'p',
                    t: 'السلايد 25 بيحط أربع قواعد مرقّمة، وتحت كل واحدة تفاصيل:',
                },
                {
                    k: 'table',
                    head: ['القاعدة', 'تفصيلها في السلايد'],
                    rows: [
                        ['1. Clarity above all', 'الوضوح فوق كل حاجة: وضوح في الجملة، ووضوح في التنظيم، وقواعد لغوية سليمة'],
                        ['2. Waste no time', 'ما تضيعش وقت القارئ: الكاتب الجيد بيعمل مجهود زيادة عشان القراءة تبقى سريعة، ولو الإيميل وحش بيتجاهلوه'],
                        ['3. Craft your voice', 'كوّن صوتك: don\'t sound smart, be smart (طابق نبرتك مع جمهورك، التعقيد بيبعدك عن هدفك)، و be the Authority (اكتب بثقة، وابعد عن wishy-washy words زي should و maybe و could و might و think)'],
                        ['4. Everyone needs an editor', 'كل واحد محتاج محرر يراجع وراه'],
                    ],
                    caption: 'سلايد 25 — الأربع قواعد زي ما هي مرقّمة في السلايد.',
                },
                {
                    k: 'p',
                    t: 'السلايد 26 بيسأل «What makes a good writer?» ويجاوب بتلات حاجات: إن يكون عندك حاجة تقولها (Having something to say)، وتفكير منطقي (Logical thinking)، وشوية قواعد أسلوب بسيطة بتتعلم (A few simple, learnable rules of style). وبعدها بيحط قايمة حاجات تعملها عشان تبقى كاتب أحسن:',
                },
                {
                    k: 'ul',
                    items: [
                        'Read, pay attention, and imitate — اقرأ وخد بالك وقلّد.',
                        'Write in a Scientific journal — اكتب في مجلة علمية.',
                        'Let go of «academic» writing habits — سيب عادات الكتابة الأكاديمية (السلايد بيسميها deprogramming step).',
                        'Talk about your research before trying to write about it — اتكلم عن بحثك قبل ما تحاول تكتبه.',
                        'Write to engage your readers — اكتب عشان تشد القارئ، مش تزهّقه.',
                        'Stop waiting for «inspiration» — بطّل تستنى الإلهام.',
                        'Accept that writing is hard for everyone — اقتنع إن الكتابة صعبة على الكل.',
                        'Revise — راجع. محدش بيعملها صح من أول مرة.',
                        'Never become too attached to your words — ما تتمسكش بكلامك.',
                        'Find a good editor — لاقي محرر كويس.',
                        'Take risks — جرّب.',
                    ],
                },
            ],
            stops: [
                {
                    slides: '24-26',
                    title: 'الرسالة الأساسية، الأربع قواعد، وصفات الكاتب الجيد',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 24 «Good writing can be learned». 25 الأربع قواعد بتفاصيلها. 26 صفات الكاتب الجيد والقايمة اللي بعدها.',
                        },
                        {
                            k: 'note',
                            title: 'أكثر جملة بتتسأل من الجزء ده',
                            t: '«Don\'t sound smart, be smart» و«Be the Authority» — الاتنين تحت القاعدة التالتة Craft your voice، مش قواعد لوحدهم. لو السؤال بيسأل «إيه اللي يدخل تحت Craft your voice» الإجابة هي الاتنين دول.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'process',
            label: 'الجزء 5',
            title: 'الـ Writing Process: التخطيط، الكتابة، المراجعة، التحرير',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايدات 27 و29 و42 بيعرضوا نفس الرسمة: دايرة فيها Planning / Rethinking، و Writing، و Revising. الفكرة إن الكتابة عملية بترجع لورا، مش خط مستقيم. السلايد 43 بيوسّع الفكرة: First Draft، بعده Revised Draft، بعده Final Draft، ومكتوب تحتها إن الكتابة الجيدة مش بتحصل بين يوم وليلة، ومحتاجة planning و drafting و rereading و revising و editing، ومحتاجة كمان مراجعة من نفسك ومن زميل ومن خبير في الموضوع، وتدريب.',
                },
                {
                    k: 'p',
                    t: 'السلايد 28 بيسمّي مرحلة التخطيط «Plan, Plan, Plan» ويحط تحتها خمس نقط:',
                },
                {
                    k: 'ol',
                    items: [
                        'Identify your audience and their expectations — حدد جمهورك وإيه اللي بيتوقعوه.',
                        'Know your purpose — اعرف هدفك من الكتابة.',
                        'Know your material — اعرف مادتك ومعلوماتك.',
                        'Organize your thoughts and materials — رتّب أفكارك وموادك.',
                        'Allocate adequate time to write, review, revise and edit — خصص وقت كافي للكتابة والمراجعة والتعديل والتحرير.',
                    ],
                },
                {
                    k: 'note',
                    title: 'الفرق اللي بيتسأل',
                    t: 'Revising بتبص على المحتوى والتنظيم والأفكار (هل المعلومات صح؟ ناقصة؟ فيها زيادة؟). Editing بتبص على اللغة والتفاصيل (قواعد، إملاء، ترقيم، تركيب الجملة). المحاضرة بتذكر الاتنين جوه العملية في السلايد 43، لكن ما بتفصّلهمش؛ التفصيل ده توضيح.',
                    tone: 'note',
                },
            ],
            stops: [
                {
                    slides: '27-29',
                    title: 'الرسمة، وخمس نقط التخطيط',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 27 الرسمة. 28 Plan, Plan, Plan والخمس نقط. 29 الرسمة تاني.',
                        },
                    ],
                },
                {
                    slides: '42-43',
                    title: 'الرسمة تالت مرة، والمسودات التلاتة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 42 الرسمة تاني (الدكتور بيعيدها قبل كل جزء عملي). السلايد 43 First Draft ← Revised Draft ← Final Draft، والجملة المهمة إن الكتابة الجيدة مش بتحصل بين يوم وليلة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'tips',
            label: 'الجزء 6',
            title: 'تسع نصائح للكتابة التقنية، واحدة في كل سلايد',
            blocks: [
                {
                    k: 'p',
                    t: 'من السلايد 31 لـ 40 الدكتور بتحط كل نصيحة في سلايد لوحدها، وده معناه إنها عايزة كل واحدة تتقرا لوحدها. النصايح بالترتيب:',
                },
                {
                    k: 'ol',
                    items: [
                        'Having a unique personal writing style guarantees poor technical writing — الأسلوب الشخصي المتفرد بيضمن كتابة تقنية وحشة. الهدف توصيل المعلومة، مش استعراض شخصية الكاتب.',
                        'Avoid writing as you might speak — ما تكتبش زي ما بتتكلم. الكلام العادي فيه اختصارات ومجاز، والكتابة التقنية محتاجة دقة.',
                        'Use simple direct sentences — جمل بسيطة ومباشرة.',
                        'Find the perfect balance between brevity and completeness — وازن بين الاختصار والاكتمال: ما تطوّلش بلا داعي، وما تحذفش حاجة القارئ محتاجها.',
                        'Do not underestimate layout and design — ما تستصغرش الشكل والتنسيق: عناوين، مسافات، قوايم، حجم خط، ترتيب.',
                        'Choose sentence length carefully — اختار طول الجملة بعناية (التفاصيل تحت).',
                        'Never, ever, use the word «I» in technical writing — ما تستخدمش كلمة I في الكتابة التقنية. السلايد حاططها بأقوى صيغة في المحاضرة كلها.',
                        'Avoid strong words — ابعد عن الكلمات القوية/الحادة اللي مش مدعومة بدليل.',
                        'Avoid big words — ابعد عن الكلمات الكبيرة لما فيه كلمة أبسط بتوصل نفس المعنى.',
                    ],
                },
                {
                    k: 'p',
                    t: 'النصيحة السادسة هي الوحيدة اللي السلايد فصّلها بأرقام. السلايد 37 بيقول إن القاعدة الاسترشادية إن الجملة ما تعديش 10 لـ 15 كلمة، وما تنزلش تحت 7 كلمات، وما تتجاوزش الحد الأقصى المقبول وهو 20 كلمة. وبعدين بيديك مثال جملة طويلة اوي عشان تشوف الفرق، وبعدها جمل قصيرة اوي ويقول إنها سهلة بس شكلها رخيص ومقطوعة النفس ومخليّة القارئ مش مرتاح.',
                },
                {
                    k: 'table',
                    head: ['طول الجملة', 'الحكم في السلايد 37'],
                    rows: [
                        ['10 – 15 كلمة', 'الطول المفضل'],
                        ['أقل من 7 كلمات', 'ما ينفعش تنزل تحت كده'],
                        ['أكثر من 20 كلمة', 'الحد الأقصى المقبول، وأي زيادة بتبقى صعبة'],
                    ],
                    caption: 'سلايد 37 — الأرقام دي بتتسأل زي ما هي، والشرح بيقول 10-15 بس ويسيب 7 و20.',
                },
                {
                    k: 'p',
                    t: 'النصيحة السابعة في السلايد 38 مكتوبة بأقوى صيغة: «Never, ever, use the word I in technical writing». السبب إن التركيز لازم يبقى على العمل والنتيجة مش على الشخص اللي بيكتب.',
                },
            ],
            stops: [
                {
                    slides: '30-40',
                    title: 'النصايح التسعة، وأرقام طول الجملة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 30 فاضي (فاصل). 31 النصيحة 1. 32 النصيحة 2. 33 النصيحة 3. 34 النصيحة 4. 35 النصيحة 5. 36 و37 النصيحة 6 بأرقامها ومثالها. 38 النصيحة 7. 39 النصيحة 8. 40 النصيحة 9.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'zinsser',
            label: 'الجزء 7',
            title: 'قاعدة زينسر: اشيل كل كلمة مش شايلة شغل',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 41 بيستشهد بجملة William Zinsser من كتاب On Writing Well سنة 1976، وهي أهم جملة في المحاضرة عن الأسلوب: سر الكتابة الجيدة إنك تجرّد كل جملة لأبسط مكوناتها. كل كلمة مش شايلة وظيفة، وكل كلمة طويلة كان ممكن تبقى قصيرة، وكل ظرف (adverb) بيقول نفس المعنى الموجود أصلاً في الفعل، وكل مبنى للمجهول بيسيب القارئ مش عارف مين بيعمل إيه — دي كلها مكونات بتضعّف الجملة، وبتزيد بنسبة طردية مع التعليم والرتبة.',
                },
                {
                    k: 'key',
                    t: 'الفكرة العملية: قبل ما تسلّم أي كتابة، عدّي على كل كلمة واسأل «الكلمة دي شايلة إيه؟». اللي مش شايلة حاجة، تشيلها.',
                },
            ],
            stops: [
                {
                    slides: '41',
                    title: 'اقتباس زينسر',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد فيه الاقتباس كامل بالإنجليزي، وتحته اسم الكتاب والسنة. الاقتباس نفسه هو اللي بيتسأل عنه، مش تعليق عليه.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'clutter',
            label: 'الجزء 8',
            title: 'الـ Common Clutter: ست أنواع حشو، وتمرين مطابقة، وجدول الطويل والقصير',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 44 بيقسم الحشو (clutter) لست أنواع، وكل نوع بمثال:',
                },
                {
                    k: 'table',
                    head: ['النوع', 'أمثلة من السلايد'],
                    rows: [
                        ['1. Dead weight words and phrases', 'As it is well known, As it has been shown, It can be regarded that, It should be emphasized that'],
                        ['2. Empty words and phrases', 'basic principles of, methodologic, important'],
                        ['3. Long words or phrases that could be short', 'muscular and cardiorespiratory performance'],
                        ['4. Unnecessary jargon and acronyms', 'muscular and cardiorespiratory performance, Gliomagenesis, miR'],
                        ['5. Repetitive words or phrases', 'studies/examples, illustrate/demonstrate, challenges/difficulties, successful solutions'],
                        ['6. Adverbs', 'very, really, quite, basically, generally'],
                    ],
                    caption: 'سلايد 44 — الأنواع الستة بأمثلتها زي ما هي.',
                },
                {
                    k: 'p',
                    t: 'السلايدات 45 و46 فيهم تمرين مطابقة: النوع على الشمال، والمثال على اليمين، ومطلوب توصل. التمرين نفسه بيتكرر مرتين في المحاضرة، وده بيخليه من أكثر الحاجات المرشحة لسؤال في الامتحان. الإجابات:',
                },
                {
                    k: 'table',
                    head: ['النوع', 'المثال'],
                    rows: [
                        ['1. Dead weight words and phrases', 'E — As it is well known, As it has been shown, It can be regarded that, It should be emphasized that'],
                        ['2. Empty words and phrases', 'C — basic principles of, methodologic, important'],
                        ['3. Unnecessary jargon and acronyms', 'A — muscular and cardiorespiratory performance, Gliomagenesis, miR'],
                        ['4. Repetitive words or phrases', 'D — illustrate/demonstrate, challenges/difficulties, successful solutions'],
                        ['5. Adverbs', 'B — very, really, quite, basically, generally'],
                    ],
                    caption: 'سلايد 45-46 — حل المطابقة. لاحظ إن النوع 3 (long words) في السلايد 44 مالوش مثال في التمرين، والمثال A راح للنوع 3 في نسخة التمرين (jargon).',
                },
                {
                    k: 'p',
                    t: 'السلايد 47 جدول العبارات الطويلة والبديل القصير. الجدول ده بيتسأل منه Rewrite أو Choose the shorter expression، فحفظه مكسب مباشر:',
                },
                {
                    k: 'table',
                    head: ['Long', 'Short'],
                    rows: [
                        ['A majority of', 'most'],
                        ['A number of', 'many'],
                        ['Are of the same opinion', 'agree'],
                        ['Less frequently occurring', 'rare'],
                        ['All three of the', 'The three'],
                        ['Give rise to', 'cause'],
                        ['Due to the fact that', 'because'],
                        ['Have an effect on', 'affect'],
                    ],
                    caption: 'سلايد 47 — ثمانية أزواج، بالحرف زي السلايد.',
                    ltr: true,
                },
            ],
            stops: [
                {
                    slides: '44-47',
                    title: 'الأنواع الستة، المطابقة، وجدول الطويل/القصير',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 44 الأنواع الستة. 45 و46 تمرين المطابقة. 47 جدول الثمانية أزواج.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'negatives',
            label: 'الجزء 9',
            title: 'النفي: اكتب بالإثبات، ومثال التمرين',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 48 نصيحة عملية: بدل ما تكتب جملة منفية، استخدم الكلمة اللي بتقول المعنى مرة واحدة. الجدول ده كمان بيتسأل منه مطابقة أو Rewrite:',
                },
                {
                    k: 'table',
                    head: ['Negative', 'Better'],
                    rows: [
                        ['Not honest', 'dishonest'],
                        ['Not harmful', 'safe'],
                        ['Not important', 'unimportant'],
                        ['Does not have', 'lacks'],
                        ['Did not remember', 'forgot'],
                        ['Did not pay attention to', 'ignored'],
                        ['Did not succeed', 'failed'],
                    ],
                    caption: 'سلايد 48 — سبعة أزواج.',
                    ltr: true,
                },
                {
                    k: 'p',
                    t: 'السلايد 49 تمرين «Re-write in brief». الجملة الأصلية: «An IQ test measures an individual abilities to perform functions that usually fall in the domains of verbal communication, reasoning, and performance on tasks that represent motor and spatial capabilities». وإعادة الكتابة في السلايد: «An IQ test measures an individual\'s verbal, reasoning, or motor and spatial abilities».',
                },
                {
                    k: 'note',
                    title: 'إيه اللي اتعمل في التمرين',
                    t: 'اتشال «to perform functions that usually fall in the domains of» و«performance on tasks that represent»، واتحولت القايمة لصفات جنب بعض. المعنى ما اتغيرش، والطول نزل للنص تقريباً. ده نفس اللي بتقوله قاعدة زينسر في السلايد 41.',
                },
            ],
            stops: [
                {
                    slides: '48-49',
                    title: 'جدول النفي، وتمرين الـ IQ',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 48 الجدول. 49 الجملة الأصلية وإعادة الكتابة. 50 فاضي (فاصل).',
                        },
                    ],
                },
            ],
        },
        {
            id: 'end',
            label: 'الجزء 10',
            title: 'آخر حاجتين في المحاضرة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 51: «Writing is learned by writing» — الكتابة بتتعلم بالكتابة. والسلايد 52: «Writing well is difficult and time-consuming» — الكتابة الكويسة صعبة وبتاخد وقت. الاتنين مش تفاصيل، دول الخلاصة اللي الدكتور عايزة توصّلها بعد كل النصايح.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 53 بيقفل المحاضرة بسؤال للجاية: Email Etiquette، مع طلب إنك تفكر وتقرا عنها قبل المحاضرة الجاية عشان فيه بونص.',
                },
            ],
            stops: [
                {
                    slides: '51-53',
                    title: 'الخلاصة، والمحاضرة الجاية',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 51 الكتابة بتتعلم بالكتابة. 52 الكتابة الكويسة صعبة وبتاخد وقت. 53 المحاضرة الجاية Email Etiquette وفيه بونص.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'المحاضرة دي بتأسس فكرتين قبل أي تفاصيل: إن التقرير مش لازم يكون بحث علمي، وإن الكتابة التقنية مهارة بتتعلم. الباقي كله تفريعات على الفكرتين دول.',
            'الـ Soft Skills هي صفات شخصية بتحسّن تعاملك وفرصك وأداءك، والمحاضرة بتربطها بالـ EQ، وبتحط تحتها ثمانية عناصر: التواصل، إدارة الوقت، التنظيم، التحليل، حل المشكلات والتفكير النقدي، الإبداع، التحفيز، والكتابة. والـ Communication لوحدها بتتفك لسبعة: استماع وتحدث، قراءة وكتابة، تواصل غير لفظي، عرض، عمل جماعي، خدمة عملاء، وسلوك مهني.',
            'الـ Technical Writing هي توصيل معلومة معقّدة لحد محتاجها عشان يعمل حاجة، وبتمسك 14 شكل من العقود لحد أدلة المستخدم والخطابات. والكاتب الكويس بيتعلم: وضوح فوق كل حاجة، ما يضيّعش وقت القارئ، يكون له صوت واثق مش متعالم، ويعرف إن كل واحد محتاج محرر.',
            'العملية أربع مراحل بترجع لورا: تخطيط وكتابة ومراجعة وتحرير، والمسودة بتمر من First لـ Revised لـ Final. وفيه تسع نصايح، أهمها أرقام طول الجملة (10-15 كلمة، ما تقلش عن 7، ما تعديش 20)، ومنع كلمة I، وقاعدة زينسر في تقشير الجملة، وست أنواع حشو، وجداول الطويل/القصير والنفي اللي بتتسأل زي ما هي.',
        ],
        terms: [
            { en: 'Report', ar: 'التقرير: أي شكل بيتوصل بيه معلومة منظمة، من إيميل لتقرير تقني.' },
            { en: 'Soft Skills', ar: 'صفات شخصية بتحسّن التفاعل والفرص المهنية والأداء.' },
            { en: 'EQ (Emotional Intelligence Quotient)', ar: 'الذكاء العاطفي: الصفات الشخصية واللباقة والتواصل والعادات والود والتفاؤل.' },
            { en: 'Hard Skills', ar: 'المهارات التقنية زي البرمجة (مصطلح مش من السلايد، بيتستخدم للمقارنة).' },
            { en: 'Communication Skills', ar: 'مهارات التواصل: استماع وتحدث، قراءة وكتابة، غير لفظي، عرض، عمل جماعي، خدمة عملاء، سلوك مهني.' },
            { en: 'Non-verbal communication', ar: 'التواصل من غير كلام: تعبيرات الوجه ولغة الجسد والإشارات.' },
            { en: 'Technical Writing', ar: 'توصيل معلومة معقّدة لشخص محتاجها عشان ينفّذ مهمة أو يوصل لهدف.' },
            { en: 'Minutes of Meeting', ar: 'محضر اجتماع.' },
            { en: 'Requirements specifications', ar: 'مواصفات المتطلبات.' },
            { en: 'Clarity', ar: 'الوضوح: في الجملة والتنظيم والقواعد.' },
            { en: 'Be the Authority', ar: 'اكتب بثقة وابعد عن should / maybe / could / might / think.' },
            { en: 'Wishy-washy words', ar: 'كلمات مترددة بتضعّف الجملة.' },
            { en: 'Writing Process', ar: 'العملية: Planning / Rethinking، Writing، Revising، وبعدها Editing.' },
            { en: 'Draft', ar: 'مسودة: First ← Revised ← Final.' },
            { en: 'Revising', ar: 'المراجعة: المحتوى والتنظيم والأفكار.' },
            { en: 'Editing', ar: 'التحرير: اللغة والقواعد والإملاء والترقيم.' },
            { en: 'Brevity vs Completeness', ar: 'التوازن بين الاختصار والاكتمال.' },
            { en: 'Layout and design', ar: 'الشكل والتنسيق: عناوين ومسافات وقوايم وحجم خط.' },
            { en: 'Clutter', ar: 'الحشو: كلمات وعبارات مش شايلة معنى.' },
            { en: 'Dead weight words', ar: 'عبارات ميتة زي As it is well known.' },
            { en: 'Jargon', ar: 'مصطلحات تقنية غير ضرورية.' },
            { en: 'Adverbs', ar: 'ظروف زي very و really و quite.' },
        ],
        equations: [],
        questions: [
            'إيه تعريف Soft Skills بالحرف، وإيه علاقتها بالـ EQ؟',
            'عدّد العناصر الثمانية للـ Soft Skills بالترتيب اللي في السلايد.',
            'إيه العناصر السبعة اللي تحت Communication Skills؟',
            'إيه تعريف Technical Writing، وإيه اللي بيدخل تحتها؟',
            'إيه الفرق بين Clarity و Brevity، وإزاي الاتنين بيتصادموا؟',
            'إيه أرقام طول الجملة اللي السلايد بيحددها؟',
            'إيه الفرق بين Revising و Editing؟',
            'إيه أنواع الحشو الستة، وادّي مثال على كل نوع؟',
            'ليه السلايد بيقول ما تستخدمش كلمة I في الكتابة التقنية؟',
            'إيه اللي بيقوله زينسر عن تقشير الجملة؟',
        ],
        quiz: [
            {
                q: 'إيه تعريف Soft Skills اللي في المحاضرة؟',
                options: [
                    'مهارات تقنية بتتعلم من الكتب',
                    'صفات شخصية بتحسّن التفاعل والفرص المهنية والأداء',
                    'قواعد الكتابة الرسمية',
                    'المهارات اللي بتتقاس بالامتحانات',
                ],
                correct: 1,
                why: 'السلايد 15: personal attributes that enhance an individual interactions, career prospects and job performance.',
            },
            {
                q: 'الـ EQ بيرتبط بأنهي مفهوم في المحاضرة؟',
                options: ['Hard skills', 'Emotional Intelligence Quotient', 'Technical writing', 'Course ILOs'],
                correct: 1,
                why: 'السلايد 15 بيربط الـ Soft Skills بالـ EQ، والـ EQ تجميعة من صفات شخصية ولاقة وعادات وود وتفاؤل.',
            },
            {
                q: 'كام عنصر تحت Communication Skills في السلايد 19؟',
                options: ['5', '6', '7', '8'],
                correct: 2,
                why: 'سبعة: listening and speaking، reading and writing، non-verbal، presentation، teamwork، customer service، professional behaviour.',
            },
            {
                q: 'أنهي واحد مش من العناصر الثمانية للـ Soft Skills؟',
                options: ['Time management', 'Creativity', 'Programming skills', 'Motivating'],
                correct: 2,
                why: 'البرمجة مهارة تقنية (hard skill)، مش من القايمة الثمانية اللي في السلايد 17 و18.',
            },
            {
                q: 'طول الجملة المفضل في السلايد 37 كام كلمة؟',
                options: ['5-10', '10-15', '15-20', '20-25'],
                correct: 1,
                why: 'السلايد بيقول 10 لـ 15 كلمة، وما تنزلش تحت 7، وما تتجاوزش 20.',
            },
            {
                q: '«Don\'t sound smart, be smart» داخلة تحت أنهي قاعدة؟',
                options: ['Clarity above all', 'Waste no time', 'Craft your voice', 'Everyone needs an editor'],
                correct: 2,
                why: 'السلايد 25 بيحطها مع Be the Authority تحت القاعدة التالتة Craft your voice.',
            },
            {
                q: 'البديل القصير لـ «Due to the fact that» إيه؟',
                options: ['because', 'cause', 'most', 'rare'],
                correct: 0,
                why: 'جدول السلايد 47: Due to the fact that = because. و«Give rise to» = cause.',
            },
            {
                q: '«It should be emphasized that» بتدخل تحت أنهي نوع حشو؟',
                options: ['Adverbs', 'Dead weight words and phrases', 'Repetitive words', 'Jargon'],
                correct: 1,
                why: 'السلايد 44 و45: العبارة دي من dead weight words and phrases.',
            },
        ],
    },
};

/**
 * Report Writing lecture 2: Email Etiquette. Deck: [RW'26] Lec2_Email Etiquette.pdf,
 * 76 slides. The two tables (salutation for one recipient, salutation for many) and the
 * closing table are the deck's own; the five criticise exercises and the model email are
 * slides 32-37.
 */
export const rwL02: Lecture = {
    slug: 'l02',
    num: '2',
    titleAr: 'الإتيكيت بتاع الإيميل',
    titleEn: 'Email Etiquette',
    source: "محاضرة 2 — [RW'26] Lec2_Email Etiquette.pdf، د. سالي سعد، 76 سلايد. الملف 75 صفحة في الـ PDF، وأرقام السلايدات في الشرح هي الأرقام المطبوعة على الشريحة نفسها.",
    slideCount: 76,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 76,
    minutes: 50,
    sections: [
        {
            id: 'why',
            label: 'المحاضرة 2',
            title: 'ليه الإيميل مهم، وإيه اللي بيميّز الإيميل الكويس',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 3 بيحط تلات أسباب ليه الإيميل مهم: إنه بقى منتشر جداً في حياة الناس، وإن الناس بتستخدمه لأنه رخيص وسريع، وإن أغلب الناس بتستخدمه من غير ما تفهم إزاي بيشتغل. السبب التالت هو سبب المحاضرة كلها: الاستخدام مش معناه إنك عارف القواعد.',
                },
                {
                    k: 'p',
                    t: 'السلايد 4 بيحط الرقم اللي بيتسأل: في بيئة العمل الشخص بيستقبل حوالي 100 إيميل في اليوم، وعشان كده لازم الإيميل يبقى واضح ومحدد. لو المدير عنده 100 رسالة، الرسالة الطويلة اللي فيها كلام مش مهم بتتقفل.',
                },
                {
                    k: 'key',
                    t: '100 إيميل في اليوم + clear and precise = أي كلمة زيادة في إيميلك بتقلل فرصة إنه يتقرا.',
                },
            ],
            stops: [
                {
                    slides: '1-4',
                    title: 'العنوان، وليه الإيميل مهم، والـ 100 إيميل',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 1 عنوان المحاضرة وإيميل الدكتورة. 2 فاصل Lecture 2. 3 التلات أسباب. 4 الـ 100 إيميل والوضوح والدقة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'purpose',
            label: 'الجزء 1',
            title: 'اعرف هدفك، وقاعدة الحاجة الواحدة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6 بيقول إن الإيميل الواضح دايماً ليه هدف واضح. قبل ما تكتب اسأل نفسك سؤالين: «Why am I sending this?» و«What do I need from the recipient?». ولو مش قادر تجاوب على الاتنين، يبقى ما تبعتش. وفيه سؤال تالت: «Is this email really necessary?» هل الإيميل ده لازم أصلاً؟',
                },
                {
                    k: 'p',
                    t: 'السلايد 7 بيحط قاعدة الـ One Thing: الإيميل مش اجتماع شغل، يعني ما ينفعش يكون عندك أكتر من بند في الأجندة. كل إيميل يبقى عن حاجة واحدة، أو ابعت كذا إيميل. والجملة اللي في السلايد: «The less you include in your emails, the better».',
                },
                {
                    k: 'note',
                    title: 'مثال يوضح القاعدة',
                    t: 'لو عندك سؤال عن درجة الهومورك، وطلب تغيير سكشن، وسؤال عن موعد المحاضرة، ما تحطهمش في إيميل واحد. كل واحد فيهم محتاج إجراء مختلف، وممكن يتوه في وسط التاني.',
                },
            ],
            stops: [
                {
                    slides: '6-7',
                    title: 'الهدف، وقاعدة الحاجة الواحدة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 6 Know Your Purpose بالسؤالين والتالت. 7 Use the One Thing Rule. السلايد 5 فاضي (فاصل).',
                        },
                    ],
                },
            ],
        },
        {
            id: 'empathy',
            label: 'الجزء 2',
            title: 'حط نفسك مكان اللي بيقرا',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 8 بيديك أربع حاجات تفتكرها عن القارئ: إنه مشغول (busy)، وبيقدّر الكلمة الطيبة (appreciate a compliment)، وبيحب الشكر (like to be thanked)، ولازم تراعي فرق التوقيت لو بتبعت لدولة تانية. والقاعدة اللي في آخر السلايد: «Type to others how you like them to type to you» اكتب للناس زي ما تحب يكتبوا لك.',
                },
                {
                    k: 'p',
                    t: 'يعني قبل ما تدوس Send، اقرا رسالتك كأنك الشخص اللي هيستقبلها، وهو مشغول ومش عارفك.',
                },
            ],
            stops: [
                {
                    slides: '8-9',
                    title: 'Practice Empathy',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 8 الأربع نقط والقاعدة. 9 صورة توضيحية.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'structure',
            label: 'الجزء 3',
            title: 'شكل الإيميل: To و From، وعنوانك انت',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 11 بيحط هيكل الإيميل كله في ستة أجزاء، وده الترتيب اللي بيتسأل عنه: To/From، ثم Subject، ثم Salutation، ثم Body، ثم Closing، ثم Signature.',
                },
                {
                    k: 'ol',
                    items: [
                        'To / From — مين المرسل ومين المستقبل.',
                        'Subject — عنوان الرسالة.',
                        'Salutation — التحية.',
                        'Body (Content) — المحتوى.',
                        'Closing — الخاتمة.',
                        'Signature — التوقيع.',
                    ],
                },
                {
                    k: 'p',
                    t: 'السلايد 12 بيفصل To و From: الـ From هو اللي بيبعت، والـ To هو اللي بيستقبل. والسلايد 13 بينتقل لعنوانك انت، ويحط مثالين: عنوان زي FlyingEagle@yahoo.com، وعنوان جامعي زي sallysaad@cis.asu.edu.eg. الفكرة إن العنوان نفسه جزء من صورتك، والجامعي هو اللي بيتكتب بيه للدكاترة.',
                },
                {
                    k: 'key',
                    t: 'الترتيب الستة: To/From ← Subject ← Salutation ← Body ← Closing ← Signature. ده سؤال ترتيب جاهز.',
                },
            ],
            stops: [
                {
                    slides: '11-13',
                    title: 'هيكل الإيميل، و To/From، وعنوانك',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 11 الهيكل. 12 To و From. 13 مثالين لعنوان إيميل. السلايد 10 فاضي (فاصل).',
                        },
                    ],
                },
            ],
        },
        {
            id: 'subject',
            label: 'الجزء 4',
            title: 'الـ Subject: عنوان قصير بيقول كل حاجة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 14 بيقول: لازم يكون فيه Subject دايماً، والرسالة من غير عنوان ممكن تتحسب Spam. وفيه طريقتين لكتابة الحروف الكبيرة: إنك تكبّر أول حرف من كل كلمة مهمة، أو تكبّر أول حرف من الجملة والأسماء بس. وكمان بيقول إنك تعدّل العنوان لو اتجاه المحادثة اتغير.',
                },
                {
                    k: 'p',
                    t: 'السلايد 15 بيحط القاعدة: العنوان قصير بس وصفي. والمثال اللي فيه:',
                },
                {
                    k: 'table',
                    head: ['العنوان', 'التقييم'],
                    rows: [
                        ['Technology Report', 'عام اوي، مش بيقول حاجة'],
                        ['Report on Technology Expenses for the Second Quarter of 2007', 'واضح بس طويل'],
                        ['Technology Expenses Report Q2 2007', 'ده اللي السلايد بيعتبره الصح: قصير وواضح'],
                    ],
                    caption: 'سلايد 15 — نفس المعنى بتلات صياغات، والدكتور بتختار التالت.',
                },
                {
                    k: 'p',
                    t: 'السلايد 16 تمرين «Good or Bad Subject?» بأربع عناوين. ده بيتسأل بنفس الشكل:',
                },
                {
                    k: 'table',
                    head: ['Subject', 'التقييم والسبب'],
                    rows: [
                        ['Hi.', 'وحش: مش بيقول أي حاجة عن الموضوع'],
                        ['Purchase of new printer approved', 'كويس: محدد وواضح'],
                        ["5 Ideas for Joanna's birthday present", 'كويس: بيقول الموضوع بالظبط'],
                        ['Team Meeting', 'مقبول بس ممكن يبقى أدق، مثلاً Team Meeting – Sunday 10 AM'],
                    ],
                    caption: 'سلايد 16 — التمرين زي ما هو، والتقييم هو اللي بيبني عليه الشرح.',
                },
            ],
            stops: [
                {
                    slides: '14-16',
                    title: 'قواعد الـ Subject، ومثال الطويل/القصير، والتمرين',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 14 القواعد والحروف الكبيرة والـ spam. 15 التلات صياغات. 16 التمرين.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'salutation',
            label: 'الجزء 5',
            title: 'الـ Salutation: التحية حسب مين اللي بتبعتله',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 18 بيقول إن التحية مش رفاهية: بتخلي الرسالة مش طالبة ومستعجلة، ولازم اسم المستقبل يبقى مكتوب صح. والسلايدين 19 و20 هما الجدولين اللي بيتسألوا زي ما هم:',
                },
                {
                    k: 'table',
                    head: ['Salutation', 'إمتى تستخدمها (تعليق السلايد)'],
                    rows: [
                        ['To Whom It May Concern', 'مش عارف اسم ولا منصب الشخص'],
                        ['Dear Sir or Madam', 'زي اللي فوق'],
                        ['Dear Mr. Smith', 'رسمي، لشخص مش تعرفه كويس'],
                        ['Dear James', 'للزملاء والشغل'],
                        ['James,', 'مقبول في سياقات كتير بس ممكن يبان مستعجل'],
                        ['Hello James,', 'مقبول لو تعرفه كويس'],
                        ['Hi James,', 'كاجوال، ومش مقبول في بيئة عمل'],
                    ],
                    caption: 'سلايد 19 — لشخص واحد. لاحظ إن Hi هو الوحيد المكتوب عليه «unacceptable in a business setting».',
                    ltr: true,
                },
                {
                    k: 'table',
                    head: ['Salutation', 'إمتى تستخدمها (تعليق السلايد)'],
                    rows: [
                        ['Good Morning / Good Afternoon', 'تنفع لأكتر من مستقبل'],
                        ['Dear Sirs / Dear Gentlemen', 'تنفع لو كل المستقبلين رجالة'],
                        ['Dear Colleagues', 'محترمة وودودة، بس ما تحطهاش لناس أكبر منك'],
                        ['Dear Tim and Jane', 'لشخصين بالكتير، ودودة'],
                        ['Dears / Dear all / Hello / Hi', 'مقبولة عموماً في بيئة العمل، بس Hello و Hi أقل احترافية'],
                    ],
                    caption: 'سلايد 20 — لأكتر من مستقبل.',
                    ltr: true,
                },
                {
                    k: 'note',
                    title: 'اللي بيتسأل من الجدولين',
                    t: 'أكتر حاجة بتتسأل: أنهي تحية لأكتر من شخص، وأنهي تحية لشخص مش عارف اسمه. الإجابة: Dear Sirs / Dear Gentlemen للرجالة، و To Whom It May Concern أو Dear Sir or Madam للي مش عارف اسمه.',
                },
            ],
            stops: [
                {
                    slides: '18-20',
                    title: 'قواعد التحية، وجدول الشخص الواحد، وجدول المجموعة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 18 ليه التحية مهمة. 19 الجدول الأول. 20 الجدول التاني. السلايد 17 فاضي (فاصل).',
                        },
                    ],
                },
            ],
        },
        {
            id: 'body',
            label: 'الجزء 6',
            title: 'المحتوى: عرّف نفسك، وحدد طلبك، وخلّيه شاشة واحدة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 21 بيحط تلات قواعد للمحتوى: عرّف نفسك لو الشخص مش عارفك وقول نيتك باختصار، وحط كل التفاصيل اللي محتاجة توضيح للطلب، وكن محدد لأن العموميات بتعمل لبس وبتخلي فيه إيميلات رايحة جاية بلا داعي.',
                },
                {
                    k: 'p',
                    t: 'السلايد 22 بيكمل: الإيميل يبقى قصير في حدود شاشة واحدة، والمحادثات الطويلة مكانها التليفون. وقبل ما تدوس Send راجع الرسالة: هل هي واضحة؟ وهل النبرة اللي فيها هي اللي انت عايزها؟',
                },
                {
                    k: 'key',
                    t: 'شاشة واحدة = الطول المسموح. أي حاجة أطول، محادثة تليفون مش إيميل.',
                },
            ],
            stops: [
                {
                    slides: '21-22',
                    title: 'Content و Content (cont.)',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 21 التلات قواعد. 22 الطول والمراجعة قبل الإرسال.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'style',
            label: 'الجزء 7',
            title: 'النبرة، والرسمية، واللغة، والتنسيق',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 23 عن النبرة (Tone): اقرا إيميلك بصوت عالي عشان تسمع النبرة، وما تعتمدش على التنسيق عشان تأكد على حاجة، اختار الكلمات اللي تقول المعنى. ولو الإيميل متوتر عاطفياً، ابعد عن الكمبيوتر واستنى، واقرا رسالة المرسل تاني عشان تتأكد إنك مش بتفهم فيها حاجة مش موجودة.',
                },
                {
                    k: 'p',
                    t: 'السلايد 24 عن الرسمية (Formality): خاطب الشخص بمستوى الرسمية المناسب، والرسمية دي أصلها ذوق واحترام. وابدأ بأعلى درجة رسمية مع أي شخص جديد لحد ما العلاقة تحدد غير كده، وما تستعجلش في الدلع.',
                },
                {
                    k: 'p',
                    t: 'السلايد 25 عن اللغة (Language): شغّل الـ spell check، لأن الإيميل اللي فيه أخطاء مش بيتاخد بجدية. واستخدم تركيب جملة سليم: أول حرف كبير، ترقيم صح، جمل كاملة. ومكتوب بأربع علامات تعجب: NO Slang Language.',
                },
                {
                    k: 'p',
                    t: 'السلايد 26 و27 عن التنسيق (Formatting) وممنوعاته: ما تكتبش كله بحروف كبيرة لأن ده يعتبر صريخ، وما تكتبش كله بحروف صغيرة لأنه مش مهني، وما تستخدمش خلفيات منقوشة، ولا خطوط غريبة، ولا أكتر من لون في نفس الإيميل، والإيموجي بحرص أو بلاش خالص.',
                },
                {
                    k: 'table',
                    head: ['الحاجة', 'القاعدة من السلايد'],
                    rows: [
                        ['كله CAPITAL', 'يعتبر صريخ وتأكيد بالصوت العالي'],
                        ['كله lowercase', 'مش مهني'],
                        ['خلفية منقوشة', 'بتخلي الإيميل أصعب في القراءة'],
                        ['خطوط فخمة', 'ابعد عنها'],
                        ['أكتر من لون', 'بلاش'],
                        ['إيموجي', 'بحذر شديد، والأفضل بلاش'],
                    ],
                    caption: 'سلايد 26-27 — ممنوعات التنسيق.',
                },
            ],
            stops: [
                {
                    slides: '23-27',
                    title: 'Tone، Formality، Language، Formatting',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 23 النبرة. 24 الرسمية. 25 اللغة. 26 الحروف الكبيرة. 27 ممنوعات التنسيق.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'manners',
            label: 'الجزء 8',
            title: 'المجاملة، والخاتمة، والتوقيع',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 28: علامات التعجب والاستفهام المتكررة (!!! و ???) بتتحسب قلة ذوق، وكلمة please و kindly و thank you بتفرق كتير.',
                },
                {
                    k: 'p',
                    t: 'السلايد 29 جدول الخاتمة، وده كمان بيتسأل زي ما هو:',
                },
                {
                    k: 'table',
                    head: ['Closing', 'تعليق السلايد'],
                    rows: [
                        ['Sincerely,', 'مهذبة ومهنية بس ممكن تبان رسمية زيادة، ما تستخدمهاش مع ناس تعرفها'],
                        ['Regards,', 'آمنة ومقبولة في كل الحالات'],
                        ['Thank you, / Thanks,', 'لما تحب تعبّر عن تقدير، والتانية أخف'],
                        ['[None]', 'مع الناس اللي علاقتك بيهم كويسة، ينفع تقفل باسمك بس'],
                    ],
                    caption: 'سلايد 29 — جدول الخاتمة.',
                    ltr: true,
                },
                {
                    k: 'p',
                    t: 'السلايد 30 عن التوقيع (Signature): استخدم خط زي خط الإيميل نفسه، وحط المسمى الوظيفي والقسم، وفكّر تضيف موقع الشركة. ورقم الموبايل ما تحطهوش إلا لو بتتابع رسايلك كتير ومستعد ترد بشكل مهني.',
                },
            ],
            stops: [
                {
                    slides: '28-30',
                    title: 'Good Manners، Closing، Signatures',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 28 المجاملة. 29 جدول الخاتمة. 30 التوقيع.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'criticize',
            label: 'الجزء 9',
            title: 'خمس رسايل بتنتقدها، ورسالة نموذج',
            blocks: [
                {
                    k: 'p',
                    t: 'من السلايد 32 لـ 36 الدكتور بتحط رسايل حقيقية وبتطلب منك تطلع الحلو والوحش. الجزء ده هو أكثر جزء بيتسأل منه «إيه الغلط في الرسالة دي». الأخطاء المتكررة في الخمسة:',
                },
                {
                    k: 'ul',
                    items: [
                        'المرسل مش واضح: مفيش تعريف بالنفس ولا اسم.',
                        'مفيش تحية (Salutation).',
                        'مفيش Subject، أو العنوان بيبقى محتوى الرسالة نفسها.',
                        'المحتوى مبهم: مفيش تفاصيل، ولا رقم سكشن، ولا اسم TA، ولا سبب المشكلة.',
                        'أخطاء في الحروف الكبيرة والترقيم.',
                        'مفيش توقيع.',
                        'حد تاني متحط في الرسالة وهو مش معني بالأمر.',
                    ],
                },
                {
                    k: 'p',
                    t: 'والسلايد 37 هو الرسالة النموذج اللي المحاضرة بتعتبرها «Best Approach»، وبتفكها كده: From بعنوان جامعي، و To للدكتورة، و Subject «Report Writing, homework 1»، وتحتها Dear Dr. Sally، وبعدها تعريف بالطالب (اسمه وسنته وسكشنه)، وبعدها الغرض من الرسالة في جملة، وبعدها Best Regards والاسم.',
                },
                {
                    k: 'note',
                    title: 'ليه الرسالة دي هي النموذج',
                    t: 'لأنها فيها كل حاجة من الهيكل الستة: عنوان إيميل مناسب، Subject واضح، Salutation محترمة، تعريف بالنفس، غرض واضح، Closing و Signature. لو السؤال طلب «اكتب إيميل صح» دي الصيغة اللي تتقلد.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 67 لـ 73 بتحط سبع رسايل حقيقية تانية كتمرين نقد، والأخطاء فيها من نفس النوع: رسالة من غير تحية، ورسالة بتبدأ بالكلام على طول، ورسالة عنوانها مش واضح، ورسالة فيها إنجليزي ضعيف، ورسالة مرفقات من غير أي كلام في جسم الرسالة.',
                },
            ],
            stops: [
                {
                    slides: '32-37',
                    title: 'خمس رسايل + الرسالة النموذج',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 32 رسالة قصيرة اوي من غير ترقيم ولا توقيع. 33 رسالة «Mission Complete» والمرسل مش واضح. 34 رسالة المشكلة في السكشن والـ Subject محتوى. 35 رسالة الهومورك بأخطاء حروف كبيرة. 36 رسالة من غير Subject والتعريف جاي متأخر. 37 الرسالة النموذج.',
                        },
                    ],
                },
                {
                    slides: '67-73',
                    title: 'سبع رسايل حقيقية للانتقاد',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات دي صور لرسايل حقيقية وصلت للدكتورة، وكلها مطلوب تنتقدها بنفس القايمة اللي فوق. الأسماء والأرقام متشالة في الصور.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'attach',
            label: 'الجزء 10',
            title: 'المرفقات: أمان، وأسماء، وحجم',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 39 عن المرفقات: حدّث برامج الحماية وافحص المرفقات داخلة وخارجة، ووزّع المرفقات الكتير على أكتر من إيميل بدل ما تحطهم كلهم في واحد، وتأكد إن الطرف التاني عنده نفس البرنامج اللي بيفتح الملف، وراجع أسماء الملفات قبل الإرسال عشان الاسم يعبّر عن المحتوى.',
                },
                {
                    k: 'p',
                    t: 'السلايد 40 عن المرفقات الكبيرة: ما تفتحش مرفق من شخص مش عارفه، واضغط الملفات الكبيرة قبل الإرسال، وما تبعتش ملف كبير من غير تنبيه، واسأل الأول عن أنسب وقت للإرسال.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 41 مكتوب بأقوى صيغة: «Never Ever: Send an attachment without body text» — ما تبعتش مرفق من غير كلام في جسم الرسالة. والسلايد 42 بيكمل بنفس الأسلوب، والسلايد 43 بيقول إن بعض السيرفرات بقت بتحط تحذير لما مفيش كلام في الرسالة.',
                },
                {
                    k: 'key',
                    t: 'مرفق من غير كلام = رسالة ناقصة، وممكن السيرفر نفسه يحذر منها.',
                },
            ],
            stops: [
                {
                    slides: '39-43',
                    title: 'Including Attachments، Large Attachments، Never Ever',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 39 قواعد المرفقات. 40 الكبيرة. 41 و42 من غير كلام. 43 تحذير السيرفر.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'fields',
            label: 'الجزء 11',
            title: 'To و CC و BCC: مين في أنهي خانة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 45 بيفرق بين To و CC: الـ To للناس المطلوب منهم رد أو إجراء، والـ CC للناس اللي انت بس عايزهم يعرفوا (FYI) من غير رد. و CC اختصار Carbon Copy.',
                },
                {
                    k: 'p',
                    t: 'السلايد 46 بيشرح ليه بنستخدم CC: بتخلي الناس في الصورة، وبتوضح لمين مطلوب يتصرف ولمين بيتفرج، وبتخلي المستقبل عارف إن ناس تانية عارفة اللي بيحصل. وفيه شرط مهم: اللي في الـ CC يبقى في نفس مستوى أو أعلى من اللي في الـ To.',
                },
                {
                    k: 'p',
                    t: 'السلايد 47 عن BCC يعني Blind Carbon Copy: بيتستخدم لما عايز ناس تستقبل الرسالة من غير ما المستقبلين التانيين يعرفوا، ولما المستقبلين مش يعرفوا بعض، ولما تبعت لمئات الناس.',
                },
                {
                    k: 'p',
                    t: 'السلايد 48 قواعد: الإكثار من CC بيخلي إيميلاتك تتجاهل، وشيل العناوين اللي مش محتاجة تشوف الرد، وفكّر في دافعك وانت بتحط عنوان، وما تعرضش عناوين أصحابك لغريب: بدل ما تحطهم كلهم في خانة To، استخدم BCC.',
                },
                {
                    k: 'table',
                    head: ['الخانة', 'الاستخدام'],
                    rows: [
                        ['To', 'مطلوب منهم رد أو إجراء'],
                        ['CC', 'للعلم بس، ومستواهم زي أو أعلى من اللي في To'],
                        ['BCC', 'لما ما تحبش المستقبلين يعرفوا بعض، أو لجمهور كبير'],
                    ],
                    caption: 'سلايد 45-48 — الفرق اللي بيتسأل عنه دايماً.',
                },
            ],
            stops: [
                {
                    slides: '45-48',
                    title: 'To vs CC، ليه CC، BCC، والقواعد',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 45 الفرق. 46 أسباب CC. 47 BCC. 48 القواعد.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'rr',
            label: 'الجزء 12',
            title: 'إشعار القراءة: إمتى تستخدمه',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 49 بيعرّف الـ Read Receipt: إشعار بيوصل لما المستقبل يفتح الرسالة. والنصيحة إنك ما تستخدموش في كل إيميل، لأن الإكثار منه بيتحسب تدخل ومضايقة، وممكن الطرف التاني يرفضه أصلاً.',
                },
                {
                    k: 'p',
                    t: 'السلايد 50 بيحدد إمتى: للرسايل الحرجة والحساسة للوقت بس، وفي الشغل بيتفعّل لما تبعت رسالة مهمة لمديرين كبار، وممكن تفكر في مكالمة تليفون بدل منه.',
                },
            ],
            stops: [
                {
                    slides: '49-50',
                    title: 'Read Receipt ومتى يُستخدم',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 49 التعريف والقاعدة. 50 إمتى تستخدمه.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'reply',
            label: 'الجزء 13',
            title: 'الرد، والإيميل المتوتر، و Reply All',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 52 و53 قواعد الرد: كون شخص ما طلبش رد مش معناه إنك تتجاهله، ورد على اللي تعرفهم في وقت معقول (السلايد بيحدد 48 ساعة)، ولو مش قادر ترد بسرعة ابعت على الأقل تأكيد استلام وموعد الرد. وقبل ما تزعل لأن حد مردش، اتأكد إن الرد مش اتمسح أو راح للـ Trash أو الـ Junk، وما تردش على إيميل قديم عشان تبدأ موضوع جديد.',
                },
                {
                    k: 'p',
                    t: 'السلايد 54 عن الإيميلات العاطفية: ما تفترضش نية حد، ولو مش متأكد اسأل. ولو الإيميل متوتر، استنى لصبح اليوم التاني وشوف إحساسك لسه زي ما هو قبل ما تدوس Send.',
                },
                {
                    k: 'p',
                    t: 'السلايد 55 عن Reply All: بيوصل لكل اللي في To و CC (والسؤال اللي في السلايد: وما مصير الـ BCC؟). فيه مواقف لازم فيها Reply All لما الموضوع يخص الكل، ومواقف لازم فيها ترد على واحد أو بعض الناس لما الموضوع مش محتاج يعرفوه.',
                },
                {
                    k: 'note',
                    title: 'رقم بيتسأل',
                    t: '48 ساعة هي المدة اللي السلايد بيقولها للرد على إيميل من شخص تعرفه. لو مش هتقدر ترد، ابعت تأكيد استلام وموعد.',
                },
            ],
            stops: [
                {
                    slides: '52-55',
                    title: 'قواعد الرد، الإيميل المتوتر، Reply All',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 52 و53 قواعد الرد. 54 الإيميلات العاطفية. 55 Reply All.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'forward',
            label: 'الجزء 14',
            title: 'إعادة الإرسال (Forwarding)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 56: ما تعملش forward لإيميلات بتطلب منك تبعت لعدد معين، مهما كان السبب نبيل. والناس من حقها تطلب منك تبطّل تبعتلهم، فراعي اهتماماتهم. ودايماً حط تعليق شخصي مع الإيميل اللي بتبعته.',
                },
                {
                    k: 'p',
                    t: 'السلايد 57: خد بالك من الإيميلات السياسية أو الخلافية، وراجع صحة المعلومة قبل ما تدوس fwd (ونفس الكلام على بوستات السوشيال ميديا). ولو بعت حاجة طلعت إشاعة، اعتذر لللي بعتلهم. وما تبعتش أي حاجة من غير ما تشيل علامات الـ >>> والعناوين والهيدرز وتعليقات اللي عملوا forward قبلك.',
                },
                {
                    k: 'p',
                    t: 'السلايد 58: لو لازم تبعت لأكتر من شخص، حط عنوانك انت في To وحط الباقي في BCC عشان تحمي عناوينهم. ونشر أو إعادة إرسال إيميل خاص يعتبر مخالفة حقوق نشر، فاطلب إذن.',
                },
            ],
            stops: [
                {
                    slides: '56-58',
                    title: 'قواعد الـ Forwarding',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 56 القواعد الأولى. 57 السياسي والإشاعات والتنظيف. 58 أكتر من شخص والحقوق.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'im',
            label: 'الجزء 15',
            title: 'المحادثات الفورية (IM) والرسايل النصية',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 60 و61 بيحطوا قواعد المحادثات الفورية والرسايل: اعرف إمتى ينفع تستخدم الموبايل، وابدأ بسؤال هل الشخص متاح، ولو مش متاح اسأل عن الوقت المناسب. والرسايل النصية للكلام القصير، والمعلومات الرسمية مكانها الإيميل. وأي حاجة مش بتتقال باختصار، ناقشها على الإيميل أو التليفون. وما تسيبش الناس معلقين لو فتحت أكتر من محادثة، ولو مش قادر ترد دلوقتي قول وحدد وقت تاني. وراجع كلامك قبل ما تبعته، خصوصاً لو اللي بتحادثه في منصب أعلى.',
                },
                {
                    k: 'p',
                    t: 'السلايد 62 محادثة حقيقية بين طالب ودكتورة عن درجات الواجب، والدكتورة بتطلب انتقادها. الأخطاء اللي المحاضرة بتطلعها: المحادثة طويلة اوي وكان ممكن تتحل في مكتب، ومفيش Salutation، والموضوع كان ممكن يتحل من غير ما يرجع للدكتورة، واستخدام إيموجي القلب مش مقبول. والحلو فيها: اللغة الإنجليزية كويسة، وأسلوب الكلام محترم.',
                },
                {
                    k: 'key',
                    t: 'القاعدة العملية من المحادثة: مشكلة مع الـ TA تروح للـ TA بالإيميل، مش للدكتورة على فيسبوك.',
                },
            ],
            stops: [
                {
                    slides: '60-62',
                    title: 'قواعد الـ IM والمحادثة الحقيقية',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 60 و61 القواعد. 62 المحادثة والانتقاد.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'brief',
            label: 'الجزء 16',
            title: 'الخلاصة اللي في آخر المحاضرة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 63 بيلخص المحاضرة في حاجتين كبيرتين: قواعد الإيميل (عنوان إيميل معبّر، الهيكل الستة، خانات To و CC و BCC، المرفقات، الرد، إعادة الإرسال)، وقواعد الرسايل الفورية.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 65 بيقول إنه حط رسايل حقيقية (السلايدات 67-73) عشان تتنتقد، وبيقول إنه ما حطش أمثلة محادثات عشان خاطركم. والسلايد 75 بيعلن كويز في المحاضرة الجاية.',
                },
                {
                    k: 'table',
                    head: ['المصطلح', 'معناه'],
                    rows: [
                        ['To', 'المستلم الأساسي المطلوب منه إجراء'],
                        ['CC', 'نسخة للعلم'],
                        ['BCC', 'نسخة مخفية'],
                        ['RR (Read Receipt)', 'إشعار قراءة'],
                        ['Reply / Reply All', 'رد على المرسل / رد على الكل'],
                        ['Forward', 'إعادة إرسال'],
                        ['Subject', 'عنوان الرسالة'],
                        ['Salutation', 'التحية'],
                        ['Closing', 'الخاتمة'],
                        ['Signature', 'التوقيع'],
                        ['Attachment', 'المرفق'],
                    ],
                    caption: 'سلايد 63 مع ملخص المصطلحات اللي المحاضرة بتقفله.',
                },
            ],
            stops: [
                {
                    slides: '63-76',
                    title: 'Email Etiquette in Brief، الأمثلة، والكويز',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 63 الخلاصة. 65 مقدمة الأمثلة الحقيقية. 67-73 الأمثلة. 75 إعلان الكويز. 76 آخر سلايد.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'المحاضرة دي بتفك الإيميل لأجزاء وتديك قاعدة لكل جزء. البداية إن الإيميل في الشغل بيستقبل 100 رسالة في اليوم، فكل كلمة زيادة بتقلل فرصة القراءة، وإن الإيميل لازم يكون ليه هدف واحد بس (One Thing) ومكتوب من وجهة نظر اللي هيقراه.',
            'الهيكل ستة أجزاء بالترتيب: To/From، Subject، Salutation، Body، Closing، Signature. والـ Subject قصير ووصفي، والتحية على حسب العلاقة بعدد المستقبلين، والمحتوى شاشة واحدة بتعريف بالنفس وغرض واضح وتفاصيل محددة.',
            'الأسلوب بيتحكم فيه: نبرة تسمعها لو قريت بصوت عالي، رسمية أعلى مع الناس الجديدة، لغة سليمة من غير slang، وتنسيق هادي من غير CAPS ولا ألوان ولا إيموجي. والخاتمة جدول (Regards آمنة في كل الحالات)، والتوقيع فيه مسمى وقسم.',
            'بعد كده المرفقات وخانات To و CC و BCC وإشعار القراءة وقواعد الرد (48 ساعة) والإيميل المتوتر و Reply All والـ Forwarding والمحادثات الفورية. والخمس رسايل اللي في السلايدات 32-36 والسبعة اللي في 67-73 كلها بتتمرن عليها بنفس القايمة: مرسل واضح، تحية، عنوان، تفاصيل، توقيع.',
        ],
        terms: [
            { en: 'Email Etiquette', ar: 'قواعد التعامل في البريد الإلكتروني.' },
            { en: 'One Thing Rule', ar: 'الإيميل الواحد لموضوع واحد بس.' },
            { en: 'Empathy', ar: 'إنك تفكر من وجهة نظر اللي بيقرا قبل ما تكتب.' },
            { en: 'Subject', ar: 'عنوان الرسالة: قصير ووصفي، ومن غيره الرسالة تتحسب spam.' },
            { en: 'Salutation', ar: 'التحية في أول الرسالة.' },
            { en: 'Body / Content', ar: 'محتوى الرسالة: تعريف بالنفس وغرض وتفاصيل.' },
            { en: 'Closing', ar: 'خاتمة الرسالة: Sincerely / Regards / Thank you / الاسم بس.' },
            { en: 'Signature', ar: 'التوقيع: الاسم والمسمى والقسم.' },
            { en: 'CC (Carbon Copy)', ar: 'نسخة للعلم، لأشخاص مش مطلوب منهم رد.' },
            { en: 'BCC (Blind Carbon Copy)', ar: 'نسخة مخفية، لما المستقبلين ما يعرفوش بعض.' },
            { en: 'Read Receipt (RR)', ar: 'إشعار قراءة بيوصل لما المستقبل يفتح الرسالة.' },
            { en: 'Reply All', ar: 'رد على كل اللي في To و CC.' },
            { en: 'Forward', ar: 'إعادة إرسال رسالة وصلتك لشخص تاني.' },
            { en: 'Attachment', ar: 'ملف مرفق مع الرسالة.' },
            { en: 'Slang', ar: 'كلام عامي ممنوع في الإيميل الرسمي.' },
            { en: 'FYI', ar: 'For Your Information: للعلم بس.' },
            { en: 'Spam', ar: 'رسالة غير مرغوب فيها، ومن غير عنوان بتتحسب كده.' },
            { en: 'IM (Instant Messaging)', ar: 'المحادثات الفورية زي واتساب وماسنجر.' },
        ],
        equations: [],
        questions: [
            'كام إيميل بيستقبل الشخص في بيئة العمل في اليوم، وليه الرقم ده مهم؟',
            'إيه قاعدة الـ One Thing، وليه الإيميل مش زي الاجتماع؟',
            'إيه الأجزاء الستة لهيكل الإيميل بالترتيب؟',
            'إمتى تستخدم Dear Sir or Madam، وإمتى Dear Colleagues؟',
            'إيه الفرق بين To و CC و BCC؟',
            'إمتى تستخدم Read Receipt، وليه ما تستخدموش في كل إيميل؟',
            'كام ساعة المسموح للرد على إيميل من شخص تعرفه؟',
            'إيه قواعد التنسيق الممنوعة في الإيميل؟',
            'إيه اللي بيمنع إرسال مرفق من غير كلام في الرسالة؟',
            'إيه أخطاء المحادثة بين الطالب والدكتورة في السلايد 62؟',
        ],
        quiz: [
            {
                q: 'كام إيميل في اليوم بيستقبل الشخص في بيئة العمل حسب السلايد 4؟',
                options: ['10', '50', '100', '500'],
                correct: 2,
                why: 'السلايد 4 بيقول حوالي 100 إيميل يومياً، وعشان كده لازم تكون واضحة ومحددة.',
            },
            {
                q: 'الترتيب الصح لأجزاء الإيميل إيه؟',
                options: [
                    'Subject ← To ← Body ← Salutation ← Signature ← Closing',
                    'To/From ← Subject ← Salutation ← Body ← Closing ← Signature',
                    'To/From ← Salutation ← Subject ← Body ← Signature ← Closing',
                    'Subject ← Salutation ← To/From ← Body ← Closing ← Signature',
                ],
                correct: 1,
                why: 'السلايد 11: To/From، Subject، Salutation، Body، Closing، Signature.',
            },
            {
                q: 'أنهي تحية مكتوب عليها في السلايد إنها مش مقبولة في بيئة العمل؟',
                options: ['Hello James,', 'Dear James', 'Hi James,', 'James,'],
                correct: 2,
                why: 'السلايد 19: Hi James, casual و unacceptable in a business setting.',
            },
            {
                q: 'الـ CC بيتستخدم لإيه؟',
                options: [
                    'لأشخاص مطلوب منهم رد',
                    'لأشخاص عايزهم يعرفوا من غير ما تطلب منهم رد',
                    'لأشخاص ما تحبش إن باقي المستقبلين يعرفوهم',
                    'لإخفاء عنوانك',
                ],
                correct: 1,
                why: 'السلايد 45: CC للعلم (FYI) من غير طلب رد، و BCC هي اللي بتخفي المستقبلين عن بعض.',
            },
            {
                q: 'إمتى ينفع تستخدم Read Receipt؟',
                options: [
                    'في كل إيميل بتبعته',
                    'في الرسايل الحرجة والحساسة للوقت بس',
                    'في الإيميلات الشخصية بس',
                    'مع المديرين بس',
                ],
                correct: 1,
                why: 'السلايد 50: للرسايل الحرجة والحساسة للوقت، والإكثار منه بيتحسب تدخل.',
            },
            {
                q: 'المدة اللي السلايد بيقولها للرد على إيميل من شخص تعرفه كام؟',
                options: ['24 ساعة', '48 ساعة', 'أسبوع', '72 ساعة'],
                correct: 1,
                why: 'السلايد 52: acknowledge emails from those you know in a timely manner (48 hours).',
            },
            {
                q: 'ليه ممنوع تكتب الإيميل كله بحروف كبيرة؟',
                options: [
                    'لأنه صعب في الطباعة',
                    'لأنه بيتحسب صريخ أو تأكيد بصوت عالي',
                    'لأنه بيبطّل الـ spell check',
                    'لأنه بيحوّل الرسالة لـ spam',
                ],
                correct: 1,
                why: 'السلايد 26: That\'s yelling or reflects shouting emphasis.',
            },
            {
                q: 'البديل الآمن للخاتمة في كل الحالات إيه؟',
                options: ['Sincerely,', 'Regards,', 'Thanks,', 'بدون خاتمة'],
                correct: 1,
                why: 'السلايد 29: Regards آمنة ومقبولة في كل الحالات، و Sincerely ممكن تبان رسمية زيادة.',
            },
        ],
    },
};

/**
 * Report Writing lecture 3: Writing a CV / Resume. Deck: [RW'26] Lec3 Writing a CV.pdf.
 * The numbers that get asked are on slides 14 and 16 (15-20 seconds minimum, 45 maximum),
 * slide 28 (GPA 3.0, round down) and slide 42 (two A4 pages, 11-12 pt black).
 */
export const rwL03: Lecture = {
    slug: 'l03',
    num: '3',
    titleAr: 'إزاي تكتب CV',
    titleEn: 'Writing a CV / Resume',
    source: "محاضرة 3 — [RW'26] Lec3 Writing a CV.pdf، د. سالي سعد. الملف 54 صفحة في الـ PDF، وأرقام السلايدات المطبوعة بتوصل لـ 61، والشرح بيشير بأرقام الشريحة.",
    slideCount: 61,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 61,
    minutes: 50,
    sections: [
        {
            id: 'meaning',
            label: 'المحاضرة 3',
            title: 'معنى CV ومعنى Resume',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 8 بيفرق بين المصطلحين من أصل الكلمة: CV اختصار Curriculum Vitae، وكلمة لاتينية معناها «course of life» أي مسار الحياة. و Resume كلمة فرنسية معناها «summary» أي ملخص.',
                },
                {
                    k: 'p',
                    t: 'والسلايد بيقول حاجة أهم من الفرق: الاتنين لازم يكونوا «tailored for the specific job/company you are applying to» يعني مكتوبين على مقاس الوظيفة والشركة اللي بتقدم لها. مفيش CV واحد يتبعت لكل حاجة.',
                },
                {
                    k: 'key',
                    t: 'CV = مسار الحياة (لاتيني)، Resume = ملخص (فرنسي)، والاتنين متخصصين للوظيفة.',
                },
                {
                    k: 'p',
                    t: 'السلايد 7 هو أجندة المحاضرة، وبيقول إيه اللي جاي: معنى CV، والأشكال والقوالب، وإزاي تخلي الـ CV يبان، وأقسام الـ CV، وأخيراً تكليف الـ CV.',
                },
            ],
            stops: [
                {
                    slides: '1-8',
                    title: 'العنوان، والأجندة، ومعنى المصطلحين',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 1 عنوان المحاضرة والمصادر، والسلايد بيقول إن فيه عروض جاهزة من النت اتعمل عليها تعديلات. 2 و6 فواصل. 7 الأجندة. 8 معنى CV و Resume.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'what',
            label: 'الجزء 1',
            title: 'الـ CV هو إيه بالظبط',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 9 بيحط تعريفين: إنه «your marketing document, subjective and personal to you» يعني مستند تسويقي شخصي ليك، وإنه «an up to date portfolio of your skills and experience which are relevant to a particular post» يعني ملف محدّث لمهاراتك وخبراتك المرتبطة بوظيفة معينة، ومعلوماته مفيدة بس مختصرة (informative but concise).',
                },
                {
                    k: 'p',
                    t: 'وأهم جملة في السلايد: الـ CV «designed to get you an interview, not a job» مصمم يجيبلك مقابلة، مش وظيفة. والتعريف اللي السلايد بينسبه لأصحاب العمل: «Persuasive sales document selling YOU (the product) to an EMPLOYER (the customer)» يعني مستند بيع مقنع، انت المنتج وصاحب العمل هو العميل.',
                },
                {
                    k: 'note',
                    title: 'اللي بيتسأل من السلايد ده',
                    t: 'الـ CV هدفه مقابلة مش وظيفة، وإنه مستند تسويقي بتبيع بيه نفسك. الجملتين دول بيتسألوا بصيغة «إيه الهدف الأساسي من الـ CV».',
                },
            ],
            stops: [
                {
                    slides: '9',
                    title: 'What is a CV/Resume',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد فيه التعريفين وجملة «interview not a job» وتعريف أصحاب العمل.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'formats',
            label: 'الجزء 2',
            title: 'شكلين للـ CV: تقليدي وإبداعي',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 10 بيعرض النوع التقليدي أو المهني (Traditional / Professional Templates)، والسلايدات 11 و12 بيعرضوا النوع الإبداعي (Creative CV) بمثال حقيقي لتصميم على شكل إعلان.',
                },
                {
                    k: 'p',
                    t: 'السلايد 12 بيحط إمتى ينفع الإبداعي وإيه اللي لازم تاخد بالك منه: مفيد في قطاعات معينة زي الميديا والفنون الإبداعية، بيخليك تبان وتتفتكر وتلفت النظر، وبيوضح مهارات التصميم والإبداع، بس لازم تبقى واعي بمميزاته وعيوبه. وآخر جملة في السلايد: إن عمل CV بشكل بصري أكتر ممكن يساعدك ترتب أفكارك حتى لو الـ CV النهائي تقليدي.',
                },
                {
                    k: 'table',
                    head: ['الشكل', 'إمتى ينفع'],
                    rows: [
                        ['Traditional / Professional', 'الوظايف الرسمية والشركات، والأغلب في التقديم العادي'],
                        ['Creative', 'الميديا والفنون والتصميم، لما الشكل نفسه جزء من مهارتك'],
                    ],
                    caption: 'سلايد 10-12 — النوعين. السلايد مش بيقول واحد أفضل من التاني، بيقول اختار حسب المجال.',
                },
            ],
            stops: [
                {
                    slides: '10-12',
                    title: 'القوالب التقليدية والـ Creative CV',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 10 التقليدي. 11 مثال إبداعي. 12 مميزات الإبداعي وتحذيراته.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'pop',
            label: 'الجزء 3',
            title: 'الـ 15 ثانية: إزاي تخلي الـ CV يبان',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 14 فيه سؤال الـ Pop Quiz اللي بيتسأل بنفس الأرقام: صاحب العمل بياخد قد إيه في أول مراجعة للـ CV؟ الإجابة في السلايد: من 15 لـ 20 ثانية كحد أدنى، و 45 ثانية كحد أقصى. والسلايد بيضيف إن فيه أدوات آلية بقت بتستخدم لفلترة السير الذاتية.',
                },
                {
                    k: 'table',
                    head: ['السؤال', 'الرقم في السلايد 14'],
                    rows: [
                        ['أقل وقت لمراجعة الـ CV', '15 – 20 ثانية'],
                        ['أقصى وقت', '45 ثانية'],
                        ['الفلترة', 'أدوات آلية (automated tools)'],
                    ],
                    caption: 'سلايد 14 — الأرقام دي بيتسأل عنها زي ما هي.',
                },
                {
                    k: 'p',
                    t: 'السلايد 15 بيجاوب «ليه محتاج Resume؟» بتلات إجابات: إنه أداة تسويق، وإنه عشان تحصل على مقابلة مش وظيفة، وإنه مطلوب في مؤسسات كتير.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 16 بيجاوب «ليه أصحاب العمل بيستخدموا CV؟»: عشان يختاروا قايمة قصيرة للمقابلات، وعشان يشوفوا إزاي بتقدم نفسك على الورق، وممكن ياخدوا 15 ثانية بس وهم بيقروا وياخدوا قرار، وممكن يستخدموا برنامج بيبحث عن كلمات مفتاحية، والـ CV بتاعك لازم يطابق متطلبات صاحب العمل على قد ما تقدر.',
                },
            ],
            stops: [
                {
                    slides: '13-16',
                    title: 'Pop Quiz، ليه محتاج CV، وليه الشركات بتستخدمه',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 13 فاصل. 14 السؤال بالأرقام. 15 أسبابك. 16 أسباب صاحب العمل.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'hidden',
            label: 'الجزء 4',
            title: 'الرسايل المخفية في الـ CV',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 17 بيعمل مقارنة بين شكل الـ CV والانطباع اللي بيوصلك عنه كشخص. الجدول ده بيتسأل زي ما هو:',
                },
                {
                    k: 'table',
                    head: ['الـ Resume', 'اللي بيقوله عنك'],
                    rows: [
                        ['Neat', 'مرتب'],
                        ['Well-organized', 'منظم'],
                        ['Error free', 'بيهتم بالتفاصيل'],
                        ['Professional appearance', 'حريص وكفء'],
                    ],
                    caption: 'سلايد 17 — Resume مقابل You.',
                    ltr: true,
                },
                {
                    k: 'key',
                    t: 'الفكرة: الـ CV مش بس معلومات، ده دليل على شخصيتك. غلطة إملائية واحدة بتتحول من «غلطة» لـ «مش بيهتم بالتفاصيل».',
                },
            ],
            stops: [
                {
                    slides: '17',
                    title: 'Hidden messages',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد جدول من عمودين، وبعده السلايدات 19 و20 عن اختيار المعلومات وخريطة محتوى الـ CV.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'sections',
            label: 'الجزء 5',
            title: 'أقسام الـ CV السبعة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 21 هو القايمة اللي بتتسأل بالترتيب: Header، ثم Objective Statement، ثم Education، ثم Experience، ثم Honors and Awards، ثم Professional Affiliations & Activities، ثم References.',
                },
                {
                    k: 'ol',
                    items: [
                        'Header — بياناتك.',
                        'Objective Statement — الهدف الوظيفي.',
                        'Education — التعليم.',
                        'Experience — الخبرة.',
                        'Honors and Awards — الجوايز.',
                        'Professional Affiliations & Activities — العضويات والأنشطة.',
                        'References — المراجع.',
                    ],
                },
                {
                    k: 'p',
                    t: 'وقبلها السلايد 19 بيقول إزاي تختار المعلومات: الـ CV الفعّال بيكون «targeted to the job» و«accurate, interesting and up to date»، وعشان توصل لكده تحدد معايير صاحب العمل (إيه المهارات والخبرات المطلوبة للوظيفة)، وتختار الأدلة المناسبة من أي جزء في حياتك اللي بتثبت إنك مطابق للمعايير، وتاخد رأي ناس تانيين. والسلايد 20 بيرسم خريطة المحتوى: بيانات شخصية، ومهارات، وتعليم، وخبرة شغل، وإنجازات، وتاريخ وظيفي، وشغل تطوعي، وتواريخ، ودراسة حالية، ومناصب مسؤولية، وبروفايل شخصي، وأنشطة تانية، ومراجع، وهدف وظيفي.',
                },
            ],
            stops: [
                {
                    slides: '19-21',
                    title: 'Selecting information، خريطة المحتوى، والأقسام السبعة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 18 فاصل «Sections of a Resume». 19 اختيار المعلومات. 20 خريطة المحتوى. 21 الأقسام السبعة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'header',
            label: 'الجزء 6',
            title: 'القسم 1: الـ Header',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 22 بيقول الـ Header فيه إيه: الاسم، والعنوان الدائم والعنوان الحالي، والإيميل، ورقم التليفون. وبيجاوب على سؤال «فين بيانات التواصل؟» بجملة واحدة: في أعلى الصفحة (top of the page).',
                },
                {
                    k: 'table',
                    head: ['العنصر', 'ملاحظة'],
                    rows: [
                        ['Name', 'الاسم'],
                        ['Permanent and present address', 'العنوان الدائم والحالي'],
                        ['E-mail address', 'الإيميل'],
                        ['Telephone number', 'رقم التليفون'],
                        ['المكان', 'أعلى الصفحة'],
                    ],
                    caption: 'سلايد 22 — محتوى الـ Header.',
                },
            ],
            stops: [
                {
                    slides: '22-23',
                    title: 'The Header',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 22 المحتوى والمكان. 23 فاصل/مثال.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'objective',
            label: 'الجزء 7',
            title: 'القسم 2: الـ Objective Statement',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 24 بيقول الغرض منه: إنه يوصّل نوع الوظيفة اللي انت مهتم بيها (Communicate the type of position you are interested in).',
                },
                {
                    k: 'p',
                    t: 'السلايد 26 بيحط أربع أمثلة، منهم: «Management trainee position with a specialty retailer»، و«Technical sales with an energy related industry in the Southwest. Long range goals of regional sales management»، و«To obtain a position as field service representative with XYZ Software Corporation»، وواحد بيبدأ بوصف شخصي «A cheerful, hardworking person…» وده مش زي التلاتة اللي قبله.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 48 بيحط مقارنة Good و Bad للـ Objective، وهي اللي بيتسأل منها «أنهي هدف وظيفي أحسن»:',
                },
                {
                    k: 'table',
                    head: ['Good', 'Bad'],
                    rows: [
                        ['To obtain a position as an accountant', 'To find a challenging position with a growing company that will provide me with relevant experience in an exciting field'],
                        ['To obtain a position as an accountant in the automotive industry utilizing my strong analytical and problem solving skills', '—'],
                    ],
                    caption: 'سلايد 48 — لاحظ إن «To obtain a position as an accountant» لوحده بيبقى بسيط، ولما اتحدد المجال والمهارات بقى أقوى.',
                    ltr: true,
                },
                {
                    k: 'note',
                    title: 'الفرق اللي بيعمله السلايد',
                    t: 'الـ Objective الضعيف عام ومش بيقول مجال ولا مهارات. القوي بيحدد الوظيفة والمجال والمهارة اللي انت بتقدمها.',
                },
            ],
            stops: [
                {
                    slides: '24-26',
                    title: 'Purpose وأمثلة الـ Objective',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 24 الغرض. 25 فاصل. 26 الأمثلة الأربعة.',
                        },
                    ],
                },
                {
                    slides: '48',
                    title: 'Sample Objectives: Good و Bad',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 48 فيه عمودين، Good و Bad، والمقارنة هي اللي بتتسأل.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'education',
            label: 'الجزء 8',
            title: 'القسم 3: التعليم',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 27 و28 بيفصلوا قسم التعليم في ست نقط:',
                },
                {
                    k: 'ol',
                    items: [
                        'اسم المؤسسة، ومعاها المدينة والولاية لو مش جزء من الاسم.',
                        'اسم الدرجة والتخصص، زي Bachelor of Science in Business Administration: Accounting.',
                        'الترتيب من الأحدث للأقدم (reverse chronological): دكتوراه ثم ماجستير ثم بكالوريوس ثم الثانوية العامة.',
                        'تاريخ التخرج أو التاريخ المتوقع: Graduation Date: May 2014، أو Expected Graduation Date: May 2015.',
                        'الـ GPA: لو 3.0 أو أعلى، وبيتقرّب لأسفل لأقرب عشر، يعني 3.062 تتكتب 3.0، وممكن تكتب GPA: 4.0, with the highest distinction.',
                        'معلومات الثانوية: ما تحطهاش قبل سنة الثانوية العامة.',
                    ],
                },
                {
                    k: 'key',
                    t: 'الـ GPA بيتقرّب لتحت مش لأقرب رقم: 3.062 تتكتب 3.0. والترتيب دايماً من الأحدث للأقدم.',
                },
            ],
            stops: [
                {
                    slides: '27-28',
                    title: 'Education و Education (cont.)',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 27 المؤسسة والدرجة والترتيب. 28 تاريخ التخرج والـ GPA والثانوية.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'experience',
            label: 'الجزء 9',
            title: 'القسم 4: الخبرة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 30 بيقول استخدم كلمة Experience نفسها، وبيجاوب «إيه اللي بيتحسب خبرة؟» بخمسة أنواع: شغل كامل، وشغل جزء من الوقت، وشغل حر، وشغل تطوعي، وتدريب عملي أو ورشة أو تدريب ميداني أو تعليم تعاوني. وبيقول تحط إيه في كل خبرة: المسمى الوظيفي، والتواريخ، واسم الشركة، والمدينة والولاية.',
                },
                {
                    k: 'p',
                    t: 'السلايد 31 هو قايمة المهارات اللي أصحاب العمل بيسألوا عنها أكتر، وده جدول بيتسأل منه:',
                },
                {
                    k: 'table',
                    head: ['Skill', 'المعنى'],
                    rows: [
                        ['Self management', 'إدارة الذات'],
                        ['Communication', 'التواصل'],
                        ['Team working', 'العمل الجماعي'],
                        ['Problem solving', 'حل المشكلات'],
                        ['Creativity & innovation', 'الإبداع والابتكار'],
                        ['World of work / commercial awareness', 'الوعي ببيئة العمل'],
                        ['Social, cultural & global awareness', 'الوعي الاجتماعي والثقافي والعالمي'],
                        ['Application of IT', 'استخدام تكنولوجيا المعلومات'],
                        ['Numeracy', 'المهارات الرقمية'],
                        ['Discipline specific', 'مهارات التخصص'],
                    ],
                    caption: 'سلايد 31 — Skills and Qualities most Requested by Employers.',
                },
                {
                    k: 'p',
                    t: 'السلايد 33 بيحط قواعد الخبرة: الترتيب عكسي من الأحدث، وفكّر هل كل وظيفة ليها علاقة، وهل لازم تحط كل حاجة، وفكّر في المهام والمهارات والإنجازات، وممكن تجمّع الخبرات في ثيمات زي إداري أو مالي أو بيع بالتجزئة أو خبرة مرتبطة بالوظيفة.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 34 أهم جدول في القسم ده، لأنه بيوضح إزاي تحوّل شغل عادي لمهارات:',
                },
                {
                    k: 'table',
                    head: ['Activity', 'Task', 'Skill'],
                    rows: [
                        ['Working in a supermarket', 'Dealing with public', 'Customer care, Communication, Conflict resolution'],
                        ['', 'Handling cash', 'Numeracy, Accuracy'],
                        ['', 'Working long hours in a busy environment', 'Time management, Energy, Working under pressure'],
                    ],
                    caption: 'سلايد 34 — نفس الشغل بيتحول لمهارات مكتوبة.',
                    ltr: true,
                },
                {
                    k: 'p',
                    t: 'والسلايد 35 قواعد كتابة المسؤوليات: نقط (bullet points)، وكل سطر يبدأ بفعل (action verb)، ومضارع لو لسه شغال وماضي لو مش شغال، ونوّع الأفعال، وطابق المهارات مع الوظيفة، وكن مختصر مع تفاصيل كفاية.',
                },
            ],
            stops: [
                {
                    slides: '30-35',
                    title: 'أنواع الخبرة، المهارات المطلوبة، جدول الـ supermarket، وقواعد الكتابة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 30 تعريف الخبرة. 31 المهارات المطلوبة. 32 فاصل. 33 الترتيب والثيمات. 34 جدول Activity/Task/Skill. 35 قواعد المسؤوليات.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'awards',
            label: 'الجزء 10',
            title: 'القسمين 5 و6: الجوايز والعضويات',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 37 عن Honors & Awards: الترتيب بالتواريخ من الأحدث، وبعدين ترتيب بالأهمية بالنسبة للهدف الوظيفي.',
                },
                {
                    k: 'p',
                    t: 'السلايد 38 عن Professional Affiliations & Activities، وبيحط قواعد محددة: الترتيب بالتاريخ من الأحدث، وترتيب بالأهمية للهدف الوظيفي، وما تقولش «Member of…» وبس، وأبرز أدوارك القيادية، واكتب اسم المنظمة كامل من غير اختصارات.',
                },
                {
                    k: 'note',
                    title: 'اللي بيتسأل من هنا',
                    t: 'قاعدة «ما تكتبش Member of وبس» وقاعدة «اكتب اسم المنظمة كامل من غير اختصار» هما أخص حاجتين في القسمين دول.',
                },
            ],
            stops: [
                {
                    slides: '37-38',
                    title: 'Honors & Awards و Professional Affiliations',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 37 الجوايز. 38 العضويات والأنشطة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'additional',
            label: 'الجزء 11',
            title: 'أقسام إضافية: مهارات، اهتمامات، مراجع، و LinkedIn و GitHub',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 40 بيحط الأقسام الإضافية: مهارات إضافية زي IT واللغات، واهتمامات وأنشطة خارج الدراسة، والمراجع (أسماء وبيانات تواصل أو available on request). وفيه ملاحظة مهمة في آخر السلايد: إن وجود بروفايل LinkedIn و/أو GitHub بيتحسب قيمة مضافة للـ CV.',
                },
                {
                    k: 'table',
                    head: ['القسم الإضافي', 'أمثلة من السلايد'],
                    rows: [
                        ['Additional skills', 'مهارات IT واللغات'],
                        ['Interests / extra curricular', 'اهتمامات وأنشطة خارج الدراسة'],
                        ['References', 'أسماء وبيانات، أو available on request'],
                        ['ملاحظة', 'LinkedIn و GitHub قيمة مضافة'],
                    ],
                    caption: 'سلايد 40.',
                },
            ],
            stops: [
                {
                    slides: '40',
                    title: 'Additional Sections',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد فيه الأقسام التلاتة والملاحظة بتاعة LinkedIn و GitHub.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'layout',
            label: 'الجزء 12',
            title: 'نصائح الشكل: Do و Don’t و Dos و Don’ts',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 42 هو قسم التنسيق (Tips for layout) وفيه أهم أرقام المحاضرة في الجزء ده: صفحتين A4، وخط 11 أو 12، ولون أسود. وباقي الـ Do: سيب مساحة بيضا بس مش كتير، واستخدم النقط بدل البلوكات الكبيرة، وافصل الأقسام بعناوين واضحة، وراجع الإملاء والترقيم والقواعد.',
                },
                {
                    k: 'p',
                    t: 'والـ Don’t في نفس السلايد: ما تحطش كلمة CV أو Curriculum Vitae في العنوان، وما تديش مساحة لحقائق مش مهمة، وما تحشيش الصفحات بتفاصيل.',
                },
                {
                    k: 'p',
                    t: 'السلايد 44 (Resume Dos) بيكرر ويضيف: أفعال (action verbs)، وجمل قصيرة، وسهولة القراءة، والـ CV في حدود صفحة واحدة، وكن صادق وإيجابي (السلبي ينفع يتحول لإيجابي)، وراجع الإملاء والترقيم والقواعد والمعنى. والسلايد بيقول إن الـ CV لازم يتكتب ويتعاد كتابته ويتشيك تاني، وإنه لازم يكون أحسن مستند عندك.',
                },
                {
                    k: 'p',
                    t: 'السلايد 45 (Resume Don’ts) هو أهم سلايد في النصايح: ما تستخدمش ضمائر زي I و me و my، وما تحطش معلومات مش ضرورية، وما تعملش أي تحريف، وما تحطش معلومات شخصية (رقم قومي، سن، نوع، طول/وزن، حالة اجتماعية، صورة)، وما تكذبش في الـ CV لأن ده ممكن يبوّظ مستقبلك كله.',
                },
                {
                    k: 'table',
                    head: ['Do', 'Don’t'],
                    rows: [
                        ['صفحتين A4، خط 11 أو 12، أسود', 'كلمة CV أو Curriculum Vitae في العنوان'],
                        ['مساحة بيضا معقولة', 'مساحة لحقائق مش مهمة'],
                        ['نقط بدل البلوكات', 'حشو الصفحات بتفاصيل'],
                        ['مراجعة الإملاء والترقيم والقواعد', 'ضمائر I / me / my'],
                        ['أفعال وجمل قصيرة', 'معلومات شخصية (رقم قومي، سن، صورة…)'],
                        ['صادق وإيجابي', 'أي تحريف أو كذب'],
                    ],
                    caption: 'سلايد 42 و44 و45 — مجمّعة في جدول واحد.',
                },
                {
                    k: 'note',
                    title: 'تناقض في السلايدات',
                    t: 'السلايد 42 بيقول صفحتين A4، والسلايد 44 بيقول الـ CV في حدود صفحة واحدة. الاتنين في المحاضرة، والشرح تعامل معاها كإرشادين: الطول حسب خبرتك، وما تطولش من غير داعي. لو السؤال جه على رقم، 42 بيقول صفحتين و 44 بيقول صفحة.',
                },
            ],
            stops: [
                {
                    slides: '42-45',
                    title: 'Layout، Resume Dos، Resume Don’ts',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 41 فاصل. 42 التنسيق Do و Don’t. 43 صورة/فاصل. 44 الـ Dos. 45 الـ Don’ts.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'exercises',
            label: 'الجزء 13',
            title: 'تمارين المحاضرة: أنهي صياغة تجذب صاحب العمل',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 47 فيه تمرين بيتسأل بنفس الشكل: متقدم لوظيفة Operations في شركة ألعاب، وثلاث صياغات لنفس الخبرة، ومطلوب تختار اللي تجذب صاحب العمل أكتر:',
                },
                {
                    k: 'table',
                    head: ['الصياغة', 'التقييم'],
                    rows: [
                        ['Managed eight reindeer.', 'أقل واحدة: بتقول المسؤولية بس'],
                        ['Managed eight reindeer to distribute toys around the globe.', 'أحسن: بتضيف الهدف من الشغل'],
                        ['Increased 2009 global gift distribution 60% by successfully hiring, training, and managing eight reindeer to distribute toys around the globe.', 'الصح: فيها فعل قوي ورقم ونتيجة وطريقة'],
                    ],
                    caption: 'سلايد 47 — الإجابة هي التالتة، والسلايد نفسه بيحط علامة صح عليها.',
                    ltr: true,
                },
                {
                    k: 'p',
                    t: 'والدرس اللي السلايد بيوصله: ما تكتبش عملت إيه وبس، اكتب النتيجة اللي وصلت لها. والسلايدات 49 لـ 53 فيها نماذج CV حقيقية ومطلوب تنتقدها، والسلايدات 50-53 عناوينها «Criticize» وصورها نماذج سير ذاتية.',
                },
            ],
            stops: [
                {
                    slides: '47-53',
                    title: 'تمرين الرنة، نماذج CV، والانتقاد',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 47 التمرين وإجابته. 49 نماذج CV. 50-53 صور نماذج مطلوب نقدها بنفس قواعد الأقسام والـ Dos والـ Don’ts.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'assign',
            label: 'الجزء 14',
            title: 'تكليف المحاضرة والمراجع',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 57 فيه تكليف: اكتب CV بتاعك في صفحة واحدة بتقدم فيه على تدريب في الذكاء الاصطناعي في شركة ABC، وأبرز مهاراتك والمشاريع اللي شاركت فيها، وحاول تجذب صاحب العمل من غير ما تبقى فخم زيادة، وسلّم نسخة ورقية المحاضرة الجاية.',
                },
                {
                    k: 'note',
                    title: 'التكليف ده أهم من أي حاجة في المحاضرة',
                    t: 'لو الدكتور بتسأل على التكليف، الشروط اللي في السلايد هي: صفحة واحدة، تدريب AI في ABC، مهارات ومشاريع، ومش فخم زيادة، وورقي في المحاضرة الجاية.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 60 فيه المراجع اللي المحاضرة اتبنت عليها: مركز التوظيف في جامعة UTC، وجامعة York، وورقة «How to write an effective resume» لـ Katie Peterson من Williston State College.',
                },
            ],
            stops: [
                {
                    slides: '57-61',
                    title: 'Assignment والمراجع',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 57 التكليف. 60 المراجع. 61 آخر سلايد.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'المحاضرة بتعرّف الـ CV والـ Resume من أصل الكلمة: مسار الحياة وملخص، والاتنين متخصصين للوظيفة. والـ CV مستند تسويقي بيبيعك لصاحب العمل، وهدفه مقابلة مش وظيفة.',
            'فيه شكلين: تقليدي للوظايف الرسمية، وإبداعي للميديا والتصميم. وصاحب العمل بياخد 15 لـ 20 ثانية كحد أدنى و 45 ثانية كحد أقصى في أول قراءة، وفيه أدوات آلية بتفلتر. وشكل الـ CV نفسه رسالة مخفية عن شخصيتك: مرتب، منظم، من غير أخطاء، وشكله مهني.',
            'الأقسام السبعة بالترتيب: Header، Objective، Education، Experience، Honors & Awards، Professional Affiliations، References. ولكل قسم قواعده: بيانات التواصل فوق، والهدف محدد، والتعليم من الأحدث للأقدم والـ GPA 3.0 فأعلى بيتقرّب لتحت، والخبرة أنواعها واسعة وبتتكتب بأفعال ونتايج، والجوايز والعضويات بالتاريخ وبالأهمية من غير Member of ومن غير اختصارات.',
            'والشكل: صفحتين A4 (أو صفحة واحدة حسب خبرتك)، خط 11-12 أسود، مساحة بيضا، نقط، ومراجعة. وممنوع كلمة CV في العنوان، والضمائر، والمعلومات الشخصية، وأي كذب. والتمرين اللي بيقفل المحاضرة: الصياغة اللي فيها فعل ورقم ونتيجة هي اللي بتجذب صاحب العمل.',
        ],
        terms: [
            { en: 'Curriculum Vitae (CV)', ar: 'من اللاتينية «course of life»: مسار الحياة.' },
            { en: 'Resume', ar: 'من الفرنسية «summary»: ملخص.' },
            { en: 'Tailored', ar: 'مكتوب على مقاس الوظيفة والشركة.' },
            { en: 'Marketing document', ar: 'مستند تسويقي بتبيع بيه نفسك لصاحب العمل.' },
            { en: 'Traditional CV', ar: 'الشكل التقليدي/المهني.' },
            { en: 'Creative CV', ar: 'الشكل الإبداعي، للميديا والفنون والتصميم.' },
            { en: 'Automated tools / ATS', ar: 'أدوات آلية بتفلتر السير الذاتية بالكلمات المفتاحية.' },
            { en: 'Hidden messages', ar: 'الانطباع اللي شكلك بيوصله عن شخصيتك.' },
            { en: 'Header', ar: 'بيانات التواصل في أعلى الصفحة.' },
            { en: 'Objective Statement', ar: 'الهدف الوظيفي: نوع الوظيفة اللي عايزها.' },
            { en: 'Reverse chronological order', ar: 'من الأحدث للأقدم.' },
            { en: 'GPA', ar: 'المعدل التراكمي، ويتكتب لو 3.0 أو أعلى.' },
            { en: 'Action verb', ar: 'فعل قوي بيبدأ بيه كل سطر في الخبرة.' },
            { en: 'Professional Affiliations', ar: 'العضويات والأنشطة المهنية.' },
            { en: 'References', ar: 'المراجع: أسماء وبيانات أو available on request.' },
            { en: 'Proofread', ar: 'مراجعة الإملاء والترقيم والقواعد.' },
            { en: 'Misrepresentation', ar: 'تحريف أو معلومة غير صحيحة في الـ CV.' },
        ],
        equations: [],
        questions: [
            'إيه معنى CV وإيه معنى Resume من أصل الكلمة؟',
            'إيه الهدف الأساسي من الـ CV؟',
            'إيه الفرق بين الـ CV التقليدي والإبداعي، وإمتى ينفع كل واحد؟',
            'كام ثانية بياخدها صاحب العمل في أول قراءة للـ CV؟',
            'إيه الأقسام السبعة للـ CV بالترتيب؟',
            'إيه اللي بيتكتب في الـ Header وفين مكانه؟',
            'إيه الغرض من الـ Objective Statement؟',
            'إزاي بيتكتب الـ GPA وإيه القاعدة في التقريب؟',
            'إيه اللي بيتحسب Experience؟',
            'إيه قواعد كتابة المسؤوليات في قسم الخبرة؟',
            'إيه الـ Dos والـ Don’ts في الشكل؟',
            'إيه اللي بيخلي صياغة الإنجاز أقوى؟',
        ],
        quiz: [
            {
                q: 'كام أقل وقت بياخده صاحب العمل في مراجعة الـ CV؟',
                options: ['5 – 10 ثواني', '15 – 20 ثانية', '30 – 40 ثانية', 'دقيقة'],
                correct: 1,
                why: 'السلايد 14: 15-20 seconds minimum، و 45 seconds maximum.',
            },
            {
                q: 'الهدف الأساسي من الـ CV إيه؟',
                options: ['إنك تاخد الوظيفة', 'إنك تاخد مقابلة', 'إنك تعرض معلوماتك الشخصية', 'إنك تشرح مهاراتك بالتفصيل'],
                correct: 1,
                why: 'السلايد 9: designed to get you an interview, not a job.',
            },
            {
                q: 'أنهي قسم مش من أقسام الـ CV السبعة؟',
                options: ['Header', 'Objective Statement', 'Hobbies and Sports', 'References'],
                correct: 2,
                why: 'الأقسام السبعة: Header، Objective، Education، Experience، Honors & Awards، Professional Affiliations، References. الاهتمامات قسم إضافي مش أساسي.',
            },
            {
                q: 'الـ GPA 3.062 بيتكتب إزاي؟',
                options: ['3.062', '3.1', '3.0', '4.0'],
                correct: 2,
                why: 'السلايد 28: قرّب لأسفل لأقرب عشر، يعني 3.0 مش 3.062.',
            },
            {
                q: 'أنهي واحد بيتحسب Experience حسب السلايد 30؟',
                options: ['الشغل المدفوع بس', 'الشغل الكامل وجزء الوقت والتطوع والتدريب', 'الشغل بعد التخرج بس', 'الشغل في شركة كبيرة بس'],
                correct: 1,
                why: 'السلايد 30: full and part-time jobs، self-employment، volunteer work، practicum، field and cooperative education.',
            },
            {
                q: 'إيه أحسن صياغة لإنجاز في الـ CV؟',
                options: [
                    'Managed eight reindeer.',
                    'Managed eight reindeer to distribute toys around the globe.',
                    'Increased 2009 global gift distribution 60% by hiring, training, and managing eight reindeer.',
                    'Responsible for reindeer.',
                ],
                correct: 2,
                why: 'السلايد 47: الصياغة اللي فيها فعل ورقم ونتيجة هي الصح.',
            },
            {
                q: 'إيه اللي ممنوع في الـ CV حسب السلايد 45؟',
                options: ['الأفعال القوية', 'الضمائر I و me و my', 'أسماء الشركات', 'التواريخ'],
                correct: 1,
                why: 'السلايد 45: Do not use the pronouns such as I, me, my.',
            },
            {
                q: 'السلايد 42 بيقول حجم الخط واللون إيه؟',
                options: ['10 أو 11 وأي لون', '11 أو 12 وأسود', '12 أو 14 وأزرق', 'أي حجم وأسود'],
                correct: 1,
                why: 'السلايد 42: Two A4 pages, print 11 or 12 in black font.',
            },
        ],
    },
};

/**
 * Report Writing lecture 4: Writing a Technical Report. Deck: [RW'26] Lec4_Reports 1 &2.pdf,
 * 94 pages. The lecture is heavy on structure: the 6Cs, the nine sections with their purpose,
 * abstract vs conclusion, front matter and pagination, paragraph unity, tables/figures,
 * equations, fonts, and quoting.
 */
export const rwL04: Lecture = {
    slug: 'l04',
    num: '4',
    titleAr: 'كتابة التقرير التقني — الجزء الأول',
    titleEn: 'Writing a Technical Report (Reports 1 & 2)',
    source: "محاضرة 4 — [RW'26] Lec4_Reports 1 &2.pdf، د. سالي سعد، 94 سلايد. الملف 93 صفحة في الـ PDF، وأرقام السلايدات في الشرح هي الأرقام المطبوعة على الشريحة.",
    slideCount: 94,
    hiddenCount: 0,
    hiddenList: 'مفيش',
    visibleCount: 94,
    minutes: 70,
    sections: [
        {
            id: 'types',
            label: 'المحاضرة 4',
            title: 'أنواع التقارير، والست صفات لأي كتابة كويسة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 4 بيحط خمس أنواع من التقارير: Technical (تقارير مشاريع الكورسات أو مشاريع التخرج)، و Business plans، و Research (تقديم تقنية أو خوارزمية جديدة مع تجارب ونتايج)، و Academic overview (تقديم موضوع علمي من جوانب مختلفة)، و Book report. وآخر السلايد جملة مهمة: «Formats vary slightly» يعني الشكل بيختلف شوية من نوع لنوع.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 5 هو الست صفات اللي بتتسأل زي ما هي، وكلها بتبدأ بحرف C:',
                },
                {
                    k: 'table',
                    head: ['الصفة', 'معناها'],
                    rows: [
                        ['Completeness', 'كل المعلومات المطلوبة موجودة'],
                        ['Correctness', 'المعلومات صحيحة ومرتبطة بالموضوع'],
                        ['Credibility', 'حجتك مدعومة'],
                        ['Clarity', 'مفيش كلام غامض أو ملخبط'],
                        ['Conciseness', 'بتوصل للنقطة على طول'],
                        ['Consideration', 'بتتوقع رد فعل القارئ'],
                    ],
                    caption: 'سلايد 5 — الـ 6Cs.',
                },
                {
                    k: 'key',
                    t: 'الستة كلها C: Completeness، Correctness، Credibility، Clarity، Conciseness، Consideration. سؤال عدّهم أو اختار الناقص بيتكرر.',
                },
            ],
            stops: [
                {
                    slides: '3-5',
                    title: 'أنواع التقارير والـ 6Cs',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 3 فاضي/فاصل. 4 الأنواع الخمسة. 5 الست صفات.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'sections',
            label: 'الجزء 1',
            title: 'تسع أجزاء في التقرير، ووظيفة كل جزء في سؤال واحد',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 6 هو أهم جدول في المحاضرة، لأنه بيربط كل جزء من التقرير بالسؤال اللي بيجاوب عليه. ده اللي بيتسأل منه «إيه وظيفة الـ Abstract» أو «فين بيتكتب إيه»:',
                },
                {
                    k: 'table',
                    head: ['الجزء', 'وظيفته (سؤال السلايد)'],
                    rows: [
                        ['Acknowledgment (اختياري)', 'Who helped me out? مين ساعدني'],
                        ['Abstract', 'What did I do in a nutshell? إيه اللي عملته باختصار'],
                        ['Introduction', 'What is the problem? إيه المشكلة'],
                        ['Materials and Methods', 'How did I solve the problem? إزاي حليتها'],
                        ['Results', 'What did I find out? وصلت لإيه'],
                        ['Discussion', 'What does it mean? يعني إيه'],
                        ['Conclusion', 'What was done? إيه اللي اتعمل'],
                        ['Appendices (اختياري)', 'Extra information معلومات زيادة'],
                        ['References', 'Whose work did I refer to? رجعت لأعمال مين'],
                    ],
                    caption: 'سلايد 6 — الأجزاء التسعة ووظيفة كل واحد.',
                },
                {
                    k: 'note',
                    title: 'اختياري مش معناه مش موجود',
                    t: 'الـ Acknowledgment والـ Appendices مكتوب عليهم optional، لكن الـ Abstract والـ Introduction والـ Materials and Methods والـ Results والـ Discussion والـ Conclusion والـ References أساسيين.',
                },
            ],
            stops: [
                {
                    slides: '6-7',
                    title: 'Sections of Report، ومثال فهرس رسالة دكتوراه',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 6 الجدول. 7 مثال لفهرس رسالة دكتوراه كاملة، عشان تشوف الأجزاء دي مركبة فوق بعض.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'abstract',
            label: 'الجزء 2',
            title: 'الـ Abstract: أهم جزء، وأكتر جزء ليه قواعد',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 9 بيبدأ بجملة قصيرة: «In short, everything goes in the Abstract» يعني كل حاجة بتتقال في الملخص. والسلايد 10 بيفصّل: الـ descriptive abstract بيقول نوع المعلومات اللي في العمل، وبيعرض الموضوع والحاجة للعمل، وبيحدد الأهداف، ولازم فيه كلمات مفتاحية موجودة في النص، والغرض من التقرير، والطرق المستخدمة، ونطاق البحث. وممكن فيه نتايج واستنتاجات. بس ممنوع فيه: مناقشة للنتايج، ولا خلفية طويلة، ولا اقتباسات أو مراجع، ولا اختصارات.',
                },
                {
                    k: 'table',
                    head: ['لازم فيه', 'ممنوع فيه'],
                    rows: [
                        ['كلمات مفتاحية موجودة في النص', 'مناقشة للنتايج'],
                        ['الغرض من التقرير', 'خلفية طويلة'],
                        ['الطرق المستخدمة', 'اقتباسات أو مراجع'],
                        ['نطاق البحث', 'اختصارات (acronyms)'],
                        ['ممكن: النتايج والاستنتاجات', '—'],
                    ],
                    caption: 'سلايد 10 — قايمة اللي لازم واللي ممنوع في الـ Abstract.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 11 بيديك مثال abstract كامل ومحلّل: نظام ملاحة جديد بيرفع دقة رسم آبار البترول عشر مرات (الموضوع والحاجة)، النظام بيستخدم ملاحة ثلاثية المحاور بتحمي الحساسات من الدوران السريع (الهدف)، وبيعالج معلوماته بفلترة كالمان على كمبيوتر في الموقع (التقنية)، ونتايج الاختبار بتقول الدقة في حدود 0.1 متر لكل 100 متر عمق (النتايج)، ودقة أعلى عشر مرات من الأنظمة التقليدية (الاستنتاج). كل جملة في المثال ليها وظيفة، وده اللي بيتطلب منك تعمله.',
                },
                {
                    k: 'p',
                    t: 'السلايد 12 بيقول فايدة الـ Abstract: بيجذب القارئ يقرا المقال كله، وبيساعده يفتكر أهم النتايج، وبيقدم نظرة واضحة على النص الأساسي، وبيحسّن فهرسة المقال. والسلايد 13 بيحط تلات قواعد صارمة: كل حاجة في الـ Abstract لازم تكون موجودة في جسم التقرير، وما تحطش فيه جداول أو أشكال، وما تقتبسش مراجع.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 14 بيقول إزاي تكتبه: التزم بحد الكلمات، واستخدم هيكل مقدمة/جسم/خاتمة، وامشي على ترتيب التقرير، وما تضيفش معلومة جديدة بل بتلخص التقرير. والسلايد 15 بيحط الأخطاء: نتايج غامضة بكلمات زي some و small و very و significant، والكتابة بضمير المتكلم I و We، والزمن المستقبل، وإنك تسيب نتايج مهمة بره، وإنك تحط مراجع.',
                },
                {
                    k: 'table',
                    head: ['الأخطاء (سلايد 15)', 'ليه غلط'],
                    rows: [
                        ['some / small / very / significant', 'نتايج غامضة، لازم رقم'],
                        ['I و We', 'ضمير المتكلم مش مسموح'],
                        ['Future tense', 'التقرير عن شغل اتعمل، مش هيحصل'],
                        ['سيبان نتايج مهمة', 'الملخص لازم يغطي أهم النتايج'],
                        ['مراجع', 'ممنوعة في الملخص'],
                    ],
                    caption: 'سلايد 15 — قايمة الأخطاء، وهي نفسها اللي بتتسأل في سؤال «إيه الغلط في الملخص ده».',
                },
                {
                    k: 'p',
                    t: 'والسلايدين 16 و17 بيعرضوا abstract ضعيف، والسلايد نفسه بيعدّد عيوبه: مكتوب بضمير المتكلم (We explain، We discuss)، وبزمن المستقبل، ومفيش نتايج، وبيوصف تنظيم الورقة بس من غير ما يقول عمل إيه. ده بالظبط عكس قواعد السلايد 10 و15.',
                },
            ],
            stops: [
                {
                    slides: '9-17',
                    title: 'الـ Abstract من أوله لآخره',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 8 فاصل. 9 الفكرة العامة. 10 اللي لازم واللي ممنوع. 11 مثال محلل. 12 الفوايد. 13 التلات قواعد. 14 طريقة الكتابة. 15 الأخطاء. 16 و17 مثال ضعيف وعيوبه.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'intro',
            label: 'الجزء 3',
            title: 'الـ Introduction: خمس خطوات بالترتيب',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايدات 19 لـ 22 بيفككوا المقدمة لخمس خطوات مرقمة، وده ترتيب بيتسأل عنه:',
                },
                {
                    k: 'ol',
                    items: [
                        'قدّم المجال أو السياق: إيه المجال اللي بتكتب فيه، وليه الموضوع مهم أو مثير، وممكن تقدمه بالادعاء بمركزيته أو بالانتقال من العام للخاص.',
                        'لخّص الأبحاث السابقة أو الفهم الحالي: مين كتب في الموضوع، ووصل لإيه، وإيه الفهم الحالي.',
                        'حدد المشكلة: ببيان وجود فجوة، أو طرح سؤال، أو استكمال خط بحث موجود، أو معارضة مقاربة مقبولة.',
                        'قدّم العمل الحالي: الهدف والأهداف، والمنهجية، والنتايج الأساسية، وفوايد العمل.',
                        'قدّم خريطة للتقرير (road map): ترتيب الأقسام الجاية.',
                    ],
                },
                {
                    k: 'p',
                    t: 'والسلايد 23 بيحط مشاكل المقدمة الشائعة: تفاصيل كتير فبتطول، وتكرار كلمات وعبارات وأفكار، وتحديد غير واضح للمشكلة، وتنظيم ضعيف.',
                },
                {
                    k: 'key',
                    t: 'الخريطة (road map) بتتكتب في الـ Introduction، مش في الـ Abstract. ده من أشهر أسئلة التمييز بينهم.',
                },
            ],
            stops: [
                {
                    slides: '19-23',
                    title: 'Introduction: الخمس خطوات والمشاكل',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 18 فاصل. 19 الخطوة 1. 20 الخطوة 2. 21 الخطوة 3. 22 الخطوة 4 و5. 23 المشاكل الشائعة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'conclusion',
            label: 'الجزء 4',
            title: 'الـ Conclusion: يعيد ويوصي، ومش بيضيف',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 25 بيحط محتوى الخاتمة: إعادة تقديم المشروع والحاجة للعمل بس بإيجاز أكتر من المقدمة، وإعادة الهدف والأهداف، وتلخيص المنهج، وتلخيص أهم النتايج والتوصيات، وتوصيات لبحث مستقبلي. وبيقول إن الزمن المستخدم ممكن يكون present perfect أو past.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 26 مثال كامل عن مقارنة تصميمين لكوبري، وبيختار تصميم ويقول ليه، وده شكل الخاتمة الكويسة: قرار واضح مع أسباب.',
                },
                {
                    k: 'p',
                    t: 'السلايد 27 و28 بيحطوا الأخطاء: خاتمة طويلة اوي، وتفاصيل زيادة، وفشل في الكلام على القضايا الأكبر (لازم تحط بحثك في سياقه، يعني ترجع من الخاص للعام)، والبدء بعبارة مستهلكة زي «in conclusion» أو «in summary» أو «in closing»، وإنك تقول النظرية أو المشكلة لأول مرة في الخاتمة، وإنك تجيب فكرة جديدة، والعبارات العاطفية.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 29 لـ 32 بيعرضوا خاتمتين حقيقيتين وبيعدّدوا عيوبهم بالتفصيل: خاتمة بتجيب معلومة جديدة، وخاتمة بتنهي بفكرة اتقالت قبل كده، وخاتمة بتكرر، وخاتمة قصيرة اوي، وخاتمة بتفتح بعبارة زي «I have done my best» وهي مش مناسبة للكتابة الأكاديمية.',
                },
                {
                    k: 'note',
                    title: 'اللي بيتسأل من الخاتمة',
                    t: 'ممنوع فكرة جديدة في الخاتمة، وممنوع عبارة «in conclusion»، والخاتمة بتلخص النتايج والتوصيات، وبتقول كلام عن بحث مستقبلي.',
                },
            ],
            stops: [
                {
                    slides: '25-32',
                    title: 'Conclusion: المحتوى، الأمثلة، والأخطاء',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 24 فاصل. 25 المحتوى. 26 مثال. 27 و28 الأخطاء. 29-32 أمثلة حقيقية وعيوبها.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'vs',
            label: 'الجزء 5',
            title: 'الفرق بين الـ Abstract والـ Conclusion',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 33 جدول مقارنة بين الاتنين، وده من أكتر الحاجات المرشحة لسؤال اختيار من متعدد:',
                },
                {
                    k: 'table',
                    head: ['Abstract', 'Conclusion'],
                    rows: [
                        ['مش جزء من جسم التقرير', 'جزء من جسم التقرير'],
                        ['ملخص قصير لمحتوى التقرير', 'تلخيص للنقط المركزية اللي في الـ Discussion'],
                        ['—', 'فيه العمل المستقبلي والتوصيات'],
                        ['ممنوع فيه جداول وأشكال', 'ممكن فيه جداول وأشكال'],
                        ['بيجذب القارئ وبيديه نظرة عامة', 'بيأكد قيمة العمل وآثاره'],
                    ],
                    caption: 'سلايد 33 — المقارنة زي ما هي في السلايد.',
                },
            ],
            stops: [
                {
                    slides: '33',
                    title: 'Abstract مقابل Conclusion',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد جدول بعمودين. لاحظ: العمل المستقبلي في الخاتمة مش في الملخص، والملخص ممنوع فيه أشكال والخاتمة ممكن.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'exercises',
            label: 'الجزء 6',
            title: 'تمارين المحاضرة: حدد الجزء، املأ الفراغ، وصحح',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايدات 35 لـ 38 فيهم أربع مجموعات (Set 1-4)، كل مجموعة جملتين والمطلوب تحدد كل جملة بتتكتب في أنهي جزء: Abstract أو Introduction أو Conclusion. ده تدريب على نفس المهارة اللي بتيجي في الامتحان:',
                },
                {
                    k: 'table',
                    head: ['الجملة', 'الجزء'],
                    rows: [
                        ['This paper describes the ICPF system… and a study we performed', 'Abstract'],
                        ['In the future, we may learn to ask questions based on hybrid information…', 'Conclusion'],
                        ['However, Car B is recommended as it was found to be more economical…', 'Conclusion'],
                        ['The core of the method is an efficient decision-tree-based recommender algorithm…', 'Introduction'],
                        ['The organization of rest of the paper is as follows… Section 2… Section 3…', 'Introduction'],
                        ['Our process is composed of four steps: patternizing queries…', 'Abstract / Introduction'],
                        ['This lack of previous studies… was the main rationale of this paper…', 'Conclusion'],
                        ['Data mining provides a number of algorithms to obtain profiles of users…', 'Introduction'],
                    ],
                    caption: 'سلايد 35-38 — الإجابات اللي في السلايد نفسه بين قوسين.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 39 و40 فيهم تمرين «املأ الفراغ» بنفس الإجابات: الـ Abstract مش جزء من جسم التقرير، والـ Conclusion ما فيهوش معلومة جديدة، وأنواع التقارير Technical و Research و Business Plans، وممنوع مراجع في الـ Abstract، والناس بتقرا الـ Abstract عشان تتجذب للموضوع، والـ Introduction هي الخريطة، والـ Abstract بيحسّن الفهرسة، والعمل المستقبلي في الـ Conclusion، وتنظيم التقرير في الـ Introduction، والـ Abstract ممنوع فيه أشكال، والـ Conclusion بيلخص الـ Discussion، والـ Introduction بتحدد المشكلة وتلخص الأبحاث السابقة.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 41 خمس جمل True/False وإجاباتها: تبسيط اللغة وعدم محاولة إبهار القارئ بالمفردات (T)، وإدخال فكرة جديدة في الخاتمة (F)، وعدم الاقتباس في المقدمة (F)، والخاتمة بتجذب القارئ للمقال (F، دي وظيفة الملخص)، والعبارات العاطفية مستحبة (F).',
                },
                {
                    k: 'p',
                    t: 'والسلايدين 42 و43 تمرين ترتيب: الترتيب المنطقي للتقرير هو Abstract ثم Introduction ثم Material and Methods ثم Results and Discussion ثم Conclusion، والسلايد 42 بيحطه بالعكس (من الآخر للأول) عشان تتأكد إنك عارف الاتجاه.',
                },
            ],
            stops: [
                {
                    slides: '35-43',
                    title: 'Sets 1-4، املأ الفراغ، T/F، وترتيب الأجزاء',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايدات دي كلها تمارين بإجاباتها في السلايد، وده أكتر جزء بيتسأل منه في الامتحان.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'front',
            label: 'الجزء 7',
            title: 'الـ Front Matter: عنوان وفهرس وترقيم',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 44 بيقسم التقرير التقني لتلاتة: Front Matter و Report Body و Back Matter. الـ Front فيه Title Page و Abstract و Table of Contents و List of Figures/Tables. والـ Body فيه Introduction و Background و Results و Conclusion. والـ Back فيه References و Appendices.',
                },
                {
                    k: 'p',
                    t: 'السلايد 46: صفحة العنوان فيها عنوان التقرير، ومين اتعمل عشانه، ومين عمله، وتاريخ التسليم. والسلايد 47: فهرس المحتويات بيوضح المواضيع اللي في التقرير وإزاي بتتناقش، وأرقام الصفحات اللي كل قسم بيبدأ فيها، وبيستخدم المسافات البادئة (indentation) عشان يبان.',
                },
                {
                    k: 'p',
                    t: 'السلايد 48 هو جدول الترقيم اللي بيتسأل: صفحة العنوان من غير رقم، وبعدها Abstract و Table of Contents و List of Figures و List of Tables و List of Abbreviations كلهم بأرقام رومانية صغيرة (i, ii, iii, iv)، وبعدهم Introduction و Body و Conclusion و References بأرقام عربية (1, 2, 3).',
                },
                {
                    k: 'table',
                    head: ['الجزء', 'الترقيم'],
                    rows: [
                        ['Title Page', 'من غير رقم'],
                        ['Abstract، Table of Contents، List of Figures، List of Tables، List of Abbreviations', 'أرقام رومانية صغيرة i, ii, iii, iv'],
                        ['Introduction، Body، Conclusion، References', 'أرقام عربية 1, 2, 3'],
                    ],
                    caption: 'سلايد 48 — قاعدة الترقيم.',
                },
                {
                    k: 'p',
                    t: 'والسلايدين 49 و50 بيعرضوا نظامين لترقيم الأقسام: decimal (1، 1.1، 1.2) و alphanumeric (A، A.1، B). والسلايدات 51 و52 قواعد العناوين: العنوان يبقى محدد وواضح بذاته ودقيق، ويدخل في سطر واحد، وكل كلمة بحرف كبير (proper case)، وبلاش أدوات التعريف والتنكير زي An، وبلاش علامات ترقيم أو علامات استفهام في العنوان. والأمثلة في السلايد: «Introduction to Windows Vista» صح و«Introduction» غلط، و«Guidelines for Technical Documentation» صح و«Guidelines for technical documentation» غلط، و«White Papers» صح و«What are White Papers?» غلط.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 53: قوايم الأشكال والجداول بتستخدم عشان القارئ يلاقي الصور والرسومات والجداول، والتقارير الطويلة بتحتاج قايمة منفصلة للأشكال وقايمة للجداول.',
                },
            ],
            stops: [
                {
                    slides: '44-53',
                    title: 'Front/Body/Back، صفحة العنوان، الفهرس، الترقيم، العناوين، والقوايم',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 44 التقسيم التلاتي. 46 صفحة العنوان. 47 الفهرس. 48 الترقيم. 49 و50 أنظمة الترقيم. 51 و52 قواعد العناوين. 53 قوايم الأشكال والجداول.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'body',
            label: 'الجزء 8',
            title: 'جسم التقرير: تجميع المعلومات، والفقرة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايدات 55 لـ 58 بتعرض تلات أدوات لتجميع معلوماتك قبل الكتابة: Synthesis Grid و Mind Map و Concept Map. الفكرة إنك تجمّع المصادر والأفكار في شبكة قبل ما تبدأ تكتب، بدل ما تكتب عشوائي.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 59 بيحط شرطين لأي فقرة: Unity يعني الفقرة كلها عن فكرة واحدة، و Coherence يعني نفس الفكرة بتنتقل من جملة لجملة، وممكن الجمل تتبني على نفس الشكل (نفس الزمن)، وتستخدم كلمات انتقال عشان تربط الأفكار.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 60 بيحط هيكل الفقرة في تلات أجزاء: Topic Sentence بتقدم وتقول الفكرة الأساسية، و Development Sentences بتفصّل الفكرة، و Concluding Sentence بتقفل الفقرة وتربطها بالفقرة اللي بعدها. والسلايد 61 بيفصّل شغل الـ Topic Sentence، والسلايد 62 بيحط أنواع الـ Development: وصف، وأمثلة، وتحليل، وتحدي للمعلومات، وإقناع، واستخدام دليل من مصدر.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 63 لـ 67 أمثلة: فقرة كاملة عن البلد فيها Topic و Development و Concluding، وتلات Topic Sentences بيتقيّموا (واحدة فيها تفاصيل كتير، وواحدة بتتكلم عن موضوعين، وواحدة عامة اوي)، وفقرة عن نمو المدن، وفقرة مقارنة بين بلدتين، وفقرة مقارنة بين ولايتين.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 69 و70 أسئلة مراجعة للفقرة: هل كل حاجة في الفقرة ليها علاقة بنفس الفكرة؟ لو لأ، قسّم الفقرة على أكتر من فكرة. ولو أيوه، دوّر على طرق تقسيمها لفقرات أقصر. وهل كل فقرة فيها فكرة جديدة فعلاً؟ وهل الفكرة اتطورت كفاية؟',
                },
            ],
            stops: [
                {
                    slides: '55-70',
                    title: 'Synthesis Grid، Mind Map، Concept Map، والفقرة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 54 فاصل. 55-58 أدوات التجميع. 59 Unity و Coherence. 60-62 هيكل الفقرة. 63-67 أمثلة. 69-70 مراجعة الفقرة.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'tables',
            label: 'الجزء 9',
            title: 'الجداول والأشكال: الترقيم، العنوان، والإشارة',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 72 قواعد الجداول والأشكال: تترقم في سلاسل منفصلة ويفضل مربوطة برقم الفصل (Table 1.1، Figure 2.2)، وعنوانها يبقى معبّر، والتنسيق صح (عنوان الجدول فوق وعنوان الشكل تحت)، ولازم تتشار لها وتتناقش في جسم التقرير، وتتحط بعد أول إشارة ليها على طول، ولو المعلومة متاخدة من مصدر يبقى معاها إشارة للمصدر، والوحدات تبقى واضحة.',
                },
                {
                    k: 'table',
                    head: ['القاعدة', 'التفصيل'],
                    rows: [
                        ['الترقيم', 'سلاسل منفصلة، ومربوطة بالفصل: Table 1.1، Figure 2.2'],
                        ['العنوان', 'معبّر، والجدول عنوانه فوق والشكل عنوانه تحت'],
                        ['المكان', 'بعد أول إشارة ليه في النص'],
                        ['الإشارة', 'لازم تتشار له وتتناقش في الجسم'],
                        ['المصدر', 'إشارة للمصدر لو متاخد أو متعدّل'],
                        ['الوحدات', 'كل الوحدات مكتوبة بوضوح'],
                    ],
                    caption: 'سلايد 72 — قواعد الجداول والأشكال.',
                },
                {
                    k: 'p',
                    t: 'والسلايدين 73 و74 بيدّوا صيغ الإشارة الصح في النص: «Table 4 lists the project benefits…»، و«…several advantages to both the company and its customers (Table 4)»، و«As shown in Table 1, …». وللأشكال: «Figure 2 depicts…»، و«…can be significantly improved (Fig. 2)»، و«As shown in Fig. 2 below…».',
                },
                {
                    k: 'p',
                    t: 'والسلايدين 75 و76 بيدّوا مثال على الفرق بين إنك تحط الشكل وبس، وإنك تحطه وتتكلم عنه: في 76 مكتوب «As can be seen from Figure 2, only 21% of the respondents reported knowing how to administer CPR» وبعدها تعليق على النتيجة وإنها مفاجئة ومقلقة. ده الفرق بين شكل سايبه وشكل بيتناقش.',
                },
            ],
            stops: [
                {
                    slides: '72-76',
                    title: 'قواعد الجداول والأشكال، والإشارة، ومناقشة النتيجة',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 71 فاصل. 72 القواعد. 73-74 صيغ الإشارة. 75-76 المثال والفرق.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'equations',
            label: 'الجزء 10',
            title: 'المعادلات: مكانها ورقمها',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 77 بيحط أربع قواعد للمعادلات: تتوسط الصفحة، ورقمها يبقى بين قوسين على الهامش اليمين، وفي النص تشير ليها بـ Eq. (1) أو equation (1)، ولو التقرير طويل وفيه فصول كتير تترقم كـ chapter#.Equation#. والمثال في السلايد: Dpc = α Dup + β Duc مكتوبة في النص ورقمها (1) على اليمين.',
                },
            ],
            stops: [
                {
                    slides: '77',
                    title: 'Equations',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد فيه القواعد الأربعة والمثال.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'style',
            label: 'الجزء 11',
            title: 'التنسيق: خطوط، وجداول مقابل أشكال',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 79: استخدم خطوط واضحة زي Times New Roman أو Arial، وبلاش Comic Sans أو Algerian، وما تستخدمش أكتر من خط واحد في المستند، واستخدم العريض لعناوين الأقسام، واستخدم المساحة البيضا عشان تحسّن عرض المعلومة.',
                },
                {
                    k: 'p',
                    t: 'والسلايدات 80 لـ 84 بتحط إمتى تستخدم جدول وإمتى شكل وإمتى نص: الجدول لما يكون عندك أرقام كتير ودقيقة في مساحة صغيرة (السلايد 80)، أو لما تقارن قيم أو خصايص بين حاجات مرتبطة (81)، أو لما توضح وجود أو غياب خصايص معينة (82). والشكل لما يكون الاتجاه العام والعلاقات أهم من الأرقام نفسها، أو لتلخيص النتايج، أو لشرح تسلسل أحداث، أو لرسم معمارية مشروع (83). والنص لما ميكونش عندك بيانات كتير، أو لما الجدول هيطلع بعمودين أو أقل (84).',
                },
                {
                    k: 'table',
                    head: ['إمتى جدول', 'إمتى شكل', 'إمتى نص'],
                    rows: [
                        ['أرقام كتير ودقيقة في مساحة صغيرة', 'الاتجاه والعلاقات أهم من الأرقام', 'مفيش بيانات كتير'],
                        ['مقارنة قيم بين حاجات مرتبطة', 'تلخيص نتايج', 'الجدول هيطلع بعمودين أو أقل'],
                        ['توضيح وجود/غياب خصايص', 'تسلسل أحداث أو معمارية مشروع', '—'],
                    ],
                    caption: 'سلايد 80-84 — قواعد اختيار الشكل.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 85 بيديك مقياس أحجام الخط: 48 للبوسترات، 36 لشرائح العرض، 24 و18 للعناوين، 14 و12 للنص، و10 و8 للحواشي.',
                },
                {
                    k: 'table',
                    head: ['الحجم', 'الاستخدام'],
                    rows: [
                        ['48', 'بوستر'],
                        ['36', 'سلايدات العرض'],
                        ['24 / 18', 'عناوين'],
                        ['14 / 12', 'النص'],
                        ['10 / 8', 'حواشي'],
                    ],
                    caption: 'سلايد 85 — أحجام الخط.',
                    ltr: true,
                },
            ],
            stops: [
                {
                    slides: '79-85',
                    title: 'الخطوط، اختيار الجداول/الأشكال/النص، وأحجام الخط',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 78 فاصل. 79 الخطوط. 80-84 إمتى جدول وإمتى شكل. 85 أحجام الخط.',
                        },
                    ],
                },
            ],
        },
        {
            id: 'quoting',
            label: 'الجزء 12',
            title: 'الاقتباس (Quoting)',
            blocks: [
                {
                    k: 'p',
                    t: 'السلايد 87 بيعرّف الاقتباس: إنك تاخد الكلام الحرفي من المصدر الأصلي، وبتستخدمه لما تكون طريقة المؤلف الأصلي في التعبير عن الفكرة هي أفضل طريقة توصّل النقطة اللي انت عايزها.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 88 بيديك مثال على الطريقة الصح: تعرّف المصدر وتقتبس منه، زي: «Milan Kundera, in his book The Art of the Novel, suggests that…» وبعدها الاقتباس بين علامات تنصيص.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 89 بيحط قاعدة التعديل: لو غيّرت كلمات من المصدر لازم توضح إنك عملت كده، بس خد بالك ما تغيّرش كلمات كتير عشان ما تغيّرش المعنى، وسيب بس اللي ليه علاقة مباشرة بأفكارك.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 90 عن الاقتباسات الطويلة: غيّر الخط لخط أصغر بشكل ملحوظ، واعمل مسافة بادئة من الناحيتين، وما تستخدمش علامات تنصيص للاقتباس كله، وسيب مسافة قبله وبعده.',
                },
                {
                    k: 'p',
                    t: 'والسلايد 92 جدول بيلخص إيه اللي لازم وإيه اللي ممنوع وإيه اللي مش مطلوب: النص الحرفي وعلامات التنصيص لازمين في الاقتباس وممنوعين في التلخيص وإعادة الصياغة، ورقم الصفحة لازم في الاقتباس ومش مطلوب في التلخيص، واسم المؤلف والسنة لازمين في الاقتباس، وأفكارك وكلماتك وتركيبك انت مش مطلوبين في الاقتباس لأنك بتاخد كلام غيرك.',
                },
                {
                    k: 'note',
                    title: 'الفرق اللي بيتسأل',
                    t: 'الاقتباس = نص حرفي + علامات تنصيص + صفحة. التلخيص وإعادة الصياغة = كلامك انت، من غير علامات تنصيص، ورقم الصفحة مش مطلوب.',
                },
            ],
            stops: [
                {
                    slides: '87-92',
                    title: 'Quoting: التعريف والطريقة والاقتباس الطويل',
                    blocks: [
                        {
                            k: 'p',
                            t: 'السلايد 86 فاصل. 87 التعريف. 88 مثال. 89 التعديل. 90 الاقتباس الطويل. 92 جدول الاقتباس والتلخيص.',
                        },
                    ],
                },
            ],
        },
    ],
    review: {
        summary: [
            'المحاضرة دي بتفك التقرير التقني لهيكل. البداية إن التقرير ممكن يكون Technical أو Business plan أو Research أو Academic overview أو Book report، وإن أي كتابة كويسة فيها ست صفات: اكتمال، صحة، مصداقية، وضوح، اختصار، ومراعاة القارئ.',
            'التقرير تسع أجزاء، وكل جزء بيجاوب على سؤال: الملخص بيقول عملت إيه، والمقدمة بتقول المشكلة، والطرق بتقول حليتها إزاي، والنتايج بتقول وصلت لإيه، والمناقشة بتقول يعني إيه، والخاتمة بتقول اتعمل إيه، والمراجع بتقول رجعت لمين.',
            'الملخص ليه أكتر قواعد: ممنوع فيه مراجع ولا أشكال ولا جداول ولا اختصارات ولا مناقشة نتايج، وبيتكتب بزمن ماضي وضمير غير متكلم، وكل حاجة فيه لازم تكون في الجسم. والخاتمة بتعيد بإيجاز وتوصي، وممنوع فيها فكرة جديدة أو عبارة «in conclusion»، والعمل المستقبلي فيها مش في الملخص.',
            'والجزء التاني من المحاضرة عن الشكل: صفحة عنوان وفهرس وترقيم روماني للتمهيدي وعربي للباقي، وعناوين محددة في سطر واحد بحروف كبيرة من غير أدوات تعريف، وفقرة ليها Unity و Coherence وبتلاتة أجزاء، وجداول وأشكال مربوطة بالفصل وبيتشار لها وتتناقش، ومعادلات متوسطة ومرقمة على اليمين، وخطوط واضحة وأحجام معروفة، واقتباس بيتكتب بعلامات تنصيص ورقم صفحة.',
        ],
        terms: [
            { en: 'Completeness', ar: 'اكتمال المعلومات.' },
            { en: 'Correctness', ar: 'صحة المعلومات.' },
            { en: 'Credibility', ar: 'مصداقية الحجة ودعمها.' },
            { en: 'Clarity', ar: 'الوضوح وعدم الغموض.' },
            { en: 'Conciseness', ar: 'الاختصار والوصول للنقطة.' },
            { en: 'Consideration', ar: 'مراعاة رد فعل القارئ.' },
            { en: 'Abstract', ar: 'ملخص التقرير: مش جزء من الجسم، وممنوع فيه مراجع وأشكال.' },
            { en: 'Descriptive abstract', ar: 'ملخص بيوصف نوع المعلومات في العمل.' },
            { en: 'Road map', ar: 'خريطة الأقسام، وبتتكتب في الـ Introduction.' },
            { en: 'Conclusion', ar: 'الخاتمة: تلخيص وتوصيات وعمل مستقبلي، وممنوع فيها فكرة جديدة.' },
            { en: 'Front Matter', ar: 'Title Page و Abstract و TOC و List of Figures/Tables.' },
            { en: 'Back Matter', ar: 'References و Appendices.' },
            { en: 'Roman numerals', ar: 'ترقيم الأجزاء التمهيدية i, ii, iii.' },
            { en: 'Decimal / Alphanumeric numbering', ar: 'نظامين لترقيم الأقسام: 1.1 و A.1.' },
            { en: 'Proper case', ar: 'كل كلمة في العنوان بحرف كبير.' },
            { en: 'Unity', ar: 'الفقرة كلها عن فكرة واحدة.' },
            { en: 'Coherence', ar: 'انتقال الفكرة من جملة لجملة وكلمات الانتقال.' },
            { en: 'Topic sentence', ar: 'الجملة اللي بتقدم الفكرة الأساسية في الفقرة.' },
            { en: 'Synthesis grid / Mind map / Concept map', ar: 'أدوات لتجميع المعلومات قبل الكتابة.' },
            { en: 'Caption position', ar: 'عنوان الجدول فوق وعنوان الشكل تحت.' },
            { en: 'Quoting', ar: 'نقل نص حرفي بعلامات تنصيص ورقم صفحة.' },
            { en: 'Paraphrase', ar: 'إعادة صياغة بكلماتك من غير علامات تنصيص.' },
        ],
        equations: [
            {
                name: 'ترقيم المعادلات',
                formula: 'Dpc = α Dup + β Duc      (1)',
                symbols: [
                    { sym: '(1)', mean: 'رقم المعادلة بين قوسين على الهامش اليمين' },
                    { sym: 'Eq. (1)', mean: 'طريقة الإشارة للمعادلة في النص' },
                ],
                when: 'لما تحط معادلة في التقرير، في أي قسم.',
                example: 'المعادلة دي في السلايد 77 مكتوبة في وسط الصفحة ورقمها (1) على اليمين.',
            },
        ],
        questions: [
            'إيه الست صفات اللي لازم تكون في أي كتابة كويسة؟',
            'عدّد أجزاء التقرير التسعة، وإيه السؤال اللي كل جزء بيجاوبه؟',
            'إيه اللي ممنوع في الـ Abstract؟',
            'إيه الخمس خطوات اللي بتتبني بيها الـ Introduction؟',
            'إيه الفرق بين الـ Abstract والـ Conclusion؟',
            'إيه الترقيم المستخدم للأجزاء التمهيدية، وإيه المستخدم للباقي؟',
            'إيه قواعد العنوان في السلايد 51 و52؟',
            'إيه الفرق بين Unity و Coherence؟',
            'إيه شروط الجداول والأشكال، وفين عنوان الجدول وفين عنوان الشكل؟',
            'إمتى تستخدم جدول وإمتى شكل وإمتى نص؟',
            'إيه قواعد الاقتباس الطويل؟',
        ],
        quiz: [
            {
                q: 'أنهي واحد مش من الست صفات (6Cs)؟',
                options: ['Completeness', 'Creativity', 'Credibility', 'Conciseness'],
                correct: 1,
                why: 'الستة: Completeness، Correctness، Credibility، Clarity، Conciseness، Consideration.',
            },
            {
                q: 'الـ Abstract بيجاوب على أنهي سؤال؟',
                options: ['What is the problem?', 'What did I do in a nutshell?', 'What does it mean?', 'Whose work did I refer to?'],
                correct: 1,
                why: 'سلايد 6: Abstract = What did I do in a nutshell، والمشكلة للمقدمة والمراجع للـ References.',
            },
            {
                q: 'إيه اللي ممنوع في الـ Abstract؟',
                options: ['الكلمات المفتاحية', 'الغرض من التقرير', 'المراجع والجداول والأشكال', 'نطاق البحث'],
                correct: 2,
                why: 'سلايد 13 و10: ممنوع مراجع، وممنوع جداول أو أشكال، وممنوع اختصارات.',
            },
            {
                q: 'العمل المستقبلي (future work) بيتكتب فين؟',
                options: ['Abstract', 'Introduction', 'Conclusion', 'Results'],
                correct: 2,
                why: 'سلايد 33: الخاتمة فيها future work والتوصيات، والملخص لأ.',
            },
            {
                q: 'الأجزاء التمهيدية (Abstract و TOC) بتترقم إزاي؟',
                options: ['1, 2, 3', 'i, ii, iii', 'A, B, C', 'من غير ترقيم'],
                correct: 1,
                why: 'سلايد 48: أرقام رومانية صغيرة للتمهيدي، وعربية للـ Introduction وما بعده.',
            },
            {
                q: 'عنوان الجدول بيتحط فين؟',
                options: ['تحت الجدول', 'فوق الجدول', 'في الهامش', 'في الفهرس بس'],
                correct: 1,
                why: 'سلايد 72: title for tables above and for figures below.',
            },
            {
                q: 'إمتى تستخدم نص بدل جدول؟',
                options: [
                    'لما يكون عندك أرقام كتير',
                    'لما الجدول هيطلع بعمودين أو أقل',
                    'لما تقارن بين حاجتين',
                    'لما تلخص نتايج',
                ],
                correct: 1,
                why: 'سلايد 84: النص لما مفيش بيانات كتير أو الجدول هيبقى بعمودين أو أقل.',
            },
            {
                q: 'إيه اللي مطلوب في الاقتباس ومش مطلوب في إعادة الصياغة؟',
                options: ['اسم المؤلف والسنة', 'علامات التنصيص ورقم الصفحة', 'تركيبك انت', 'أفكارك'],
                correct: 1,
                why: 'سلايد 92: علامات التنصيص ورقم الصفحة لازمين في الاقتباس، ومش مطلوبين في التلخيص وإعادة الصياغة.',
            },
        ],
    },
};
