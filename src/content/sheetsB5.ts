import type { Sheet } from './types';

/**
 * Sheet 5: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S5: Sheet = {
    "slug": "multi-cpu",
    "num": "5",
    "titleAr": "شيت 5: جدولة المعالجات المتعددة",
    "titleEn": "Sheet V: Multi-CPU Scheduling",
    "source": "ملف [5] SHEET - Multi-CPU Scheduling.pdf (11 صفحة) من فولدر 3. Sheets في الدرايف",
    "covers": "التوزيع الديناميكي على أكتر من معالج بـ SPN مع الـ I/O، ثم جدولة الـ threads: gang scheduling و load sharing، وبعدها L10",
    "problems": [
        {
            "n": 1,
            "qEn": "Q1: Dynamic (SPN) I\nConsider the following information about a set of processes. Assume a multi-CPU system uses a process scheduling on TWO CPUs. scheduling scheme is shortest process next (SPN). Time now is 0. Calculate the finish time of each process?",
            "qWant": "معالجين، سياسة SPN، والوقت الحالي 0. احسب وقت إنهاء كل عملية من الخمسة.",
            "qGiven": [
                "CPUs: 2, dynamic assignment, scheme SPN (non-preemptive, pick the shortest service time among the ready processes)",
                "Time now: 0",
                "P1: arrival 0, service 6",
                "P2: arrival 2, service 8",
                "P3: arrival 4, service 10",
                "P4: arrival 6, service 6",
                "P5: arrival 8, service 4"
            ],
            "idea": "Two independent CPUs: each free CPU takes the shortest ready process at that moment, without looking at the other CPU. A process that arrives when both CPUs are busy waits in the queue.",
            "steps": [
                "At 0 only P1 has arrived, so P1 runs on CPU1 from 0 to 6 and CPU2 stays idle (there is nothing to run).",
                "At 2 P2 arrives; CPU2 is free, so P2 runs on CPU2 from 2 to 10.",
                "At 4 P3 arrives, both CPUs are busy, so P3 waits. At 6 P4 arrives and P1 finishes at the same moment.",
                "At 6 the ready processes are P3 (service 10) and P4 (service 6). SPN takes the shorter one, so P4 runs on CPU1 from 6 to 12; P3 keeps waiting.",
                "At 8 P5 arrives (service 4) and waits. At 10 P2 finishes, so CPU2 takes P5: 10 to 14.",
                "At 12 P4 finishes, so CPU1 takes the only one left, P3: 12 to 22."
            ],
            "answer": "Finish times: P1 = 6, P2 = 10, P4 = 12, P5 = 14, P3 = 22.\nThis matches the sheet's own answer table.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "CPU",
                        "Running",
                        "Time"
                    ],
                    "rows": [
                        [
                            "CPU1",
                            "P1",
                            "0 - 6"
                        ],
                        [
                            "CPU1",
                            "P4",
                            "6 - 12"
                        ],
                        [
                            "CPU1",
                            "P3",
                            "12 - 22"
                        ],
                        [
                            "CPU2",
                            "idle",
                            "0 - 2"
                        ],
                        [
                            "CPU2",
                            "P2",
                            "2 - 10"
                        ],
                        [
                            "CPU2",
                            "P5",
                            "10 - 14"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Service",
                        "Finish"
                    ],
                    "rows": [
                        [
                            "P1",
                            "0",
                            "6",
                            "6"
                        ],
                        [
                            "P2",
                            "2",
                            "8",
                            "10"
                        ],
                        [
                            "P3",
                            "4",
                            "10",
                            "22"
                        ],
                        [
                            "P4",
                            "6",
                            "6",
                            "12"
                        ],
                        [
                            "P5",
                            "8",
                            "4",
                            "14"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each process"
                }
            ],
            "trap": "خد بالك: CPU2 بيقعد فاضي من 0 لـ 2 لأن مفيش عملية وصلت، وده مش خطأ في الجدولة. وكمان P3 هي اللي بتستنى أطول وقت (8 وحدات) رغم إنها وصلت قبل P4 و P5، لأن خدمتها 10 وهي أطول واحدة.",
            "q": "معالجين، سياسة SPN، والوقت الحالي 0. احسب وقت إنهاء كل عملية من الخمسة."
        },
        {
            "n": 2,
            "qEn": "Q2: Dynamic (SPN) II\nIn the following diagrams, the CPU and I/O requirements of each process is shown. Assume a multi-processor system uses a dynamic assignment on TWO CPUs. The scheduling scheme is shortest process next (SPN). Time now is 0. Calculate the finish time of each process?\n(Note: during the scheduling of a process, if more than one processor is available, schedule it on the first one)",
            "qWant": "نفس الفكرة على معالجين، والعمليات معطاة برسومات CPU و I/O. الوقت الحالي 0. احسب وقت إنهاء كل عملية.",
            "qGiven": [
                "CPUs: 2, dynamic assignment, scheme SPN, time now 0",
                "Process A: arrival 0, CPU 0-7, I/O 7-10, CPU 10-13",
                "Process B: arrival 0, CPU 0-4, I/O 4-9, CPU 9-14",
                "Process C: arrival 3, CPU 3-7, I/O 7-10, CPU 10-12",
                "Process D: arrival 4, CPU 4-6, I/O 6-8, CPU 8-10, I/O 10-12",
                "If more than one CPU is free, schedule the process on the first one"
            ],
            "idea": "A diagram is a requirement timeline, not the real run: it says how much CPU and I/O the process needs, in order. Read each diagram as a list of bursts, then schedule those bursts on the two CPUs.",
            "steps": [
                "Turn each diagram into bursts: A = CPU 7, I/O 3, CPU 3. B = CPU 4, I/O 5, CPU 5. C = CPU 4, I/O 3, CPU 2. D = CPU 2, I/O 2, CPU 2, I/O 2.",
                "At 0 only A (7) and B (4) have arrived; both CPUs take one: B on CPU1 (shorter, so it goes first), A on CPU2.",
                "At 3 C arrives but both CPUs are busy, so C waits. At 4 B finishes its first burst and goes to I/O (4-9), so CPU1 takes the shortest ready: D has just arrived with 2, so D runs 4-6.",
                "At 6 D goes to I/O (6-8), so CPU1 takes C: 6-10. At 7 A finishes its first burst and goes to I/O (7-10), and CPU2 has nothing ready until 8.",
                "At 8 D comes back from I/O with 2 left, so CPU2 takes it: 8-10, then D goes to its last I/O (10-12) and finishes at 12.",
                "At 9 B comes back from I/O with 5 left and waits. At 10 C finishes its first burst (I/O 10-13) and D finishes its last CPU burst, so both CPUs are free with A (3, back at 10) and B (5) ready.",
                "SPN takes A on CPU1 (10-13) and B on CPU2 (10-15). At 13 A finishes and C comes back with 2 left, so CPU1 takes C (13-15). At 15 B and C both finish."
            ],
            "answer": "Finish times: A = 13, B = 15, C = 15, D = 12.\nThe two traces below are the same ones the sheet draws on its answer page.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "CPU1:  B 0-4 | D 4-6 | C 6-10 | A 10-13 | C 13-15\nCPU2:  A 0-7 | (idle 7-8) | D 8-10 | B 10-15\n\nReturns from I/O:  D @ 8, B @ 9, A @ 10, C @ 13",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "CPU total",
                        "Finish"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "10",
                            "13"
                        ],
                        [
                            "B",
                            "0",
                            "9",
                            "15"
                        ],
                        [
                            "C",
                            "3",
                            "6",
                            "15"
                        ],
                        [
                            "D",
                            "4",
                            "4",
                            "12"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each process"
                }
            ],
            "trap": "خد بالك: الـ diagram مش خط زمن للتنفيذ، هو بس الطلب. لو قريت الـ CPU 0-7 على إنها \"A اشتغلت من 0 لـ 7\" هتغلط، لأن A ممكن تبدأ متأخر أو تتقطع بالـ I/O. الحل الصح إنك تحوّل كل رسم لـ bursts وتحسب من جديد.",
            "q": "نفس الفكرة على معالجين، والعمليات معطاة برسومات CPU و I/O. الوقت الحالي 0. احسب وقت إنهاء كل عملية."
        },
        {
            "n": 3,
            "qEn": "Q3: Dynamic (SPN) III\nIn the following diagrams, the CPU and I/O requirements of each process is shown. Assume a multi-processor system uses a dynamic assignment on THREE CPUs. The scheduling scheme is shortest process next (SPN). Time now is 5.\n1. Calculate the finish time of each process?\n2. Calculate the turnaround time, normalized turnaround time and waiting time?\n3. At time 10, mention the running or blocked process (if any) at each CPU?",
            "qWant": "تلات معالجات، SPN، والوقت الحالي 5. احسب وقت إنهاء كل عملية، والـ turnaround والزمن المعياري وزمن الانتظار، وحالة كل عملية عند الزمن 10.",
            "qGiven": [
                "CPUs: 3, dynamic assignment, scheme SPN, time now 5",
                "Process A: arrival 0, CPU 0-7, I/O 7-10, CPU 10-13",
                "Process B: arrival 0, CPU 0-4, I/O 4-9, CPU 9-14",
                "Process C: arrival 3, CPU 3-7, I/O 7-10, CPU 10-12",
                "Process D: arrival 4, CPU 4-6, I/O 6-8, CPU 8-10, I/O 10-12",
                "If more than one CPU is free, schedule the process on the first one"
            ],
            "idea": "Time now is 5 means the four processes have all arrived and nothing has been scheduled yet: the diagrams are still only requirements. Start the schedule at 5 and let each free CPU take the shortest ready burst.",
            "steps": [
                "At 5 all four are ready with first bursts A = 7, B = 4, C = 4, D = 2. Three CPUs, so SPN takes the three shortest: D on CPU1 (5-7), B on CPU2 (5-9), C on CPU3 (5-9); A waits.",
                "At 7 D finishes its first burst and goes to I/O (7-9). CPU1 is free and A is the only ready process, so A runs 7-14.",
                "At 9 B and C finish their first bursts together: B goes to I/O (9-14), C goes to I/O (9-12). D comes back from I/O with 2 left, so CPU2 takes D (9-11).",
                "At 11 D finishes its last CPU burst and goes to its final I/O (11-13), so D ends at 13. At 12 C comes back with 2 left, so CPU2 takes C (12-14).",
                "At 14 A finishes its first burst (I/O 14-17), C finishes and ends at 14, and B comes back with 5 left, so CPU1 takes B (14-19).",
                "At 17 A comes back with 3 left, so CPU2 takes A (17-20). B ends at 19 and A ends at 20."
            ],
            "answer": "Finish times: B = 19, A = 20, C = 14, D = 13.\nTurnaround: A 20, B 19, C 11, D 9. Normalized: 20/13, 19/14, 11/9, 9/8. Waiting: A 7, B 5, C 2, D 1.\nAt time 10: CPU1 runs A, CPU2 runs D, CPU3 is free; B and C are blocked on I/O.\nThe sheet's own trace and finish times match this derivation exactly.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "CPU1:  D 5-7 | A 7-14 | B 14-19\nCPU2:  B 5-9 | D 9-11 | C 12-14 | A 17-20\nCPU3:  C 5-9 | (free from 9)\n\nReturns from I/O:  D @ 9, C @ 12, B @ 14, A @ 17",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "Finish",
                        "Turnaround",
                        "Norm. TA",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "20",
                            "20",
                            "20 / 13",
                            "7"
                        ],
                        [
                            "B",
                            "0",
                            "19",
                            "19",
                            "19 / 14",
                            "5"
                        ],
                        [
                            "C",
                            "3",
                            "14",
                            "11",
                            "11 / 9",
                            "2"
                        ],
                        [
                            "D",
                            "4",
                            "13",
                            "9",
                            "9 / 8",
                            "1"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Turnaround, normalized turnaround and waiting time"
                },
                {
                    "k": "table",
                    "head": [
                        "CPU",
                        "At time 10"
                    ],
                    "rows": [
                        [
                            "CPU1",
                            "A - running"
                        ],
                        [
                            "CPU2",
                            "D - running"
                        ],
                        [
                            "CPU3",
                            "free"
                        ],
                        [
                            "B",
                            "blocked on I/O (9-14)"
                        ],
                        [
                            "C",
                            "blocked on I/O (9-12)"
                        ]
                    ],
                    "ltr": true,
                    "caption": "State at time 10"
                }
            ],
            "trap": "خد بالك: \"service\" في جدول الشيت هو طول المطلوب كله من الوصول لآخر لحظة في الرسم، يعني الـ I/O محسوب جوه الخدمة (A = 13، B = 14، C = 9، D = 8). لو حسبت زمن الانتظار بالـ CPU بس (A 10، B 9، C 6، D 4) هتطلع 10 و 10 و 5 و 5. الاتنين منطقيين، بس المطلوب زي الشيت.",
            "q": "تلات معالجات، SPN، والوقت الحالي 5. احسب وقت إنهاء كل عملية، والـ turnaround والزمن المعياري وزمن الانتظار، وحالة كل عملية عند الزمن 10."
        },
        {
            "n": 4,
            "qEn": "Q4: Dynamic (SPN) & Time Now II\nIn the following diagrams, the CPU and I/O requirements of each process is shown. Assume a multi-processor system uses a dynamic assignment on TWO CPUs. The scheduling scheme is shortest process next (SPN). Time now is 5.\n1. Calculate the finish time of each process?\n2. At time 6, mention the running process (if any) at each CPU?\n(Note: during the scheduling of a process, if more than one processor is available, schedule it on the first one)",
            "qWant": "معالجين، SPN، والوقت الحالي 5، وتلات عمليات برسومات. احسب وقت إنهاء كل عملية، وقول مين شغال على كل معالج عند الزمن 6.",
            "qGiven": [
                "CPUs: 2, dynamic assignment, scheme SPN, time now 5",
                "Process A: arrival 0, CPU 0-7, I/O 7-10, CPU 10-13",
                "Process B: arrival 0, CPU 0-4, I/O 4-9, CPU 9-14",
                "Process C: arrival 3, CPU 3-6, I/O 6-10, CPU 10-12",
                "If more than one CPU is free, schedule the process on the first one"
            ],
            "idea": "Same reading as the previous question, but only two CPUs and three processes, so one process is left waiting at time 5. C's first CPU burst here is 3 units, not 4.",
            "steps": [
                "At 5 the ready first bursts are A = 7, B = 4, C = 3. Two CPUs, so SPN takes the two shortest: C on CPU1 (5-8) and B on CPU2 (5-9); A waits.",
                "So at time 6 CPU1 runs C and CPU2 runs B. That is the second part of the question.",
                "At 8 C finishes its first burst and goes to I/O (8-12). CPU1 is free, and A is the only ready process, so A runs 8-15.",
                "At 9 B finishes its first burst and goes to I/O (9-14). CPU2 has nothing ready, so it stays idle until 12.",
                "At 12 C comes back with 2 left, so CPU2 takes C (12-14) and C finishes at 14.",
                "At 14 B comes back with 5 left, so CPU2 takes B (14-19) and B finishes at 19.",
                "At 15 A finishes its first burst and goes to I/O (15-18). At 18 A comes back with 3 left, so CPU1 takes A (18-21) and A finishes at 21."
            ],
            "answer": "Finish times: C = 14, B = 19, A = 21.\nAt time 6: CPU1 runs C, CPU2 runs B.\nBoth parts match the sheet's own answer.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "CPU1:  C 5-8 | A 8-15 | (idle 15-18) | A 18-21\nCPU2:  B 5-9 | (idle 9-12) | C 12-14 | B 14-19\n\nReturns from I/O:  C @ 12, B @ 14, A @ 18",
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Arrival",
                        "CPU total",
                        "Finish"
                    ],
                    "rows": [
                        [
                            "A",
                            "0",
                            "10",
                            "21"
                        ],
                        [
                            "B",
                            "0",
                            "9",
                            "19"
                        ],
                        [
                            "C",
                            "3",
                            "5",
                            "14"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each process"
                }
            ],
            "trap": "خد بالك: C في الشيت ده عندها CPU أول 3 وحدات (3-6) مش 4 زي Q2 و Q3. لو خدتها 4، C تبدأ 5-9 وكل الأرقام اللي بعدها تتغير. وبرضه: A بتستنى من 5 لـ 8 رغم إنها وصلت من 0، لأن SPN بياخد الأقصر.",
            "q": "معالجين، SPN، والوقت الحالي 5، وتلات عمليات برسومات. احسب وقت إنهاء كل عملية، وقول مين شغال على كل معالج عند الزمن 6."
        },
        {
            "n": 5,
            "qEn": "Q2: load-share (FCFS)\nConsider the following information about a set of processes and their threads. Assume a multi-processor system uses a load-sharing scheduling on FOUR CPUs. The scheduling scheme is first come first serve (FCFS). Time now is 0. Calculate the finish time of each thread in each process?\n(Note: during the thread scheduling, if more than one processor is available, schedule on the first one)",
            "qWant": "أربع معالجات، load sharing، والسياسة FCFS، والوقت الحالي 0. احسب وقت إنهاء كل thread في كل عملية.",
            "qGiven": [
                "CPUs: 4, load-sharing (every thread is scheduled on its own, threads of a process are not tied together)",
                "Scheme: FCFS, time now 0",
                "P1: arrival 0, threads T1 service 5, T2 service 3",
                "P2: arrival 3, threads T1 service 2, T2 service 1, T3 service 4",
                "P3: arrival 5, threads T1 service 1, T2 service 2, T3 service 2, T4 service 3",
                "P4: arrival 10, thread T1 service 7"
            ],
            "idea": "Load sharing means the unit of scheduling is the thread, not the process: each thread joins the ready queue at its process's arrival time and takes any free CPU in arrival order.",
            "steps": [
                "At 0 only P1's two threads are ready, so T1 runs 0-5 and T2 runs 0-3 on two of the four CPUs.",
                "At 3 P1T2 finishes and frees a CPU, and P2's three threads arrive. Three CPUs are free, so P2T1 runs 3-5, P2T2 runs 3-4, P2T3 runs 3-7.",
                "At 4 P2T2 finishes, so three CPUs are free at 5 when P1T1 and P2T1 finish and P3's four threads arrive.",
                "FCFS gives P3T1 (5-6), P3T2 (5-7) and P3T3 (5-7) the three free CPUs; P3T4 waits.",
                "At 6 P3T1 finishes and frees a CPU, so P3T4 runs 6-9. Only P2T3 (3-7) is still running from before.",
                "At 10 P4T1 arrives with every other thread finished, so it runs 10-17 on the first CPU."
            ],
            "answer": "Finish times: P1T1 = 5, P1T2 = 3, P2T1 = 5, P2T2 = 4, P2T3 = 7, P3T1 = 6, P3T2 = 7, P3T3 = 7, P3T4 = 9, P4T1 = 17.\nThis matches the sheet's own answer table exactly.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "CPU",
                        "Thread",
                        "Time"
                    ],
                    "rows": [
                        [
                            "CPU1",
                            "P1T1",
                            "0 - 5"
                        ],
                        [
                            "CPU2",
                            "P1T2",
                            "0 - 3"
                        ],
                        [
                            "CPU2",
                            "P2T2",
                            "3 - 4"
                        ],
                        [
                            "CPU2",
                            "P3T3",
                            "5 - 7"
                        ],
                        [
                            "CPU3",
                            "P2T1",
                            "3 - 5"
                        ],
                        [
                            "CPU3",
                            "P3T2",
                            "5 - 7"
                        ],
                        [
                            "CPU4",
                            "P2T3",
                            "3 - 7"
                        ],
                        [
                            "CPU1",
                            "P3T1",
                            "5 - 6"
                        ],
                        [
                            "CPU1",
                            "P3T4",
                            "6 - 9"
                        ],
                        [
                            "CPU1",
                            "P4T1",
                            "10 - 17"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Execution pattern"
                },
                {
                    "k": "table",
                    "head": [
                        "Process",
                        "Thread",
                        "Service",
                        "Finish"
                    ],
                    "rows": [
                        [
                            "P1",
                            "T1",
                            "5",
                            "5"
                        ],
                        [
                            "P1",
                            "T2",
                            "3",
                            "3"
                        ],
                        [
                            "P2",
                            "T1",
                            "2",
                            "5"
                        ],
                        [
                            "P2",
                            "T2",
                            "1",
                            "4"
                        ],
                        [
                            "P2",
                            "T3",
                            "4",
                            "7"
                        ],
                        [
                            "P3",
                            "T1",
                            "1",
                            "6"
                        ],
                        [
                            "P3",
                            "T2",
                            "2",
                            "7"
                        ],
                        [
                            "P3",
                            "T3",
                            "2",
                            "7"
                        ],
                        [
                            "P3",
                            "T4",
                            "3",
                            "9"
                        ],
                        [
                            "P4",
                            "T1",
                            "7",
                            "17"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each thread"
                }
            ],
            "trap": "خد بالك: في load sharing الـ threads مالهاش علاقة ببعض، فكل واحد بياخد معالج لوحده في أي وقت. عشان كده P1T2 بتخلص عند 3 و P1T1 عند 5، ومش لازم الاتنين يخلصوا مع بعض.",
            "q": "أربع معالجات، load sharing، والسياسة FCFS، والوقت الحالي 0. احسب وقت إنهاء كل thread في كل عملية."
        },
        {
            "n": 6,
            "qEn": "Q3: Gang Weighted Scheduling\nConsider the following information about a set of processes and their threads. Assume a multi-processor system uses a gang weighted scheduling on FOUR CPUs. For each process, consider all threads to be related together. The scheduling scheme is first come first serve (FCFS). Time now is 0. Calculate the finish time of each thread in each process? (Note: during the thread scheduling, if more than one processor is available, schedule on the first one)",
            "qWant": "أربع معالجات، gang weighted scheduling، وكل الـ threads في العملية الواحدة مرتبطة ببعض، والسياسة FCFS، والوقت الحالي 0. احسب وقت إنهاء كل thread.",
            "qGiven": [
                "CPUs: 4, gang scheduling, all threads of one process are related and must run at the same time",
                "Scheme: FCFS between processes, time now 0",
                "P1: arrival 0, T1 service 5, T2 service 3",
                "P2: arrival 3, T1 service 2, T2 service 1, T3 service 2",
                "P3: arrival 5, T1 service 1, T2 service 2, T3 service 2, T4 service 3",
                "P4: arrival 7, T1 service 7, T2 service 3"
            ],
            "idea": "Gang scheduling runs all threads of a process at the same time, so a process starts only when enough CPUs are free for all of its threads at once. Weighted means the processes have different numbers of threads, so each one takes a different number of CPUs.",
            "steps": [
                "P1 has 2 threads and arrives at 0, so its gang starts at 0 on two CPUs. Its threads run 0-5 and 0-3, and the process holds its slot until the longer thread T1 ends at 5.",
                "P2 has 3 threads and arrives at 3. Only 2 CPUs are free (P1 still holds two), and 3 are needed, so P2 waits even though there is free CPU time.",
                "At 5 P1 ends and 4 CPUs are free, so P2's gang runs 5-7: T1 ends at 7, T2 at 6, T3 at 7.",
                "P3 has 4 threads, so it needs all 4 CPUs. It arrived at 5 and starts at 7 when P2 ends: T1 7-8, T2 7-9, T3 7-9, T4 7-10.",
                "P4 has 2 threads and arrived at 7. It starts at 10 when P3 ends: T1 10-17, T2 10-13."
            ],
            "answer": "P1: T1 = 5, T2 = 3.  P2: T1 = 7, T2 = 6, T3 = 7.  P3: T1 = 8, T2 = 9, T3 = 9, T4 = 10.  P4: T1 = 17, T2 = 13.\nThe sheet leaves the answer column empty, so this is derived: gang starts at 0, 5, 7 and 10.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Gang",
                        "CPUs needed",
                        "Starts",
                        "Ends",
                        "Why it starts there"
                    ],
                    "rows": [
                        [
                            "P1 (T1, T2)",
                            "2",
                            "0",
                            "5",
                            "arrives at 0, CPUs free"
                        ],
                        [
                            "P2 (T1, T2, T3)",
                            "3",
                            "5",
                            "7",
                            "needs 3, only 2 free until P1 ends"
                        ],
                        [
                            "P3 (T1..T4)",
                            "4",
                            "7",
                            "10",
                            "needs all 4 CPUs, P2 ends at 7"
                        ],
                        [
                            "P4 (T1, T2)",
                            "2",
                            "10",
                            "17",
                            "arrives at 7, waits for P3 to end"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Gang starts"
                }
            ],
            "trap": "خد بالك: العملية اللي محتاجة 3 أو 4 معالجات مش بتقدر تبدأ على معالجين فاضيين وتستنى التالت، لازم كل الـ threads تبدأ في نفس اللحظة. عشان كده P2 مستنية من 3 لـ 5 والوقت ده ضايع.",
            "q": "أربع معالجات، gang weighted scheduling، وكل الـ threads في العملية الواحدة مرتبطة ببعض، والسياسة FCFS، والوقت الحالي 0. احسب وقت إنهاء كل thread."
        }
    ]
};
