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
        }
    ]
};
