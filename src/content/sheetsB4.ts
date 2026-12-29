import type { Sheet } from './types';

/**
 * Sheet 4: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S4: Sheet = {
    "slug": "uni-cpu-sched",
    "num": "4",
    "titleAr": "شيت 4: جدولة المعالج الواحد",
    "titleEn": "Sheet IV: Uni-CPU Scheduling",
    "source": "ملف [4] SHEET - Uni-CPU Scheduling.pdf من فولدر 3. Sheets في الدرايف",
    "covers": "الـ MCQ والـ RR و HRRN و MLFQ، وخمس سياسات على نفس الجدول، والـ MLFQ quanta، والـ SRT، والـ RR مع context switch، وتقدير زمن الخدمة",
    "problems": [
        {
            "n": 1,
            "qEn": "6.4- Which of the following statements are true ?\ni) Shortest remaining time first scheduling may cause starvation\nii) Preemptive scheduling may cause starvation\niii) Round robin is better than FCFS in terms of response time\na) i only\nb) i and iii only\nc) ii and iii only\nd) i, ii and iii",
            "qWant": "اختار العبارات الصحيحة من التلاتة، والاختيار من a لـ d.",
            "qGiven": [
                "i) Shortest remaining time first scheduling may cause starvation",
                "ii) Preemptive scheduling may cause starvation",
                "iii) Round robin is better than FCFS in terms of response time",
                "Choices: a) i only   b) i and iii only   c) ii and iii only   d) i, ii and iii"
            ],
            "idea": "كل عبارة تتحقق لوحدها: هل السياسة دي ممكن تسيب عملية مستنية للأبد؟ وهل بتقصّر زمن الاستجابة؟",
            "steps": [
                "العبارة (i): SRT بيختار دايمًا الأقصر المتبقي، فالعملية الطويلة ممكن كل ما توصل عملية أقصر منها تتأجل، وتفضل مستنية من غير حد أقصى للانتظار. صح.",
                "العبارة (ii): أي استباق بيسمح للجديد أو للأقصر إنه ياخد المعالج قبل اللي مستني، فمفيش ضمان إن كل عملية هتوصل لدورها في وقت محدود. صح.",
                "العبارة (iii): FCFS بيخلي العملية اللي جاية الأول تاخد المعالج لحد ما تخلص، فالعملية القصيرة اللي جاية بعد عملية طويلة تستنى الطويلة كلها. RR بيدّي كل عملية شريحة صغيرة بالدور، فالعملية القصيرة تبدأ وتخلص في أول أو تاني شريحة. صح.",
                "التلاتة صح ⇒ الاختيار d."
            ],
            "answer": "d) i, ii and iii",
            "trap": "خلي بالك: RR مش أحسن من FCFS في كل حاجة، هو أحسن في زمن الاستجابة بس. لو السؤال عن turnaround أو overhead في تبديل الـ context، الإجابة بتتغير.",
            "q": "اختار العبارات الصحيحة من التلاتة، والاختيار من a لـ d."
        },
        {
            "n": 2,
            "qEn": "A) For a scheduling scheme similar to HRRN, but with the priority defined as 1 + (service time / waiting time), sort the following type of jobs according to the preference of this scheduling policy:\ni) large jobs arriving early\nii) small jobs arriving early\niii) small jobs arriving late\niv) large jobs arriving late",
            "qWant": "رتّب الأربع أنواع من الأفضل للأوحش حسب الأولوية 1 + (service time / waiting time).",
            "qGiven": [
                "Priority = 1 + (service time / waiting time)",
                "i) large jobs arriving early",
                "ii) small jobs arriving early",
                "iii) small jobs arriving late",
                "iv) large jobs arriving late"
            ],
            "idea": "الأولوية بتزيد لما الـ service time يكبر، وبتقل لما الـ waiting time يكبر. يعني السياسة دي بتحب الشغل الكبير اللي لسه جاي، وبتعاقب الشغل الصغير اللي مستني كتير.",
            "steps": [
                "service time كبير + waiting time صغير ⇒ النسبة أكبر ما يمكن ⇒ أعلى أولوية. ده (i) large jobs arriving early.",
                "service time صغير + waiting time كبير ⇒ النسبة أصغر ما يمكن ⇒ أقل أولوية. ده (iii) small jobs arriving late.",
                "باقي الحالتين في النص: (ii) small arriving early عندها service صغير و waiting صغير، و(iv) large arriving late عندها service كبير و waiting كبير. مين فيهم أعلى بيتحدد بالأرقام نفسها، مش بشكل النوع.",
                "لو الـ service والـ waiting بيكبروا بنفس النسبة، (iv) أعلى من (ii)، لأن البسط بيكبر أسرع من المقام في الكسر. ولو الشغل الصغير جدًا مستني قليل جدًا، (ii) ممكن تطلع فوق (iv)."
            ],
            "answer": "الترتيب: i) large jobs arriving early  >  iv) large jobs arriving late  >  ii) small jobs arriving early  >  iii) small jobs arriving late.\nالحالتين في النص (ii و iv) بيتحددوا بالأرقام: السياسة بتفضّل الـ service الكبير مع الـ waiting الصغير، وبتعاقب الـ waiting الكبير مع الـ service الصغير.",
            "trap": "خلي بالك: السياسة دي عكس HRRN في الاتجاه. HRRN بيقسّم (wait + service) / service فبيكافئ اللي مستني كتير، أما 1 + (service / waiting) بيكافئ الشغل الكبير اللي لسه جاي وبيعاقب اللي مستني.",
            "q": "رتّب الأربع أنواع من الأفضل للأوحش حسب الأولوية 1 + (service time / waiting time)."
        },
        {
            "n": 3,
            "qEn": "B) For a scheduling policy with multilevel queues, where and why can starvation occur if:\ni) lowest level is FCFO\nii) lowest level is Round Robin",
            "qWant": "فين وليه ممكن يحصل starvation في multilevel queues، في الحالتين: أدنى مستوى FCFO، وأدنى مستوى RR.",
            "qGiven": [
                "Multilevel queues (levels served by priority, higher levels first)",
                "Case i) lowest level = FCFO (first come first out)",
                "Case ii) lowest level = Round Robin"
            ],
            "idea": "الـ starvation بيحصل في المكان اللي العملية بتقعد فيه مستنية ومفيش حد بيضمن لها دور. في multilevel queues المكان ده هو أدنى مستوى.",
            "steps": [
                "في multilevel queues، المستويات بتتخدم بالأولوية: المستوى الأعلى بيتخدم الأول، والمستوى اللي تحته مش بياخد المعالج غير لما اللي فوقه يفضى.",
                "أي عملية بتنزل لأدنى مستوى (لأنها استهلكت الـ quantum مرة ورا مرة) بتقعد في آخر الطابور. لو الشغل الجديد بيدخل باستمرار على المستويات العليا، المستويات العليا مش بتفضى أبدًا، وأدنى مستوى مش بيوصل له المعالج.",
                "الحالة (i) أدنى مستوى FCFO: العملية بتستنى دورها في طابور واحد ملوش سقف زمني، وكل اللي فوقها بياخد الأولوية. النتيجة: ممكن تفضل مستنية للأبد ⇒ starvation واضح.",
                "الحالة (ii) أدنى مستوى RR: العملية بتاخد شريحة كل مرة يوصل فيها الدور للمستوى ده، فبتتقدم شوية كل دورة. ده بيقلل احتمال الـ starvation، لكنه مش بيمنعه: لو المستويات العليا مش بتفضى أبدًا (strict priority)، مستوى RR برضه مش هيوصله المعالج.",
                "الحل في الحالتين: aging (الأولوية بتزيد مع الانتظار)، أو time-slicing بين المستويات نفسها، بحيث كل مستوى ياخد نسبة من وقت المعالج."
            ],
            "answer": "Starvation بيحصل عند أدنى مستوى، لأن المستويات الأعلى بتتخدم بالأولوية وممكن تفضل مشغولة للأبد.\ni) أدنى مستوى FCFO: العملية بتقف في طابور واحد ومفيش ضمان لدور ⇒ ممكن تفضل مستنية للأبد.\nii) أدنى مستوى RR: العملية بتاخد شريحة كل دورة فبتتقدم، فاحتمال الـ starvation أقل، لكنه ممكن لو المستويات العليا مش بتفضى (strict priority).\nالحل: aging أو time-slicing بين المستويات.",
            "trap": "خلي بالك: RR في أدنى مستوى بيقلل الـ starvation بس مش بيمنعه، لأن المشكلة في إن المستوى نفسه مش بياخد وقت معالج، مش في ترتيب الطابور جواه.",
            "q": "فين وليه ممكن يحصل starvation في multilevel queues، في الحالتين: أدنى مستوى FCFO، وأدنى مستوى RR."
        },
        {
            "n": 4,
            "qEn": "Q2: RR\nThere are 10 different processes running on a workstation. Idle processes are waiting for an input event in the input queue. Busy processes are scheduled with the Round-Robin timesharing method. Which out of the following quantum times is the best value for small response times, if the processes have a short runtime, e.g. less than 10ms ?\na) tQ = 15ms\nb) tQ = 40ms\nc) tQ = 45ms\nd) tQ = 50ms",
            "qWant": "اختار أحسن quantum بيقلل زمن الاستجابة، والعمليات بتشتغل أقل من 10ms.",
            "qGiven": [
                "10 processes on a workstation",
                "Idle processes wait for an input event",
                "Busy processes scheduled with Round-Robin",
                "Process runtime: short, less than 10 ms",
                "Options: a) tQ = 15 ms   b) tQ = 40 ms   c) tQ = 45 ms   d) tQ = 50 ms"
            ],
            "idea": "الـ quantum لازم يكون أكبر شوية من الـ CPU burst المعتاد، عشان العملية تخلص في شريحة واحدة. لو أكبر من كده بكتير، كل عملية بتستنى باقي الشريحة في الفاضي.",
            "steps": [
                "العملية بتشتغل أقل من 10 ms، يعني محتاجة أقل من 10 ms معالج وتخلص.",
                "لو tQ = 15 ms: العملية بتاخد المعالج في أول شريحة وتخلص قبل ما الشريحة تنتهي، ووقت الانتظار أقل ما يمكن في حدود الاختيارات.",
                "لو tQ = 40 أو 45 أو 50 ms: العملية بتخلص في نص الشريحة، لكن الشريحة كلها محجوزة لها، فباقي العمليات مستنية وقت أطول بكتير من احتياجها ⇒ زمن استجابة أسوأ.",
                "الـ quantum الأصغر من الـ burst (مثلاً 5 ms) كان هيقلل زمن الاستجابة أكتر، لكنه مش موجود في الاختيارات، وكمان بيزوّد عدد الـ context switches.",
                "الأصغر في الاختيارات اللي فوق الـ burst هو 15 ms ⇒ الاختيار a."
            ],
            "answer": "a) tQ = 15 ms",
            "trap": "خلي بالك: الـ quantum مش الأصغر دايمًا هو الأحسن. لو صغير جدًا، عدد الـ context switches بيكبر والـ overhead ياكل المعالج. القاعدة: quantum أكبر شوية من الـ CPU burst الغالب.",
            "q": "اختار أحسن quantum بيقلل زمن الاستجابة، والعمليات بتشتغل أقل من 10ms."
        },
        {
            "n": 5,
            "qEn": "Q3: HRRN\nFor the highest response ratio next scheduling, which scheduling scheme does it resemble if\ni) all service times are equal,\nii) all jobs arrive at the same time?",
            "qWant": "HRRN بيشبه أنهي سياسة في الحالتين: كل أزمنة الخدمة متساوية، وكل العمليات وصلت في نفس اللحظة.",
            "qGiven": [
                "HRRN (non-preemptive): Response Ratio = (Wait + Service) / Service = 1 + Wait / Service",
                "i) all service times are equal",
                "ii) all jobs arrive at the same time"
            ],
            "idea": "شوف الـ response ratio بيتحول لإيه لما تخلي أحد المتغيرين ثابت: اللي بيفضل متغير هو اللي بيحدد الاختيار، والاختيار ده هو سياسة معروفة.",
            "steps": [
                "الحالة (i): لو كل الـ service times متساوية (= S)، يبقى RR = 1 + Wait / S. الـ S ثابت، فالأعلى RR هو الأكبر في الـ Wait ⇒ اللي مستني أطول وقت بياخد المعالج الأول. ده بالظبط FCFS.",
                "الحالة (ii): لو كل العمليات وصلت في نفس اللحظة، يبقى الـ Wait متساوي لكل اللي في الطابور. RR = 1 + Wait / Service، فالأعلى RR هو الأصغر في الـ Service ⇒ الأقصر بياخد المعالج الأول. ده بالظبط SPN (Shortest Process Next)."
            ],
            "answer": "i) FCFS — كل الـ service times متساوية، فالاختيار بيبقى على أساس الأطول انتظارًا.\nii) SPN — كل الـ waiting times متساوية، فالاختيار بيبقى على أساس الأقصر خدمة.",
            "trap": "خلي بالك: HRRN مش استباقي. لو السؤال قال preemptive، يبقى الاختيار بيتحسب من جديد مع كل وصول، والنتيجة مش FCFS ولا SPN بالضرورة.",
            "q": "HRRN بيشبه أنهي سياسة في الحالتين: كل أزمنة الخدمة متساوية، وكل العمليات وصلت في نفس اللحظة."
        },
        {
            "n": 6,
            "qEn": "Q4: MLFQ\n9.14. Which type of process is generally favored by a multilevel feedback queueing scheduler—a processor-bound process, or an I/O-bound process? Briefly explain why.",
            "qWant": "أنهي نوع عمليات MLFQ بيفضّله: processor-bound ولا I/O-bound؟ وليه؟",
            "qGiven": [
                "Scheduler: multilevel feedback queue",
                "Types: processor-bound (CPU-bound) vs I/O-bound"
            ],
            "idea": "MLFQ بيكافئ اللي بيستخدم المعالج لفترة قصيرة وبعدين يسيب المعالج بسرعة، لأن ده اللي بيخلي المعالج والـ I/O شغالين مع بعض.",
            "steps": [
                "الـ I/O-bound process بتستخدم شريحة صغيرة من المعالج وبعدين تروح تستنى الـ I/O، فمش بتستهلك الـ quantum كامل.",
                "في MLFQ، العملية اللي بتخلص أو بتسيب المعالج قبل نهاية الشريحة بتفضل في المستوى الأعلى (أعلى أولوية)، فبتتخدم الأول كل مرة ترجع.",
                "الـ processor-bound process بتستهلك الشريحة كاملة، فبتنزل مستوى تحت كل مرة، وأولويته بتقل.",
                "النتيجة: الـ I/O-bound بتاخد المعالج بسرعة وترجعه بسرعة، فالـ CPU والـ devices الاتنين شغالين، وزمن الاستجابة للتفاعل قصير."
            ],
            "answer": "I/O-bound processes.\nلأنها بتستخدم المعالج في شرائح قصيرة، فبتفضل في المستويات العليا بأولوية عالية وبتتخدم أول ما ترجع من الـ I/O، بينما الـ processor-bound بتستهلك الشريحة كاملة فبتنزل للمستويات الدنيا.",
            "trap": "خلي بالك: ده مش عدل مطلق. لو الـ processor-bound استمرت تنزل، ممكن يحصل starvation، وعلشان كده MLFQ الحقيقي بيستخدم aging أو حجز نسبة من الوقت للمستويات الدنيا.",
            "q": "أنهي نوع عمليات MLFQ بيفضّله: processor-bound ولا I/O-bound؟ وليه؟"
        },
        {
            "n": 7,
            "qEn": "Consider the system has 5 processes with the following arrival and service times:\n\nProcess | Arrival Time | Service Time\nA | 0 | 3\nB | 2 | 6\nC | 4 | 4\nD | 6 | 5\nE | 8 | 2\n\nFor each of the following scheduling draw the execution pattern for each policy and then calculate (for each process) the finish time, turnaround time Tr, normalized turnaround time & wait time.\n1. Round robin policy with quantum =4 (draw a trace for the no and the names of processes in a ready queue for each time)\n2. Shortest remaining time\n3. First come first serve\n4. Shortest process next\n5. Highest response ratio next",
            "qWant": "ارسم التنفيذ لكل سياسة من الخمسة، وبعدين احسب لكل عملية: وقت الإنهاء، والـ turnaround، والـ normalized turnaround، ووقت الانتظار.",
            "qGiven": [
                "A: arrival 0, service 3",
                "B: arrival 2, service 6",
                "C: arrival 4, service 4",
                "D: arrival 6, service 5",
                "E: arrival 8, service 2",
                "Required per process: Finish, Turnaround = Finish - Arrival, Normalized TA = Turnaround / Service, Wait = Turnaround - Service"
            ],
            "idea": "نفس الخمس عمليات بتتجدول بخمس سياسات مختلفة. الفرق كله في مين ياخد المعالج في كل لحظة، والحسابات بعد كده واحدة للكل.",
            "steps": [
                "1) RR q = 4: A بيشتغل 0-3 (خلص)، B 3-7، C 7-11 (خلص)، D 11-15، B 15-17 (خلص)، E 17-19 (خلص)، D 19-20 (خلص).",
                "2) SRT: A 0-2، وعند 2 بيوصل B فمفيش استباق (A متبقي 1 و B 6). A 2-3 خلص. B 3-4، عند 4 يوصل C (4) و B متبقي 5 ⇒ C ياخد المعالج 4-8 خلص. عند 8 يوصل E (2) ⇒ E 8-10 خلص. B (5) و D (5) متساويين ⇒ الأقدم وصولاً B ياخد 10-15 خلص. D 15-20 خلص.",
                "3) FCFS: A 0-3، B 3-9، C 9-13، D 13-18، E 18-20. كل واحد بيكمّل لحد ما يخلص.",
                "4) SPN: A 0-3، عند 3 الأقصر B (6) لأن C لسه ما وصلش ⇒ B 3-9. عند 9 الموجود C (4) و D (5) و E (2) ⇒ E 9-11، بعدها C 11-15، بعدها D 15-20.",
                "5) HRRN: A 0-3، عند 3 B بس ⇒ B 3-9. عند 9: RR(C) = (5+4)/4 = 2.25، RR(D) = (3+5)/5 = 1.6، RR(E) = (1+2)/2 = 1.5 ⇒ C 9-13. عند 13: RR(D) = (7+5)/5 = 2.4، RR(E) = (5+2)/2 = 3.5 ⇒ E 13-15. D 15-20.",
                "بعد كل سياسة، الحسابات بنفس القانون: Turnaround = Finish - Arrival، و Normalized = Turnaround / Service، و Wait = Turnaround - Service."
            ],
            "answer": "الخمس سياسات بتوصل لنفس مجموع الشغل لكن بأزمنة إنهاء مختلفة:\nRR q=4: A 3، B 17، C 11، D 20، E 19\nSRT: A 3، B 15، C 8، D 20، E 10\nFCFS: A 3، B 9، C 13، D 18، E 20\nSPN: A 3، B 9، C 15، D 20، E 11\nHRRN: A 3، B 9، C 13، D 20، E 15",
            "answerBlocks": [
                {
                    "k": "p",
                    "t": "1) Round Robin with quantum = 4"
                },
                {
                    "k": "code",
                    "t": "A 0-3 | B 3-7 | C 7-11 | D 11-15 | B 15-17 | E 17-19 | D 19-20\n\nready queue (q = 4):\n t=0  [A]                -> A runs 0-3, A done\n t=3  [B]                -> B runs 3-7 (2 left), C arrives 4, D arrives 6\n t=7  [C, D]             -> C runs 7-11, C done\n t=11 [D, E]             -> D runs 11-15 (1 left)\n t=15 [B, E]             -> B runs 15-17, B done\n t=17 [E]                -> E runs 17-19, E done\n t=19 [D]                -> D runs 19-20, D done",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "3",
                            "3",
                            "3",
                            "1",
                            "0"
                        ],
                        [
                            "B",
                            "2",
                            "6",
                            "17",
                            "15",
                            "2.5",
                            "9"
                        ],
                        [
                            "C",
                            "4",
                            "4",
                            "11",
                            "7",
                            "1.75",
                            "3"
                        ],
                        [
                            "D",
                            "6",
                            "5",
                            "20",
                            "14",
                            "2.8",
                            "9"
                        ],
                        [
                            "E",
                            "8",
                            "2",
                            "19",
                            "11",
                            "5.5",
                            "9"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "2) Shortest Remaining Time"
                },
                {
                    "k": "code",
                    "t": "A 0-3 | B 3-4 | C 4-8 | E 8-10 | B 10-15 | D 15-20\n\nremaining time at each arrival:\n t=2  B arrives 6, A has 1 left  -> A keeps the CPU\n t=3  A done, B has 6 left       -> B runs\n t=4  C arrives 4, B has 5 left  -> C preempts\n t=6  D arrives 5, C has 3 left  -> C keeps the CPU\n t=8  C done, E arrives 2        -> E runs (2 is the shortest)\n t=10 B (5) and D (5) tie        -> B wins, earlier arrival",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "3",
                            "3",
                            "3",
                            "1",
                            "0"
                        ],
                        [
                            "B",
                            "2",
                            "6",
                            "15",
                            "13",
                            "2.17",
                            "7"
                        ],
                        [
                            "C",
                            "4",
                            "4",
                            "8",
                            "4",
                            "1",
                            "0"
                        ],
                        [
                            "D",
                            "6",
                            "5",
                            "20",
                            "14",
                            "2.8",
                            "9"
                        ],
                        [
                            "E",
                            "8",
                            "2",
                            "10",
                            "2",
                            "1",
                            "0"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "3) First Come First Serve"
                },
                {
                    "k": "code",
                    "t": "A 0-3 | B 3-9 | C 9-13 | D 13-18 | E 18-20\n\narrival order: A, B, C, D, E — each runs to completion",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "3",
                            "3",
                            "3",
                            "1",
                            "0"
                        ],
                        [
                            "B",
                            "2",
                            "6",
                            "9",
                            "7",
                            "1.17",
                            "1"
                        ],
                        [
                            "C",
                            "4",
                            "4",
                            "13",
                            "9",
                            "2.25",
                            "5"
                        ],
                        [
                            "D",
                            "6",
                            "5",
                            "18",
                            "12",
                            "2.4",
                            "7"
                        ],
                        [
                            "E",
                            "8",
                            "2",
                            "20",
                            "12",
                            "6",
                            "10"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "4) Shortest Process Next (non-preemptive)"
                },
                {
                    "k": "code",
                    "t": "A 0-3 | B 3-9 | E 9-11 | C 11-15 | D 15-20\n\n t=3  ready: B(6)                  -> B (C has not arrived yet)\n t=9  ready: C(4), D(5), E(2)     -> E\n t=11 ready: C(4), D(5)           -> C\n t=15 ready: D(5)                 -> D",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "3",
                            "3",
                            "3",
                            "1",
                            "0"
                        ],
                        [
                            "B",
                            "2",
                            "6",
                            "9",
                            "7",
                            "1.17",
                            "1"
                        ],
                        [
                            "C",
                            "4",
                            "4",
                            "15",
                            "11",
                            "2.75",
                            "7"
                        ],
                        [
                            "D",
                            "6",
                            "5",
                            "20",
                            "14",
                            "2.8",
                            "9"
                        ],
                        [
                            "E",
                            "8",
                            "2",
                            "11",
                            "3",
                            "1.5",
                            "1"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "p",
                    "t": "5) Highest Response Ratio Next (non-preemptive)"
                },
                {
                    "k": "code",
                    "t": "A 0-3 | B 3-9 | C 9-13 | E 13-15 | D 15-20\n\nRR = (Wait + Service) / Service\n t=3  only B arrived                       -> B\n t=9  RR(C)=2.25, RR(D)=1.6,  RR(E)=1.5    -> C\n t=13 RR(D)=(7+5)/5=2.4, RR(E)=(5+2)/2=3.5 -> E\n t=15 only D left                          -> D",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "3",
                            "3",
                            "3",
                            "1",
                            "0"
                        ],
                        [
                            "B",
                            "2",
                            "6",
                            "9",
                            "7",
                            "1.17",
                            "1"
                        ],
                        [
                            "C",
                            "4",
                            "4",
                            "13",
                            "9",
                            "2.25",
                            "5"
                        ],
                        [
                            "D",
                            "6",
                            "5",
                            "20",
                            "14",
                            "2.8",
                            "9"
                        ],
                        [
                            "E",
                            "8",
                            "2",
                            "15",
                            "7",
                            "3.5",
                            "5"
                        ]
                    ],
                    "ltr": true
                }
            ],
            "trap": "خلي بالك من حاجتين في SPN و SRT: لما عمليتين يتساووا في الزمن المتبقي، القاعدة إن الأقدم وصولاً ياخد المعالج. وكمان في SPN الاختيار بيحصل بس عند لحظة إنهاء عملية، مش مع كل وصول.",
            "q": "ارسم التنفيذ لكل سياسة من الخمسة، وبعدين احسب لكل عملية: وقت الإنهاء، والـ turnaround، والـ normalized turnaround، ووقت الانتظار."
        },
        {
            "n": 8,
            "qEn": "Q2: MLFQ\nFor the shown jobs in the ready queue of a system using 3-levels multilevel feedback queues, what should the values of the first, second and third level quanta be so that 40%, 40% and 20% of the jobs finish at levels 1, 2, and 3 respectively? Time now is 30. None of the processes has started yet. There are no other processes in the system.\n\nJob | A | B | C | D | E\nService time | 60 | 80 | 40 | 100 | 120\nArrival time | 20 | 22 | 24 | 26 | 28",
            "qWant": "احسب قيم الـ quantum للتلات مستويات بحيث 40% من الشغل يخلص في المستوى الأول، و40% في التاني، و20% في التالت.",
            "qGiven": [
                "3-level multilevel feedback queue",
                "Time now = 30, no process has started, no other processes in the system",
                "All five jobs are already in the ready queue at time 30",
                "Service times: A 60, B 80, C 40, D 100, E 120",
                "Arrival times: A 20, B 22, C 24, D 26, E 28",
                "Target: 40% finish at level 1, 40% at level 2, 20% at level 3"
            ],
            "idea": "كل مستوى بياخد نفس الشريحة من كل الشغل. فالشريحة اللي بتخلي الشغل الأصغر يخلص هي نفسها اللي بتتخصم من الكبير. احسب المتتبقي بعد كل مستوى واختار الشريحة اللي بتخلي العدد المطلوب يخلص بالظبط.",
            "steps": [
                "5 شغلان: 40% = 2 شغلان يخلصوا في المستوى الأول، 40% = 2 في التاني، 20% = 1 في التالت.",
                "المستوى الأول: عايزين أصغر شغلانتين يخلصوا، والتالتة ما تخلصش. أصغر خدمة: C = 40، بعدها A = 60، بعدها B = 80. يبقى q1 لازم يساوي 60: C و A بيخلصوا، و B (80) بيفضل له 20.",
                "بعد المستوى الأول كل شغلانة خدت 60: A خلص، C خلص، B متبقي 20، D متبقي 40، E متبقي 60.",
                "المستوى التاني: عايزين اتنين يخلصوا من التلاتة الباقيين: B (20) و D (40). يبقى q2 = 40: B و D بيخلصوا، و E بيفضل له 20.",
                "المستوى التالت: E بس الباقي، ومتبقي له 20، فالشريحة q3 = 20 بتخليه يخلص في المستوى ده."
            ],
            "answer": "q1 = 60، q2 = 40، q3 = 20.\nالتحقق: المستوى الأول بيخلص C (40) و A (60) = 40%. المستوى التاني بيخلص B (20 متبقي) و D (40 متبقي) = 40%. المستوى التالت بيخلص E (20 متبقي) = 20%.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Job",
                        "Service",
                        "After L1 (q1 = 60)",
                        "After L2 (q2 = 40)",
                        "After L3 (q3 = 20)"
                    ],
                    "rows": [
                        [
                            "A",
                            "60",
                            "0 (finished)",
                            "-",
                            "-"
                        ],
                        [
                            "B",
                            "80",
                            "20",
                            "0 (finished)",
                            "-"
                        ],
                        [
                            "C",
                            "40",
                            "0 (finished)",
                            "-",
                            "-"
                        ],
                        [
                            "D",
                            "100",
                            "40",
                            "0 (finished)",
                            "-"
                        ],
                        [
                            "E",
                            "120",
                            "60",
                            "20",
                            "0 (finished)"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "تصحيح في إجابة الشيت",
                    "t": "الشيت كتب في حل المستوى التاني: B = 20، D = 40، C = 60. الـ C خلص في المستوى الأول، والمتبقي 60 ده بتاع E. وكمان آخر سطر مكتوب فيه «the quantum 2 will be 20» والمقصود q3. الأرقام نفسها (60، 40، 20) صحيحة.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: كل مستوى بياخد نفس الشريحة من كل الشغل، فالمتتبقي بعد المستوى الأول = service - q1 لكل الشغلان اللي لسه ما خلصتش. لو حسبت المتتبقي لكل شغلانة لوحدها من غير ما تخصم اللي فات، الأرقام هتطلع غلط.",
            "q": "احسب قيم الـ quantum للتلات مستويات بحيث 40% من الشغل يخلص في المستوى الأول، و40% في التاني، و20% في التالت."
        },
        {
            "n": 9,
            "qEn": "Q3: SRT\nFor the shown jobs in the table below, A, B, C, D, E calculate the time at which each will finish if the scheduling policy is:\ni) Highest Response Ratio Next\nii) Round Robin scheduling with q = 4\niii) Shortest remaining time\n\nJob | A | B | C | D | E\nArrival Time | 0 | 2 | 4 | 6 | 8\nService Time | 4 | 7 | 5 | 6 | 3",
            "qWant": "احسب وقت إنهاء كل عملية بالتلات سياسات: HRRN، و RR بـ q = 4، و SRT.",
            "qGiven": [
                "A: arrival 0, service 4",
                "B: arrival 2, service 7",
                "C: arrival 4, service 5",
                "D: arrival 6, service 6",
                "E: arrival 8, service 3",
                "Time now = 0"
            ],
            "idea": "نفس الجدول، تلات سياسات. في SRT القرار بيتاخد مع كل وصول، وفي HRRN و RR القرار بيتاخد عند نقاط محددة: إنهاء عملية أو نهاية شريحة.",
            "steps": [
                "(iii) SRT: A 0-2، عند 2 B يوصل (7) و A متبقي 2 ⇒ A يكمل 2-4 ويخلص. عند 4: C (5) أقصر من B (7) ⇒ C 4-9. خلال ده D وصل عند 6 (6) و E عند 8 (3) و C متبقي 1 ⇒ C يكمل. عند 9: E (3) ⇒ 9-12. عند 12: D (6) أقصر من B (7) ⇒ 12-18. عند 18: B ⇒ 18-25.",
                "(i) HRRN: A 0-4 (لوحده). عند 4: RR(B) = (2+7)/7 = 1.29 و RR(C) = (0+5)/5 = 1 ⇒ B 4-11. عند 11: RR(C) = (7+5)/5 = 2.4، RR(D) = (5+6)/6 = 1.83، RR(E) = (3+3)/3 = 2 ⇒ C 11-16. عند 16: RR(E) = (8+3)/3 = 3.67 و RR(D) = (10+6)/6 = 2.67 ⇒ E 16-19. عند 19: D 19-25.",
                "(ii) RR q = 4: A 0-4 خلص. B 4-8 (متبقي 3). C 8-12 (متبقي 1). D 12-16 (متبقي 2). E 16-19 خلص. B 19-22 خلص. C 22-23 خلص. D 23-25 خلص."
            ],
            "answer": "(iii) SRT: A 4، B 25، C 9، D 18، E 12\n(i) HRRN: A 4، B 11، C 16، D 25، E 19\n(ii) RR q = 4: A 4، B 22، C 23، D 25، E 19",
            "answerBlocks": [
                {
                    "k": "p",
                    "t": "iii) Shortest Remaining Time — ده الجزء اللي الشيت حلّه"
                },
                {
                    "k": "code",
                    "t": "A 0-4 | C 4-9 | E 9-12 | D 12-18 | B 18-25\n\n t=2  B arrives (7), A has 2 left   -> A keeps the CPU, A done at 4\n t=4  C (5) vs B (7)                -> C\n t=6  D arrives (6), C has 3 left   -> C keeps the CPU\n t=8  E arrives (3), C has 1 left   -> C keeps the CPU, C done at 9\n t=9  E (3) shortest                -> E done at 12\n t=12 D (6) vs B (7)                -> D done at 18\n t=18 B only                        -> B done at 25",
                    "caption": "Execution pattern"
                },
                {
                    "k": "p",
                    "t": "i) Highest Response Ratio Next — الشيت ما حلّهاش"
                },
                {
                    "k": "code",
                    "t": "A 0-4 | B 4-11 | C 11-16 | E 16-19 | D 19-25\n\nRR = (Wait + Service) / Service\n t=4  RR(B)=(2+7)/7=1.29, RR(C)=(0+5)/5=1.0     -> B\n t=11 RR(C)=(7+5)/5=2.4, RR(D)=1.83, RR(E)=2.0   -> C\n t=16 RR(E)=(8+3)/3=3.67, RR(D)=(10+6)/6=2.67   -> E\n t=19 only D left                               -> D",
                    "caption": "Execution pattern"
                },
                {
                    "k": "p",
                    "t": "ii) Round Robin q = 4 — الشيت ما حلّهاش"
                },
                {
                    "k": "code",
                    "t": "A 0-4 | B 4-8 | C 8-12 | D 12-16 | E 16-19 | B 19-22 | C 22-23 | D 23-25\n\n t=4  queue: B (arr 2), C (arr 4)      -> B, 3 left\n t=8  queue: C, D (arr 6), E (arr 8)   -> C, 1 left\n t=12 queue: D, E                      -> D, 2 left\n t=16 queue: E                         -> E needs 3, done at 19\n t=19 queue: B (3), C (1), D (2)       -> B done 22, C done 23, D done 25",
                    "caption": "Execution pattern"
                }
            ],
            "trap": "خلي بالك: الشيت حلّ الجزء (iii) SRT بس. الجزئين (i) و (ii) محلولين هنا بالكامل. وفي SRT لازم تقارن مع كل وصول، مش بس عند إنهاء عملية.",
            "q": "احسب وقت إنهاء كل عملية بالتلات سياسات: HRRN، و RR بـ q = 4، و SRT."
        },
        {
            "n": 10,
            "qEn": "Q7: HRRN\nFor the shown jobs in the ready queue of a system using highest response ratio next scheduling, what is the order in which these jobs will finish. The scheduling is non-preemptive. Time now is 0. There are no other processes in the system.\n\nJob | X | Y | Z | W\nService time | 10 | 100 | 30 | 70\nWaiting time | 20 | 300 | 120 | 70",
            "qWant": "رتّب الشغلان الأربعة بترتيب إنهائهم بـ HRRN غير الاستباقي.",
            "qGiven": [
                "X: service 10, waiting 20",
                "Y: service 100, waiting 300",
                "Z: service 30, waiting 120",
                "W: service 70, waiting 70",
                "Non-preemptive, time now = 0, all jobs already in the ready queue"
            ],
            "idea": "Time now = 0 وكل الشغل في الطابور يعني الكل وصل خلاص، والـ waiting time المعطى هو انتظاره الحالي. بعد كل عملية، كل اللي مستني انتظاره بيزيد بمقدار الـ service بتاع اللي اشتغل.",
            "steps": [
                "عند t = 0: R(X) = (10+20)/10 = 3، R(Y) = (100+300)/100 = 4، R(Z) = (30+120)/30 = 5، R(W) = (70+70)/70 = 2 ⇒ Z يشتغل 0-30.",
                "عند t = 30: انتظار الكل زاد 30. R(X) = (10+50)/10 = 6، R(Y) = (100+330)/100 = 4.3، R(W) = (70+100)/70 = 2.43 ⇒ X يشتغل 30-40.",
                "عند t = 40: R(Y) = (100+340)/100 = 4.4، R(W) = (70+110)/70 = 2.57 ⇒ Y يشتغل 40-140.",
                "عند t = 140: W بس الباقي ⇒ يشتغل 140-210 ويخلص."
            ],
            "answer": "ترتيب الإنهاء: Z ثم X ثم Y ثم W.\nأزمنة الإنهاء: Z عند 30، X عند 40، Y عند 140، W عند 210.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Time",
                        "RR(X)",
                        "RR(Y)",
                        "RR(Z)",
                        "RR(W)",
                        "Chosen"
                    ],
                    "rows": [
                        [
                            "0",
                            "(10+20)/10 = 3",
                            "(100+300)/100 = 4",
                            "(30+120)/30 = 5",
                            "(70+70)/70 = 2",
                            "Z (0-30)"
                        ],
                        [
                            "30",
                            "(10+50)/10 = 6",
                            "(100+330)/100 = 4.3",
                            "-",
                            "(70+100)/70 = 2.43",
                            "X (30-40)"
                        ],
                        [
                            "40",
                            "-",
                            "(100+340)/100 = 4.4",
                            "-",
                            "(70+110)/70 = 2.57",
                            "Y (40-140)"
                        ],
                        [
                            "140",
                            "-",
                            "-",
                            "-",
                            "-",
                            "W (140-210)"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "تصحيح صغير في الشيت",
                    "t": "الشيت كتب R(W) عند t = 40 بـ 2.5، والحساب الصح (70+110)/70 = 2.57. مفيش تغيير في الترتيب لأن Y أعلى في الحالتين.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الـ waiting time المعطى مش ثابت، هو بيتزايد. كل ما عملية تشتغل، انتظار كل اللي في الطابور بيزيد بمقدار الـ service بتاعها، وإلا هتطلع نفس النسب كل مرة.",
            "q": "رتّب الشغلان الأربعة بترتيب إنهائهم بـ HRRN غير الاستباقي."
        },
        {
            "n": 11,
            "qEn": "Q8: Service Time Estimation\n9.4. Assume the following burst-time pattern for a process: 6, 4, 6, 4, 13, 13, 13, and assume the initial guess is 10. Produce a plot similar to those of Figure 9.9.",
            "qWant": "احسب التقدير بالـ exponential averaging (α = 0.8) والـ simple average لكل burst، وارسمهم مع الـ actual.",
            "qGiven": [
                "Burst pattern T1..T7: 6, 4, 6, 4, 13, 13, 13",
                "Initial guess S1 = 10",
                "Exponential average: S(n+1) = α·T(n) + (1 - α)·S(n) with α = 0.8",
                "Simple average: S(n+1) = (1/n)·Σ T(k), k = 1..n"
            ],
            "idea": "الـ exponential averaging بيدي وزن كبير لآخر burst (0.8) ووزن صغير للتقدير القديم (0.2)، فبيتحرك بسرعة ورا التغيير. الـ simple average بيعطي كل الـ bursts نفس الوزن، فبيتحرك ببطء.",
            "steps": [
                "Exponential: S2 = 0.8×6 + 0.2×10 = 6.8.",
                "S3 = 0.8×4 + 0.2×6.8 = 4.56. S4 = 0.8×6 + 0.2×4.56 = 5.71. S5 = 0.8×4 + 0.2×5.71 = 4.34.",
                "S6 = 0.8×13 + 0.2×4.34 = 11.27. S7 = 0.8×13 + 0.2×11.27 = 12.65.",
                "Simple average: S2 = 6، S3 = (6+4)/2 = 5، S4 = (6+4+6)/3 = 5.33، S5 = (6+4+6+4)/4 = 5، S6 = (6+4+6+4+13)/5 = 6.6، S7 = 67/6 = 7.67.",
                "على الرسم: الـ actual بيروح من 4 لـ 13 مرة واحدة عند السابع، الـ exponential بيلحقه بسرعة (11.27 ثم 12.65)، والـ simple average بيفضل واطي (6.6 ثم 7.67)."
            ],
            "answer": "Exponential (α = 0.8): S2 = 6.8، S3 = 4.56، S4 = 5.71، S5 = 4.34، S6 = 11.27، S7 = 12.65\nSimple average: S2 = 6، S3 = 5، S4 = 5.33، S5 = 5، S6 = 6.6، S7 = 7.67",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Prediction",
                        "Actual",
                        "Exp. (α = 0.8)",
                        "Simple avg.",
                        "Index"
                    ],
                    "rows": [
                        [
                            "S1",
                            "-",
                            "10.00",
                            "-",
                            "-"
                        ],
                        [
                            "S2",
                            "6",
                            "6.80",
                            "6.00",
                            "2"
                        ],
                        [
                            "S3",
                            "4",
                            "4.56",
                            "5.00",
                            "3"
                        ],
                        [
                            "S4",
                            "6",
                            "5.71",
                            "5.33",
                            "4"
                        ],
                        [
                            "S5",
                            "4",
                            "4.34",
                            "5.00",
                            "5"
                        ],
                        [
                            "S6",
                            "13",
                            "11.27",
                            "6.60",
                            "6"
                        ],
                        [
                            "S7",
                            "13",
                            "12.65",
                            "7.67",
                            "7"
                        ],
                        [
                            "S8",
                            "13",
                            "12.93",
                            "8.43",
                            "8"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "تصحيح في إجابة الشيت",
                    "t": "الشيت كتب S4 بالـ simple average = 5.5، والصح (6+4+6)/3 = 5.33. وكتب S6 = 6.4، والصح (6+4+6+4+13)/5 = 6.6. أرقام الـ exponential كلها صح (5.7 و 11.3 تقريب لـ 5.71 و 11.27).",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الـ exponential average مش بيحسب متوسط كل الـ bursts، هو بياخد آخر burst بوزن α والباقي كله متجمّع في التقدير السابق. علشان كده لما الـ burst يبقى 13، التقدير بيطير بسرعة، بينما الـ simple average بيفضل قريب من 6.",
            "q": "احسب التقدير بالـ exponential averaging (α = 0.8) والـ simple average لكل burst، وارسمهم مع الـ actual."
        },
        {
            "n": 12,
            "qEn": "Q4: MLFQ\nIn the following three diagrams, job A's, job B's and job C's cpu and I/O requirements are shown. The arrival time for the jobs is 0. Priority (A) is greater than priority (B) which is greater than priority of C.\nA) Calculate the time at which each job will finish if simple time sharing is used.\nB) Calculate the time at which each job will finish if Multilevel Feedback Queues are used where q1 is 3, q2 is 4 and q3 is 4. I/O durations must be maintained.",
            "qWant": "احسب وقت إنهاء التلات شغلان: (A) بالـ simple time sharing، و(B) بـ MLFQ بـ q1 = 3 و q2 = 4 و q3 = 4، مع الحفاظ على أزمنة الـ I/O.",
            "qGiven": [
                "Job A: CPU 2, then I/O 2, then CPU 2  (total CPU = 4)",
                "Job B: CPU 4, then I/O 4, then CPU 4  (total CPU = 8)",
                "Job C: CPU 6, then I/O 6, then CPU 6  (total CPU = 12)",
                "All three arrive at time 0",
                "Priority: A > B > C",
                "Part B: MLFQ with q1 = 3, q2 = 4, q3 = 4, I/O durations unchanged"
            ],
            "idea": "الشغلان بتسيب المعالج لما تروح I/O وترجع تاني. كل رجوع بتدخل بيه الطابور من جديد، والـ MLFQ بتحاسبها على الشريحة اللي خدتها. المفتاح إنك تمشي على الزمن وتشوف مين موجود في كل لحظة.",
            "steps": [
                "t = 0: التلاتة موجودين. المستوى الأول: C (6)، B (4)، A (2) بالأولوية A ثم B ثم C، والـ q1 = 3.",
                "A بتاخد المعالج 0-2 (محتاجة 2 بس) وتخلص الـ CPU الأول وتروح I/O من 2 لـ 4.",
                "B بتاخد 2-5 (3 من 4)، فبيفضل لها 1 وتنزل للمستوى التاني. C بتاخد 5-8 (3 من 6).",
                "عند 8: A رجعت من الـ I/O (عند 4) وهي في المستوى الأول، فبتاخد 8-10 (محتاجة 2) وتخلص خالص عند 10.",
                "B عندها 1 متبقي في المستوى التاني ⇒ 10-11 وتخلص الـ CPU الأول، وتروح I/O من 11 لـ 15.",
                "C بتاخد 11-14 (3 من 3 المتبقية) وتخلص الـ CPU الأول عند 14، وتروح I/O من 14 لـ 20.",
                "14-15: مفيش حد جاهز ⇒ المعالج idle لمدة 1.",
                "B ترجع عند 15 بدفعة CPU جديدة (4) ⇒ 15-18 (3)، وبعدين 18-19 (1) ⇒ B تخلص خالص عند 19.",
                "19-20: مفيش حد جاهز ⇒ idle لمدة 1.",
                "C ترجع عند 20 بدفعة CPU جديدة (6) ⇒ 20-23 (3)، و23-26 (3) ⇒ C تخلص خالص عند 26.",
                "(A) في الـ simple time sharing بنفس الشريحة (3) والكل بنفس الأولوية، الترتيب بيطلع نفسه هنا لأن الشغلان بترجع من الـ I/O بنفس الترتيب: A 10، B 19، C 26."
            ],
            "answer": "B) MLFQ (q1 = 3، q2 = 4، q3 = 4): A تخلص عند 10، B عند 19، C عند 26.\nA) Simple time sharing (q = 3، أولوية متساوية): نفس الأزمنة — A 10، B 19، C 26.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "time   0    2    5    8   10   11   14 15   18   19 20   23   26\nCPU    A    B    C    A    B    C   id   B    B   id   C    C\n\nA: CPU 0-2 | I/O 2-4  | CPU 8-10   -> finish 10\nB: CPU 2-5 | 1 left at level 2 -> 10-11 | I/O 11-15 | CPU 15-19 -> finish 19\nC: CPU 5-8 | 11-14 | I/O 14-20 | CPU 20-26                     -> finish 26",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Job",
                        "CPU bursts",
                        "I/O windows",
                        "Finish"
                    ],
                    "rows": [
                        [
                            "A",
                            "2 + 2",
                            "2-4",
                            "10"
                        ],
                        [
                            "B",
                            "4 + 4",
                            "11-15",
                            "19"
                        ],
                        [
                            "C",
                            "6 + 6",
                            "14-20",
                            "26"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "ملاحظة على الشيت",
                    "t": "الشيت حلّ الجزء (B) MLFQ بس، والجزء (A) simple time sharing مالوش حل مكتوب. الحل فوق للجزء (A) مشتق بنفس الشريحة (q = 3) وبأولوية متساوية، وطلع بنفس أزمنة الإنهاء.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك من الـ idle: لما الشغلان كلها تكون في الـ I/O، المعالج بيقف ومحدش بياخد وقته. كمان الشغلان اللي بترجع من الـ I/O بترجع للمستوى الأول تاني، وده اللي بيخلي A تخلص قبل B و C رغم إن CPU بتاعها أقل.",
            "q": "احسب وقت إنهاء التلات شغلان: (A) بالـ simple time sharing، و(B) بـ MLFQ بـ q1 = 3 و q2 = 4 و q3 = 4، مع الحفاظ على أزمنة الـ I/O."
        },
        {
            "n": 13,
            "qEn": "Q1: MLFQ\nA Multilevel Feedback Queues scheduling system with three levels. At level 1, q1 is 5, at level 2, q2 is 10, and at level 3, the quantum is infinity. The jobs in the queue according to FIFO are A, B, C, D, E, and F. Their service times are 40, 5, 10, 20, 13, and 2 respectively. What is the time at which each will finish, and from which level. No other jobs arrive until these finish. WHAT IS YOUR OBSERVATION REGARDING SERVICE TIMES AND TIMES OF FINISHING. IS THIS GOOD OR BAD? WHY?",
            "qWant": "احسب وقت إنهاء كل شغلانة والمستوى اللي خلصت منه، وبعدين قول ملاحظتك على علاقة زمن الخدمة بزمن الإنهاء وهل ده كويس ولا وحش.",
            "qGiven": [
                "3 levels: q1 = 5, q2 = 10, q3 = infinity",
                "FIFO order inside each level: A, B, C, D, E, F",
                "Service times: A 40, B 5, C 10, D 20, E 13, F 2",
                "All six arrive at time 0, no other jobs arrive"
            ],
            "idea": "امشي دورة ورا دورة: كل الشغلان بتاخد شريحة المستوى الأول بالترتيب، اللي يخلص يخرج، واللي يفضل ينزل مستوى. بعد كده المستوى التاني بالترتيب، وهكذا.",
            "steps": [
                "المستوى الأول (q1 = 5): A 0-5 (فاضل 35)، B 5-10 (خلص)، C 10-15 (فاضل 5)، D 15-20 (فاضل 15)، E 20-25 (فاضل 8)، F 25-30 (خلص).",
                "اللي فاضل ينزل المستوى التاني بالترتيب: A (35)، C (5)، D (15)، E (8).",
                "المستوى التاني (q2 = 10): A 30-40 (فاضل 25)، C 40-45 (خلص)، D 45-55 (فاضل 5)، E 55-63 (خلص).",
                "اللي فاضل ينزل المستوى التالت (بلا نهاية): A (25) 63-88، بعدها D (5) 88-93.",
                "النتيجة: B خلص عند 10 من المستوى الأول، F عند 30 من المستوى الأول، C عند 45 من التاني، E عند 63 من التاني، A عند 88 من التالت، D عند 93 من التالت."
            ],
            "answer": "B: 10 (level 1)، F: 30 (level 1)، C: 45 (level 2)، E: 63 (level 2)، A: 88 (level 3)، D: 93 (level 3).\nالملاحظة: ترتيب الإنهاء مش مرتبط بزمن الخدمة. F أقصر شغلانة (2) خلصت بعد B (5)، و D (20) خلصت بعد E (13). السبب إن الـ FIFO جوه المستوى بيخلي الشغلانة القصيرة تستنى اللي قبلها في نفس المستوى، والشغلانة الطويلة بتنزل مستوى فبتتأخر أكتر. ده مقبول في التشغيل العام (الشغل القصير بيفضل في المستويات العليا)، بس وحش للشغلانة القصيرة اللي جاية في آخر الطابور.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Job",
                        "Service",
                        "Level 1",
                        "Level 2",
                        "Level 3",
                        "Finish",
                        "Level"
                    ],
                    "rows": [
                        [
                            "A",
                            "40",
                            "0-5 (35 left)",
                            "30-40 (25 left)",
                            "63-88",
                            "88",
                            "3"
                        ],
                        [
                            "B",
                            "5",
                            "5-10",
                            "-",
                            "-",
                            "10",
                            "1"
                        ],
                        [
                            "C",
                            "10",
                            "10-15 (5 left)",
                            "40-45",
                            "-",
                            "45",
                            "2"
                        ],
                        [
                            "D",
                            "20",
                            "15-20 (15 left)",
                            "45-55 (5 left)",
                            "88-93",
                            "93",
                            "3"
                        ],
                        [
                            "E",
                            "13",
                            "20-25 (8 left)",
                            "55-63",
                            "-",
                            "63",
                            "2"
                        ],
                        [
                            "F",
                            "2",
                            "25-30",
                            "-",
                            "-",
                            "30",
                            "1"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "ده آخر جزء في الشيت عنوانه Problems [without solution]، فمفيش إجابة مطبوعة. الحل فوق مشتق خطوة بخطوة.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الشغلانة بترجع للمستوى الأول كل مرة ترجع من الـ I/O، لكن هنا مفيش I/O خالص، فكل شغلانة بتنزل مستوى مرة واحدة بس في كل شريحة تاخدها. و q3 = infinity معناها إن اللي بيوصلها بيخلص فيها.",
            "q": "احسب وقت إنهاء كل شغلانة والمستوى اللي خلصت منه، وبعدين قول ملاحظتك على علاقة زمن الخدمة بزمن الإنهاء وهل ده كويس ولا وحش."
        },
        {
            "n": 14,
            "qEn": "Q2: SRT & RR\n9.1. Consider the following workload:\n\nProcess | Burst Time | Priority | Arrival Time\nP1 | 50 ms | 4 | 0 ms\nP2 | 20 ms | 1 | 20 ms\nP3 | 100 ms | 3 | 40 ms\nP4 | 40 ms | 2 | 60 ms\n\na. Show the schedule using shortest remaining time, nonpreemptive priority (a smaller priority number implies higher priority) and round robin with quantum 30 ms. Use time scale diagram as shown below for the FCFS example to show the schedule for each requested scheduling policy.\nb. What is the average waiting time of the above scheduling policies?",
            "qWant": "ارسم التنفيذ لـ SRT، والـ nonpreemptive priority، والـ RR بـ q = 30، وبعدين احسب متوسط وقت الانتظار لكل سياسة.",
            "qGiven": [
                "P1: burst 50, priority 4, arrival 0",
                "P2: burst 20, priority 1, arrival 20",
                "P3: burst 100, priority 3, arrival 40",
                "P4: burst 40, priority 2, arrival 60",
                "Smaller priority number = higher priority",
                "RR quantum = 30 ms"
            ],
            "idea": "تلات سياسات على نفس الجدول. في SRT الاختيار مع كل وصول، وفي priority الاختيار عند الإنهاء بس (غير استباقي)، وفي RR الترتيب بالدور مع شريحة 30.",
            "steps": [
                "SRT: P1 0-20، عند 20 P2 يوصل (20) و P1 فاضل له 30 ⇒ P2 ياخد 20-40 ويخلص. عند 40 P3 يوصل (100) و P1 فاضل 30 ⇒ P1 40-70 ويخلص. عند 70 P4 (40) أقصر من P3 (100) ⇒ P4 70-110. P3 110-210.",
                "Nonpreemptive priority: P1 لوحده 0-50. عند 50 الموجود P2 (أولوية 1) و P3 (3) ⇒ P2 50-70. عند 70 P4 (2) قبل P3 (3) ⇒ P4 70-110. P3 110-210.",
                "RR q = 30: P1 0-30 (فاضل 20)، P2 30-50 (خلص)، P3 50-80 (فاضل 70)، P1 80-100 (خلص)، P4 100-130 (خلص)، P3 130-160، 160-190، 190-200 (خلص).",
                "وقت الانتظار = (وقت الإنهاء - الوصول) - زمن الخدمة.",
                "SRT: P1 (70-0-50)=20، P2 (40-20-20)=0، P3 (210-40-100)=70، P4 (110-60-40)=10 ⇒ المتوسط 25.",
                "Priority: P1 0، P2 (70-20-20)=30، P3 70، P4 (110-60-40)=10 ⇒ المتوسط 27.5.",
                "RR: P1 (100-50)=50، P2 (50-20-20)=10، P3 (200-140)=60، P4 (130-60-40)=30 ⇒ المتوسط 37.5."
            ],
            "answer": "SRT: P1 70، P2 40، P3 210، P4 110 — متوسط الانتظار 25 ms\nNonpreemptive priority: P1 50، P2 70، P3 210، P4 110 — متوسط الانتظار 27.5 ms\nRR q = 30: P1 100، P2 50، P3 200، P4 130 — متوسط الانتظار 37.5 ms",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "SRT\n P1 0-20 | P2 20-40 | P1 40-70 | P4 70-110 | P3 110-210\n\nNonpreemptive priority\n P1 0-50 | P2 50-70 | P4 70-110 | P3 110-210\n\nRound Robin q = 30\n P1 0-30 | P2 30-50 | P3 50-80 | P1 80-100 | P4 100-130 | P3 130-160 | P3 160-190 | P3 190-200",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Policy",
                        "P1 wait",
                        "P2 wait",
                        "P3 wait",
                        "P4 wait",
                        "Average"
                    ],
                    "rows": [
                        [
                            "SRT",
                            "20",
                            "0",
                            "70",
                            "10",
                            "25"
                        ],
                        [
                            "Priority",
                            "0",
                            "30",
                            "70",
                            "10",
                            "27.5"
                        ],
                        [
                            "RR q = 30",
                            "50",
                            "10",
                            "60",
                            "30",
                            "37.5"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "السؤال في الجزء اللي عنوانه Problems [without solution]، فمفيش إجابة مطبوعة. الحل فوق مشتق بالكامل.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الـ priority هنا غير استباقي، فالعملية اللي بتاخد المعالج بتكمّل لحد ما تخلص حتى لو وصلت عملية بأولوية أعلى. كمان في RR لما العملية تخلص قبل نهاية الشريحة، الشريحة بتقطع والعملية اللي بعدها بتبدأ فورًا.",
            "q": "ارسم التنفيذ لـ SRT، والـ nonpreemptive priority، والـ RR بـ q = 30، وبعدين احسب متوسط وقت الانتظار لكل سياسة."
        },
        {
            "n": 15,
            "qEn": "Q3: RR\n9.2. What factors determine the time quantum in round robin scheduling? Consider the system:\n\nProcess | Arrival Time | Processing Time\nP1 | 0 | 12\nP2 | 2 | 6\nP3 | 8 | 18\nP4 | 10 | 4\n\nContext switch takes a time of 1 unit. Compute the average turnaround time of the processes for the time quanta q = 2, q = 4, and q = 8 respectively.",
            "qWant": "قول إيه العوامل اللي بتحدد الـ quantum، وبعدين احسب متوسط الـ turnaround لتلات شرائح q = 2 و 4 و 8 مع context switch = 1.",
            "qGiven": [
                "P1: arrival 0, processing 12",
                "P2: arrival 2, processing 6",
                "P3: arrival 8, processing 18",
                "P4: arrival 10, processing 4",
                "Context switch = 1 time unit",
                "Quanta to compare: q = 2, q = 4, q = 8"
            ],
            "idea": "الـ quantum بيتحدد بعاملين: طول الـ CPU burst الغالب، وسعر الـ context switch. لو صغير جدًا، الـ switches تاكل الوقت. لو كبير جدًا، RR بيقرب من FCFS. والسؤال ده بيوريك الفرق بالأرقام.",
            "steps": [
                "العوامل: (1) طول الـ CPU burst المعتاد للعمليات — الـ quantum لازم يكون أكبر شويه منه. (2) تكلفة الـ context switch — كل ما الـ switch أغلى، الـ quantum لازم يكبر. (3) حجم النظام وعدد العمليات — عدد كبير بيحتاج شرائح أقصر لزمن استجابة أحسن. (4) هدف النظام: زمن استجابة قصير (تفاعلي) ولا throughput أعلى (batch).",
                "q = 2: كل شريحة بتتوه 1 وحدة switch. الترتيب: P1 0-2، sw، P2 3-5، sw، P1 6-8، sw، P2 9-11، sw، P3 12-14، sw، P1 15-17، sw، P4 18-20، sw، P2 21-23 (خلص)، P3 24-26، P1 27-29، P4 30-32 (خلص)، P3 33-35، P1 36-38، P3 39-41، P1 42-44 (خلص)، P3 45-47، 48-50، 51-53، 54-56، 57-59 (خلص).",
                "q = 4: P1 0-4، sw، P2 5-9، sw، P1 10-14، sw، P3 15-19، sw، P2 20-22 (خلص)، sw، P4 23-27 (خلص)، sw، P1 28-32 (خلص)، sw، P3 33-37، 38-42، 43-47، 48-50 (خلص).",
                "q = 8: P1 0-8، sw، P2 9-15 (خلص)، sw، P3 16-24، sw، P1 25-29 (خلص)، sw، P4 30-34 (خلص)، sw، P3 35-43، sw، P3 44-46 (خلص).",
                "الـ turnaround = وقت الإنهاء - وقت الوصول، والمتوسط = مجموعه ÷ 4."
            ],
            "answer": "q = 2: P1 44، P2 23، P3 59، P4 32 ⇒ متوسط الـ turnaround = 34.5\nq = 4: P1 32، P2 22، P3 50، P4 27 ⇒ المتوسط = 27.75\nq = 8: P1 29، P2 15، P3 46، P4 34 ⇒ المتوسط = 26\nكل ما الـ quantum كبر (في المدى ده) متوسط الـ turnaround قل، لأن الـ context switch (وحدة لكل شريحة) بيبقى نسبة أكبر من الوقت لما الشريحة صغيرة.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "q",
                        "P1 finish",
                        "P2 finish",
                        "P3 finish",
                        "P4 finish",
                        "Average TAT"
                    ],
                    "rows": [
                        [
                            "2",
                            "44",
                            "23",
                            "59",
                            "32",
                            "34.5"
                        ],
                        [
                            "4",
                            "32",
                            "22",
                            "50",
                            "27",
                            "27.75"
                        ],
                        [
                            "8",
                            "29",
                            "15",
                            "46",
                            "34",
                            "26"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "السؤال في جزء Problems [without solution]، فمفيش إجابة مطبوعة. الحساب فوق مشتق بالكامل مع الـ context switch محسوب بعد كل شريحة.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك من الـ context switch: بيتحسب بعد كل شريحة، حتى لو العملية خلصت قبل نهاية الشريحة، وقبل ما العملية اللي بعدها تبدأ. لو نسيته، كل أزمنة الإنهاء هتطلع أصغر من الصح.",
            "q": "قول إيه العوامل اللي بتحدد الـ quantum، وبعدين احسب متوسط الـ turnaround لتلات شرائح q = 2 و 4 و 8 مع context switch = 1."
        },
        {
            "n": 16,
            "qEn": "Q4: RR Variation\n9.11. Consider a variation of round robin scheduling, say NRR scheduling. In NRR scheduling, each process can have its own time quantum, q. The value of q starts out at 40 ms and decreases by 10 ms each time it goes through the round robin queue, until it reaches a minimum of 10 ms. Thus, long jobs get decreasingly shorter time slices. Analyze this scheduling algorithm for three jobs A, B, and C that arrive in the system having estimated burst times of 100 ms, 120 ms, and 60 ms respectively. Also identify some advantages and disadvantages that are associated with this algorithm.",
            "qWant": "حلّل NRR (الـ quantum بيبدأ 40 وينقص 10 كل دورة لحد 10) لتلات شغلان بأزمنة 100 و 120 و 60، وقول مزايا وعيوب الخوارزمية.",
            "qGiven": [
                "NRR: q starts at 40 ms, decreases by 10 ms each pass through the queue, minimum 10 ms",
                "Job A: burst 100 ms",
                "Job B: burst 120 ms",
                "Job C: burst 60 ms",
                "All three arrive at time 0"
            ],
            "idea": "دي Round Robin بس الشريحة بتصغر كل دورة. أول دورة الشريحة 40، والتانية 30، والتالتة 20، وبعد كده 10 لحد ما يخلصوا.",
            "steps": [
                "الدورة الأولى (q = 40): A 0-40 (فاضل 60)، B 40-80 (فاضل 80)، C 80-120 (فاضل 20).",
                "الدورة التانية (q = 30): A 120-150 (فاضل 30)، B 150-180 (فاضل 50)، C 180-200 (خلص عند 200).",
                "الدورة التالتة (q = 20): A 200-220 (فاضل 10)، B 220-240 (فاضل 30).",
                "الدورة الرابعة (q = 10): A 240-250 (خلص عند 250)، B 250-260 (فاضل 20).",
                "الدورة الخامسة (q = 10): B 260-270 (فاضل 10)، ثم 270-280 (خلص عند 280).",
                "المزايا: بيقلل متوسط زمن الاستجابة للشغل القصير (C خلصت قبل A و B)، وبيقلل عدد الشرائح الضايعة في آخر عمر العملية (الشريحة صغيرة في الآخر). العيوب: الشغل الطويل بيتعاقب أكتر من RR العادي (B خلصت عند 280)، وحساب الشريحة لكل عملية بيزوّد تعقيد الـ scheduler."
            ],
            "answer": "A تخلص عند 250، B عند 280، C عند 200.\nTurnaround: A 250، B 280، C 200 (الكل وصل عند 0).\nالمزايا: عدالة أعلى للشغل القصير، وشرائح صغيرة في آخر عمر العملية. العيوب: الشغل الطويل بيتأخر أكتر، وحساب الـ quantum لكل عملية بيزيد التعقيد.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "q = 40:  A 0-40    | B 40-80   | C 80-120\nq = 30:  A 120-150  | B 150-180 | C 180-200  <- C finishes 200\nq = 20:  A 200-220  | B 220-240\nq = 10:  A 240-250  <- A finishes 250\nq = 10:  B 250-260  | B 260-270 | B 270-280  <- B finishes 280",
                    "caption": "Execution pattern"
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "السؤال في جزء Problems [without solution]. الحل فوق مشتق خطوة بخطوة.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الشريحة بتصغر كل دورة، لكن بتنقص لحد 10 بس ومش بتنزل تحتها. فالشغل الطويل في آخر عمره بياخد شرائح 10 ثابتة، وده اللي بيمنعه من إنه يخلص بسرعة.",
            "q": "حلّل NRR (الـ quantum بيبدأ 40 وينقص 10 كل دورة لحد 10) لتلات شغلان بأزمنة 100 و 120 و 60، وقول مزايا وعيوب الخوارزمية."
        },
        {
            "n": 17,
            "qEn": "Q5: RR & FCFS & SPN\n9.16. Five batch jobs, A through E, arrive at a computer center at essentially the same time. They have an estimated running time of 15, 9, 3, 6, and 12 minutes, respectively. Their (externally defined) priorities are 6, 3, 7, 9, and 4, respectively, with a lower value corresponding to a higher priority. For each of the following scheduling algorithms, determine the turnaround time for each process and the average turnaround for all jobs. Ignore process switching overhead. Explain how you arrived at your answers. In the last three cases, assume only one job at a time runs until it finishes, and all jobs are completely processor bound.\na. round robin with a time quantum of 1 minute\nb. priority scheduling\nc. FCFS (run in order 15, 9, 3, 6, and 12)\nd. shortest job first",
            "qWant": "احسب الـ turnaround لكل شغلانة والمتوسط لأربع سياسات: RR بـ q = 1، والـ priority، والـ FCFS بالترتيب المعطى، والـ SJF.",
            "qGiven": [
                "Jobs and running times: A 15, B 9, C 3, D 6, E 12 minutes",
                "Priorities: A 6, B 3, C 7, D 9, E 4 (lower value = higher priority)",
                "All five arrive at essentially the same time",
                "Ignore process switching overhead",
                "FCFS order for part c: 15, 9, 3, 6, 12 (i.e. A, B, C, D, E)"
            ],
            "idea": "نفس الخمس شغلان بأربع سياسات. في RR الشغل بيتوزّع بالتساوي، وفي priority الترتيب بالأولوية، وفي FCFS بالترتيب اللي وصلوا بيه، وفي SJF بالأقصر الأول.",
            "steps": [
                "RR q = 1: كل دورة بتدي كل شغلانة وحدة. C محتاجة 3 ⇒ بتخلص في الدورة التالتة عند 13. D (6) في الدورة السادسة عند 29. B (9) في الدورة التاسعة عند 42. E (12) في الدورة 12 عند 60. A (15) في الدورة 15 عند 71.",
                "Priority: الترتيب B (3) ثم E (4) ثم A (6) ثم C (7) ثم D (9): B 0-9، E 9-21، A 21-36، C 36-39، D 39-45.",
                "FCFS بالترتيب A, B, C, D, E: A 15، B 24، C 27، D 33، E 45.",
                "SJF: C (3) 0-3، D (6) 3-9، B (9) 9-18، E (12) 18-30، A (15) 30-45.",
                "الـ turnaround = وقت الإنهاء - وقت الوصول، والكل وصل في نفس اللحظة فبناخد وقت الإنهاء على طول."
            ],
            "answer": "RR q = 1: A 71، B 42، C 13، D 29، E 60 ⇒ المتوسط 43\nPriority: A 36، B 9، C 39، D 45، E 21 ⇒ المتوسط 30\nFCFS: A 15، B 24، C 27، D 33، E 45 ⇒ المتوسط 28.8\nSJF: A 45، B 18، C 3، D 9، E 30 ⇒ المتوسط 21\nSJF هو الأفضل في المتوسط، و RR بـ q = 1 هو الأوحش لأنه بيوزّع الوقت على الكل بدل ما يخلص الشغل القصير الأول.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Policy",
                        "A",
                        "B",
                        "C",
                        "D",
                        "E",
                        "Average"
                    ],
                    "rows": [
                        [
                            "RR q = 1",
                            "71",
                            "42",
                            "13",
                            "29",
                            "60",
                            "43"
                        ],
                        [
                            "Priority",
                            "36",
                            "9",
                            "39",
                            "45",
                            "21",
                            "30"
                        ],
                        [
                            "FCFS",
                            "15",
                            "24",
                            "27",
                            "33",
                            "45",
                            "28.8"
                        ],
                        [
                            "SJF",
                            "45",
                            "18",
                            "3",
                            "9",
                            "30",
                            "21"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "السؤال في جزء Problems [without solution]. الأرقام فوق مشتقة بالكامل، ومفيش أي overhead محسوب زي ما السؤال طالب.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: في RR بـ q = 1، العملية اللي محتاجة 3 دقايق مش بتخلص عند 3، بتخلص بعد ما كل الشغلان التانية تاخد دورها في كل دورة. علشان كده C بتخلص عند 13 مش عند 3.",
            "q": "احسب الـ turnaround لكل شغلانة والمتوسط لأربع سياسات: RR بـ q = 1، والـ priority، والـ FCFS بالترتيب المعطى، والـ SJF."
        },
        {
            "n": 18,
            "qEn": "Q6: HRRN\nA) For the shown jobs in the ready queue of a system using highest response ratio next scheduling, what is the order in which these jobs will finish. The scheduling is non-preemptive. Time now is 20. There are no other processes in the system.\n\nJob | X | Y | Z | W\nService time | 8 | 14 | 30 | 5\nArrival Time | 12 | 4 | 15 | 8\n\nB) How can you modify the HRRN algorithm to avoid starvation?",
            "qWant": "رتّب الشغلان بأربعة بترتيب إنهائهم بـ HRRN والوقت الحالي 20، وبعدين قول إزاي تعدّل الخوارزمية علشان تمنع الـ starvation.",
            "qGiven": [
                "X: service 8, arrival 12",
                "Y: service 14, arrival 4",
                "Z: service 30, arrival 15",
                "W: service 5, arrival 8",
                "Non-preemptive, time now = 20, no other processes"
            ],
            "idea": "الوقت الحالي 20 يعني كل الشغلان وصلت خلاص، والانتظار الحقيقي لكل واحدة = 20 - وقت وصولها. بعد كده كل عملية بتشتغل بتزوّد انتظار الباقي بمقدار خدمتها.",
            "steps": [
                "عند t = 20: انتظار X = 20-12 = 8، Y = 20-4 = 16، Z = 20-15 = 5، W = 20-8 = 12.",
                "RR(X) = (8+8)/8 = 2، RR(Y) = (16+14)/14 = 2.143، RR(Z) = (5+30)/30 = 1.167، RR(W) = (12+5)/5 = 3.4 ⇒ W تاخد 20-25 وتخلص.",
                "عند 25: انتظار X = 13 ⇒ (13+8)/8 = 2.625، Y = 21 ⇒ (21+14)/14 = 2.5، Z = 10 ⇒ (10+30)/30 = 1.333 ⇒ X تاخد 25-33 وتخلص.",
                "عند 33: Y = 29 ⇒ (29+14)/14 = 3.07، Z = 18 ⇒ (18+30)/30 = 1.6 ⇒ Y تاخد 33-47.",
                "بعدها Z لوحدها 47-77.",
                "(B) الـ HRRN أصلاً بيقلل الـ starvation لأن النسبة بتكبر مع الانتظار، لكن مش بيمنعه تمامًا لو الشغل الجديد بيوصل باستمرار بنسبة أعلى. التعديل: aging — زوّد أولوية العملية بمقدار ثابت كل فترة انتظار (أو حدد حد أقصى للانتظار وبعده تاخد المعالج بالقوة)."
            ],
            "answer": "A) ترتيب الإنهاء: W ثم X ثم Y ثم Z. أزمنة الإنهاء: W 25، X 33، Y 47، Z 77.\nB) تعديل HRRN لمنع الـ starvation: aging — الأولوية (أو النسبة) بتزيد كل ما الانتظار يطول، أو حد أقصى للانتظار (max wait) وبعده العملية تخدم بالقوة، أو خلط HRRN مع استباق بحيث أقدم عملية تاخد المعالج بعد حد معين.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Time",
                        "RR(X)",
                        "RR(Y)",
                        "RR(Z)",
                        "RR(W)",
                        "Chosen"
                    ],
                    "rows": [
                        [
                            "20",
                            "(8+8)/8 = 2",
                            "(16+14)/14 = 2.14",
                            "(5+30)/30 = 1.17",
                            "(12+5)/5 = 3.4",
                            "W (20-25)"
                        ],
                        [
                            "25",
                            "(13+8)/8 = 2.63",
                            "(21+14)/14 = 2.5",
                            "(10+30)/30 = 1.33",
                            "-",
                            "X (25-33)"
                        ],
                        [
                            "33",
                            "-",
                            "(29+14)/14 = 3.07",
                            "(18+30)/30 = 1.6",
                            "-",
                            "Y (33-47)"
                        ],
                        [
                            "47",
                            "-",
                            "-",
                            "-",
                            "-",
                            "Z (47-77)"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "الشيت ما فيهوش حل للسؤال ده",
                    "t": "السؤال في جزء Problems [without solution]. الحل فوق مشتق بالكامل.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الـ waiting time هنا لازم يتحسب من وقت الوصول الحقيقي (time now - arrival)، مش زي المسألة اللي فاتت اللي كانت بتديك الـ waiting time جاهز. لو حسبتها غلط، Z (خدمة 30) هتطلع أعلى نسبة وتبوّظ الترتيب كله.",
            "q": "رتّب الشغلان بأربعة بترتيب إنهائهم بـ HRRN والوقت الحالي 20، وبعدين قول إزاي تعدّل الخوارزمية علشان تمنع الـ starvation."
        },
        {
            "n": 19,
            "qEn": "Q6: RR with Context Switch\nQuestion 2:\nFor the following set of processes, their arrival and service time:-\n\nProcess | Arrival time | Service time\nA | 0 | 6\nB | 2 | 6\nC | 4 | 4\nD | 9 | 4\nE | 12 | 2\n\na) Show Time diagrams for the scheduling algorithms:\n   First Come First served FCFS\n   Highest response ratio next HRRN\n   Round Robin with quantum size q = 2\n   Multilevel feedback with 2 queues with quantum sizes 2 & 4\nb) Compare utilization and average waiting time.\nc) For the round robin case, if the context switching time 0.1 (time to pre-empt a process and dispatch another one)",
            "qWant": "ارسم التنفيذ لأربع سياسات، وقارن الـ utilization ومتوسط الانتظار، وبعدين أعد الـ RR بـ context switch = 0.1.",
            "qGiven": [
                "A: arrival 0, service 6",
                "B: arrival 2, service 6",
                "C: arrival 4, service 4",
                "D: arrival 9, service 4",
                "E: arrival 12, service 2",
                "MLFQ: 2 queues, q1 = 2, q2 = 4",
                "Context switch = 0.1"
            ],
            "idea": "نفس الجدول بأربع سياسات، وبعدين نفس الـ RR بس بتحمّل تكلفة الـ switch. الـ switch مش بيغيّر الترتيب، بيأخر كل حاجة بعده بمقدار 0.1.",
            "steps": [
                "FCFS: A 0-6، B 6-12، C 12-16، D 16-20، E 20-22. أوقات الانتظار: A 0، B 4، C 8، D 7، E 8.",
                "HRRN: A 0-6 (لوحده). عند 6: RR(B) = (4+6)/6 = 1.67 و RR(C) = (2+4)/4 = 1.5 ⇒ B 6-12. عند 12: RR(C) = (8+4)/4 = 3.0، RR(D) = (3+4)/4 = 1.75، RR(E) = 1.0 ⇒ C 12-16. عند 16: RR(E) = (4+2)/2 = 3.0 و RR(D) = (7+4)/4 = 2.75 ⇒ E 16-18. D 18-22.",
                "RR q = 2: A 0-2، B 2-4، A 4-6، C 6-8، B 8-10، A 10-12 (خلص)، C 12-14 (خلص)، D 14-16، B 16-18 (خلص)، E 18-20 (خلص)، D 20-22 (خلص).",
                "MLFQ (q1 = 2، q2 = 4): المستوى الأول بالترتيب A 0-2، B 2-4، C 4-6 (التلاتة نزلوا للمستوى التاني). المستوى التاني: A 6-10 (خلص)، D 10-12 (نزل من المستوى الأول)، E 12-14 (خلص)، B 14-18 (خلص)، C 18-20 (خلص)، D 20-22 (خلص).",
                "المقارنة: مجموع الخدمة = 22 وحدة. كل السياسات بتشتغل من 0 لـ 22 بدون فترات فراغ ⇒ الـ utilization = 100% في الأربعة. متوسط الانتظار: FCFS 5.4، HRRN 5.0، RR 7.4، MLFQ 7.0.",
                "(c) بـ switch = 0.1: بعد كل شريحة 0.1 ضايعة. الترتيب زي ما هو، وأوقات الإنهاء بقت: A 12.5، C 14.6، B 18.8، E 20.9، D 23.0. الـ utilization = 22 / 23 = 95.7%، ومتوسط الانتظار = 8.16."
            ],
            "answer": "(a) أوقات الإنهاء — FCFS: A 6، B 12، C 16، D 20، E 22\nHRRN: A 6، B 12، C 16، D 22، E 18\nRR q = 2: A 12، B 18، C 14، D 22، E 20\nMLFQ (q1 = 2، q2 = 4): A 10، B 18، C 20، D 22، E 14\n\n(b) الـ utilization = 100% في الأربعة (الشغل متواصل من 0 لـ 22). متوسط الانتظار: FCFS 5.4، HRRN 5.0، RR 7.4، MLFQ 7.0 — HRRN أحسنهم والأربعة كلهم بيخدموا كل العمليات.\n\n(c) RR بـ context switch 0.1: A 12.5، B 18.8، C 14.6، D 23.0، E 20.9. الـ utilization 95.7%، ومتوسط الانتظار 8.16.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "FCFS      A 0-6 | B 6-12 | C 12-16 | D 16-20 | E 20-22\nHRRN      A 0-6 | B 6-12 | C 12-16 | E 16-18 | D 18-22\nRR q=2    A 0-2 | B 2-4 | A 4-6 | C 6-8 | B 8-10 | A 10-12 | C 12-14 | D 14-16 | B 16-18 | E 18-20 | D 20-22\nMLFQ      A 0-2 | B 2-4 | C 4-6 || A 6-10 | D 10-12 | E 12-14 | B 14-18 | C 18-20 | D 20-22\nRR + 0.1  A 0-2 | sw | B 2.1-4.1 | sw | A 4.2-6.2 | sw | C 6.3-8.3 | sw | B 8.4-10.4 | sw |\n          A 10.5-12.5 | sw | C 12.6-14.6 | sw | D 14.7-16.7 | sw | B 16.8-18.8 | sw |\n          E 18.9-20.9 | sw | D 21.0-23.0",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Policy",
                        "Avg wait",
                        "Finish span",
                        "Utilization"
                    ],
                    "rows": [
                        [
                            "FCFS",
                            "5.4",
                            "22",
                            "100%"
                        ],
                        [
                            "HRRN",
                            "5.0",
                            "22",
                            "100%"
                        ],
                        [
                            "RR q = 2",
                            "7.4",
                            "22",
                            "100%"
                        ],
                        [
                            "MLFQ (2, 4)",
                            "7.0",
                            "22",
                            "100%"
                        ],
                        [
                            "RR q = 2 + 0.1 switch",
                            "8.16",
                            "23",
                            "95.7%"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "ملاحظة على الشيت",
                    "t": "الشيت حلّ الجزء (c) بس (الـ RR مع context switch). الأجزاء (a) و (b) مش محلولة فيه، والحل فوق مشتق بالكامل. أرقام الجزء (c) متطابقة مع الشيت: A عند 12.5 و C عند 14.6.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: الـ context switch بيتحسب بعد كل شريحة، حتى لما العملية تخلص قبل نهاية الشريحة. علشان كده A بتخلص عند 12.5 مش 12، والفرق بيتراكم على كل العمليات اللي بعدها.",
            "q": "ارسم التنفيذ لأربع سياسات، وقارن الـ utilization ومتوسط الانتظار، وبعدين أعد الـ RR بـ context switch = 0.1."
        },
        {
            "n": 20,
            "qEn": "Q5: RR & MLFQ\nIn the following two diagrams, job A's and job B's cpu and I/O requirements are shown. The arrival time for both jobs is 0. Priority (A) is greater than priority (B). Calculate the time at which job A will finish, and the time at which job B will finish for the following cases:\nI) Round robin with quantum = 2\nII) Multi level queues, quantum 1 is 2 time units, quantum 2 is 3, and quantum 3 is 4. After an I/O activity, consider the process to be new.",
            "qWant": "احسب وقت إنهاء A و B في الحالتين: RR بـ q = 2، و multilevel queues بـ 2 و 3 و 4 مع اعتبار العملية جديدة بعد الـ I/O.",
            "qGiven": [
                "Job A: CPU 0-5, I/O 5-10, CPU 10-15  (two CPU bursts of 5, one I/O of 5)",
                "Job B: CPU 0-2, I/O 2-5, CPU 5-15   (CPU bursts of 2 and 10, one I/O of 3)",
                "Both jobs arrive at time 0",
                "Priority: A > B",
                "I) RR with q = 2",
                "II) 3-level multilevel queue with q1 = 2, q2 = 3, q3 = 4; after I/O the process is new (back to level 1)"
            ],
            "idea": "العملية بتسيب المعالج لما تروح I/O، وبترجع تاني كأنها عملية جديدة. ارسم الزمن وشوف مين جاهز في كل لحظة، وفي MLFQ شوف العملية في أنهي مستوى.",
            "steps": [
                "I) RR q = 2: A 0-2 (فاضل 3)، B 2-4 (خلصت الـ CPU الأول عند 4) ⇒ I/O من 4 لـ 7. A 4-6 (فاضل 1)، A 6-7 (خلصت الـ CPU الأول عند 7) ⇒ I/O من 7 لـ 12.",
                "B رجعت عند 7: B 7-9، 9-11، 11-13 (A رجعت عند 12 بس B بتكمّل شريحتها). A 13-15، B 15-17، A 17-19، B 19-21 (خلصت خالص)، A 21-22 (خلصت خالص).",
                "النتيجة: B تخلص عند 21، A عند 22.",
                "II) MLFQ: المستوى الأول (q1 = 2): A 0-2 (فاضل 3)، B 2-4 (خلصت الـ CPU الأول) ⇒ I/O 4-7. A 4-6 (فاضل 1) ⇒ تنزل المستوى التاني، A 6-7 (خلصت الـ CPU الأول) ⇒ I/O 7-12.",
                "B رجعت عند 7 كعملية جديدة في المستوى الأول: B 7-9 (فاضل 8) ⇒ المستوى التاني (q2 = 3): B 9-12 (فاضل 5) ⇒ المستوى التالت (q3 = 4).",
                "A رجعت عند 12 كعملية جديدة في المستوى الأول: A 12-14 (فاضل 3) ⇒ المستوى التاني: A 14-17 (خلصت خالص).",
                "B تكمل في المستوى التالت: B 17-21 (فاضل 1)، B 21-22 (خلصت خالص).",
                "النتيجة: A تخلص عند 17، B عند 22."
            ],
            "answer": "I) RR q = 2: B تخلص عند 21، A عند 22.\nII) MLFQ (q1 = 2، q2 = 3، q3 = 4): A تخلص عند 17، B عند 22.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "I) Round Robin q = 2\n A 0-2 | B 2-4 | A 4-6 | A 6-7 | B 7-9 | B 9-11 | B 11-13 | A 13-15 | B 15-17 |\n A 17-19 | B 19-21 | A 21-22\n\n B: CPU1 2 (done 4) -> I/O 4-7 | CPU2 10 -> 7-9, 9-11, 11-13, 15-17, 19-21 -> done 21\n A: CPU1 5 -> 0-2, 4-6, 6-7 (done 7) -> I/O 7-12 | CPU2 5 -> 13-15, 17-19, 21-22 -> done 22",
                    "caption": "Execution pattern"
                },
                {
                    "k": "code",
                    "t": "II) MLFQ  q1 = 2, q2 = 3, q3 = 4   (after I/O the process is new)\n L1: A 0-2 | B 2-4\n L1: A 4-6   -> L2\n L2: A 6-7   (CPU1 done, I/O 7-12)\n L1: B 7-9   (new after I/O)  -> L2\n L2: B 9-12  -> L3\n L1: A 12-14 (new after I/O)  -> L2\n L2: A 14-17 (done 17)\n L3: B 17-21 | B 21-22 (done 22)",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Case",
                        "A finishes",
                        "B finishes"
                    ],
                    "rows": [
                        [
                            "I) RR q = 2",
                            "22",
                            "21"
                        ],
                        [
                            "II) MLFQ (2, 3, 4)",
                            "17",
                            "22"
                        ]
                    ],
                    "ltr": true
                },
                {
                    "k": "note",
                    "title": "ملاحظة على الشيت",
                    "t": "حل الشيت مكتوب بخط اليد، وبيه تريسة كاملة للـ MLFQ، والنتيجة المكتوبة فيه (A عند 17 و B عند 22) مطابقة للحساب فوق. تريسة الـ RR في الشيت مش واضحة، والحل فوق مشتق بالكامل وطلع B عند 21 و A عند 22.",
                    "tone": "warning"
                }
            ],
            "trap": "خلي بالك: في الـ MLFQ العملية اللي بترجع من الـ I/O بتبدأ من المستوى الأول تاني (زي ما السؤال قال consider the process to be new). لو رجّعتها للمستوى اللي كانت فيه، A هتتأخر و B هتخلص بدري، والأرقام كلها تتغير.",
            "q": "احسب وقت إنهاء A و B في الحالتين: RR بـ q = 2، و multilevel queues بـ 2 و 3 و 4 مع اعتبار العملية جديدة بعد الـ I/O."
        }
    ]
};
