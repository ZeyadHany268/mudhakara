import type { Lesson } from '../lesson-types';

export const saadL03: Lesson = {
    "slug": "l03",
    "num": "3",
    "titleAr": "هندسة المتطلبات (١): الأنواع، الـ FR والـ NFR، والـ Elicitation",
    "titleEn": "Lecture 3 — Requirements Engineering I",
    "source": "شرح كامل من محادثة ChatGPT اللي زياد بعتها (لينك 3 من 3)، مبني على سلايدات محاضرة SAAD 3 — Requirements Engineering I",
    "builtFrom": "من محادثة ChatGPT على سلايدات المحاضرة",
    "sourceGaps": [
        "الشرح جه من محادثة ChatGPT مش من ملف المحاضرة: ملف السلايدات ماتفتحش في الشغل ده، فأي حاجة في السلايد ومش في الشرح مش موجودة هنا.",
        "الرسومات (شجرة تصنيف المتطلبات، الـ Mind Map، الـ Stakeholder Map والمصفوفة) كانت أشكال في المحادثة؛ اتحولت هنا لجداول ونص.",
        "بعض الإجابات في آخر المحاضرة (أسئلة Slide 52) مكتوبة كـ \"إجابة مقترحة\" في المحادثة، مش إجابة رسمية من الدكتور."
    ],
    "slides": 52,
    "minutes": 80,
    "intro": "المحاضرة دي عن أهم حاجة في المشروع كله: المتطلبات. يعني إيه Requirement، وإيه أنواعه الأربعة Business, Stakeholder, Solution, Transition، وإيه الفرق بين Functional وNon-Functional، وإزاي تكتب متطلب واضح وقابل للاختبار، وإزاي تجمع المتطلبات من الناس Elicitation وتدير تعاون الـ Stakeholders، وإزاي تعمل Persona تعرف بيها مين المستخدم فعلًا، وفي الآخر بتحل تمرينين كاملين: E-commerce وHospital.",
    "concepts": [
        {
            "id": "c01",
            "title": "What is a Requirement?",
            "blocks": [
                {
                    "k": "stage",
                    "t": "يعني إيه Requirement؟"
                },
                {
                    "k": "p",
                    "t": "الـ Requirement هو تمثيل واضح لاحتياج Need معين."
                },
                {
                    "k": "p",
                    "t": "بمعنى إن العميل عنده مشكلة أو محتاج حاجة، وإحنا بنحوّل الاحتياج ده لمطلب يقدر فريق التطوير ينفذه."
                },
                {
                    "k": "key",
                    "t": "الـ Requirement بيركز على:"
                },
                {
                    "k": "p",
                    "t": "ما القيمة التي سيحصل عليها المستخدم أو المؤسسة لو نفذنا هذا المطلب؟"
                },
                {
                    "k": "p",
                    "t": "المتطلب ممكن يعرّف أربع حاجات:"
                },
                {
                    "k": "ol",
                    "items": [
                        "**Feature:** خاصية لازم تكون موجودة في السيستم."
                    ]
                },
                {
                    "k": "ul",
                    "items": [
                        "مثال: المستخدم يقدر يدخل على ملفاته من خلال Cloud Access."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "**Function:** وظيفة السيستم لازم ينفذها."
                    ]
                },
                {
                    "k": "ul",
                    "items": [
                        "مثال: السيستم يحسب إجمالي المدخرات Calculate Savings."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "**Fact:** حقيقة أو قاعدة لازم السيستم يلتزم بيها."
                    ]
                },
                {
                    "k": "ul",
                    "items": [
                        "مثال: السيستم يلتزم بالقوانين واللوائح."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "**Quality:** صفة أو مستوى جودة لازم السيستم يحققه."
                    ]
                },
                {
                    "k": "ul",
                    "items": [
                        "مثال: السيستم يفتح الملف خلال ثانية واحدة."
                    ]
                },
                {
                    "k": "note",
                    "title": "خد بالك:",
                    "t": "الـ Requirement مش شرط يكون وظيفة؛ ممكن يكون خاصية أو قاعدة أو مستوى جودة.",
                    "tone": "warning"
                }
            ],
            "fix": "الـ Requirement مش وظيفة بس؛ ممكن يكون خاصية أو قاعدة أو مستوى جودة، وكل متطلب لازم يكون واضح ومحدد."
        },
        {
            "id": "c02",
            "title": "Requirement Classification Scheme",
            "blocks": [
                {
                    "k": "p",
                    "t": "يعني تصنيف المتطلبات."
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتقسم المتطلبات إلى أربعة أنواع رئيسية:"
                },
                {
                    "k": "p",
                    "t": "Requirement Classification"
                },
                {
                    "k": "p",
                    "t": "**Requirements**"
                },
                {
                    "k": "p",
                    "t": "**Business**"
                },
                {
                    "k": "p",
                    "t": "Why?"
                },
                {
                    "k": "p",
                    "t": "**Stakeholder**"
                },
                {
                    "k": "p",
                    "t": "What do they need?"
                },
                {
                    "k": "p",
                    "t": "**Solution**"
                },
                {
                    "k": "p",
                    "t": "What must it do?"
                },
                {
                    "k": "p",
                    "t": "**Transition**"
                },
                {
                    "k": "p",
                    "t": "How to move?"
                },
                {
                    "k": "stage",
                    "t": "أولًا: Business Requirements"
                },
                {
                    "k": "p",
                    "t": "**تعريف:**"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات التي بتحدد الأهداف العامة للمشروع High-Level Goals and Objectives."
                },
                {
                    "k": "p",
                    "t": "بتجاوب على السؤال:"
                },
                {
                    "k": "key",
                    "t": "WHY IS THE PROJECT NEEDED?"
                },
                {
                    "k": "p",
                    "t": "يعني: إحنا بنعمل المشروع ده ليه؟"
                },
                {
                    "k": "p",
                    "t": "مين بيحددها؟"
                },
                {
                    "k": "p",
                    "t": "غالبًا الإدارة العليا Executive Levels."
                },
                {
                    "k": "p",
                    "t": "وبيتم توثيقها في مستند اسمه:"
                },
                {
                    "k": "key",
                    "t": "BRD = Business Requirements Document"
                },
                {
                    "k": "stage",
                    "t": "مثال"
                },
                {
                    "k": "p",
                    "t": "شركة عندها متجر إلكتروني وعايزة تزود مبيعاتها."
                },
                {
                    "k": "p",
                    "t": "Business Requirement:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Increase company sales by 30%.",
                        "Improve customer satisfaction.",
                        "Expand the business to international markets."
                    ]
                },
                {
                    "k": "p",
                    "t": "كل دي أهداف للمشروع، مش وظائف مباشرة في السيستم."
                },
                {
                    "k": "stage",
                    "t": "ثانيًا: Stakeholder Requirements"
                },
                {
                    "k": "p",
                    "t": "**تعريف:**"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات اللي بتعبّر عن احتياجات ورغبات الأشخاص اللي ليهم علاقة بالسيستم Stakeholders."
                },
                {
                    "k": "p",
                    "t": "يعني المستخدمين أو المديرين أو العملاء أو الموظفين."
                },
                {
                    "k": "p",
                    "t": "وظيفتها إنها تكون حلقة وصل بين:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Business Requirements.",
                        "Solution Requirements."
                    ]
                },
                {
                    "k": "note",
                    "title": "مهم جدًا: What is needed, not How to achieve.",
                    "t": "",
                    "tone": "warning"
                },
                {
                    "k": "p",
                    "t": "يعني بنحدد الشخص محتاج إيه، مش هننفذه إزاي."
                },
                {
                    "k": "stage",
                    "t": "مثال"
                },
                {
                    "k": "p",
                    "t": "في متجر إلكتروني:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Customer needs to search for products.",
                        "Customer needs to track orders.",
                        "Administrator needs to manage products.",
                        "Customer needs to pay online."
                    ]
                },
                {
                    "k": "p",
                    "t": "دي Stakeholder Requirements؛ لأنها بتعبر عن احتياجات الأطراف المختلفة."
                },
                {
                    "k": "stage",
                    "t": "ثالثًا: Solution Requirements"
                },
                {
                    "k": "p",
                    "t": "**تعريف:**"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات اللي بتحدد الخصائص والتفاصيل اللي لازم تكون موجودة في الحل Solution."
                },
                {
                    "k": "p",
                    "t": "يعني بنحوّل احتياجات المستخدم لمتطلبات محددة للسيستم."
                },
                {
                    "k": "p",
                    "t": "بتنقسم إلى:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Functional Requirements.",
                        "Non-Functional Requirements."
                    ]
                },
                {
                    "k": "stage",
                    "t": "مثال"
                },
                {
                    "k": "p",
                    "t": "Customer needs to know the total price."
                },
                {
                    "k": "p",
                    "t": "Solution Requirement:"
                },
                {
                    "k": "p",
                    "t": "The system shall calculate total charges including delivery costs and taxes."
                },
                {
                    "k": "p",
                    "t": "مثال تاني:"
                },
                {
                    "k": "p",
                    "t": "The system shall not ship goods to customers with overdue accounts."
                },
                {
                    "k": "stage",
                    "t": "إزاي بنمثل Solution Requirements؟"
                },
                {
                    "k": "p",
                    "t": "ممكن نستخدم:"
                },
                {
                    "k": "ul",
                    "items": [
                        "List of functions.",
                        "List of data elements.",
                        "Process diagrams.",
                        "Use Cases.",
                        "Prototypes.",
                        "Activity Diagrams."
                    ]
                },
                {
                    "k": "stage",
                    "t": "رابعًا: Transition Requirements"
                },
                {
                    "k": "p",
                    "t": "**تعريف:**"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات اللي بتحدد إيه اللي محتاجينه علشان ننقل من النظام الحالي إلى النظام الجديد."
                },
                {
                    "k": "p",
                    "t": "يعني:"
                },
                {
                    "k": "p",
                    "t": "**AS-IS → TO-BE**"
                },
                {
                    "k": "ul",
                    "items": [
                        "AS-IS: الوضع الحالي.",
                        "TO-BE: الوضع المستقبلي بعد تنفيذ النظام."
                    ]
                },
                {
                    "k": "p",
                    "t": "دي متطلبات مؤقتة Temporary، ومش بتكون مطلوبة بعد ما السيستم الجديد يستقر ويشتغل."
                },
                {
                    "k": "stage",
                    "t": "أمثلة المحاضرة"
                },
                {
                    "k": "ol",
                    "items": [
                        "Sales personnel must attend a 2-day training program before using the new system."
                    ]
                },
                {
                    "k": "p",
                    "t": "يعني الموظفين لازم يحضروا تدريب لمدة يومين قبل استخدام النظام الجديد."
                },
                {
                    "k": "ol",
                    "items": [
                        "All existing customer data will be maintained in both the old and new database formats until the end of the first quarter."
                    ]
                },
                {
                    "k": "p",
                    "t": "يعني بيانات العملاء هتفضل موجودة بالنظامين القديم والجديد خلال فترة الانتقال."
                },
                {
                    "k": "stage",
                    "t": "أمثلة إضافية"
                },
                {
                    "k": "ul",
                    "items": [
                        "نقل بيانات العملاء من النظام القديم للجديد.",
                        "تدريب الموظفين على النظام الجديد.",
                        "تشغيل النظام القديم والجديد معًا لفترة مؤقتة."
                    ]
                },
                {
                    "k": "p",
                    "t": "**الفرق بينهم في الامتحان**"
                },
                {
                    "k": "table",
                    "head": [
                        "النوع",
                        "السؤال الأساسي"
                    ],
                    "rows": [
                        [
                            "Business",
                            "Why?"
                        ],
                        [
                            "Stakeholder",
                            "What does the stakeholder need?"
                        ],
                        [
                            "Solution",
                            "What must the system do?"
                        ],
                        [
                            "Transition",
                            "What is needed to move to the new system?"
                        ]
                    ]
                }
            ],
            "fix": "أربعة أنواع: Business (ليه)، Stakeholder (محتاج إيه)، Solution (السيستم يعمل إيه)، Transition (إزاي ننتقل)."
        },
        {
            "id": "c03",
            "title": "Functional and Non-Functional Requirements",
            "blocks": [
                {
                    "k": "p",
                    "t": "من أهم أجزاء المحاضرة، ولازم تكون فاهم الفرق بينهم كويس جدًا."
                },
                {
                    "k": "stage",
                    "t": "أولًا: Functional Requirements FR"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات اللي بتحدد الخدمات والوظائف اللي السيستم لازم يقدمها."
                },
                {
                    "k": "p",
                    "t": "يعني:"
                },
                {
                    "k": "key",
                    "t": "What should the system DO?"
                },
                {
                    "k": "p",
                    "t": "بتحدد:"
                },
                {
                    "k": "ul",
                    "items": [
                        "السيستم هيعمل إيه؟",
                        "هيستقبل إيه من المستخدم؟",
                        "هيتصرف إزاي مع المدخلات المختلفة؟",
                        "إيه الحاجات اللي ممنوع يعملها؟"
                    ]
                },
                {
                    "k": "stage",
                    "t": "أمثلة"
                },
                {
                    "k": "p",
                    "t": "في نظام مستشفى:"
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall allow doctors to add patient records.",
                        "The system shall allow patients to book appointments.",
                        "The system shall generate patient reports.",
                        "The system shall allow users to cancel appointments."
                    ]
                },
                {
                    "k": "p",
                    "t": "كل دي Functional Requirements؛ لأنها وظائف السيستم."
                },
                {
                    "k": "stage",
                    "t": "ثانيًا: Non-Functional Requirements NFR"
                },
                {
                    "k": "p",
                    "t": "هي المتطلبات اللي بتحدد القيود والصفات والجودة الخاصة بالسيستم."
                },
                {
                    "k": "p",
                    "t": "يعني:"
                },
                {
                    "k": "key",
                    "t": "HOW WELL should the system work?"
                },
                {
                    "k": "p",
                    "t": "بتحدد السيستم هيشتغل بكفاءة قد إيه."
                },
                {
                    "k": "p",
                    "t": "زي:"
                },
                {
                    "k": "ul",
                    "items": [
                        "السرعة Performance.",
                        "الأمان Security.",
                        "سهولة الاستخدام Usability.",
                        "الاعتمادية Reliability.",
                        "التوافر Availability."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أمثلة"
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall respond within 2 seconds.",
                        "The system shall be available 99.9% of the time.",
                        "The system shall encrypt sensitive user data.",
                        "The system shall support 10,000 concurrent users."
                    ]
                },
                {
                    "k": "p",
                    "t": "كل دي Non-Functional Requirements."
                },
                {
                    "k": "stage",
                    "t": "مقارنة مهمة جدًا"
                },
                {
                    "k": "table",
                    "head": [
                        "Functional",
                        "Non-Functional"
                    ],
                    "rows": [
                        [
                            "وظيفة السيستم",
                            "جودة أو قيد على السيستم"
                        ],
                        [
                            "What does it do?",
                            "How well does it work?"
                        ],
                        [
                            "Search for products",
                            "Search within 2 seconds"
                        ],
                        [
                            "Book an appointment",
                            "Available 99.9%"
                        ],
                        [
                            "Generate reports",
                            "Generate reports securely"
                        ],
                        [
                            "Cancel a ticket",
                            "Response within 1 second"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "ملحوظة مهمة:",
                    "t": "أحيانًا الـ NFR بيكون مؤثر على السيستم كله، مش على وظيفة واحدة فقط.",
                    "tone": "warning"
                }
            ],
            "fix": "Functional = السيستم بيعمل إيه، وNon-Functional = بيشتغل بكفاءة إيه."
        },
        {
            "id": "c04",
            "title": "Mentcare System – Functional Requirements",
            "blocks": [
                {
                    "k": "p",
                    "t": "المحاضرة بتعرض مثال اسمه Mentcare System، وهو نظام لإدارة خدمات الرعاية الصحية النفسية."
                },
                {
                    "k": "p",
                    "t": "فيه أمثلة للـ Functional Requirements:"
                },
                {
                    "k": "ol",
                    "items": [
                        "A user shall be able to search the appointments lists for all clinics."
                    ]
                },
                {
                    "k": "p",
                    "t": "يعني المستخدم يقدر يبحث في قوائم المواعيد لكل العيادات."
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day."
                    ]
                },
                {
                    "k": "p",
                    "t": "يعني السيستم ينشئ كل يوم قائمة بالمرضى المتوقع حضورهم لكل عيادة."
                },
                {
                    "k": "ol",
                    "items": [
                        "Each staff member using the system shall be uniquely identified by his or her 8-digit employee number."
                    ]
                },
                {
                    "k": "p",
                    "t": "يعني كل موظف لازم يكون له رقم تعريفي مكوّن من 8 أرقام."
                },
                {
                    "k": "p",
                    "t": "الثلاثة Functional Requirements؛ لأنهم بيحددوا سلوك أو وظيفة أو قاعدة تشغيلية مطلوبة من السيستم."
                }
            ],
            "fix": "مثال Mentcare بيوضح إزاي المتطلبات بتتكتب من سيناريو مستخدم حقيقي، مش من فراغ."
        },
        {
            "id": "c05",
            "title": "Requirements Imprecision",
            "blocks": [
                {
                    "k": "p",
                    "t": "يعني عدم الدقة أو الغموض في كتابة المتطلبات."
                },
                {
                    "k": "p",
                    "t": "المشكلة إن الـ Requirement لو مش مكتوب بوضوح، ممكن المستخدم والمبرمج يفهموه بطريقتين مختلفتين."
                },
                {
                    "k": "stage",
                    "t": "مثال المحاضرة"
                },
                {
                    "k": "p",
                    "t": "عندنا Requirement:"
                },
                {
                    "k": "p",
                    "t": "A user shall be able to search the appointments lists for all clinics."
                },
                {
                    "k": "p",
                    "t": "المستخدم يقصد:"
                },
                {
                    "k": "p",
                    "t": "يبحث عن اسم المريض في كل المواعيد الموجودة في جميع العيادات مرة واحدة."
                },
                {
                    "k": "p",
                    "t": "لكن المطور فهم:"
                },
                {
                    "k": "p",
                    "t": "المستخدم يختار عيادة الأول، وبعد كده يبحث داخل العيادة دي فقط."
                },
                {
                    "k": "p",
                    "t": "إذن حصل اختلاف في الفهم بسبب كلمة Search."
                },
                {
                    "k": "p",
                    "t": "**النتيجة:** لازم نكتب المتطلبات بشكل واضح ومحدد، علشان نقلل سوء الفهم بين العميل والمطور."
                }
            ],
            "fix": "المتطلب الغامض مشكلة، لأن المستخدم والمبرمج ممكن يفهموه بطريقتين مختلفتين."
        },
        {
            "id": "c06",
            "title": "Requirements 3Cs",
            "blocks": [
                {
                    "k": "p",
                    "t": "المحاضرة بتقول إن المتطلبات المفروض تحقق 3 شروط أساسية:"
                },
                {
                    "k": "p",
                    "t": "C"
                },
                {
                    "k": "p",
                    "t": "**1. Clear – واضحة**"
                },
                {
                    "k": "p",
                    "t": "المتطلب يكون مفهوم ومش قابل لتفسيرات مختلفة."
                },
                {
                    "k": "p",
                    "t": "C"
                },
                {
                    "k": "p",
                    "t": "**2. Complete – كاملة**"
                },
                {
                    "k": "p",
                    "t": "المتطلب يحتوي على كل المعلومات اللازمة لفهمه وتنفيذه."
                },
                {
                    "k": "p",
                    "t": "C"
                },
                {
                    "k": "p",
                    "t": "**3. Consistent – متسقة**"
                },
                {
                    "k": "p",
                    "t": "المتطلبات لا تتعارض مع بعضها."
                },
                {
                    "k": "stage",
                    "t": "أمثلة لتوضيح الفرق"
                },
                {
                    "k": "p",
                    "t": "**Clear:**"
                },
                {
                    "k": "p",
                    "t": "بدل ما أقول: السيستم سريع."
                },
                {
                    "k": "p",
                    "t": "أقول: السيستم يعرض نتيجة البحث خلال ثانيتين."
                },
                {
                    "k": "p",
                    "t": "**Complete:**"
                },
                {
                    "k": "p",
                    "t": "بدل ما أقول: المستخدم يقدر يحجز."
                },
                {
                    "k": "p",
                    "t": "أحدد هل الحجز يحتاج تاريخ ووقت؟ وهل لازم تأكيد؟ وهل فيه شروط؟"
                },
                {
                    "k": "p",
                    "t": "**Consistent:**"
                },
                {
                    "k": "p",
                    "t": "لو Requirement بتقول إن المستخدم يقدر يلغي الحجز في أي وقت، وRequirement تانية بتقول إنه ممنوع يلغي الحجز بعد التأكيد، لازم نوضح العلاقة بينهم ونزيل التعارض."
                },
                {
                    "k": "note",
                    "title": "ملحوظة:",
                    "t": "في الواقع تحقيق الشروط الثلاثة بالكامل صعب بسبب تعقيد الأنظمة والبيئات المحيطة بها.",
                    "tone": "warning"
                }
            ],
            "fix": "الـ 3Cs: Clear وComplete وConsistent — أي واحدة ناقصة يبقى المتطلب فيه عيب."
        },
        {
            "id": "c07",
            "title": "Functional Requirements Types",
            "blocks": [
                {
                    "k": "p",
                    "t": "المحاضرة بتعرض أنواع مختلفة من الوظائف اللي ممكن السيستم يقدمها."
                },
                {
                    "k": "p",
                    "t": "هنقسمها حسب السلايدات:"
                },
                {
                    "k": "stage",
                    "t": "1. Authentication"
                },
                {
                    "k": "p",
                    "t": "التحقق من هوية المستخدم قبل السماح له بالدخول."
                },
                {
                    "k": "p",
                    "t": "أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Username and Password.",
                        "Fingerprint.",
                        "Face Recognition.",
                        "Multi-Factor Authentication (MFA)."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال Requirement:"
                },
                {
                    "k": "p",
                    "t": "The system shall require users to enter a valid username and password."
                },
                {
                    "k": "stage",
                    "t": "2. Authorization Levels"
                },
                {
                    "k": "p",
                    "t": "تحديد صلاحيات كل مستخدم داخل السيستم."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Admin: عنده صلاحية كاملة.",
                        "Customer: يقدر يشوف المنتجات ويحجز ويشتري.",
                        "Employee: يقدر ينفذ وظائف معينة فقط."
                    ]
                },
                {
                    "k": "p",
                    "t": "**الفرق المهم:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "Authentication = أنت مين؟",
                        "Authorization = مسموح لك تعمل إيه؟"
                    ]
                },
                {
                    "k": "stage",
                    "t": "3. Data Processing"
                },
                {
                    "k": "p",
                    "t": "التعامل مع البيانات، وده يشمل:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Data Entry: إدخال البيانات.",
                        "Data Validation: التحقق من صحة البيانات.",
                        "Data Storage: تخزين البيانات.",
                        "Data Retrieval: استرجاع البيانات."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم يستقبل بيانات المريض ويتأكد إن رقم الهاتف صحيح، وبعدها يخزنها."
                },
                {
                    "k": "stage",
                    "t": "4. User Interface and User Experience (UI/UX)"
                },
                {
                    "k": "p",
                    "t": "المتطلبات المتعلقة بتصميم وطريقة تفاعل المستخدم مع السيستم."
                },
                {
                    "k": "p",
                    "t": "أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "وجود Login Page.",
                        "وجود أزرار واضحة.",
                        "سهولة التنقل بين الصفحات.",
                        "عرض رسائل مفهومة للمستخدم."
                    ]
                },
                {
                    "k": "stage",
                    "t": "5. Reporting"
                },
                {
                    "k": "p",
                    "t": "توليد التقارير."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "تقرير بالمبيعات اليومية.",
                        "تقرير بعدد المرضى.",
                        "تقرير بالحجوزات الملغاة."
                    ]
                },
                {
                    "k": "stage",
                    "t": "6. System Integration"
                },
                {
                    "k": "p",
                    "t": "التكامل مع أنظمة أو خدمات خارجية."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "ربط المتجر الإلكتروني ببوابة الدفع.",
                        "ربط السيستم بخدمة إرسال البريد الإلكتروني.",
                        "ربط نظام المستشفى بنظام المعامل."
                    ]
                },
                {
                    "k": "stage",
                    "t": "7. Transaction Handling"
                },
                {
                    "k": "p",
                    "t": "التعامل مع المعاملات Transactions، خصوصًا المالية."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "تسجيل عملية شراء.",
                        "خصم المبلغ من حساب العميل.",
                        "تسجيل عملية استرداد الأموال."
                    ]
                },
                {
                    "k": "stage",
                    "t": "8. Error Handling and Logging"
                },
                {
                    "k": "p",
                    "t": "التعامل مع الأخطاء وتسجيلها."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "لو المستخدم أدخل كلمة مرور غلط تظهر رسالة خطأ.",
                        "السيستم يسجل الأخطاء في Log File.",
                        "الاحتفاظ بسجل للعمليات المهمة."
                    ]
                },
                {
                    "k": "stage",
                    "t": "9. Backup and Recovery"
                },
                {
                    "k": "p",
                    "t": "النسخ الاحتياطي واستعادة البيانات."
                },
                {
                    "k": "ul",
                    "items": [
                        "Backup: إنشاء نسخة احتياطية من البيانات.",
                        "Recovery: استعادة البيانات أو النظام بعد حدوث مشكلة."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "p",
                    "t": "The system shall perform a daily backup of all patient records."
                }
            ],
            "fix": "تسعة أنواع Functional: Authentication, Authorization, Data Processing, UI/UX, Reporting, Integration, Transactions, Errors, Backup."
        },
        {
            "id": "c08",
            "title": "Functional Decomposition and WBS",
            "blocks": [
                {
                    "k": "stage",
                    "t": "يعني إيه Functional Decomposition؟"
                },
                {
                    "k": "p",
                    "t": "هي عملية تقسيم النظام أو المشكلة الكبيرة إلى أجزاء أصغر وأسهل في الفهم والتحليل."
                },
                {
                    "k": "p",
                    "t": "يعني بدل ما يكون عندنا نظام ضخم ونحاول نفهمه مرة واحدة، بنقسمه لوظائف رئيسية، وكل وظيفة لوظائف أصغر."
                },
                {
                    "k": "stage",
                    "t": "Work Breakdown Structure (WBS)"
                },
                {
                    "k": "p",
                    "t": "هو شكل أو هيكل بيوضح تقسيم المشروع أو الوظائف إلى أجزاء أصغر."
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتوضح التسلسل ده:"
                },
                {
                    "k": "p",
                    "t": "**High-Level Function**"
                },
                {
                    "k": "p",
                    "t": "الوظيفة الرئيسية"
                },
                {
                    "k": "p",
                    "t": "**Subfunction**"
                },
                {
                    "k": "p",
                    "t": "وظيفة فرعية"
                },
                {
                    "k": "p",
                    "t": "**Process**"
                },
                {
                    "k": "p",
                    "t": "عملية"
                },
                {
                    "k": "p",
                    "t": "**Activity**"
                },
                {
                    "k": "p",
                    "t": "نشاط صغير"
                },
                {
                    "k": "stage",
                    "t": "مثال عملي: University System"
                },
                {
                    "k": "p",
                    "t": "الوظيفة الرئيسية:"
                },
                {
                    "k": "p",
                    "t": "Student Management"
                },
                {
                    "k": "p",
                    "t": "نقسمها إلى:"
                },
                {
                    "k": "p",
                    "t": "**Subfunctions:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "Register Student.",
                        "Update Student.",
                        "Delete Student."
                    ]
                },
                {
                    "k": "p",
                    "t": "نختار Register Student:"
                },
                {
                    "k": "p",
                    "t": "**Process:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "Enter Student Information.",
                        "Validate Student Information.",
                        "Save Student Information."
                    ]
                },
                {
                    "k": "p",
                    "t": "**Activities:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "Enter Name.",
                        "Enter ID.",
                        "Enter Email.",
                        "Check Email Format."
                    ]
                },
                {
                    "k": "stage",
                    "t": "ليه بنعمل Functional Decomposition؟"
                },
                {
                    "k": "ol",
                    "items": [
                        "تسهيل فهم النظام.",
                        "تحليل كل جزء بشكل مستقل.",
                        "التأكد إننا غطينا وظائف النظام بالكامل.",
                        "تسهيل تقسيم العمل بين فريق التطوير."
                    ]
                },
                {
                    "k": "note",
                    "title": "مهم:",
                    "t": "بنفضل نقسم الوظائف لحد ما نوصل لأجزاء صغيرة مش محتاجة تقسيم إضافي.",
                    "tone": "warning"
                }
            ],
            "fix": "Functional Decomposition بتقسّم الوظيفة الكبيرة لمهام أصغر، والـ WBS بتنظم التقسيم ده في هيكل شغل."
        },
        {
            "id": "c09",
            "title": "Non-Functional Requirements بالتفصيل",
            "blocks": [
                {
                    "k": "p",
                    "t": "الـ Non-Functional Requirements بتحدد خصائص النظام والقيود المفروضة عليه."
                },
                {
                    "k": "p",
                    "t": "زي:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Reliability.",
                        "Response Time.",
                        "Storage Requirements.",
                        "Performance.",
                        "Security."
                    ]
                },
                {
                    "k": "p",
                    "t": "وهي بنفس أهمية الـ Functional Requirements."
                },
                {
                    "k": "p",
                    "t": "ليه؟"
                },
                {
                    "k": "p",
                    "t": "لأن ممكن تعمل نظام فيه كل الوظائف المطلوبة، لكنه بطيء جدًا أو غير آمن أو بيقع باستمرار، وبالتالي يكون غير مفيد."
                },
                {
                    "k": "stage",
                    "t": "Verifiable Non-Functional Requirement"
                },
                {
                    "k": "p",
                    "t": "يعني متطلب غير وظيفي نقدر نختبره ونثبت إذا كان اتحقق أو لا."
                },
                {
                    "k": "p",
                    "t": "المهم هنا إنه يحتوي على مقياس واضح Measure."
                },
                {
                    "k": "stage",
                    "t": "الفرق بين Goal و Verifiable Requirement"
                },
                {
                    "k": "p",
                    "t": "**Goal:**"
                },
                {
                    "k": "p",
                    "t": "The system should be easy to use."
                },
                {
                    "k": "p",
                    "t": "يعني السيستم لازم يكون سهل الاستخدام."
                },
                {
                    "k": "p",
                    "t": "المشكلة: إزاي هنحدد إن السيستم سهل فعلًا؟ مفيش معيار واضح."
                },
                {
                    "k": "key",
                    "t": "Verifiable Non-Functional Requirement:"
                },
                {
                    "k": "p",
                    "t": "Medical staff shall be able to use all the system functions after 4 hours of training. After this training, the average number of errors shall not exceed 2 per hour of system use."
                },
                {
                    "k": "p",
                    "t": "يعني:"
                },
                {
                    "k": "ul",
                    "items": [
                        "الموظفين يقدروا يستخدموا كل وظائف السيستم بعد 4 ساعات تدريب.",
                        "متوسط الأخطاء لا يزيد عن خطأين لكل ساعة استخدام."
                    ]
                },
                {
                    "k": "p",
                    "t": "ليه ده أفضل؟"
                },
                {
                    "k": "p",
                    "t": "لأننا نقدر نعمل اختبار ونقيس النتيجة."
                },
                {
                    "k": "p",
                    "t": "**قاعدة مهمة للامتحان**"
                },
                {
                    "k": "p",
                    "t": "Goal"
                },
                {
                    "k": "p",
                    "t": "السيستم يكون سريع، سهل، آمن."
                },
                {
                    "k": "p",
                    "t": "Verifiable NFR"
                },
                {
                    "k": "p",
                    "t": "السيستم يعرض نتيجة البحث خلال ثانيتين، ويسمح بـ 5,000 مستخدم في نفس الوقت."
                }
            ],
            "fix": "الـ NFR لازم يكون Verifiable؛ لو مش قادر تقيسه فهو Goal مش Requirement."
        },
        {
            "id": "c10",
            "title": "Types of Non-Functional Requirements",
            "blocks": [
                {
                    "k": "p",
                    "t": "المحاضرة بتقسم الـ NFR إلى ثلاثة أنواع رئيسية:"
                },
                {
                    "k": "stage",
                    "t": "1. Product Requirements"
                },
                {
                    "k": "p",
                    "t": "متطلبات بتحدد سلوك أو خصائص المنتج نفسه."
                },
                {
                    "k": "p",
                    "t": "أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Execution Speed.",
                        "Reliability.",
                        "Availability.",
                        "Performance."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال المحاضرة في Mentcare:"
                },
                {
                    "k": "p",
                    "t": "The Mentcare system shall be available to all clinics during normal working hours (Mon–Fri, 08:30–17:30). Downtime within normal working hours shall not exceed five seconds in any one day."
                },
                {
                    "k": "p",
                    "t": "يعني السيستم لازم يكون متاح للعيادات من الاثنين للجمعة خلال ساعات العمل، ووقت التوقف لا يزيد عن 5 ثوانٍ يوميًا."
                },
                {
                    "k": "p",
                    "t": "ده Product Requirement؛ لأنه بيتكلم عن أداء وتوافر المنتج نفسه."
                },
                {
                    "k": "stage",
                    "t": "2. Organizational Requirements"
                },
                {
                    "k": "p",
                    "t": "متطلبات ناتجة عن سياسات وإجراءات المؤسسة."
                },
                {
                    "k": "p",
                    "t": "أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "استخدام لغة برمجة معينة.",
                        "اتباع Standard معين.",
                        "الالتزام بطريقة محددة لتطوير السيستم.",
                        "استخدام طريقة معينة لتسجيل الدخول."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال المحاضرة:"
                },
                {
                    "k": "p",
                    "t": "Users of the Mentcare system shall authenticate themselves using their health authority identity card."
                },
                {
                    "k": "p",
                    "t": "يعني المستخدمين لازم يستخدموا بطاقة الهوية الصحية للدخول."
                },
                {
                    "k": "p",
                    "t": "ده Organizational Requirement؛ لأنه ناتج عن سياسة المؤسسة."
                },
                {
                    "k": "stage",
                    "t": "3. External Requirements"
                },
                {
                    "k": "p",
                    "t": "متطلبات ناتجة عن عوامل خارجية عن السيستم أو المؤسسة."
                },
                {
                    "k": "p",
                    "t": "أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "القوانين.",
                        "اللوائح الحكومية.",
                        "متطلبات الخصوصية.",
                        "التوافق مع أنظمة خارجية."
                    ]
                },
                {
                    "k": "p",
                    "t": "مثال المحاضرة:"
                },
                {
                    "k": "p",
                    "t": "The system shall implement patient privacy provisions as set out in HStan-03-2006-priv."
                },
                {
                    "k": "p",
                    "t": "يعني النظام لازم يلتزم بمتطلبات حماية خصوصية المرضى المذكورة في المعيار المحدد."
                },
                {
                    "k": "p",
                    "t": "ده External Requirement؛ لأنه مرتبط بمتطلبات خارجية."
                },
                {
                    "k": "stage",
                    "t": "مقارنة مهمة"
                },
                {
                    "k": "table",
                    "head": [
                        "النوع",
                        "مصدر المتطلب"
                    ],
                    "rows": [
                        [
                            "Product",
                            "المنتج نفسه"
                        ],
                        [
                            "Organizational",
                            "المؤسسة وسياساتها"
                        ],
                        [
                            "External",
                            "قوانين أو جهات خارجية"
                        ]
                    ]
                },
                {
                    "k": "p",
                    "t": "**طريقة سهلة للحفظ:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "Product = Performance.",
                        "Organizational = Organization rules.",
                        "External = External laws and regulations."
                    ]
                }
            ],
            "fix": "الـ NFR تلات أنواع: Product (المنتج نفسه)، Organizational (سياسات المؤسسة)، External (قوانين وجهات برّه)."
        },
        {
            "id": "c11",
            "title": "Metrics for Specifying NFR",
            "blocks": [
                {
                    "k": "p",
                    "t": "يعني المقاييس اللي بنستخدمها علشان نكتب Non-Functional Requirements بشكل دقيق وقابل للاختبار."
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتعرض مجموعة من الخصائص والمقاييس:"
                },
                {
                    "k": "table",
                    "head": [
                        "Property",
                        "Measure"
                    ],
                    "rows": [
                        [
                            "Speed",
                            "Transactions per second"
                        ],
                        [
                            "Speed",
                            "Response Time"
                        ],
                        [
                            "Speed",
                            "Screen Refresh Time"
                        ],
                        [
                            "Size",
                            "Mbytes"
                        ],
                        [
                            "Ease of Use",
                            "Training Time"
                        ],
                        [
                            "Ease of Use",
                            "Number of Help Frames"
                        ],
                        [
                            "Reliability",
                            "Mean Time to Failure"
                        ],
                        [
                            "Reliability",
                            "Probability of Unavailability"
                        ],
                        [
                            "Reliability",
                            "Failure Rate"
                        ],
                        [
                            "Availability",
                            "Availability"
                        ],
                        [
                            "Robustness",
                            "Time to Restart"
                        ],
                        [
                            "Robustness",
                            "Percentage of Events Causing Failure"
                        ],
                        [
                            "Robustness",
                            "Probability of Data Corruption"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "خلينا نفهم أهم المصطلحات:"
                },
                {
                    "k": "stage",
                    "t": "Speed"
                },
                {
                    "k": "p",
                    "t": "سرعة السيستم."
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم يعالج 1000 Transaction في الثانية."
                },
                {
                    "k": "stage",
                    "t": "Size"
                },
                {
                    "k": "p",
                    "t": "حجم التخزين أو المساحة المطلوبة."
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم يحتاج 500 MB."
                },
                {
                    "k": "stage",
                    "t": "Ease of Use"
                },
                {
                    "k": "p",
                    "t": "سهولة الاستخدام."
                },
                {
                    "k": "p",
                    "t": "مثال: المستخدم يتعلم استخدام السيستم خلال ساعتين."
                },
                {
                    "k": "stage",
                    "t": "Reliability"
                },
                {
                    "k": "p",
                    "t": "الاعتمادية: السيستم يفضل شغال بدون أعطال."
                },
                {
                    "k": "key",
                    "t": "Mean Time to Failure (MTTF):"
                },
                {
                    "k": "p",
                    "t": "متوسط الوقت حتى حدوث عطل."
                },
                {
                    "k": "stage",
                    "t": "Availability"
                },
                {
                    "k": "p",
                    "t": "مدى توافر السيستم وإمكانية استخدامه."
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم متاح بنسبة 99.9%."
                },
                {
                    "k": "stage",
                    "t": "Robustness"
                },
                {
                    "k": "p",
                    "t": "قدرة السيستم على التعامل مع الظروف غير الطبيعية أو الأخطاء دون فقدان البيانات أو الانهيار بشكل غير مقبول."
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم يستعيد العمل خلال 10 ثوانٍ بعد حدوث عطل."
                }
            ],
            "fix": "الـ NFR بيتقاس بمقاييس زي السرعة والاعتمادية وMTTF، مش بكلام عام."
        },
        {
            "id": "c12",
            "title": "FURPS",
            "blocks": [
                {
                    "k": "p",
                    "t": "دي طريقة لتصنيف متطلبات النظام، وخصوصًا متطلبات الجودة."
                },
                {
                    "k": "p",
                    "t": "FURPS اختصار لخمس كلمات:"
                },
                {
                    "k": "p",
                    "t": "F **Functionality**"
                },
                {
                    "k": "p",
                    "t": "الوظائف"
                },
                {
                    "k": "p",
                    "t": "U **Usability**"
                },
                {
                    "k": "p",
                    "t": "سهولة الاستخدام"
                },
                {
                    "k": "p",
                    "t": "R **Reliability**"
                },
                {
                    "k": "p",
                    "t": "الاعتمادية"
                },
                {
                    "k": "p",
                    "t": "P **Performance**"
                },
                {
                    "k": "p",
                    "t": "الأداء"
                },
                {
                    "k": "p",
                    "t": "S **Supportability**"
                },
                {
                    "k": "p",
                    "t": "قابلية الدعم والصيانة"
                },
                {
                    "k": "stage",
                    "t": "1. Functionality"
                },
                {
                    "k": "p",
                    "t": "الوظائف اللي السيستم بيقدمها."
                },
                {
                    "k": "p",
                    "t": "مثال: المستخدم يقدر يحجز تذكرة."
                },
                {
                    "k": "stage",
                    "t": "2. Usability"
                },
                {
                    "k": "p",
                    "t": "سهولة استخدام السيستم."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "واجهة سهلة.",
                        "وجود Help.",
                        "Documentation واضحة."
                    ]
                },
                {
                    "k": "stage",
                    "t": "3. Reliability"
                },
                {
                    "k": "p",
                    "t": "مدى اعتمادنا على السيستم وقدرته على العمل بدون أعطال."
                },
                {
                    "k": "p",
                    "t": "مثال: السيستم لا يتوقف بشكل متكرر."
                },
                {
                    "k": "stage",
                    "t": "4. Performance"
                },
                {
                    "k": "p",
                    "t": "أداء السيستم تحت أحمال مختلفة."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Response Time.",
                        "Throughput.",
                        "عدد المستخدمين في نفس الوقت."
                    ]
                },
                {
                    "k": "stage",
                    "t": "5. Supportability"
                },
                {
                    "k": "p",
                    "t": "سهولة تثبيت السيستم وإعداده ومراقبته وصيانته."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "سهولة عمل Update.",
                        "سهولة صيانة السيستم.",
                        "سهولة مراقبة الأداء."
                    ]
                },
                {
                    "k": "key",
                    "t": "احفظ FURPS بالترتيب؛ ممكن ييجي سؤال اكتب أو اشرح الاختصار."
                }
            ],
            "fix": "FURPS = Functionality, Usability, Reliability, Performance, Supportability."
        },
        {
            "id": "c13",
            "title": "FURPS+",
            "blocks": [
                {
                    "k": "p",
                    "t": "ده امتداد لـ FURPS."
                },
                {
                    "k": "p",
                    "t": "علامة + معناها إننا أضفنا أنواع تانية من القيود والمتطلبات."
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتشرح أربعة أنواع:"
                },
                {
                    "k": "stage",
                    "t": "1. Design Constraints"
                },
                {
                    "k": "p",
                    "t": "قيود على تصميم النظام والهاردوير والسوفتوير."
                },
                {
                    "k": "p",
                    "t": "مثال: لازم النظام يشتغل على بنية Hardware محددة."
                },
                {
                    "k": "stage",
                    "t": "2. Implementation Requirements"
                },
                {
                    "k": "p",
                    "t": "قيود خاصة بالتنفيذ والبرمجة والأدوات."
                },
                {
                    "k": "p",
                    "t": "مثال: لازم نستخدم Java في تطوير النظام."
                },
                {
                    "k": "stage",
                    "t": "3. Interface Requirements"
                },
                {
                    "k": "p",
                    "t": "متطلبات خاصة بالتفاعل بين السيستم وأنظمة أخرى."
                },
                {
                    "k": "p",
                    "t": "مثال: النظام لازم يتكامل مع Payment Gateway."
                },
                {
                    "k": "stage",
                    "t": "4. Physical Requirements"
                },
                {
                    "k": "p",
                    "t": "متطلبات خاصة بالخصائص الفيزيائية للهاردوير."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "ul",
                    "items": [
                        "الحجم.",
                        "الوزن.",
                        "استهلاك الكهرباء.",
                        "ظروف التشغيل."
                    ]
                },
                {
                    "k": "p",
                    "t": "**احفظ الفرق**"
                },
                {
                    "k": "p",
                    "t": "FURPS = Functionality, Usability, Reliability, Performance, Supportability."
                },
                {
                    "k": "p",
                    "t": "FURPS+ = FURPS + Design, Implementation, Interface, Physical Constraints."
                }
            ],
            "fix": "FURPS+ بيضيف Design Constraints وImplementation وInterface وPhysical Requirements."
        },
        {
            "id": "c14",
            "title": "Concept of Perfect Technology",
            "blocks": [
                {
                    "k": "p",
                    "t": "ده مفهوم مهم وممكن يسبب لخبطة."
                },
                {
                    "k": "key",
                    "t": "Perfect Technology Assumption"
                },
                {
                    "k": "p",
                    "t": "الفكرة بتقول إننا أثناء تحليل المتطلبات نفترض إن التكنولوجيا مثالية."
                },
                {
                    "k": "p",
                    "t": "يعني مفيش مشاكل تقنية أو أعطال أو بطء."
                },
                {
                    "k": "p",
                    "t": "وبنسأل:"
                },
                {
                    "k": "p",
                    "t": "هل السيستم ما زال محتاج يعمل الوظيفة دي حتى لو التكنولوجيا مثالية؟"
                },
                {
                    "k": "ul",
                    "items": [
                        "لو الإجابة Yes → Functional Requirement.",
                        "لو الإجابة No → Non-Functional Requirement."
                    ]
                },
                {
                    "k": "stage",
                    "t": "مثال 1"
                },
                {
                    "k": "p",
                    "t": "المستخدم محتاج يبحث عن تذكرة قطار."
                },
                {
                    "k": "p",
                    "t": "حتى لو التكنولوجيا مثالية، المستخدم لسه محتاج البحث."
                },
                {
                    "k": "p",
                    "t": "إذن:"
                },
                {
                    "k": "p",
                    "t": "Functional Requirement."
                },
                {
                    "k": "stage",
                    "t": "مثال 2"
                },
                {
                    "k": "p",
                    "t": "السيستم لازم يقدر يشتغل لو السيرفر وقع."
                },
                {
                    "k": "p",
                    "t": "لو التكنولوجيا مثالية، مش هيكون فيه عطل في السيرفر من الأساس."
                },
                {
                    "k": "p",
                    "t": "إذن:"
                },
                {
                    "k": "p",
                    "t": "Non-Functional Requirement."
                },
                {
                    "k": "stage",
                    "t": "مثال 3"
                },
                {
                    "k": "p",
                    "t": "السيستم لازم يعرض النتائج خلال ثانية واحدة."
                },
                {
                    "k": "p",
                    "t": "حتى لو التكنولوجيا مثالية، ما زال فيه شرط للسرعة مطلوب من النظام."
                },
                {
                    "k": "p",
                    "t": "إذن ده Non-Functional Requirement؛ لأنه بيحدد مستوى الأداء."
                },
                {
                    "k": "note",
                    "title": "خد بالك:",
                    "t": "المعيار مش مجرد وجود كلمة سرعة أو عطل، لكن طبيعة المتطلب: هل بيحدد وظيفة أم جودة أو قيد؟",
                    "tone": "warning"
                }
            ],
            "fix": "Perfect Technology: لو التكنولوجيا مثالية والفرق بين FR وNFR لسه موجود، يبقى المتطلب ده NFR."
        },
        {
            "id": "c15",
            "title": "Requirement Elicitation Tasks",
            "blocks": [
                {
                    "k": "stage",
                    "t": "يعني إيه Elicitation؟"
                },
                {
                    "k": "p",
                    "t": "هي عملية جمع وفهم المتطلبات من أصحاب المصلحة Stakeholders."
                },
                {
                    "k": "p",
                    "t": "يعني الـ Business Analyst بيقعد مع العميل والمستخدمين علشان يفهم:"
                },
                {
                    "k": "ul",
                    "items": [
                        "هما محتاجين إيه؟",
                        "عندهم مشاكل إيه؟",
                        "متوقعين السيستم يعمل إيه؟",
                        "إيه القيود اللي لازم نلتزم بيها؟"
                    ]
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتقسم العملية إلى 4 مهام:"
                },
                {
                    "k": "p",
                    "t": "1. **Prepare for Elicitation**"
                },
                {
                    "k": "p",
                    "t": "التحضير لجمع المتطلبات."
                },
                {
                    "k": "p",
                    "t": "مثال: تحديد الأشخاص اللي هنتكلم معاهم وتجهيز الأسئلة."
                },
                {
                    "k": "p",
                    "t": "2. **Conduct Elicitation**"
                },
                {
                    "k": "p",
                    "t": "تنفيذ عملية جمع المتطلبات."
                },
                {
                    "k": "p",
                    "t": "مثال: Interviews, Meetings, Observation."
                },
                {
                    "k": "p",
                    "t": "3. **Confirm Elicitation Results**"
                },
                {
                    "k": "p",
                    "t": "التأكد من صحة المعلومات اللي جمعناها."
                },
                {
                    "k": "p",
                    "t": "مثال: نعرض المتطلبات على العميل علشان يتأكد إنها بتعبّر عن احتياجاته."
                },
                {
                    "k": "p",
                    "t": "4. **Manage Stakeholder Collaboration**"
                },
                {
                    "k": "p",
                    "t": "إدارة التعاون والتواصل بين أصحاب المصلحة."
                },
                {
                    "k": "p",
                    "t": "مثال: تنظيم الاجتماعات وحل الاختلافات بين المستخدمين والإدارة."
                },
                {
                    "k": "stage",
                    "t": "مثال عملي"
                },
                {
                    "k": "p",
                    "t": "هنعمل Hospital Management System."
                },
                {
                    "k": "ol",
                    "items": [
                        "Prepare: نحدد إننا محتاجين نتكلم مع الدكتور والمريض وموظف الاستقبال.",
                        "Conduct: نسألهم عن المشاكل والاحتياجات.",
                        "Confirm: نعرض عليهم المتطلبات اللي كتبناها.",
                        "Manage Collaboration: نتعامل مع الاختلافات بين احتياجات الدكتور والمريض والإدارة."
                    ]
                }
            ],
            "fix": "الـ Elicitation هي جمع المتطلبات من الـ Stakeholders، مش تخمينها من دماغك."
        },
        {
            "id": "c16",
            "title": "Mind Map",
            "blocks": [
                {
                    "k": "p",
                    "t": "الـ Mind Map هي طريقة بصرية لتنظيم الأفكار والمعلومات حول موضوع رئيسي."
                },
                {
                    "k": "p",
                    "t": "بيكون عندنا موضوع في المنتصف، ونطلع منه فروع رئيسية، وكل فرع ممكن يتقسم لفروع أصغر."
                },
                {
                    "k": "stage",
                    "t": "مثال: Hospital System"
                },
                {
                    "k": "p",
                    "t": "الموضوع الرئيسي:"
                },
                {
                    "k": "p",
                    "t": "Hospital Management System"
                },
                {
                    "k": "p",
                    "t": "الفروع:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Patients",
                        "Register.",
                        "Book Appointment.",
                        "View History.",
                        "Doctors",
                        "Examine Patient.",
                        "Add Diagnosis.",
                        "Prescribe Drugs.",
                        "Administration",
                        "Manage Staff.",
                        "Generate Reports.",
                        "System Requirements",
                        "Security.",
                        "Performance.",
                        "Availability."
                    ]
                },
                {
                    "k": "stage",
                    "t": "استخدام Mind Map"
                },
                {
                    "k": "ul",
                    "items": [
                        "تنظيم الأفكار.",
                        "اكتشاف المتطلبات.",
                        "فهم العلاقة بين أجزاء السيستم.",
                        "عدم نسيان أجزاء مهمة أثناء التحليل."
                    ]
                }
            ],
            "fix": "الـ Mind Map بتنظم المتطلبات والأفكار حول موضوع رئيسي بشكل بصري."
        },
        {
            "id": "c17",
            "title": "Manage Stakeholder Collaboration",
            "blocks": [
                {
                    "k": "p",
                    "t": "المحاضرة بتشرح 3 أدوات أساسية لإدارة الـ Stakeholders:"
                },
                {
                    "k": "ol",
                    "items": [
                        "Stakeholder Lists.",
                        "Stakeholder Maps.",
                        "Persona."
                    ]
                },
                {
                    "k": "stage",
                    "t": "أولًا: Stakeholder List"
                },
                {
                    "k": "p",
                    "t": "قائمة بالأشخاص أو الجهات اللي ليهم علاقة بالمشروع."
                },
                {
                    "k": "stage",
                    "t": "مثال Hospital System"
                },
                {
                    "k": "table",
                    "head": [
                        "Stakeholder",
                        "Role"
                    ],
                    "rows": [
                        [
                            "Doctor",
                            "Examines patients"
                        ],
                        [
                            "Patient",
                            "Receives treatment"
                        ],
                        [
                            "Receptionist",
                            "Books appointments"
                        ],
                        [
                            "Admin",
                            "Manages the system"
                        ],
                        [
                            "Hospital Manager",
                            "Manages hospital operations"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "الفكرة إننا نحدد كل الأطراف اللي ممكن تؤثر على المشروع أو تتأثر بيه."
                },
                {
                    "k": "stage",
                    "t": "ثانيًا: Stakeholder Map"
                },
                {
                    "k": "p",
                    "t": "خريطة بتوضح العلاقة بين الأطراف المختلفة."
                },
                {
                    "k": "p",
                    "t": "مثال:"
                },
                {
                    "k": "p",
                    "t": "ممكن نستخدمها علشان نفهم:"
                },
                {
                    "k": "ul",
                    "items": [
                        "مين بيتعامل مع مين؟",
                        "مين بيأثر على مين؟",
                        "مين محتاج يتواصل مع فريق المشروع؟"
                    ]
                },
                {
                    "k": "stage",
                    "t": "ثالثًا: Stakeholder Matrix"
                },
                {
                    "k": "p",
                    "t": "دي من النقاط المهمة في المحاضرة."
                },
                {
                    "k": "p",
                    "t": "تعريفها:"
                },
                {
                    "k": "p",
                    "t": "Stakeholder Matrix maps the level of stakeholder influence against the level of impact on stakeholder."
                },
                {
                    "k": "p",
                    "t": "يعني بنحدد كل Stakeholder بناءً على حاجتين:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Influence: مدى تأثيره على المشروع.",
                        "Impact: مدى تأثره بالمشروع."
                    ]
                },
                {
                    "k": "stage",
                    "t": "نفهم المحورين"
                },
                {
                    "k": "p",
                    "t": "**Influence:**"
                },
                {
                    "k": "p",
                    "t": "هل الشخص عنده قدرة على التأثير في قرارات المشروع؟"
                },
                {
                    "k": "p",
                    "t": "**Impact:**"
                },
                {
                    "k": "p",
                    "t": "قد إيه المشروع هيؤثر على الشخص ده؟"
                },
                {
                    "k": "stage",
                    "t": "مثال"
                },
                {
                    "k": "table",
                    "head": [
                        "Stakeholder",
                        "Influence",
                        "Impact"
                    ],
                    "rows": [
                        [
                            "Hospital Manager",
                            "High",
                            "High"
                        ],
                        [
                            "Doctor",
                            "Medium",
                            "High"
                        ],
                        [
                            "Patient",
                            "Low",
                            "High"
                        ],
                        [
                            "External Observer",
                            "Low",
                            "Low"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "الفكرة من الـ Matrix إننا نعرف مين محتاج اهتمام وتواصل أكبر أثناء المشروع."
                }
            ],
            "fix": "إدارة الـ Stakeholders بتلات أدوات: List (مين)، Map (مين بيأثر في مين)، Matrix Influence × Impact."
        },
        {
            "id": "c18",
            "title": "Persona",
            "blocks": [
                {
                    "k": "stage",
                    "t": "يعني إيه Persona؟"
                },
                {
                    "k": "p",
                    "t": "هي شخصية خيالية بننشئها علشان تمثل نوع معين من المستخدمين User Class."
                },
                {
                    "k": "p",
                    "t": "يعني بدل ما نقول عندنا آلاف المستخدمين، بنعمل شخصية افتراضية تمثل صفاتهم واحتياجاتهم."
                },
                {
                    "k": "p",
                    "t": "المحاضرة بتدي أمثلة:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Bob is an IBM sysadmin in New York.",
                        "Fritz is the 50-year-old father of a German swimmer."
                    ]
                },
                {
                    "k": "p",
                    "t": "دي أمثلة لشخصيات افتراضية بتساعدنا نفهم المستخدمين."
                },
                {
                    "k": "stage",
                    "t": "مثال عملي: University System"
                },
                {
                    "k": "p",
                    "t": "نعمل Persona لطالب جامعي:"
                },
                {
                    "k": "key",
                    "t": "Ahmed – University Student"
                },
                {
                    "k": "p",
                    "t": "Age: 21 years Student Persona"
                },
                {
                    "k": "p",
                    "t": "**Background:**"
                },
                {
                    "k": "p",
                    "t": "Ahmed is a third-year university student."
                },
                {
                    "k": "p",
                    "t": "**Goals:**"
                },
                {
                    "k": "ul",
                    "items": [
                        "View his grades.",
                        "Register courses.",
                        "View his timetable.",
                        "**Problems:**",
                        "Difficulty accessing university information.",
                        "Long registration process.",
                        "**Needs:**",
                        "An easy-to-use university system."
                    ]
                },
                {
                    "k": "p",
                    "t": "ليه بنعمل Persona؟"
                },
                {
                    "k": "p",
                    "t": "علشان نقدر نفهم المستخدم بشكل أفضل ونصمم السيستم بناءً على احتياجاته الحقيقية."
                }
            ],
            "fix": "الـ Persona مستخدم خيالي مبني على بحث حقيقي، وبيعرض أهدافه واحتياجاته."
        },
        {
            "id": "c19",
            "title": "Proto-Persona",
            "blocks": [
                {
                    "k": "p",
                    "t": "دي موجودة في Slide 44."
                },
                {
                    "k": "p",
                    "t": "**Definition:**"
                },
                {
                    "k": "p",
                    "t": "Proto-personas are personas developed on the basis of limited user information."
                },
                {
                    "k": "p",
                    "t": "يعني شخصية افتراضية بننشئها اعتمادًا على معلومات محدودة عن المستخدمين."
                },
                {
                    "k": "p",
                    "t": "ممكن فريق العمل يعملها مع بعض بناءً على المعلومات المتاحة عنده."
                },
                {
                    "k": "stage",
                    "t": "الفرق بين Persona و Proto-Persona"
                },
                {
                    "k": "table",
                    "head": [
                        "Persona",
                        "Proto-Persona"
                    ],
                    "rows": [
                        [
                            "مبنية على دراسات المستخدمين",
                            "مبنية على معلومات محدودة"
                        ],
                        [
                            "أكثر دقة",
                            "أقل دقة"
                        ],
                        [
                            "مبنية على User Research",
                            "ممكن تتعمل كتمرين جماعي"
                        ],
                        [
                            "تمثل المستخدمين بشكل أفضل",
                            "تمثيل مبدئي للمستخدمين"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "مهم:",
                    "t": "المحاضرة بتوضح إن Proto-Persona مش دقيقة زي Persona المبنية على دراسات فعلية، لكنها أفضل من عدم وجود أي تصور عن المستخدم.",
                    "tone": "warning"
                }
            ],
            "fix": "الـ Proto-Persona نفس الفكرة بس بمعلومات محدودة، فهي أسرع وأقل دقة من الـ Persona."
        },
        {
            "id": "c20",
            "title": "حل Exercise: E-Commerce System",
            "blocks": [
                {
                    "k": "p",
                    "t": "دلوقتي وصلنا للتدريبات الموجودة في آخر المحاضرة، ودي مهمة جدًا لأنها بتجمع أكتر من فكرة."
                },
                {
                    "k": "p",
                    "t": "السؤال بيقول:"
                },
                {
                    "k": "p",
                    "t": "هنعمل E-commerce System يسمح للعملاء بتصفح المنتجات واختيارها ووضعها في سلة الشراء، مع طرق دفع مختلفة وطرق شحن مختلفة، ويوجد Admin Backend لإدارة المنتجات والعملاء والمخزون."
                },
                {
                    "k": "p",
                    "t": "والسيستم لازم يوفر معاملات دفع آمنة، ويتواصل مع العملاء عن طريق البريد الإلكتروني، ويلتزم بالقوانين والمعايير المطلوبة."
                },
                {
                    "k": "stage",
                    "t": "أولًا: Extract Functional Requirements"
                },
                {
                    "k": "p",
                    "t": "نستخرج الوظائف من وصف المشروع:"
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall allow customers to browse the store catalog.",
                        "The system shall allow customers to select products.",
                        "The system shall allow customers to add products to the e-cart.",
                        "The system shall support credit card payments.",
                        "The system shall support personal check payments.",
                        "The system shall support money order payments.",
                        "The system shall provide ground shipping.",
                        "The system shall provide second business day shipping.",
                        "The system shall provide next business day shipping.",
                        "The system shall allow administrators to add new products.",
                        "The system shall allow administrators to manage customer accounts.",
                        "The system shall allow administrators to manage inventory.",
                        "The system shall contact customers via email."
                    ]
                },
                {
                    "k": "p",
                    "t": "كل دول Functional؛ لأنهم بيحددوا وظائف السيستم."
                },
                {
                    "k": "stage",
                    "t": "ثانيًا: Extract Non-Functional Requirements"
                },
                {
                    "k": "p",
                    "t": "من نفس السؤال نستخرج:"
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall provide secure payment transactions.",
                        "Security."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall conform to all applicable local and international laws.",
                        "External / Legal Requirement."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall conform to company standard STD0945.",
                        "Organizational Requirement."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "The client-side system shall require no more than a web browser and a reasonable amount of memory.",
                        "Client-side / Technical Constraint."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall have a fast response time.",
                        "Performance."
                    ]
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall tolerate common types of faults.",
                        "Reliability / Robustness."
                    ]
                },
                {
                    "k": "note",
                    "title": "خد بالك:",
                    "t": "بعض المتطلبات ممكن تتصنف بأكثر من طريقة حسب زاوية التصنيف. مثلًا Security هي NFR، وفي FURPS يمكن تناولها ضمن خصائص الجودة أو المتطلبات الأمنية الإضافية.",
                    "tone": "warning"
                }
            ],
            "fix": "تمرين الـ E-commerce: نفس الوصف بيتحول لمتطلبات Functional وNFR مصنفة، وده اللي بيتسأل عليه."
        },
        {
            "id": "c21",
            "title": "Exercise: Hospital Management System",
            "blocks": [
                {
                    "k": "p",
                    "t": "ده آخر تمرين في المحاضرة، وهنفهمه بالتفصيل."
                },
                {
                    "k": "p",
                    "t": "السؤال بيقول إن Hospital Management System بيحتفظ بمعلومات عن:"
                },
                {
                    "k": "ul",
                    "items": [
                        "Doctors.",
                        "Patients.",
                        "Visits.",
                        "Prescriptions."
                    ]
                },
                {
                    "k": "p",
                    "t": "الدكتور يقدر:"
                },
                {
                    "k": "ul",
                    "items": [
                        "يزور المرضى.",
                        "يفحصهم.",
                        "يضيف التشخيص.",
                        "يسجل الأعراض.",
                        "يكتب الأدوية.",
                        "يحدد الإجراءات الطبية.",
                        "يسجل حالة المريض.",
                        "يخرج المريض."
                    ]
                },
                {
                    "k": "p",
                    "t": "والمريض يقدر:"
                },
                {
                    "k": "ul",
                    "items": [
                        "يسجل نفسه.",
                        "يلغي تسجيله.",
                        "يؤكد الإجراءات الطبية.",
                        "يملأ طلب الخروج."
                    ]
                },
                {
                    "k": "p",
                    "t": "كمان الدكتور يقدر يشوف تاريخ المريض الطبي."
                },
                {
                    "k": "stage",
                    "t": "استخراج Functional Requirements"
                },
                {
                    "k": "ol",
                    "items": [
                        "The system shall allow doctors to examine patients.",
                        "The system shall allow doctors to add diagnoses.",
                        "The system shall allow doctors to record symptoms.",
                        "The system shall allow doctors to prescribe drugs.",
                        "The system shall allow doctors to schedule medical procedures.",
                        "The system shall allow doctors to report patient conditions.",
                        "The system shall allow doctors to discharge patients.",
                        "The system shall allow patients to register themselves.",
                        "The system shall allow patients to unregister.",
                        "The system shall allow patients to confirm medical procedures.",
                        "The system shall allow patients to submit discharge requests.",
                        "The system shall allow doctors to access patient medical history.",
                        "The system shall store patient, doctor, visit, and prescription information."
                    ]
                },
                {
                    "k": "stage",
                    "t": "Patient Status"
                },
                {
                    "k": "p",
                    "t": "المريض عنده أربع حالات:"
                },
                {
                    "k": "table",
                    "head": [
                        "Status",
                        "Meaning"
                    ],
                    "rows": [
                        [
                            "Hospitalized",
                            "المريض محجوز بالمستشفى"
                        ],
                        [
                            "Intensive Care",
                            "المريض في العناية المركزة"
                        ],
                        [
                            "Away",
                            "المريض خارج المستشفى مؤقتًا"
                        ],
                        [
                            "Discharged",
                            "المريض تم خروجه"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "stage",
                    "t": "أسئلة Slide 52 وإجاباتها"
                },
                {
                    "k": "stage",
                    "t": "Q1. Re-write requirement 3 as a stakeholder requirement."
                },
                {
                    "k": "p",
                    "t": "المطلوب نحول المتطلب إلى احتياج من وجهة نظر المستخدم Doctor."
                },
                {
                    "k": "p",
                    "t": "**الإجابة:**"
                },
                {
                    "k": "p",
                    "t": "Doctors need to examine patients, record their symptoms, add diagnoses, prescribe medications, schedule medical procedures, monitor patient conditions, and discharge patients."
                },
                {
                    "k": "p",
                    "t": "ليه؟"
                },
                {
                    "k": "p",
                    "t": "لأننا بنتكلم عن احتياجات الدكتور، مش بنحدد طريقة تنفيذ السيستم."
                },
                {
                    "k": "stage",
                    "t": "Q2. Re-write requirement 4 as a non-functional requirement."
                },
                {
                    "k": "p",
                    "t": "Requirement 4:"
                },
                {
                    "k": "p",
                    "t": "System keeps information regarding symptoms, diagnosis details and prescription drug details."
                },
                {
                    "k": "p",
                    "t": "ممكن نعيد صياغته كمتطلب غير وظيفي:"
                },
                {
                    "k": "key",
                    "t": "The system shall securely store all patient symptoms, diagnosis details, and prescription information, ensuring that only authorized medical staff can access them."
                },
                {
                    "k": "p",
                    "t": "ليه؟"
                },
                {
                    "k": "p",
                    "t": "لأننا أضفنا متطلبات الأمان وحماية البيانات Security."
                },
                {
                    "k": "stage",
                    "t": "Q3. Suggest a transition requirement for the Hospital Management System."
                },
                {
                    "k": "p",
                    "t": "**الإجابة:**"
                },
                {
                    "k": "p",
                    "t": "All existing patient records shall be transferred from the old hospital system to the new system before deployment."
                },
                {
                    "k": "p",
                    "t": "يعني نقل بيانات المرضى القديمة للنظام الجديد قبل تشغيله."
                },
                {
                    "k": "p",
                    "t": "إجابة تانية ممكنة:"
                },
                {
                    "k": "p",
                    "t": "All hospital staff shall receive training on the new system before using it."
                },
                {
                    "k": "stage",
                    "t": "Q4. Which of these requirements is a business requirement?"
                },
                {
                    "k": "p",
                    "t": "**الإجابة المقترحة:**"
                },
                {
                    "k": "p",
                    "t": "The hospital aims to improve the quality of patient care and increase the efficiency of hospital operations."
                },
                {
                    "k": "p",
                    "t": "ليه؟"
                },
                {
                    "k": "p",
                    "t": "لأن ده هدف عام للمؤسسة Why، مش وظيفة محددة في السيستم."
                },
                {
                    "k": "stage",
                    "t": "Q5. Suggest two personas after reading requirement 3."
                },
                {
                    "k": "key",
                    "t": "Persona 1: General Doctor"
                },
                {
                    "k": "ul",
                    "items": [
                        "Name: Ahmed.",
                        "Age: 35.",
                        "Role: General Doctor.",
                        "Goals:",
                        "Examine patients.",
                        "Record symptoms.",
                        "Add diagnoses.",
                        "Prescribe drugs.",
                        "Monitor patient conditions."
                    ]
                },
                {
                    "k": "key",
                    "t": "Persona 2: Specialist Doctor"
                },
                {
                    "k": "ul",
                    "items": [
                        "Name: Sara.",
                        "Age: 40.",
                        "Role: Specialist Doctor.",
                        "Goals:",
                        "Review patient medical history.",
                        "Schedule medical procedures.",
                        "Monitor patient conditions.",
                        "Discharge patients."
                    ]
                }
            ],
            "fix": "تمرين المستشفى: استخراج المتطلبات بأنواعها، وتحويل متطلب من نوع لنوع، وده أهم تدريب في المحاضرة."
        }
    ],
    "close": "أهم حاجة في المحاضرة مش التعريفات، هي إنك تقرا وصف مشروع طويل وتطلع منه المتطلبات بأنواعها: Business (ليه)، Stakeholder (محتاج إيه)، Solution Functional + Non-Functional، وTransition (إزاي ننتقل). ولو عرفت تصنّف المتطلب صح، تقدر تكتبه صح وتختبره صح.",
    "review": {
        "summary": [
            {
                "heading": "المتطلب وتصنيفه",
                "points": [
                    "1. What is a Requirement?",
                    "2. Requirement Classification Scheme"
                ]
            },
            {
                "heading": "Functional وNon-Functional",
                "points": [
                    "3. Functional and Non-Functional Requirements",
                    "4. Mentcare System – Functional Requirements",
                    "5. Requirements Imprecision",
                    "6. Requirements 3Cs"
                ]
            },
            {
                "heading": "أنواع الـ Functional Requirements",
                "points": [
                    "7. Functional Requirements Types",
                    "8. Functional Decomposition and WBS"
                ]
            },
            {
                "heading": "الـ Non-Functional Requirements بالتفصيل",
                "points": [
                    "9. Non-Functional Requirements بالتفصيل",
                    "10. Types of Non-Functional Requirements",
                    "11. Metrics for Specifying NFR"
                ]
            },
            {
                "heading": "FURPS وFURPS+ وPerfect Technology",
                "points": [
                    "12. FURPS",
                    "13. FURPS+",
                    "14. Concept of Perfect Technology"
                ]
            },
            {
                "heading": "جمع المتطلبات وإدارة الـ Stakeholders",
                "points": [
                    "15. Requirement Elicitation Tasks",
                    "16. Mind Map",
                    "17. Manage Stakeholder Collaboration"
                ]
            },
            {
                "heading": "Persona وProto-Persona",
                "points": [
                    "18. Persona",
                    "19. Proto-Persona"
                ]
            },
            {
                "heading": "التدريبات العملية",
                "points": [
                    "20. حل Exercise: E-Commerce System",
                    "21. Exercise: Hospital Management System"
                ]
            }
        ],
        "terms": [
            {
                "en": "Business Requirement",
                "ar": "Why the project is needed"
            },
            {
                "en": "Stakeholder Requirement",
                "ar": "What stakeholder needs"
            },
            {
                "en": "Solution Requirement",
                "ar": "What the solution must provide"
            },
            {
                "en": "Transition Requirement",
                "ar": "Moving from AS-IS to TO-BE"
            },
            {
                "en": "Functional Requirement",
                "ar": "What the system does"
            },
            {
                "en": "Non-Functional Requirement",
                "ar": "How well the system works"
            },
            {
                "en": "Authentication",
                "ar": "Verify identity"
            },
            {
                "en": "Authorization",
                "ar": "Define permissions"
            },
            {
                "en": "Persona",
                "ar": "Fictional user based on research"
            },
            {
                "en": "Proto-Persona",
                "ar": "Fictional user based on limited information"
            },
            {
                "en": "WBS",
                "ar": "Breaking down work/functions"
            },
            {
                "en": "Elicitation",
                "ar": "Collecting requirements"
            },
            {
                "en": "Clear",
                "ar": "Understandable"
            },
            {
                "en": "Complete",
                "ar": "Contains necessary information"
            },
            {
                "en": "Consistent",
                "ar": "No contradictions"
            }
        ],
        "comparisons": [
            {
                "title": "Functional مقابل Non-Functional",
                "head": [
                    "Functional",
                    "Non-Functional"
                ],
                "rows": [
                    [
                        "وظيفة السيستم",
                        "جودة أو قيد على السيستم"
                    ],
                    [
                        "What does it do?",
                        "How well does it work?"
                    ],
                    [
                        "Search for products",
                        "Search within 2 seconds"
                    ],
                    [
                        "Book an appointment",
                        "Available 99.9%"
                    ],
                    [
                        "Generate reports",
                        "Generate reports securely"
                    ],
                    [
                        "Cancel a ticket",
                        "Response within 1 second"
                    ]
                ]
            },
            {
                "title": "أنواع الـ NFR ومصدر كل نوع",
                "head": [
                    "النوع",
                    "مصدر المتطلب"
                ],
                "rows": [
                    [
                        "Product",
                        "المنتج نفسه"
                    ],
                    [
                        "Organizational",
                        "المؤسسة وسياساتها"
                    ],
                    [
                        "External",
                        "قوانين أو جهات خارجية"
                    ]
                ]
            },
            {
                "title": "Persona مقابل Proto-Persona",
                "head": [
                    "Persona",
                    "Proto-Persona"
                ],
                "rows": [
                    [
                        "مبنية على دراسات المستخدمين",
                        "مبنية على معلومات محدودة"
                    ],
                    [
                        "أكثر دقة",
                        "أقل دقة"
                    ],
                    [
                        "مبنية على User Research",
                        "ممكن تتعمل كتمرين جماعي"
                    ],
                    [
                        "تمثل المستخدمين بشكل أفضل",
                        "تمثيل مبدئي للمستخدمين"
                    ]
                ]
            }
        ],
        "laws": [
            {
                "name": "أنواع المتطلبات",
                "statement": "أربعة: Business, Stakeholder, Solution, Transition",
                "why": "أي متطلب بتحاول تصنفه لازم يقع في واحد منهم، والتصنيف هو نص الإجابة."
            },
            {
                "name": "الـ 3Cs",
                "statement": "Clear, Complete, Consistent",
                "why": "سؤال \"أنهي واحدة مش من الـ 3Cs؟\" بيتحل بحفظ التلاتة بالاسم."
            },
            {
                "name": "أنواع الـ Functional Requirements",
                "statement": "تسعة أنواع: Authentication, Authorization, Data Processing, UI/UX, Reporting, System Integration, Transaction Handling, Error Handling & Logging, Backup & Recovery",
                "why": "بتيجي كسؤال \"اذكر\" أو \"صنّف المتطلب ده\"."
            },
            {
                "name": "FURPS",
                "statement": "Functionality, Usability, Reliability, Performance, Supportability",
                "why": "الاختصار نفسه هو السؤال؛ وFURPS+ بيضيف Design وImplementation وInterface وPhysical."
            },
            {
                "name": "أنواع الـ NFR",
                "statement": "تلاتة: Product, Organizational, External",
                "why": "المصدر هو اللي بيحدد النوع: المنتج نفسه، سياسات المؤسسة، ولا قوانين وجهات خارجية."
            }
        ],
        "discussion": [
            {
                "q": "إزاي تعيد كتابة متطلب وظيفي كـ Stakeholder Requirement؟",
                "a": "تحوله من \"السيستم هيعمل إيه\" لـ \"المستخدم محتاج إيه\"؛ مثال: Doctors need to examine patients, record their symptoms, add diagnoses, prescribe medications, schedule procedures, monitor conditions, and discharge patients.",
                "why": "لأن الـ Stakeholder Requirement بيتكلم عن احتياج الشخص مش عن وظيفة السيستم."
            },
            {
                "q": "إزاي تحوّل متطلب وظيفي لمتطلب غير وظيفي؟",
                "a": "تضيف شرط جودة أو قيد: إن البيانات تتخزن بشكل آمن ومحدش يوصلها غير الطاقم المصرح له.",
                "why": "لأنك مش بتضيف وظيفة جديدة، بتضيف How well."
            },
            {
                "q": "إيه مثال Transition Requirement لمستشفى؟",
                "a": "نقل كل سجلات المرضى من النظام القديم للنظام الجديد قبل التشغيل، أو تدريب الطاقم على النظام قبل ما يستخدموه.",
                "why": "الـ Transition بيتكلم عن الانتقال من AS-IS لـ TO-BE، مش عن وظيفة في النظام."
            },
            {
                "q": "إيه مثال Business Requirement؟",
                "a": "المستشفى عايز يحسّن جودة رعاية المرضى ويزود كفاءة التشغيل.",
                "why": "لأنه هدف عام للمؤسسة Why مش وظيفة محددة في السيستم."
            },
            {
                "q": "إزاي تعمل Persona من متطلب؟",
                "a": "تحدد نوع المستخدم وأهدافه من المتطلب؛ مثال: دكتور عام عنده 35 سنة بيشخص ويوصف دوا، ودكتور متخصص بيشوف التاريخ المرضي ويعمل إجراءات ويخرج المرضى.",
                "why": "الـ Persona بتديك صورة المستخدم الحقيقي عشان تكتب متطلبات تناسبه."
            }
        ],
        "whyHow": [
            {
                "q": "إزاي تفرق بين Functional وNon-Functional في سؤال؟",
                "a": "لو المتطلب بيقول السيستم بيعمل إيه → Functional. لو بيقول بيشتغل بكفاءة إيه (سرعة، أمان، اعتمادية) → Non-Functional."
            },
            {
                "q": "إزاي تعرف إن متطلب قابل للاختبار Verifiable؟",
                "a": "لو فيه رقم أو مقياس تقدر تقيسه، زي \"يرد في أقل من ثانيتين\" — أما \"سريع\" فده Goal مش Requirement."
            },
            {
                "q": "إزاي تفصل FR عن NFR بقاعدة Perfect Technology؟",
                "a": "لو الوظيفة نفسها مش هتتأثر لو التكنولوجيا كانت مثالية فهو Functional، ولو المتطلب موجود عشان قصور في التكنولوجيا فهو NFR."
            }
        ],
        "applied": [
            {
                "q": "وصف مشروع E-commerce: إزاي تطلع المتطلبات؟",
                "a": "الـ Functional: تصفح المنتجات، اختيارها، إضافتها للسلة، الدفع بأنواعه، الشحن بأنواعه، وإدارة المنتجات والعملاء والمخزون. والـ NFR: دفع آمن، الالتزام بالقوانين، معيار المؤسسة، متطلبات العميل التقنية، سرعة استجابة، وتحمل الأعطال."
            },
            {
                "q": "نظام مستشفى فيه دكاترة ومرضى: إزاي تصنّف متطلباته؟",
                "a": "الـ Functional: فحص المرضى، إضافة التشخيص، تسجيل الأعراض، وصف الدوا، تحديد الإجراءات، تسجيل الحالة، وخروج المريض. والـ Transition: نقل السجلات القديمة والتدريب."
            },
            {
                "q": "متطلب \"السيستم يرد في أقل من ثانيتين\" — نوعه إيه؟",
                "a": "Non-Functional Performance، لأنه بيحدد مستوى أداء مش وظيفة."
            },
            {
                "q": "متطلب \"كل موظف له رقم تعريفي من 8 أرقام\" — نوعه إيه؟",
                "a": "Functional Data Processing، لأنه قاعدة على البيانات اللي السيستم بيتعامل معاها."
            }
        ],
        "test": [
            {
                "q": "The system shall respond within 2 seconds. This is:",
                "options": [
                    "Functional Requirement",
                    "Non-Functional Requirement",
                    "Business Requirement",
                    "Transition Requirement"
                ],
                "correct": 1,
                "why": "لأنه بيحدد سرعة وأداء السيستم."
            },
            {
                "q": "A company wants to increase its sales by 30%. This is:",
                "options": [
                    "Stakeholder Requirement",
                    "Functional Requirement",
                    "Business Requirement",
                    "Transition Requirement"
                ],
                "correct": 2,
                "why": "لأنه هدف عام للمؤسسة وبيجاوب عن Why."
            },
            {
                "q": "Users must attend training before using the new system. This is:",
                "options": [
                    "Product Requirement",
                    "Transition Requirement",
                    "External Requirement",
                    "Functional Requirement"
                ],
                "correct": 1,
                "why": "لأنه متعلق بالانتقال للنظام الجديد."
            },
            {
                "q": "Verifying a user's identity is called:",
                "options": [
                    "Authorization",
                    "Authentication",
                    "Reporting",
                    "Recovery"
                ],
                "correct": 1,
                "why": "Authentication = أنت مين؟"
            },
            {
                "q": "Defining what an admin can access is:",
                "options": [
                    "Authentication",
                    "Authorization",
                    "Backup",
                    "Elicitation"
                ],
                "correct": 1,
                "why": "Authorization بتحدد الصلاحيات."
            },
            {
                "q": "Which of the following is NOT one of the 3Cs?",
                "options": [
                    "Clear",
                    "Complete",
                    "Consistent",
                    "Correct"
                ],
                "correct": 3,
                "why": "الـ 3Cs في المحاضرة هي Clear, Complete, Consistent."
            },
            {
                "q": "A requirement resulting from government laws is:",
                "options": [
                    "Product",
                    "Organizational",
                    "External",
                    "Transition"
                ],
                "correct": 2,
                "why": "القوانين واللوائح من مصادر خارجية."
            },
            {
                "q": "FURPS: The letter U stands for:",
                "options": [
                    "Usability",
                    "Utility",
                    "User",
                    "Usage"
                ],
                "correct": 0,
                "why": "U = Usability."
            },
            {
                "q": "A Persona based on limited user information is:",
                "options": [
                    "Stakeholder Map",
                    "Proto-Persona",
                    "Business Requirement",
                    "WBS"
                ],
                "correct": 1,
                "why": "Proto-Persona مبنية على معلومات محدودة."
            },
            {
                "q": "Breaking a complex function into smaller functions is:",
                "options": [
                    "Elicitation",
                    "Authentication",
                    "Functional Decomposition",
                    "Integration"
                ],
                "correct": 2,
                "why": "ده تعريف Functional Decomposition."
            }
        ]
    }
};
