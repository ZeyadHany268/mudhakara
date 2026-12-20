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
    source: "محاضرة 1 — [RW'26] Lec1_Soft Skills.pdf، د. سالي سعد، 53 سلايد",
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
                    t: 'النصيحة السادسة هي الوحيدة اللي السلايد فصّلها بأرقام. السلايد 37 بيقول إن القاعدة الاسترشادية إن الجملة ما تعديش 10 لـ 15 كلمة، وما تنزلش تحت 7 كلمات، وما تتجاوزش الحد الأقصى المقبول وهو 20 كلمة. وبعدين بيديك مثال جملة طويلة أوي عشان تشوف الفرق، وبعدها جمل قصيرة أوي ويقول إنها سهلة بس شكلها رخيص ومقطوعة النفس ومخليّة القارئ مش مرتاح.',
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
                        ['1. Dead weight words and phrases', 'C — As it is well known, As it has been shown, It can be regarded that, It should be emphasized that'],
                        ['2. Empty words and phrases', 'E — basic principles of, methodologic, important'],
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
