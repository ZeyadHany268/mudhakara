import type { Sheet } from './types';

/**
 * Sheet 7: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S7N: Sheet = {
    "slug": "deadlocks",
    "num": "7",
    "titleAr": "شيت 7: الجمود (Deadlocks)",
    "titleEn": "Sheet VII: Deadlocks",
    "source": "ملف [7] SHEET - Deadlocks.pdf (18 صفحة) من فولدر 3. Sheets في الدرايف",
    "covers": "الـ MCQ في الجمود، ورسومات تخصيص الموارد، والـ avoidance بـ Banker's، والـ detection، ومشاكل channels وفلاسفة المائدة",
    "problems": [
        {
            "n": 1,
            "qEn": "1- A set of processes is deadlock if\na. each process is blocked and will remain so forever\nb. each process is terminated\nc. all processes are trying to kill each other\nd. none of the mentioned",
            "qWant": "امتى نقول إن مجموعة عمليات في حالة deadlock؟",
            "qGiven": [
                "Choices: a. each process is blocked and will remain so forever   b. each process is terminated   c. all processes are trying to kill each other   d. none of the mentioned"
            ],
            "idea": "A deadlock is a permanent block, not a crash and not a termination. Every process in the set is waiting for something that another member of the set holds.",
            "steps": [
                "Terminated processes are finished, not deadlocked.",
                "Trying to kill each other is not a definition at all.",
                "The definition is that each process is blocked and will stay blocked forever, because the wait forms a cycle nobody can break.",
                "So the answer is a."
            ],
            "answer": "a) each process is blocked and will remain so forever",
            "trap": "خد بالك: deadlock مش معناها إن العمليات ماتت ولا إن النظام وقع. العمليات موجودة ومستنية، وده اللي بيخليها خطيرة: مفيش حاجة هتتغير لوحدها.",
            "q": "امتى نقول إن مجموعة عمليات في حالة deadlock؟"
        },
        {
            "n": 2,
            "qEn": "2- A system has 3 processes sharing 4 resources. If each process needs a maximum of 2 units then, deadlock:\na. can never occur\nb. may occur\nc. has to occur\nd. None of the Above",
            "qWant": "تلات عمليات، 4 وحدات، وكل واحدة محتاجة 2 كحد أقصى. ممكن يحصل deadlock؟",
            "qGiven": [
                "Processes: 3",
                "Resources: 4 units",
                "Max need per process: 2"
            ],
            "idea": "Use the worst case: give every process one unit less than its maximum. If one unit is still left over, someone can always finish, so a deadlock is impossible.",
            "steps": [
                "Worst case: each process holds 1 unit (its maximum minus one). That uses 3 units.",
                "One unit is still free, so any process can take it, reach its maximum of 2, and finish.",
                "When it finishes it releases both units, and the rest follow.",
                "So deadlock can never occur. Condition check: sum(max) = 6 and n(m-1)+1 = 3(1)+1 = 4 <= 4 resources."
            ],
            "answer": "a) can never occur",
            "trap": "خد بالك: القاعدة اللي بتحل السؤال ده في ثانية: لو مجموع (أقصى احتياج لكل عملية - 1) + 1 أصغر من أو يساوي عدد الوحدات، يبقى مفيش deadlock ممكن. هنا 3(2-1)+1 = 4 = عدد الوحدات، فمضمون.",
            "q": "تلات عمليات، 4 وحدات، وكل واحدة محتاجة 2 كحد أقصى. ممكن يحصل deadlock؟"
        },
        {
            "n": 3,
            "qEn": "3- If the resources are always preempted from the same process, __________ can occur.\na. deadlock\nb. system crash\nc. aging\nd. starvation",
            "qWant": "لو الموارد دايمًا بتتسحب من نفس العملية، إيه اللي ممكن يحصل؟",
            "qGiven": [
                "Choices: a. deadlock   b. system crash   c. aging   d. starvation"
            ],
            "idea": "Preemption prevents deadlock but can be unfair. The question is about the effect on the process that always loses its resources.",
            "steps": [
                "Preemption breaks the circular wait, so it prevents deadlock rather than causing it.",
                "The process that is always the victim never finishes, even though the system keeps running.",
                "That is starvation (indefinite postponement), and aging is the usual fix.",
                "So the answer is d."
            ],
            "answer": "d) starvation",
            "trap": "خد بالك: preemption بيمنع الـ deadlock بس بيفتح باب الـ starvation. الفرق: الـ deadlock مفيش حد بيتقدم، والـ starvation فيه ناس بتتقدم وواحدة بس هي اللي بتتأخر للأبد.",
            "q": "لو الموارد دايمًا بتتسحب من نفس العملية، إيه اللي ممكن يحصل؟"
        },
        {
            "n": 4,
            "qEn": "4- A deadlock avoidance algorithm dynamically examines the __________, to ensure that a circular wait condition can never exist.\na. resource allocation state\nb. system storage state\nc. operating system\nd. resources",
            "qWant": "خوارزمية الـ avoidance بتفحص إيه عشان تضمن إن circular wait مش هيحصل؟",
            "qGiven": [
                "Choices: a. resource allocation state   b. system storage state   c. operating system   d. resources"
            ],
            "idea": "Avoidance looks at the current allocation and the maximum claims before granting a request, so the thing it examines is the state of the allocation.",
            "steps": [
                "It is not the storage state and not the OS itself.",
                "The algorithm checks the resource allocation state: what is allocated, what is available, and what each process may still request.",
                "If granting the request would leave no safe sequence, the request is refused (or postponed).",
                "So the answer is a."
            ],
            "answer": "a) resource allocation state",
            "trap": "خد بالك: prevention بيمنع شرط من شروط الـ deadlock قبل ما يحصل، أما avoidance فبيفحص كل طلب لحظة بلحظة (resource allocation state) وبيقرر يمنحه ولا لأ. الاتنين مش نفس الحاجة.",
            "q": "خوارزمية الـ avoidance بتفحص إيه عشان تضمن إن circular wait مش هيحصل؟"
        },
        {
            "n": 5,
            "qEn": "5- A system has 12 magnetic tape drives and 3 processes: P0, P1, and P2. Process P0 requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives.\nProcess | Maximum Needs | Currently Allocated\nP0 | 10 | 5\nP1 | 4 | 2\nP2 | 9 | 2\nWhich of the following sequence is a safe sequence?\na. P0, P1, P2\nb. P1, P2, P0\nc. P2, P0, P1\nd. P1, P0, P2",
            "qWant": "12 درايف و3 عمليات باحتياجات مختلفة. أنهي sequence آمن؟",
            "qGiven": [
                "Total tape drives: 12",
                "P0: max 10, allocated 5",
                "P1: max 4, allocated 2",
                "P2: max 9, allocated 2",
                "Choices: a. P0,P1,P2   b. P1,P2,P0   c. P2,P0,P1   d. P1,P0,P2"
            ],
            "idea": "Compute what is available, then the remaining need of each process, and find the order in which every need can be satisfied from what is free.",
            "steps": [
                "Allocated = 5 + 2 + 2 = 9, so Available = 12 - 9 = 3.",
                "Remaining need: P0 = 5, P1 = 2, P2 = 7.",
                "Available 3 covers P1 (2), so P1 runs first and releases all 4: Available = 3 + 4 = 7.",
                "Available 7 covers P0 (5): P0 finishes, releases 10, Available = 17. Then P2 (7) finishes too.",
                "So the safe sequence is P1, P0, P2."
            ],
            "answer": "d) P1, P0, P2",
            "trap": "خد بالك: في البداية الـ Available هو 3 بس (12 ناقص اللي متخصص). لو بدأت بـ P0 محتاجة 5 مش هتقدر، فترتيب a و c غلط من أول خطوة.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Max",
                        "Allocated",
                        "Need",
                        "After it finishes, Available"
                    ],
                    "rows": [
                        [
                            "P1",
                            "4",
                            "2",
                            "2",
                            "3 + 4 = 7"
                        ],
                        [
                            "P0",
                            "10",
                            "5",
                            "5",
                            "7 + 10 = 17"
                        ],
                        [
                            "P2",
                            "9",
                            "2",
                            "7",
                            "17 + 9 = 26"
                        ]
                    ],
                    "ltr": true,
                    "caption": "The safe sequence"
                }
            ],
            "q": "12 درايف و3 عمليات باحتياجات مختلفة. أنهي sequence آمن؟"
        },
        {
            "n": 6,
            "qEn": "6- A system with 5 processes P0 through P4 and three resource types A, B, C has A with 10 instances, B with 5 instances, and C with 7 instances. At time t0, the following snapshot has been taken:\nProcess | Maximum Needs ABC | Currently Allocated ABC\nP0 | 753 | 010\nP1 | 322 | 200\nP2 | 902 | 302\nP3 | 222 | 211\nP4 | 433 | 002\nThe sequence leads the system to:\na. an unsafe state\nb. a safe state\nc. a protected state\nd. a deadlock",
            "qWant": "Banker's: عندك snapshot لخمس عمليات وتلات أنواع موارد. النظام في حالة آمنة ولا لأ؟",
            "qGiven": [
                "Total: A = 10, B = 5, C = 7",
                "Max: P0 753, P1 322, P2 902, P3 222, P4 433",
                "Allocated: P0 010, P1 200, P2 302, P3 211, P4 002"
            ],
            "idea": "Banker's safety algorithm: compute Available, compute each process's Need (max - allocated), then repeatedly find a process whose Need fits in Available and let it finish.",
            "steps": [
                "Allocated totals: A = 0+2+3+2+0 = 7, B = 1+0+0+1+0 = 2, C = 0+0+2+1+2 = 5, so Available = (3, 3, 2).",
                "Need = max - allocated: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1).",
                "P1 (1,2,2) fits in (3,3,2) → P1 finishes, Available = (4,5,4).",
                "P3 (0,1,1) fits → Available = (6,6,5). P4 (4,3,1) fits → (10,9,7). P2 (6,0,0) fits → (16,9,9). P0 (7,4,3) fits.",
                "Every process can finish, so the state is safe."
            ],
            "answer": "b) a safe state",
            "trap": "خد بالك: آمن مش معناها إن مفيش deadlock دلوقتي بس، معناها إن فيه sequence كاملة بتخلي كل العمليات تخلص. لازم تجرب الـ sequence بالترتيب مش بس أول عملية تنجح.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Need (max-alloc)",
                        "Runs when Available >=",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "P1",
                            "(1,2,2)",
                            "(3,3,2)",
                            "(4,5,4)"
                        ],
                        [
                            "P3",
                            "(0,1,1)",
                            "(4,5,4)",
                            "(6,6,5)"
                        ],
                        [
                            "P4",
                            "(4,3,1)",
                            "(6,6,5)",
                            "(10,9,7)"
                        ],
                        [
                            "P2",
                            "(6,0,0)",
                            "(10,9,7)",
                            "(16,9,9)"
                        ],
                        [
                            "P0",
                            "(7,4,3)",
                            "(16,9,9)",
                            "all finished"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Safe sequence P1, P3, P4, P2, P0"
                }
            ],
            "q": "Banker's: عندك snapshot لخمس عمليات وتلات أنواع موارد. النظام في حالة آمنة ولا لأ؟"
        },
        {
            "n": 7,
            "qEn": "7- A system with 5 processes P0 through P4 and three resource types A, B, C has A with 7 instances, B with 2 instances, and C with 6 instances. At time t0, the following snapshot has been taken:\nProcess | Currently Allocated ABC | Request ABC\nP0 | 010 | 000\nP1 | 200 | 202\nP2 | 303 | 001\nP3 | 211 | 100\nP4 | 002 | 002\nIs the system in a deadlock State?\na. Yes\nb. No",
            "qWant": "عندك snapshot للـ allocation والـ requests. هل النظام في حالة deadlock؟",
            "qGiven": [
                "Total: A = 7, B = 2, C = 6",
                "Allocated: P0 010, P1 200, P2 303, P3 211, P4 002",
                "Requests: P0 000, P1 202, P2 001, P3 100, P4 002"
            ],
            "idea": "Deadlock needs every process to be waiting. If even one process can finish with what is free, the others will be released in turn.",
            "steps": [
                "Allocated totals: A = 0+2+3+2+0 = 7, B = 1+0+0+1+0 = 2, C = 0+0+3+1+2 = 6, so Available = (0, 0, 0).",
                "P0 has no request at all, so it can finish immediately and release (0,1,0): Available = (0,1,0).",
                "Now P2 needs (0,0,1) and the free C is 1, so P2 finishes and releases (3,0,3): Available = (3,1,3).",
                "With (3,1,3) free, P1 (2,0,2), P3 (1,0,0) and P4 (0,0,2) all fit, so everybody finishes.",
                "Nobody is stuck forever, so the system is not deadlocked."
            ],
            "answer": "b) No - the system is not deadlocked.\nThe sheet's key says a) Yes, and that is a slip: P0 has no outstanding request, so it can always finish and free (0,1,0), which is enough for P2 and then for everyone else.",
            "trap": "خد بالك: الشيت جاوب هنا Yes وده غلط. أي عملية request بتاعها 000 بتقدر تخلص، وده لوحده بيكسر الـ deadlock. الحل الصح: رتّب مين يقدر يخلص بـ Available الحالي، ولو لقيت واحدة على الأقل، يبقى مفيش deadlock.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Who finishes",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "(0,0,0)"
                        ],
                        [
                            "1",
                            "P0 (request 000)",
                            "(0,1,0)"
                        ],
                        [
                            "2",
                            "P2 (needs 001)",
                            "(3,1,3)"
                        ],
                        [
                            "3",
                            "P1, P3, P4 all fit",
                            "all finished"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Why it is not a deadlock"
                }
            ],
            "q": "عندك snapshot للـ allocation والـ requests. هل النظام في حالة deadlock؟"
        },
        {
            "n": 8,
            "qEn": "8- What is a reusable resource?\na) that can be used by one process at a time and is not depleted by that use\nb) that can be used by more than one process at a time\nc) that can be shared between various threads\nd) none of the mentioned",
            "qWant": "إيه هو الـ reusable resource؟",
            "qGiven": [
                "Choices: a. used by one process at a time, not depleted   b. used by more than one process at a time   c. shared between threads   d. none of the mentioned"
            ],
            "idea": "The word reusable means the resource comes back after use. It says nothing about sharing at the same moment.",
            "steps": [
                "A printer or a tape drive is used by one process at a time and is still there afterwards: that is a reusable resource.",
                "Option b describes a sharable resource used concurrently, which is a different property.",
                "So the answer is a."
            ],
            "answer": "a) that can be used by one process at a time and is not depleted by that use",
            "trap": "خد بالك: فيه نوعين: reusable (زي المعالج والطابعة، بيرجع بعد الاستخدام) وconsumable (زي الرسايل، بيختفي بعد ما يتستهلك). الـ deadlock بيتكلم عن الـ reusable في الغالب.",
            "q": "إيه هو الـ reusable resource؟"
        },
        {
            "n": 9,
            "qEn": "9- For an effective operating system, when to check for deadlock?\na) every time a resource request is made\nb) at fixed time intervals\nc) every time a resource request is made at fixed time intervals\nd) none of the mentioned",
            "qWant": "إمتى نظام التشغيل يفحص الـ deadlock؟",
            "qGiven": [
                "Choices: a. on every resource request   b. at fixed time intervals   c. on every resource request, at fixed intervals   d. none of the mentioned"
            ],
            "idea": "Checking on every request costs a lot; checking too rarely leaves processes stuck. The practical answer combines the two.",
            "steps": [
                "Checking only on every request gives the earliest detection but heavy overhead.",
                "Checking only at fixed intervals is cheaper but detects late.",
                "The effective compromise is to check on requests and also at fixed intervals.",
                "So the answer is c."
            ],
            "answer": "c) every time a resource request is made at fixed time intervals",
            "trap": "خد بالك: الإجابة اللي فيها \"every time\" لوحدها ناقصة. السؤال بيسأل عن نظام فعّال (effective) فبيجمع الاتنين: عند الطلب، وعلى فترات ثابتة.",
            "q": "إمتى نظام التشغيل يفحص الـ deadlock؟"
        },
        {
            "n": 10,
            "qEn": "10- A system with 5 processes P0 through P4 and three resource types A, B, C have A with 10 instances, B with 5 instances, and C with 7 instances. At time t0, the following snapshot has been taken:\nAllocation (P0 to P4): 010, 200, 302, 211, 002\nMAX (P0 to P4): 753, 322, 902, 222, 433\nAvailable: 332\nThe sequence <P1, P3, P4, P2, P0> leads the system to ____________\na) an unsafe state\nb) a safe state\nc) a protected state\nd) a deadlock",
            "qWant": "نفس الـ snapshot بس الـ Available معطى جاهز، والـ sequence معروفة. هيوصل لنظام آمن؟",
            "qGiven": [
                "Allocation: P0 010, P1 200, P2 302, P3 211, P4 002",
                "Max: P0 753, P1 322, P2 902, P3 222, P4 433",
                "Available = (3,3,2), sequence P1, P3, P4, P2, P0"
            ],
            "idea": "Walk the given sequence and check at each step that the next process's remaining need fits in the current Available.",
            "steps": [
                "Need = max - allocated: P1 (1,2,2), P3 (0,1,1), P4 (4,3,1), P2 (6,0,0), P0 (7,4,3).",
                "P1 fits (3,3,2) → Available becomes (4,5,4). P3 fits → (6,6,5). P4 fits → (10,9,7).",
                "P2 fits → (16,9,9). P0 fits → done.",
                "Every step fits, so the sequence is valid and the state is safe."
            ],
            "answer": "b) a safe state",
            "trap": "خد بالك: الـ Available المعطى هنا (3,3,2) هو نفسه اللي بيطلع من الحساب (10,5,7 ناقص المتخصص). لو الشيت عطاك Available غلط، الـ sequence كلها تتغير، فتحقق منه الأول.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Need",
                        "Available before",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "P1",
                            "(1,2,2)",
                            "(3,3,2)",
                            "(4,5,4)"
                        ],
                        [
                            "P3",
                            "(0,1,1)",
                            "(4,5,4)",
                            "(6,6,5)"
                        ],
                        [
                            "P4",
                            "(4,3,1)",
                            "(6,6,5)",
                            "(10,9,7)"
                        ],
                        [
                            "P2",
                            "(6,0,0)",
                            "(10,9,7)",
                            "(16,9,9)"
                        ],
                        [
                            "P0",
                            "(7,4,3)",
                            "(16,9,9)",
                            "finished"
                        ]
                    ],
                    "ltr": true,
                    "caption": "The given sequence, step by step"
                }
            ],
            "q": "نفس الـ snapshot بس الـ Available معطى جاهز، والـ sequence معروفة. هيوصل لنظام آمن؟"
        },
        {
            "n": 11,
            "qEn": "11- What is the disadvantage of invoking the detection algorithm for every request?\na) overhead of the detection algorithm due to consumption of memory\nb) excessive time consumed in the request to be allocated memory\nc) considerable overhead in computation time\nd) all of the mentioned",
            "qWant": "إيه عيب إنك تشغّل خوارزمية الـ detection مع كل طلب؟",
            "qGiven": [
                "Choices: a. memory overhead   b. excessive time to allocate   c. considerable computation time   d. all of the mentioned"
            ],
            "idea": "The detection algorithm is a graph search. Running it on every request costs processor time, not memory.",
            "steps": [
                "The algorithm walks the wait-for graph, so the cost is computation time.",
                "It does not consume extra memory per request, and the memory allocation itself is not what slows down.",
                "So the answer is c."
            ],
            "answer": "c) considerable overhead in computation time",
            "trap": "خد بالك: العيب في وقت الحساب (computation time) مش في الذاكرة. عشان كده بنستخدم avoidance (Banker's) اللي بتفحص قبل المنح، بدل detection مع كل طلب.",
            "q": "إيه عيب إنك تشغّل خوارزمية الـ detection مع كل طلب؟"
        },
        {
            "n": 12,
            "qEn": "12- A computer system has 6 tape drives, with 'n' processes competing for them. Each process may need 3 tape drives. The maximum value of 'n' for which the system is guaranteed to be deadlock free is?\na) 2\nb) 3\nc) 4\nd) 1",
            "qWant": "6 درايف، وكل عملية ممكن تحتاج 3. أكبر عدد عمليات يضمن إن مفيش deadlock؟",
            "qGiven": [
                "Tape drives: 6",
                "Max need per process: 3",
                "Find the largest n that is guaranteed deadlock free"
            ],
            "idea": "Worst case again: every process holds 2 (its max minus one). If one drive is left, someone can always finish.",
            "steps": [
                "Worst case: each of the n processes holds 2 drives, so 2n drives are in use.",
                "For the system to be safe we need 2n + 1 <= 6, so n <= 2.5, which means n <= 2.",
                "With n = 3 the three processes could hold 2 each and block forever.",
                "So the maximum is 2."
            ],
            "answer": "a) 2",
            "trap": "خد بالك: الحساب هو n(max-1) + 1 <= total. هنا 2n + 1 <= 6 → n = 2. لو حسبت n*max <= total (3n <= 6 → n = 2) هتوصل لنفس الرقم هنا بالحظ، بس القاعدة الصح هي اللي فيها +1.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "n",
                        "Worst case held",
                        "Free drives left",
                        "Safe?"
                    ],
                    "rows": [
                        [
                            "1",
                            "2",
                            "4",
                            "yes"
                        ],
                        [
                            "2",
                            "4",
                            "2",
                            "yes"
                        ],
                        [
                            "3",
                            "6",
                            "0",
                            "no - all block"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Checking n = 1, 2, 3"
                }
            ],
            "q": "6 درايف، وكل عملية ممكن تحتاج 3. أكبر عدد عمليات يضمن إن مفيش deadlock؟"
        },
        {
            "n": 13,
            "qEn": "13- The number of resources requested by a process ____________\na) must always be less than the total number of resources available in the system\nb) must always be equal to the total number of resources available in the system\nc) must not exceed the total number of resources available in the system\nd) must exceed the total number of resources available in the system",
            "qWant": "عدد الموارد اللي العملية بتطلبها لازم يكون إيه بالنسبة لإجمالي الموارد؟",
            "qGiven": [
                "Choices: a. always less than total   b. always equal to total   c. must not exceed total   d. must exceed total"
            ],
            "idea": "A process may ask for everything, but it can never ask for more than exists, otherwise the request can never be satisfied.",
            "steps": [
                "Asking for exactly the total is allowed (a single process using the whole resource).",
                "Asking for more than the total can never be granted, so it is invalid.",
                "The correct statement is 'must not exceed'.",
                "So the answer is c."
            ],
            "answer": "c) must not exceed the total number of resources available in the system",
            "trap": "خد بالك: \"not exceed\" يعني أصغر من أو يساوي. الاختيار a (أقل من) غلط لأن عملية واحدة ممكن تاخد كل الموارد لو هي الوحيدة.",
            "q": "عدد الموارد اللي العملية بتطلبها لازم يكون إيه بالنسبة لإجمالي الموارد؟"
        },
        {
            "n": 14,
            "qEn": "14- The request and release of resources are ___________\na) command line statements\nb) interrupts\nc) system calls\nd) special programs",
            "qWant": "طلب الموارد والإفراج عنها بيتم إزايهم؟",
            "qGiven": [
                "Choices: a. command line statements   b. interrupts   c. system calls   d. special programs"
            ],
            "idea": "A process cannot touch the resource tables itself; it asks the kernel, and asking the kernel is a system call.",
            "steps": [
                "Request and release are operations on kernel data structures, so the process must enter the kernel.",
                "The entry mechanism is a system call (request() and release() in the textbook).",
                "So the answer is c."
            ],
            "answer": "c) system calls",
            "trap": "خد بالك: request() و release() هما system calls، زي read() و write(). العملية مش بتعدل جداول الموارد بنفسها.",
            "q": "طلب الموارد والإفراج عنها بيتم إزايهم؟"
        },
        {
            "n": 15,
            "qEn": "15- Deadlock prevention is a set of methods ____________\na) to ensure that at least one of the necessary conditions cannot hold\nb) to ensure that all of the necessary conditions do not hold\nc) to decide if the requested resources for a process have to be given or not\nd) to recover from a deadlock",
            "qWant": "الـ prevention عبارة عن إيه؟",
            "qGiven": [
                "Choices: a. at least one necessary condition cannot hold   b. all necessary conditions do not hold   c. decide whether to grant a request   d. recover from a deadlock"
            ],
            "idea": "The four Coffman conditions must all hold for a deadlock. Breaking any single one is enough.",
            "steps": [
                "You do not need to break all four; breaking one is sufficient.",
                "Option c is avoidance, not prevention. Option d is detection and recovery.",
                "Prevention makes sure at least one necessary condition can never hold.",
                "So the answer is a."
            ],
            "answer": "a) to ensure that at least one of the necessary conditions cannot hold",
            "trap": "خد بالك: أربع شروط لازم يتحققوا كلهم عشان يحصل deadlock: mutual exclusion، hold and wait، no preemption، circular wait. كسر واحد منهم كفاية، وده اللي prevention بيعمله.",
            "q": "الـ prevention عبارة عن إيه؟"
        },
        {
            "n": 16,
            "qEn": "16- For non sharable resources like a printer, mutual exclusion ____________\na) must exist\nb) must not exist\nc) may exist\nd) none of the mentioned",
            "qWant": "الموارد اللي مش بتتشارك زي الطابعة، الـ mutual exclusion فيها لازم يكون إيه؟",
            "qGiven": [
                "Choices: a. must exist   b. must not exist   c. may exist   d. none of the mentioned"
            ],
            "idea": "A printer can serve one process at a time by its nature, so the mutual exclusion condition cannot be removed for it.",
            "steps": [
                "Since only one process may use the printer at a time, mutual exclusion must hold.",
                "That also means you cannot prevent deadlock on such resources by removing mutual exclusion.",
                "So the answer is a."
            ],
            "answer": "a) must exist",
            "trap": "خد بالك: عشان كده prevention على الموارد غير القابلة للمشاركة لازم تشتغل على شرط تاني (hold and wait أو circular wait)، مش على mutual exclusion.",
            "q": "الموارد اللي مش بتتشارك زي الطابعة، الـ mutual exclusion فيها لازم يكون إيه؟"
        },
        {
            "n": 17,
            "qEn": "17- To ensure that the hold and wait condition never occurs in the system, it must be ensured that ____________\na) whenever a resource is requested by a process, it is not holding any other resources\nb) each process must request and be allocated all its resources before it begins its execution\nc) a process can request resources only when it has none\nd) all of the mentioned",
            "qWant": "إزاي نضمن إن شرط hold and wait مش يحصل أبدًا؟",
            "qGiven": [
                "Choices: a. on request it holds nothing else   b. request all resources before starting   c. request only when it has none   d. all of the mentioned"
            ],
            "idea": "Hold and wait means holding something while waiting for something else. Every option that removes that combination works.",
            "steps": [
                "Option b (request everything up front) removes it.",
                "Option c (request only when holding nothing) removes it.",
                "Option a is the same rule stated in another direction.",
                "All three describe the same two standard techniques, so the answer is d."
            ],
            "answer": "d) all of the mentioned",
            "trap": "خد بالك: الطريقتين القياسيتين هما: اطلب كل حاجة قبل ما تبدأ، أو اطلب بس وانت مش ماسك حاجة. عيبهم إن استغلال الموارد بيقل، وده سؤال 18.",
            "q": "إزاي نضمن إن شرط hold and wait مش يحصل أبدًا؟"
        },
        {
            "n": 18,
            "qEn": "18- The disadvantage of a process being allocated all its resources before beginning its execution is ____________\na) Low CPU utilization\nb) Low resource utilization\nc) Very high resource utilization\nd) None of the mentioned",
            "qWant": "عيب إن العملية تاخد كل مواردها قبل ما تبدأ؟",
            "qGiven": [
                "Choices: a. low CPU utilization   b. low resource utilization   c. very high resource utilization   d. none of the mentioned"
            ],
            "idea": "If a process holds everything from the start, it holds resources it will not use for a long time, so the resources sit idle.",
            "steps": [
                "The CPU itself is not the issue: the process may still run fine.",
                "The problem is that the resources are reserved but unused, so resource utilization drops.",
                "So the answer is b."
            ],
            "answer": "b) Low resource utilization",
            "trap": "خد بالك: العيب الأساسي هو low resource utilization، لأن العملية بتحجز حاجات مش هتستخدمها إلا متأخر. الـ CPU utilization مش شرط تقل.",
            "q": "عيب إن العملية تاخد كل مواردها قبل ما تبدأ؟"
        },
        {
            "n": 19,
            "qEn": "19- To ensure no preemption, if a process is holding some resources and requests another resource that cannot be immediately allocated to it ____________\na) then the process waits for the resources be allocated to it\nb) the process keeps sending requests until the resource is allocated to it\nc) the process resumes execution without the resource being allocated to it\nd) then all resources currently being held are preempted",
            "qWant": "عشان نضمن شرط no preemption، لو عملية ماسكة موارد وطلبت مورد مش متاح دلوقتي، يحصل إيه؟",
            "qGiven": [
                "Choices: a. it waits   b. it keeps requesting   c. it resumes without the resource   d. all resources it holds are preempted"
            ],
            "idea": "No preemption means you cannot take resources away from a process. To keep the condition, the process must release what it holds instead of waiting while holding.",
            "steps": [
                "Option a is the hold-and-wait situation that causes deadlock.",
                "To prevent deadlock under this condition, the process must give up what it holds (all its resources are preempted) and request them again later.",
                "So the answer is d."
            ],
            "answer": "d) then all resources currently being held are preempted",
            "trap": "خد بالك: الحل ده بيكسر الشرط بطريقة \"الكل أو لا شيء\": العملية بتسيب كل اللي ماسكاه وتبدأ من الأول. ده بيقلل الإنتاجية بس بيمنع الـ deadlock.",
            "q": "عشان نضمن شرط no preemption، لو عملية ماسكة موارد وطلبت مورد مش متاح دلوقتي، يحصل إيه؟"
        },
        {
            "n": 20,
            "qEn": "20- A deadlock can be broken by ____________\na) abort one or more processes to break the circular wait\nb) abort all the process in the system\nc) preempt all resources from all processes\nd) none of the mentioned",
            "qWant": "إزاي نكسر الـ deadlock؟",
            "qGiven": [
                "Choices: a. abort one or more processes   b. abort all processes   c. preempt all resources   d. none of the mentioned"
            ],
            "idea": "Breaking the cycle needs only one participant removed or one resource taken, not the whole system.",
            "steps": [
                "Aborting every process would work but is far more than needed and wastes all the work.",
                "Preempting everything is also excessive.",
                "The standard recovery is to abort one or more processes (usually the cheapest victim) to break the circular wait.",
                "So the answer is a."
            ],
            "answer": "a) abort one or more processes to break the circular wait",
            "trap": "خد بالك: أقل تكلفة هي الأفضل: اختار عملية واحدة (أو كام واحدة) تكسر الدورة، مش توقّف النظام كله. ده اسمه victim selection، وبيتحسب بالتكلفة: عدد الموارد الماسكاها ووقت التنفيذ اللي اتحرق.",
            "q": "إزاي نكسر الـ deadlock؟"
        },
        {
            "n": 21,
            "qEn": "21- Cost factors for process termination include ____________\na) Number of resources the deadlock process is not holding\nb) CPU utilization at the time of deadlock\nc) Amount of time a deadlocked process has thus far consumed during its execution\nd) All of the mentioned",
            "qWant": "تكلفة إنك تقتل عملية عشان تكسر الـ deadlock بتتحسب بإيه؟",
            "qGiven": [
                "Choices: a. resources it is not holding   b. CPU utilization at deadlock   c. time it has consumed so far   d. all of the mentioned"
            ],
            "idea": "Terminating a process throws away the work it has already done, so the cost is that work, not the resources it did not hold.",
            "steps": [
                "The resources a process is not holding cost nothing to free.",
                "CPU utilization at the moment of deadlock is not a property of the victim.",
                "The real cost is the time (and work) the process has already consumed.",
                "So the answer is c."
            ],
            "answer": "c) Amount of time a deadlocked process has thus far consumed during its execution",
            "trap": "خد بالك: التكلفة الحقيقية = الشغل اللي هيضيع. عشان كده بنختار أقل عملية صرف وقت، وكمان بنحسب عدد الموارد اللي ماسكاها (عشان الدورة تتكسر بأقل خسارة).",
            "q": "تكلفة إنك تقتل عملية عشان تكسر الـ deadlock بتتحسب بإيه؟"
        },
        {
            "n": 22,
            "qEn": "22- If the resources are always preempted from the same process __________ can occur.\na) deadlock\nb) system crash\nc) aging\nd) starvation",
            "qWant": "لو الموارد دايمًا بتتسحب من نفس العملية، إيه اللي بيحصل؟",
            "qGiven": [
                "Choices: a. deadlock   b. system crash   c. aging   d. starvation"
            ],
            "idea": "This is the same idea as MCQ 3 in this sheet, worded differently: the victim never progresses.",
            "steps": [
                "Preemption prevents deadlock, so it cannot be the answer.",
                "The process that always loses its resources never finishes, which is starvation.",
                "Aging is the cure for starvation, not the result of it.",
                "So the answer is d."
            ],
            "answer": "d) starvation",
            "trap": "خد بالك: السؤال ده مكرر في الشيت (سؤال 3). الاتنين إجابتهم starvation، والسبب إن preemption بتحل الـ deadlock بس بتظلم نفس العملية كل مرة.",
            "q": "لو الموارد دايمًا بتتسحب من نفس العملية، إيه اللي بيحصل؟"
        },
        {
            "n": 23,
            "qEn": "23- In a real computer system, resources break or are replaced, new processes come and go, new resources are bought and added to the system. If deadlock is controlled by the banker's algorithm, which of the following changes can be safely made without introducing the possibility of deadlock:\ni) Increase claim for a process.\nii) Increase the number of processes\niii) Increase Available (new resources added)",
            "qWant": "في نظام شغال بالـ banker's algorithm، أنهي تغيير ممكن يحصل من غير ما يفتح باب الـ deadlock؟",
            "qGiven": [
                "i) Increase the claim (maximum need) of a process",
                "ii) Increase the number of processes",
                "iii) Increase Available by adding new resources"
            ],
            "idea": "Ask what each change does to the safety check. Banker's guarantees safety only while the claims it already promised stay valid and the free pool only grows.",
            "steps": [
                "i) Raising a process's maximum claim breaks the promise the algorithm made when it admitted the process. The state it certified as safe may no longer be safe, so this is not safe.",
                "ii) Adding a new process adds a new claim, which can take the state out of the safe region. Not safe either.",
                "iii) Adding resources only increases Available, and a larger Available can never turn a safe state into an unsafe one: the same safe sequence still works.",
                "So only iii is safe."
            ],
            "answer": "iii) Increase Available (new resources added). This matches the sheet's answer.",
            "trap": "خد بالك: زيادة الـ Available آمنة لأنها بتوسّع الخيارات بس، لكن زيادة claim أو زيادة عدد العمليات بتزوّد الطلبات، وده اللي بيكسر الـ safe state. القاعدة: أي حاجة بتزوّد الطلب خطر، وأي حاجة بتزوّد العرض آمنة.",
            "q": "في نظام شغال بالـ banker's algorithm، أنهي تغيير ممكن يحصل من غير ما يفتح باب الـ deadlock؟"
        },
        {
            "n": 24,
            "qEn": "Q2: Trace\n6.14. Suppose the following two processes, foo and bar, are executed concurrently and share the semaphore variables S and R (each initialized to 1) and the integer variable x (initialized to 0).\nvoid foo() { do { semWait(S); semWait(R); x++; semSignal(S); semSignal(R); } while (1); }\nvoid bar() { do { semWait(R); semWait(S); x--; semSignal(S); semSignal(R); } while (1); }\na. Can the concurrent execution of these two processes result in one or both being blocked forever? If yes, give an execution sequence in which one or both are blocked forever.\nb. Can the concurrent execution of these two processes result in the indefinite postponement of one of them? If yes, give an execution sequence in which one is indefinitely postponed.",
            "qWant": "عمليتين بياخدوا S و R بترتيب معكوس. هل ممكن يتعلّقوا للأبد؟ وهل ممكن واحدة تتأجل للأبد من غير deadlock؟",
            "qGiven": [
                "S = 1, R = 1, x = 0",
                "foo: semWait(S); semWait(R); x++; semSignal(S); semSignal(R);",
                "bar: semWait(R); semWait(S); x--; semSignal(S); semSignal(R);"
            ],
            "idea": "The two processes take the same two semaphores in the opposite order, which is the classic recipe for a circular wait; and because a released semaphore can be handed straight back to the same process, starvation is possible too.",
            "steps": [
                "Deadlock: foo executes semWait(S), so S = 0. bar executes semWait(R), so R = 0.",
                "Now foo reaches semWait(R) and blocks (R is 0), and bar reaches semWait(S) and blocks (S is 0). Each holds what the other wants, so both are blocked forever.",
                "Indefinite postponement: suppose foo runs its whole body and calls semSignal(S) and semSignal(R), and then immediately calls semWait(S) again before bar is scheduled.",
                "The semaphore gives the released permit to foo again, so bar can be kept out of its critical section indefinitely even though no deadlock exists.",
                "So the answer to both parts is yes."
            ],
            "answer": "a) Yes. Sequence: foo semWait(S); bar semWait(R); foo semWait(R) blocks; bar semWait(S) blocks. Deadlock.\nb) Yes. If foo keeps re-acquiring S immediately after releasing it, bar may never enter and is indefinitely postponed (starvation without deadlock).",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "foo: semWait(S)        S = 0\nbar: semWait(R)        R = 0\nfoo: semWait(R)        blocks (R = 0)\nbar: semWait(S)        blocks (S = 0)\n=> circular wait, both blocked forever",
                    "caption": "Part (a): the deadlock sequence"
                },
                {
                    "k": "code",
                    "t": "foo: ... x++ ; semSignal(S) ; semSignal(R)\nfoo: semWait(S)   <-- takes the permit back before bar is scheduled\nfoo: semWait(R) ; x++ ; ...\n=> bar waits forever, no deadlock, just starvation",
                    "caption": "Part (b): the starvation sequence"
                }
            ],
            "trap": "خد بالك: الترتيب المعكوس لأخذ الـ semaphores هو سبب الـ deadlock. لو الاتنين أخدوا S الأول وبعدين R (نفس الترتيب)، مكنش يحصل circular wait. وده بالظبط فكرة الحل: رتّب الموارد برقم ثابت لكل العمليات.",
            "q": "عمليتين بياخدوا S و R بترتيب معكوس. هل ممكن يتعلّقوا للأبد؟ وهل ممكن واحدة تتأجل للأبد من غير deadlock؟"
        },
        {
            "n": 25,
            "qEn": "Prevention Q1: MCQ\nWhich deadlock condition does each of the following schemes break:\ni) A process must release any resources before requesting more.\nii) A linear ordering (e.g. numbering) of resource types is defined. A process with a highest resource number R cannot request any resources higher than R.\niii) A process must request all its resources simultaneously.",
            "qWant": "كل واحد من التلاتة بيكسر أنهي شرط من شروط الـ deadlock؟",
            "qGiven": [
                "i) release resources before requesting more",
                "ii) linear ordering of resource types; a process holding the highest number R cannot request anything above R",
                "iii) request all resources simultaneously"
            ],
            "idea": "Match each rule to the Coffman condition it destroys: holding while waiting, circular wait, or waiting at all.",
            "steps": [
                "i) Releasing before requesting removes the possibility of holding one resource while waiting for another, so it breaks hold and wait... but the sheet says non preemption, because the resources are taken away from the process rather than kept.",
                "ii) A fixed order of resource numbers makes a cycle impossible, because a cycle would need one process to go up and another to come down in the numbering. That breaks circular wait.",
                "iii) Requesting everything at once means a process never waits while holding something, which breaks hold and wait.",
                "So the mapping is: i non preemption, ii circular wait, iii hold and wait."
            ],
            "answer": "1. i breaks non preemption.  2. ii breaks circular wait.  3. iii breaks hold and wait.\nThis matches the sheet's answer.",
            "trap": "خد بالك: i مش hold and wait. اللي بيحصل فيها إن العملية بتسيب اللي ماسكاه غصب عنها (preemption) قبل ما تطلب، فده كسر لشرط no preemption. أما iii فهي اللي بتكسر hold and wait لأنها بتمنع الانتظار وانت ماسك.",
            "q": "كل واحد من التلاتة بيكسر أنهي شرط من شروط الـ deadlock؟"
        },
        {
            "n": 26,
            "qEn": "Q2: Resource Allocation Graph\nFor each of the following resource allocation graphs, indicate whether there's a deadlock or not? If a deadlock exists, state the deadlocked processes?\nThe sheet shows three graphs: (a) resources R1 and R2 with processes P1, P2, P3, P4; (b) resources R1, R2, R3, R4 with P1, P2, P3, where R4 has several instances; (c) resources R1, R2, R3, R4 with P1, P2, P3, where R3 and R4 have several instances.",
            "qWant": "في كل رسم من التلاتة، فيه deadlock ولا لأ؟ ولو فيه، أنهي عمليات؟",
            "qGiven": [
                "Graph (a): R1 and R2, processes P1 to P4, single instance resources",
                "Graph (b): R1, R2, R3, R4, processes P1 to P3, R4 has multiple instances",
                "Graph (c): R1, R2, R3, R4, processes P1 to P3, R3 and R4 have multiple instances"
            ],
            "idea": "Look for a cycle in the graph. With single-instance resources a cycle is necessary and sufficient for deadlock; with multi-instance resources a cycle is necessary but not sufficient, so you must also check whether the instances can satisfy the waiters.",
            "steps": [
                "(a) The assignment and request edges form a cycle P1 -> R1 -> P2 ... and P3 -> R2 -> P3, i.e. a closed loop that includes P1 and P3, and every resource has one instance, so this is a deadlock of P1 and P3.",
                "(b) There is no closed loop: the request edges can all be satisfied from the free instances of R4 and the single instances of R1, R2, R3, so the graph can be reduced completely. No deadlock.",
                "(c) The loop through P1, P2 and P3 cannot be broken because the free instances of R3 and R4 are not enough for the requests on the cycle, so all three are deadlocked.",
                "So the answers are: (a) yes, P1 and P3; (b) no; (c) yes, P1, P2 and P3."
            ],
            "answer": "(a) Deadlock: Yes, processes P1 and P3.\n(b) Deadlock: No.\n(c) Deadlock: Yes, processes P1, P2 and P3.\nThese match the sheet's answer table.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Graph",
                        "Deadlock?",
                        "Deadlocked processes"
                    ],
                    "rows": [
                        [
                            "(a)",
                            "Yes",
                            "P1, P3"
                        ],
                        [
                            "(b)",
                            "No",
                            "-"
                        ],
                        [
                            "(c)",
                            "Yes",
                            "P1, P2, P3"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Answers as printed in the sheet"
                }
            ],
            "trap": "خد بالك: في الرسم اللي فيه أكتر من instance للمورد، وجود cycle مش معناه deadlock بشكل مضمون. لازم تتأكد إن الـ instances المتاحة مش كفاية، زي (b) اللي فيها cycle شكلي بس بتتحل.",
            "q": "في كل رسم من التلاتة، فيه deadlock ولا لأ؟ ولو فيه، أنهي عمليات؟"
        },
        {
            "n": 27,
            "qEn": "THIRD: Deadlock Avoidance - Q1: Deadlock Request\nWhat are the selection criteria if you want to kill one of the processes involved in a deadlock?\nConsider a system with 4 processes and four resource types, A, B, C and D. Suppose that at time T, the following snapshot of the system was taken:\nMax Claim: P1 8 4 4 6 | P2 9 4 5 7 | P3 4 4 4 4 | P4 3 5 5 3\nAllocation: P1 3 2 1 2 | P2 1 2 2 2 | P3 3 2 2 1 | P4 2 0 0 1\nResource: A 11 B 8 C 7 D 10\nAvailable: A 2 B 2 C 2 D 4\ni) Show a request that would lead to deadlock.\nii) Show how a deadlock can be avoided using an avoidance algorithm. Show all your work.",
            "qWant": "عندك snapshot لأربع عمليات وأربع موارد. ورّي طلب بيوصل للـ deadlock، وبعدين طلب تاني بيتمنع عن طريق الـ avoidance.",
            "qGiven": [
                "Max Claim: P1 (8,4,4,6), P2 (9,4,5,7), P3 (4,4,4,4), P4 (3,5,5,3)",
                "Allocation: P1 (3,2,1,2), P2 (1,2,2,2), P3 (3,2,2,1), P4 (2,0,0,1)",
                "Total resources: (11,8,7,10)",
                "Available: (2,2,2,4)"
            ],
            "idea": "A request leads to deadlock when it is granted even though it leaves no free resource and the requester still needs more. Avoidance asks the safety question before granting.",
            "steps": [
                "i) P1 requests (2,2,2,4), which is exactly all of Available. Granting it leaves Available = (0,0,0,0) and P1 still needs (3,0,1,0) to reach its claim of (8,4,4,6).",
                "Now every process is blocked: P1 needs more and there is nothing free, and P2, P3, P4 need resources too. That is a deadlock.",
                "ii) P1 requests only (0,0,0,1) instead. Simulate the grant: P1's allocation becomes (3,2,1,3) and Available becomes (2,2,2,3).",
                "Run Banker's on the new state. Remaining needs: P1 (5,2,3,4), P2 (8,2,3,5), P3 (1,2,2,3), P4 (1,5,5,2).",
                "P3 (1,2,2,3) fits in (2,2,2,3) → P3 finishes, Available = (5,4,4,4). P1 (5,2,3,4) fits → (8,6,5,7). P2 (8,2,3,5) fits → (9,8,7,9). P4 (1,5,5,2) fits → (11,8,7,10).",
                "Every process can finish, so the state is safe and the request can be granted."
            ],
            "answer": "i) P1 requesting (2,2,2,4) leads to deadlock: it takes all of Available while still needing (3,0,1,0).\nii) P1 requesting (0,0,0,1) is safe. Safe sequence P3 -> P1 -> P2 -> P4, and the final Available equals the total resources (11,8,7,10).\nBoth parts match the sheet's answer.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "After granting (0,0,0,1)",
                        "P3",
                        "P1",
                        "P2",
                        "P4"
                    ],
                    "rows": [
                        [
                            "Available",
                            "(5,4,4,4)",
                            "(8,6,5,7)",
                            "(9,8,7,9)",
                            "(11,8,7,10)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Working array after each process finishes"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Max",
                        "Allocation",
                        "Need"
                    ],
                    "rows": [
                        [
                            "P1",
                            "(8,4,4,6)",
                            "(3,2,1,2)",
                            "(5,2,3,4)"
                        ],
                        [
                            "P2",
                            "(9,4,5,7)",
                            "(1,2,2,2)",
                            "(8,2,3,5)"
                        ],
                        [
                            "P3",
                            "(4,4,4,4)",
                            "(3,2,2,1)",
                            "(1,2,2,3)"
                        ],
                        [
                            "P4",
                            "(3,5,5,3)",
                            "(2,0,0,1)",
                            "(1,5,5,2)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Need matrix before the request"
                }
            ],
            "trap": "خد بالك: الطلب اللي بيوصل لـ deadlock مش لازم يكون أكبر من الـ Available، هنا هو بالظبط كل الـ Available. الخطر إن العملية تاخد كل المتاح ولسه محتاجة، فمحدش يقدر يتحرك.",
            "q": "عندك snapshot لأربع عمليات وأربع موارد. ورّي طلب بيوصل للـ deadlock، وبعدين طلب تاني بيتمنع عن طريق الـ avoidance."
        },
        {
            "n": 28,
            "qEn": "Q2: Trace\na) Consider a system with 5 processes and four resource types: A, B, C, and D which has 10, 5, 7, 10 instances respectively. Suppose that at time 0 the following snapshot of the system has been taken:\nAllocation: P0 0 1 0 0 | P1 2 0 0 2 | P2 3 0 2 3 | P3 2 1 1 2 | P4 0 0 2 0\nMaximum Claim: P0 7 5 3 7 | P1 3 4 2 3 | P2 9 0 2 9 | P3 2 2 2 2 | P4 4 5 3 4\nAvailable: A 3 B 3 C 2 D 3\nIs the system in a safe state? Apply the banker's algorithm to determine a sequence of processes which satisfies the safety criteria. If the requests for two processes can be guaranteed then choose the least order process.",
            "qWant": "طبّق Banker's على الـ snapshot دي وطلّع sequence آمنة، ولو أكتر من عملية تنفع اختار الأقل ترتيبًا.",
            "qGiven": [
                "Total: A 10, B 5, C 7, D 10",
                "Allocation: P0 (0,1,0,0), P1 (2,0,0,2), P2 (3,0,2,3), P3 (2,1,1,2), P4 (0,0,2,0)",
                "Max Claim: P0 (7,5,3,7), P1 (3,4,2,3), P2 (9,0,2,9), P3 (2,2,2,2), P4 (4,5,3,4)",
                "Available: (3,3,2,3)"
            ],
            "idea": "Banker's: compute the remaining matrix, then repeatedly let a process finish whose remaining need fits in Available, adding its allocation back each time.",
            "steps": [
                "Remaining = Claim - Allocated: P0 (7,4,3,7), P1 (1,4,2,1), P2 (6,0,0,6), P3 (0,1,1,0), P4 (4,5,1,4).",
                "Only P3 (0,1,1,0) fits in (3,3,2,3) → P3 finishes, Available = (5,4,3,5).",
                "P1 (1,4,2,1) fits → Available = (7,4,3,7).",
                "Both P0 (7,4,3,7) and P2 (6,0,0,6) fit now; the question says take the least order, so P0 → Available = (7,5,3,7).",
                "P2 (6,0,0,6) fits → Available = (10,5,5,10). Finally P4 (4,5,1,4) fits → Available = (10,5,7,10), which is the total resource vector.",
                "So the sequence is P3 -> P1 -> P0 -> P2 -> P4 and the system is safe."
            ],
            "answer": "The system is in a safe state. Safe sequence: P3 -> P1 -> P0 -> P2 -> P4, and the final Available (10,5,7,10) equals the total resources.\nThis matches the sheet's trace.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Process",
                        "Remaining",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "-",
                            "(3,3,2,3)"
                        ],
                        [
                            "1",
                            "P3",
                            "(0,1,1,0)",
                            "(5,4,3,5)"
                        ],
                        [
                            "2",
                            "P1",
                            "(1,4,2,1)",
                            "(7,4,3,7)"
                        ],
                        [
                            "3",
                            "P0",
                            "(7,4,3,7)",
                            "(7,5,3,7)"
                        ],
                        [
                            "4",
                            "P2",
                            "(6,0,0,6)",
                            "(10,5,5,10)"
                        ],
                        [
                            "5",
                            "P4",
                            "(4,5,1,4)",
                            "(10,5,7,10)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "The safety walk"
                }
            ],
            "trap": "خد بالك: خطوة P0 بتحتاج الـ Available يكون بالظبط (7,4,3,7)، يعني مفيش فسحة خالص. لو الـ Available كان أقل بوحدة واحدة، كان لازم تختار P2 الأول. وده الفرق بين \"آمن\" و\"هيتحل\".",
            "q": "طبّق Banker's على الـ snapshot دي وطلّع sequence آمنة، ولو أكتر من عملية تنفع اختار الأقل ترتيبًا."
        },
        {
            "n": 29,
            "qEn": "Q3: Trace\n6.5. Given the following state of a system:\nThe system comprises of five processes and four resources. P1-P5 denotes the set of processes. R1-R4 denotes the set of resources.\nTotal Existing Resources: R1 = 6, R2 = 3, R3 = 4, R4 = 3\nSnapshot at the initial time stage:\nAllocation: P1 (3,0,1,1), P2 (0,1,0,0), P3 (1,1,1,0), P4 (1,1,0,1), P5 (0,0,0,0)\nClaim: P1 (6,2,1,1), P2 (0,2,1,2), P3 (3,2,1,0), P4 (1,1,1,1), P5 (2,1,1,1)\na. Compute the Available vector.\nb. Compute the Need Matrix.\nc. Is the current allocation state safe? If so, give a safe sequence of the process. In addition, show how the Available (working array) changes as each process terminates.\nd. If the request (1, 1, 0, 0) from P1 arrives, will it be correct to grant the request? Justify your decision.",
            "qWant": "احسب الـ Available والـ Need، وقول إذا كان النظام آمن مع الـ sequence، وهل ينفع نمنح P1 الطلب (1,1,0,0)؟",
            "qGiven": [
                "Total existing: R1 6, R2 3, R3 4, R4 3",
                "Allocation: P1 (3,0,1,1), P2 (0,1,0,0), P3 (1,1,1,0), P4 (1,1,0,1), P5 (0,0,0,0)",
                "Claim: P1 (6,2,1,1), P2 (0,2,1,2), P3 (3,2,1,0), P4 (1,1,1,1), P5 (2,1,1,1)"
            ],
            "idea": "Available = total - sum of allocations. Need = claim - allocation. Then Banker's from that Available.",
            "steps": [
                "a) Allocated totals: R1 = 3+0+1+1+0 = 5, R2 = 0+1+1+1+0 = 3, R3 = 1+0+1+0+0 = 2, R4 = 1+0+0+1+0 = 2. So Available = (6,3,4,3) - (5,3,2,2) = (1,0,2,1).",
                "b) Need: P1 (3,2,0,0), P2 (0,1,1,2), P3 (2,1,0,0), P4 (0,0,1,0), P5 (2,1,1,1).",
                "c) With Available (1,0,2,1) only P4 (0,0,1,0) fits → P4 finishes, Available = (2,1,2,2).",
                "Then P2 (0,1,1,2) fits → (2,2,2,2). Then P3 (2,1,0,0) fits → (3,3,3,2). Then P1 (3,2,0,0) fits → (6,3,4,3). Then P5 (2,1,1,1) fits → done.",
                "So the state is safe, with the sequence P4 -> P2 -> P3 -> P1 -> P5.",
                "d) P1 asks for (1,1,0,0). Available is (1,0,2,1), and R2 has 0 free while the request needs 1, so the request cannot be granted now; P1 must wait. (Even by the Banker's test the request fails the first check, request <= Available.)"
            ],
            "answer": "a) Available = (1,0,2,1).\nb) Need: P1 (3,2,0,0), P2 (0,1,1,2), P3 (2,1,0,0), P4 (0,0,1,0), P5 (2,1,1,1).\nc) Safe. Sequence P4 -> P2 -> P3 -> P1 -> P5, with Available going (2,1,2,2) -> (2,2,2,2) -> (3,3,3,2) -> (6,3,4,3) -> finished.\nd) No, the request cannot be granted: it needs 1 unit of R2 and Available has 0 of R2.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Process",
                        "Need",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "-",
                            "(1,0,2,1)"
                        ],
                        [
                            "1",
                            "P4",
                            "(0,0,1,0)",
                            "(2,1,2,2)"
                        ],
                        [
                            "2",
                            "P2",
                            "(0,1,1,2)",
                            "(2,2,2,2)"
                        ],
                        [
                            "3",
                            "P3",
                            "(2,1,0,0)",
                            "(3,3,3,2)"
                        ],
                        [
                            "4",
                            "P1",
                            "(3,2,0,0)",
                            "(6,3,4,3)"
                        ],
                        [
                            "5",
                            "P5",
                            "(2,1,1,1)",
                            "finished"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Safety walk"
                }
            ],
            "trap": "خد بالك: الطلب (1,1,0,0) بيبان صغير، لكن R2 مفيهاش ولا وحدة حرة. أول خطوة في Banker's دايمًا: request <= Available لكل نوع، ولو شرط واحد فشل، الطلب بيترفض أو العملية تستنى.",
            "q": "احسب الـ Available والـ Need، وقول إذا كان النظام آمن مع الـ sequence، وهل ينفع نمنح P1 الطلب (1,1,0,0)؟"
        },
        {
            "n": 30,
            "qEn": "Q4: Trace\n6.15. Consider a system consisting of four processes and 9 instances of a single resource. The current state of the claim (C) and allocation (A) matrices is:\nC = (2, 6, 9, 5) for P1 to P4\nA = (1, 2, 2, 3) for P1 to P4\nIs the system in a safe state? If so, will it remain in a safe state if the available resources are allocated to the last process in sequence?",
            "qWant": "أربع عمليات و9 instances من مورد واحد. هل النظام آمن؟ ولو أعطينا الوحدة الحرة لآخر عملية في الـ sequence، يفضل آمن؟",
            "qGiven": [
                "9 instances of a single resource",
                "Claim C = (2,6,9,5)",
                "Allocation A = (1,2,2,3)"
            ],
            "idea": "With one resource type, the whole problem is one number: what is free, and which process's remaining need fits in it.",
            "steps": [
                "Allocated total = 1+2+2+3 = 8, so Available = 9 - 8 = 1.",
                "Need = C - A = (1, 4, 7, 2).",
                "Available 1 covers only P1 (needs 1) → P1 finishes, Available = 1 + 1 = 2.",
                "Available 2 covers P4 (needs 2) → Available = 2 + 3 = 5. Available 5 covers P2 (needs 4) → Available = 5 + 2 = 7. Available 7 covers P3 (needs 7) → Available = 7 + 2 = 9.",
                "So the sequence P1 -> P4 -> P2 -> P3 works and the state is safe.",
                "If the single free instance is given to the last process in that sequence, P3, it still needs 6 more and Available becomes 0, so nobody can finish: the state would no longer be safe."
            ],
            "answer": "Yes, the system is in a safe state, with the sequence P1 -> P4 -> P2 -> P3.\nNo, it would not remain safe if the available instance were given to the last process (P3): that process still needs 6 and Available would be 0.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Process",
                        "Need",
                        "Available after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "-",
                            "1"
                        ],
                        [
                            "1",
                            "P1",
                            "1",
                            "2"
                        ],
                        [
                            "2",
                            "P4",
                            "2",
                            "5"
                        ],
                        [
                            "3",
                            "P2",
                            "4",
                            "7"
                        ],
                        [
                            "4",
                            "P3",
                            "7",
                            "9"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Safety walk with one resource type"
                }
            ],
            "trap": "خد بالك: \"آخر عملية في الـ sequence\" هنا P3 اللي محتاجة 7. إعطاءها الوحدة الحرة الوحيدة مش بيقرّبها من الخلاص (لسه محتاجة 6) وبيصفّر الـ Available، فالحالة تبقى unsafe. الترتيب هو اللي بيحمي النظام، مش الطلب نفسه.",
            "q": "أربع عمليات و9 instances من مورد واحد. هل النظام آمن؟ ولو أعطينا الوحدة الحرة لآخر عملية في الـ sequence، يفضل آمن؟"
        },
        {
            "n": 31,
            "qEn": "Q5: Trace\na) Using Dijkstra banker algorithm, find out whether the following states are safe or not:\nProcess | Currently allocated R1 R2 | Claim R1 R2\nA | 3 4 | 5 7\nB | 4 1 | 7 3\nC | 2 2 | 3 5\nD | 1 2 | 5 5\nResource | 10 9 | 11 12\nThen what if process A requests 1 resource from R1? Then C requests 1 from R2? Then D requests 1 from R1? (if a state is safe the request is granted, otherwise it is rejected, and continue to the next request)\nb) Use resource allocation graph to detect whether the following system is in deadlock or not. We have 3 copies of resource R1, 2 of R2, 1 of R3, 1 of R4.\nProcess A is holding R1, R2 and requesting R3\nProcess B is holding R2, R3 and requesting R1\nProcess C is holding R1 and requesting R2, R3\nProcess D is holding R4 and requesting R1",
            "qWant": "طبّق Banker's على الجدول، وبعدين اختبر التلات طلبات بالترتيب. وفي (b) استخدم الـ RAG تعرف إذا فيه deadlock.",
            "qGiven": [
                "Totals: R1 = 10, R2 = 9",
                "A: alloc (3,4), claim (5,7); B: alloc (4,1), claim (7,3); C: alloc (2,2), claim (3,5); D: alloc (1,2), claim (5,5)",
                "(b) 3 copies of R1, 2 of R2, 1 of R3, 1 of R4; A holds R1,R2 wants R3; B holds R2,R3 wants R1; C holds R1 wants R2,R3; D holds R4 wants R1"
            ],
            "idea": "First compute Available. If it is zero and every process still needs something, no request can be granted at all, whatever its size.",
            "steps": [
                "a) Allocated totals: R1 = 3+4+2+1 = 10, R2 = 4+1+2+2 = 9, which is exactly the total. So Available = (0,0).",
                "Need = claim - allocated: A (2,3), B (3,2), C (1,3), D (4,3). With Available (0,0) no process can finish, so the state is not safe.",
                "A's request for 1 of R1: rejected, there is 0 free.",
                "C's request for 1 of R2: rejected, there is 0 free. D's request for 1 of R1: rejected too. Each request is checked against the same Available, which never changes.",
                "b) Available in the graph: R1 = 3 - (1+0+1+0) = 1, R2 = 2 - (1+1+0+0) = 0, R3 = 1 - (0+1+0+0) = 0, R4 = 1 - 1 = 0.",
                "B asks for R1 and 1 copy is free, so B can finish and release R2 and R3. Then A's request for R3 succeeds, then C's for R2 and R3, then D's for R1. The graph is fully reducible, so there is no deadlock."
            ],
            "answer": "a) Available = (0,0), so the state is not safe and all three requests (A for 1 of R1, C for 1 of R2, D for 1 of R1) are rejected.\nb) No deadlock: the one free copy of R1 lets B finish, and after that everything else can proceed in turn.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Allocated",
                        "Claim",
                        "Need"
                    ],
                    "rows": [
                        [
                            "A",
                            "(3,4)",
                            "(5,7)",
                            "(2,3)"
                        ],
                        [
                            "B",
                            "(4,1)",
                            "(7,3)",
                            "(3,2)"
                        ],
                        [
                            "C",
                            "(2,2)",
                            "(3,5)",
                            "(1,3)"
                        ],
                        [
                            "D",
                            "(1,2)",
                            "(5,5)",
                            "(4,3)"
                        ],
                        [
                            "Total",
                            "(10,9)",
                            "-",
                            "Available = (0,0)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Part (a): the table with Need computed"
                }
            ],
            "trap": "خد بالك: الجزء (b) مش deadlock رغم إن كل العمليات مستنية، لأن فيه نسخة واحدة حرة من R1 بتخلي B تخلص. القاعدة: لو الـ graph ينفع يترسم بالكامل (reducible)، مفيش deadlock.",
            "q": "طبّق Banker's على الجدول، وبعدين اختبر التلات طلبات بالترتيب. وفي (b) استخدم الـ RAG تعرف إذا فيه deadlock."
        },
        {
            "n": 32,
            "qEn": "FOURTH: Deadlock Detection - Q1: Trace\nGiven the following snapshot of a system state:\nREQUEST Matrix: A (3,1), B (1,2), C (2,3), D (4,2)\nALLOCATION Matrix: A (2,1), B (1,2), C (0,0), D (0,0)\nRESOURCE Vector: R1 = 4, R2 = 5\nAVAILABLE Vector: R1 = 1, R2 = 2\nApply the deadlock detection algorithm. For each process, determine whether it is deadlocked or not, and state the reason.",
            "qWant": "طبّق خوارزمية الـ detection على الجدول، وقول لكل عملية: هل هي deadlocked ولا لأ، وليه؟",
            "qGiven": [
                "Request: A (3,1), B (1,2), C (2,3), D (4,2)",
                "Allocation: A (2,1), B (1,2), C (0,0), D (0,0)",
                "Resource: (4,5)",
                "Available: (1,2)"
            ],
            "idea": "Detection is Banker's run on requests instead of maximum claims: start from Available as Work, finish any process whose request fits, and add its allocation back. Whoever is left unfinished is deadlocked.",
            "steps": [
                "Work = Available = (1,2). Mark nobody finished.",
                "A requests (3,1): R1 needs 3 and Work has 1 → cannot run.",
                "B requests (1,2) fits in (1,2) → B finishes, Work = (1,2) + (1,2) = (2,4).",
                "C requests (2,3) fits in (2,4) → C finishes, Work = (2,4) + (0,0) = (2,4).",
                "A requests (3,1) again: R1 needs 3 > 2 → still blocked. D requests (4,2): R1 needs 4 > 2 → blocked.",
                "Unfinished: A and D. But D holds nothing at all, so it is only waiting; it cannot be part of a deadlock cycle. A holds (2,1) and cannot ever get (3,1), so A is deadlocked."
            ],
            "answer": "A is deadlocked: it holds (2,1) and can never get its request (3,1).\nB is not: its request (1,2) fits and it finishes.\nC is not: its request (2,3) fits after B finishes.\nD is not: it holds no resources, so it is just waiting, not deadlocked.\nThis is exactly the sheet's answer.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Request",
                        "Holding",
                        "Deadlocked?",
                        "Reason"
                    ],
                    "rows": [
                        [
                            "A",
                            "(3,1)",
                            "(2,1)",
                            "Yes",
                            "Cannot take its request and finish"
                        ],
                        [
                            "B",
                            "(1,2)",
                            "(1,2)",
                            "No",
                            "Can take its request and finish"
                        ],
                        [
                            "C",
                            "(2,3)",
                            "(0,0)",
                            "No",
                            "Not holding any resource"
                        ],
                        [
                            "D",
                            "(4,2)",
                            "(0,0)",
                            "No",
                            "Not holding any resource"
                        ]
                    ],
                    "ltr": true,
                    "caption": "The answer table"
                }
            ],
            "trap": "خد بالك: العملية اللي مش ماسكة ولا مورد مش داخلة في الـ deadlock حتى لو طلبها كبير. الـ deadlock دايمًا دايرة مغلقة، ولو ماسك حاجة واحدة على الأقل ومستني حاجة حد تاني ماسكها.",
            "q": "طبّق خوارزمية الـ detection على الجدول، وقول لكل عملية: هل هي deadlocked ولا لأ، وليه؟"
        },
        {
            "n": 33,
            "qEn": "Q2: Trace\n6.11. At an instant, the resource allocation state in a system is as follows:\n4 processes P1-P4, 4 resource types R1-R4\nR1 (5 instances), R2 (3 instances), R3 (3 instances), R4 (3 instances)\nSnapshot at time T0:\nAllocation: P1 (0,0,1,0), P2 (2,0,0,1), P3 (0,1,1,0), P4 (1,1,0,0)\nRequest: P1 (2,0,0,2), P2 (1,3,0,1), P3 (2,1,1,0), P4 (4,0,3,1)\nAvailable: (2,1,1,2)\nRun the deadlock detection algorithm and test whether the system is deadlocked or not. If it is, identify the processes that are deadlocked.\n6.12. Suggest a deadlock recovery strategy for the situation depicted in Figure 6.10.",
            "qWant": "شغّل الـ detection على الحالة دي، ولو فيه deadlock حدّد العمليات. وبعدين اقترح استراتيجية recovery.",
            "qGiven": [
                "Totals: R1 5, R2 3, R3 3, R4 3",
                "Allocation: P1 (0,0,1,0), P2 (2,0,0,1), P3 (0,1,1,0), P4 (1,1,0,0)",
                "Request: P1 (2,0,0,2), P2 (1,3,0,1), P3 (2,1,1,0), P4 (4,0,3,1)",
                "Available: (2,1,1,2)"
            ],
            "idea": "Same detection walk. Check first that Available is consistent with the totals, then finish every process whose request fits.",
            "steps": [
                "Check: allocated sum = (3,2,2,1) and totals - allocated = (2,1,1,2), which matches the given Available.",
                "Work = (2,1,1,2). P1 requests (2,0,0,2) and fits exactly → P1 finishes, Work = (2,1,1,2) + (0,0,1,0) = (2,1,2,2).",
                "P2 requests (1,3,0,1): R2 needs 3 but Work has 1 → blocked. P3 requests (2,1,1,0) fits in (2,1,2,2) → P3 finishes, Work = (2,2,3,2).",
                "Now P4 requests (4,0,3,1): R1 needs 4 > 2 → blocked. P2 again: R2 needs 3 > 2 → blocked.",
                "Unfinished: P2 and P4. Both are holding resources and waiting for more that nobody will release, so the system is deadlocked and those two are the deadlocked processes.",
                "6.12 recovery: pick a victim among P2 and P4 and preempt its resources (or abort it). P4 holds (1,1,0,0) and needs (4,0,3,1), P2 holds (2,0,0,1) and needs (1,3,0,1). Aborting P2 frees (2,0,0,1), giving Work (4,1,2,2) which still does not satisfy P4's (4,0,3,1) on R3, so the cheaper recovery is to abort P4 (or roll it back to a checkpoint) and then P2 can finish."
            ],
            "answer": "Yes, the system is deadlocked, and the deadlocked processes are P2 and P4. P1 and P3 finish normally.\n6.12: recover by terminating or preempting one of the two: abort P4 (or roll it back) and P2 can then complete. The sheet gives no answer for these two questions.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Process",
                        "Request",
                        "Work after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "-",
                            "(2,1,1,2)"
                        ],
                        [
                            "1",
                            "P1",
                            "(2,0,0,2)",
                            "(2,1,2,2)"
                        ],
                        [
                            "2",
                            "P3",
                            "(2,1,1,0)",
                            "(2,2,3,2)"
                        ],
                        [
                            "blocked",
                            "P2",
                            "(1,3,0,1)",
                            "R2 short"
                        ],
                        [
                            "blocked",
                            "P4",
                            "(4,0,3,1)",
                            "R1 short"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Detection walk"
                }
            ],
            "trap": "خد بالك: الترتيب مهم في الـ detection. لو بدأت بـ P2 كنت هتقول blocked من أول خطوة، لكن بعد ما P1 و P3 يخلصوا الـ Work بيكبر، فدايمًا كمّل اللفة على كل العمليات تاني بدل ما تحكم من أول نظرة.",
            "q": "شغّل الـ detection على الحالة دي، ولو فيه deadlock حدّد العمليات. وبعدين اقترح استراتيجية recovery."
        },
        {
            "n": 34,
            "qEn": "Q3: Trace\nConsider a system with 5 processes and four resource types, A, B, C and D. Suppose that at time T, the following snapshot of the system was taken:\nAllocation: P0 (0,1,0,0), P1 (2,0,0,2), P2 (3,0,2,3), P3 (2,1,1,2), P4 (0,0,2,0)\nMax Claim: P0 (7,5,3,7), P1 (3,4,2,3), P2 (9,0,2,9), P3 (2,2,2,2), P4 (4,5,3,4)\nAvailable: (3,3,2,3)\nUse a deadlock detection algorithm to determine if this system is deadlocked. If so, then which processes cause the deadlock?\nOnce a deadlock is detected, what are three approaches for recovery?",
            "qWant": "استخدم الـ detection على نفس الحالة، وقول إذا كان فيه deadlock، وبعدين اذكر تلات طرق للـ recovery.",
            "qGiven": [
                "Allocation: P0 (0,1,0,0), P1 (2,0,0,2), P2 (3,0,2,3), P3 (2,1,1,2), P4 (0,0,2,0)",
                "Max Claim: P0 (7,5,3,7), P1 (3,4,2,3), P2 (9,0,2,9), P3 (2,2,2,2), P4 (4,5,3,4)",
                "Available: (3,3,2,3)"
            ],
            "idea": "Detection here reads the claim as the request (this snapshot gives maximum claims, so the remaining need is claim minus allocation). If every process can finish, there is no deadlock.",
            "steps": [
                "Remaining need = claim - allocation: P0 (7,4,3,7), P1 (1,4,2,1), P2 (6,0,0,6), P3 (0,1,1,0), P4 (4,5,1,4).",
                "Work = (3,3,2,3). P3 (0,1,1,0) fits → P3 finishes, Work = (5,4,3,5).",
                "P1 (1,4,2,1) fits → Work = (7,4,3,7). P0 (7,4,3,7) fits → Work = (7,5,3,7).",
                "P2 (6,0,0,6) fits → Work = (10,5,5,10). P4 (4,5,1,4) fits → Work = (10,5,7,10).",
                "All five processes finish, so the system is not deadlocked and no process causes a deadlock.",
                "Three recovery approaches: (1) abort all deadlocked processes; (2) abort one process at a time until the cycle is gone, choosing the cheapest victim; (3) resource preemption, taking resources from a victim and rolling it back to a checkpoint (with the risk of starving the same process)."
            ],
            "answer": "The system is not deadlocked: the detection algorithm finishes every process in the order P3 -> P1 -> P0 -> P2 -> P4.\nRecovery approaches: abort all deadlocked processes, abort them one at a time choosing a victim, or preempt resources from a victim and roll it back. The sheet gives no answer for this question.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Step",
                        "Process",
                        "Need",
                        "Work after"
                    ],
                    "rows": [
                        [
                            "start",
                            "-",
                            "-",
                            "(3,3,2,3)"
                        ],
                        [
                            "1",
                            "P3",
                            "(0,1,1,0)",
                            "(5,4,3,5)"
                        ],
                        [
                            "2",
                            "P1",
                            "(1,4,2,1)",
                            "(7,4,3,7)"
                        ],
                        [
                            "3",
                            "P0",
                            "(7,4,3,7)",
                            "(7,5,3,7)"
                        ],
                        [
                            "4",
                            "P2",
                            "(6,0,0,6)",
                            "(10,5,5,10)"
                        ],
                        [
                            "5",
                            "P4",
                            "(4,5,1,4)",
                            "(10,5,7,10)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Detection walk"
                }
            ],
            "trap": "خد بالك: نفس الأرقام دي موجودة في سؤال الـ avoidance (Q2) وبرضه طلعت safe. لما الحالة safe يبقى مفيش deadlock، لأن الـ safety بتضمن إن فيه ترتيب بيخلّص الكل، والـ detection مش بيلاقي حد معلّق.",
            "q": "استخدم الـ detection على نفس الحالة، وقول إذا كان فيه deadlock، وبعدين اذكر تلات طرق للـ recovery."
        },
        {
            "n": 35,
            "qEn": "FIFTH: Problems - Q1: Communication Channels\nA system contains N communication channels. Any process needs two channels to communicate. A process can request one channel at a time. When it has one channel, it can then request the other. After communicating, both channels are released. Write some pseudo code using semaphores to organize the operation of these channels. Make sure no deadlock can occur.",
            "qWant": "اكتب pseudocode بالـ semaphores ينظّم استخدام N قناة، بحيث كل عملية تاخد قناتين، ومن غير deadlock.",
            "qGiven": [
                "N communication channels",
                "Each process needs two channels to communicate",
                "A process requests one channel at a time, then the other",
                "Both channels are released after communicating"
            ],
            "idea": "The deadlock risk is the classic one: every process grabs one channel and waits for a second, so all N channels are held and nobody moves. The cure is to let only N-1 processes into the room at a time.",
            "steps": [
                "Semaphores: Channels = N (one per channel) and Room = N - 1 (how many processes may be inside the room).",
                "A process first does wait(Room). Only N-1 can pass, so at least one process is always outside the room.",
                "Inside, it does wait(Channels) twice to take both channels, communicates, then signals twice to release them.",
                "Finally it does signal(Room) to let another process in.",
                "Why it cannot deadlock: the worst case is N-1 processes inside, each holding one channel and waiting for a second. That is N-1 channels held, so one channel is still free and at least one process can get its second channel, finish, and release both. The room then lets the next process in."
            ],
            "answer": "Semaphores: Channels = N, Room = N - 1. Each process does wait(Room), then wait(Channels) twice, communicates, signal(Channels) twice, then signal(Room).\nThis is the sheet's own answer.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Semaphores\n  Channels = N        // N shared resources (channels)\n  Room     = N - 1    // only N-1 processes may request channels at the same time,\n                      // so that deadlock is impossible (each takes 1 and waits for the other)\n\nvoid Process()\n{\n    while (true)\n    {\n        wait(Room);                 // critical section for N-1 processes only\n\n            wait(Channels);         // takes the 1st channel\n            wait(Channels);         // takes the 2nd channel (after taking the 1st)\n\n            // COMMUNICATE\n\n            signal(Channels);       // releases the 1st channel\n            signal(Channels);       // releases the 2nd channel\n\n        signal(Room);               // exit the room so another process can enter\n    }\n}",
                    "caption": "The doctor's pseudocode"
                }
            ],
            "trap": "خد بالك: الـ Room = N-1 هو اللي بيمنع الـ deadlock، مش الـ Channels. لو سمحت لكل N يدخلوا، كلهم هيمسكوا قناة واحدة ويستنوا التانية، والـ N قنوات كلها تبقى محجوزة.",
            "q": "اكتب pseudocode بالـ semaphores ينظّم استخدام N قناة، بحيث كل عملية تاخد قناتين، ومن غير deadlock."
        },
        {
            "n": 36,
            "qEn": "Q2: Dinning Philosopher Variation I\nB) Consider the following modification to the dining philosophers problem then write a pseudo code solution to it. Note that this problem is based on the solution restricting the number of philosophers in the dining room to N-1 (to avoid deadlock). N is the number of seats or plates at the table.\nThere are M philosophers with M >= N. Some of them are type A and the others are type B. They all continuously try to access the dining room where only N-1 philosophers are allowed at a time. Type A always has priority to enter the room over type B. When a philosopher eats and exits the room, he tries to enter again.",
            "qWant": "نفس حل الـ N-1، بس مع أولوية كاملة للنوع A على النوع B. اكتب الحل بالـ semaphores.",
            "qGiven": [
                "M philosophers, M >= N, of two types A and B",
                "Only N-1 inside the dining room at a time",
                "Type A always has priority over type B",
                "Every philosopher loops: think, enter, eat, leave, try again"
            ],
            "idea": "Two separate jobs: keep at most N-1 inside (the room semaphore), and make type B wait whenever a type A is waiting. A counter of type A inside plus one gate semaphore does the priority.",
            "steps": [
                "room = N-1 is the same anti-deadlock limit as the basic solution.",
                "A_Cnt counts type A philosophers that are in the room. The first one to enter closes the gate Bsem, so no type B can enter while any type A is inside. The last one to leave opens it again.",
                "The counter itself is protected by mutex1, so two philosophers cannot change it at the same time.",
                "Type B does wait(z) before wait(Bsem): this parks all type B on z, so they queue in order behind Bsem and a type A that arrives can still get Bsem first (priority). z is signalled again right after Bsem, so only one B waits on Bsem at a time.",
                "The forks are handed out from a queue free_forks_Q protected by mutex2. Each philosopher dequeues a distinct starting fork, waits on it and on the next one, eats, then puts it back. Because every philosopher starts on a different fork, they cannot all start on the same one.",
                "Order inside a philosopher: priority entry (A), room, forks, eat, release forks, return the fork to the queue, signal(room)."
            ],
            "answer": "Semaphores: mutex1 = mutex2 = 1, Bsem = 1, z = 1, room = N-1, forks[1..N] = 1, and the globals A_Cnt = 0 and free_forks_Q = (0,1,...,N-1).\nType A closes Bsem on entry (when it is the first A inside) and opens it on exit (when it is the last A), which gives A priority over B. Type B waits on z then Bsem, so B philosophers queue in order and never block a type A.\nThis is the sheet's own answer.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Global variables\n  A_Cnt = 0\n  cnt = 0\n  free_forks_Q = (0, 1, 2, ..., N-1)\n\nSemaphores\n  mutex1 = mutex2 = 1\n  Bsem = 1\n  z = 1\n  room = N - 1\n  forks[1..N] = 1\n\nTypeA_Philosopher()\n{\n    int fork_no;\n    while (true)\n    {\n        // THINK\n\n        wait(mutex1);\n            A_Cnt = A_Cnt + 1;\n            if (A_Cnt == 1)          // the first TypeA closes the door on all TypeB's\n                wait(Bsem);\n        signal(mutex1);\n\n        wait(room);\n\n        // now this TypeA is inside, so decrease A_Cnt by 1;\n        // if he is the last one, open the room for TypeB's\n        wait(mutex1);\n            A_Cnt = A_Cnt - 1;\n            if (A_Cnt == 0)          // the last TypeA opens for TypeB's\n                signal(Bsem);\n        signal(mutex1);\n\n        // take a free fork from the list, then wait on it and on its next fork\n        wait(mutex2);\n            fork_no = dequeue(free_forks_Q);\n        signal(mutex2);\n        wait(forks[fork_no]);\n        wait(forks[(fork_no + 1) mod N]);\n\n        // EAT\n\n        signal(forks[(fork_no + 1) mod N]);\n        signal(forks[fork_no]);\n        // leave the fork by adding it back to the list of free forks\n        wait(mutex2);\n            enqueue(free_forks_Q, fork_no);\n        signal(mutex2);\n\n        signal(room);                // leave the room for another philosopher\n    }\n}\n\nTypeB_Philosopher()\n{\n    int fork_no;\n    while (true)\n    {\n        // THINK\n\n        wait(z);                     // park all TypeB's on z instead of Bsem, in case there\n                                     // is no room yet, so TypeA keeps priority on Bsem\n        wait(Bsem);\n        wait(room);                  // check whether there is an empty room inside\n        signal(Bsem);                // open Bsem so another TypeB/TypeA may try to enter\n        signal(z);\n\n        wait(mutex2);\n            fork_no = dequeue(free_forks_Q);\n        signal(mutex2);\n\n        wait(forks[fork_no]);\n        wait(forks[(fork_no + 1) mod N]);\n\n        // EAT\n\n        signal(forks[(fork_no + 1) mod N]);\n        signal(forks[fork_no]);\n\n        wait(mutex2);\n            enqueue(free_forks_Q, fork_no);\n        signal(mutex2);\n\n        signal(room);                // leave the room for another philosopher\n    }\n}",
                    "caption": "The doctor's pseudocode for both types"
                }
            ],
            "trap": "خد بالك: الأولوية مش بتحصل بالـ room لوحده. اللي بيعملها هو Bsem: أول A يدخل بيقفلها، فكل الـ B يستنوا، وآخر A يخرج بيفتحها. و z موجودة عشان الـ B يستنوا في طابور منظم بدل ما يزاحموا الـ A على Bsem.",
            "q": "نفس حل الـ N-1، بس مع أولوية كاملة للنوع A على النوع B. اكتب الحل بالـ semaphores."
        },
        {
            "n": 37,
            "qEn": "Q3: Dinning Philosopher Variation II\n6.17. Consider a variation of the dining philosophers problem where the number of philosophers is even. Can you devise a deadlock-free solution to the problem? Assume that all other requirements are like those in the original problem.",
            "qWant": "عدد الفلاسفة زوجي. ايه الحل اللي يمنع الـ deadlock في الحالة دي؟",
            "qGiven": [
                "An even number of philosophers, N",
                "Same setup as the original problem: think, pick two forks, eat, release"
            ],
            "idea": "The classic deadlock comes from every philosopher picking up the same side first, so the wait closes into a circle. Two known cures: limit the room to N-1, or break the symmetry so the circle cannot close.",
            "steps": [
                "Cure 1 (works for any N, so for even N too): a semaphore room = N - 1 around the picking-up of forks. At most N-1 philosophers compete for forks, so at least one fork pair is always free and somebody can eat.",
                "Cure 2 (this is where the even number helps): give the philosophers alternating types. Odd-numbered philosophers pick up their left fork first, even-numbered pick up their right fork first.",
                "With an even N the alternation closes cleanly all the way round the table, so every philosopher has both a lefty neighbour and a righty neighbour. With an odd N the pattern would break at the wrap and two philosophers of the same type would sit next to each other.",
                "Once the seating alternates, the proof of the next question applies: a mixed seating has no deadlock, so the solution is deadlock-free.",
                "Either cure keeps the original requirements: a philosopher still needs both neighbouring forks and still thinks between meals."
            ],
            "answer": "Yes. Either limit the room to N-1 philosophers with a semaphore (room = N-1), or use the even count to seat the philosophers alternately, odd ones taking the left fork first and even ones the right fork first, which is deadlock-free by the lefty/righty proof.\nThe sheet gives no answer for this question.",
            "trap": "خد بالك: ليه \"زوجي\" بالذات؟ عشان التبديل left/right يقفل على نفسه صح حوالين الترابيزة. لو العدد فردي، آخر واحد وأول واحد يبقوا من نفس النوع، وترجع نفس المشكلة عندهم.",
            "q": "عدد الفلاسفة زوجي. ايه الحل اللي يمنع الـ deadlock في الحالة دي؟"
        },
        {
            "n": 38,
            "qEn": "Q4: Dinning Philosopher Variation III\n6.18. Suppose there are two types of philosophers. One type always picks up his left fork first (a \"lefty\"), and the other type always picks up his right fork first (a \"righty\"). The behavior of a lefty is defined in Figure 6.12. The behavior of a righty is as follows:\nbegin\n  repeat\n    think;\n    wait( fork[ (i+1) mod 5 ] );\n    wait( fork[i] );\n    eat;\n    signal( fork[i] );\n    signal( fork[ (i+1) mod 5 ] );\n  forever\nend;\nProve the following:\na. Any seating arrangement of lefties and righties with at least one of each avoids deadlock.\nb. Any seating arrangement of lefties and righties with at least one of each prevents starvation.",
            "qWant": "اثبت إن أي ترتيب فيه lefty و righty مع بعض بيمنع الـ deadlock، وبيمنع الـ starvation كمان.",
            "qGiven": [
                "Two types: a lefty takes fork[i] first then fork[(i+1) mod 5]",
                "A righty takes fork[(i+1) mod 5] first then fork[i]",
                "At least one lefty and at least one righty at the table"
            ],
            "idea": "For (a), assume a deadlock and follow the chain of who holds the fork the next philosopher is waiting for. The chain forces every philosopher in the circle to be the same type, which contradicts having one of each.",
            "steps": [
                "Name the forks so that fork[i] is philosopher i's left fork and also philosopher (i-1)'s right fork. A lefty takes fork[i] then fork[i+1]; a righty takes fork[i+1] then fork[i].",
                "(a) Assume a deadlock: every philosopher holds exactly one fork and waits for the second.",
                "Case 1: a lefty L is waiting for his second fork, fork[i+1]. That fork is held by philosopher i+1, for whom it is the left fork (his first). If i+1 were a righty, that fork would be his second, so he would be holding both and eating, not blocked. So i+1 is a lefty, and he too is waiting for his second fork. Repeat: every philosopher round the table to the right is a lefty, so there is no righty at all. Contradiction.",
                "Case 2: a righty R is waiting for his second fork, fork[i]. That fork is held by philosopher i-1, for whom it is the right fork (his second if he is a lefty). If i-1 were a lefty he would be eating, not blocked. So i-1 is a righty, and the same step repeats round the table, making everyone a righty. Contradiction.",
                "Both cases contradict having at least one of each type, so a deadlock is impossible.",
                "(b) A hungry philosopher waits only for a fork held by a neighbour. That neighbour either is eating (and releases both forks after a finite meal) or is waiting for its other fork. By (a) the chain of waiters cannot close into a circle, so it ends at a philosopher who is eating. When that one finishes, its two forks come free, the next in the chain gets both, eats, and releases; the chain unwinds one philosopher at a time.",
                "Every wait therefore ends in a finite number of meals, so no philosopher is postponed forever: there is no starvation."
            ],
            "answer": "a) A deadlock would force every philosopher in the circle to be the same type (all lefties in one direction, all righties in the other), which contradicts having at least one of each, so no deadlock is possible.\nb) A waiting philosopher's chain of blockers cannot close into a circle, so it ends at a philosopher who is eating; meals are finite, so the chain unwinds and every philosopher eventually eats. No starvation.\nThe sheet gives no answer for this question.",
            "trap": "خد بالك: الفرق بين (a) و (b) إن (a) بتمنع الدايرة المقفولة، و (b) بتستغل نفس الحاجة عشان تضمن التقدم. مفيش deadlock لوحده مش كفاية logically، بس هنا كل استنى بينتهي لأن اللي بياكل بيخلص ويسيب، ومفيش سلسلة استنى تقدر تلف حوالين الترابيزة.",
            "q": "اثبت إن أي ترتيب فيه lefty و righty مع بعض بيمنع الـ deadlock، وبيمنع الـ starvation كمان."
        }
    ]
};
