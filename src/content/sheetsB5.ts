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
            "qEn": "Q1: Gang Uniform Scheduling & Time Now\nConsider the following information about a set of processes and their threads. Related threads per process are shown. Assume a multi-processor system uses a gang uniform scheduling on THREE CPUs. Time now is 4.\n1. Show the complete execution trace of each CPU?\n2. Calculate the finish time of each thread in each process?\n(Note: during the scheduling of the threads, if more than one processor is available, start from the first one)",
            "qWant": "تلات معالجات، gang scheduling، والوقت الحالي 4. الـ threads المرتبطة ببعض (اللي بينها قوس) لازم تشتغل مع بعض. اعرض trace كل معالج واحسب وقت إنهاء كل thread.",
            "qGiven": [
                "CPUs: 3, gang scheduling, time now 4",
                "Related threads must run at the same moment; an unbraced thread is a gang of one and can run alone",
                "P1: arrival 0, gang {T1 service 5, T2 service 3}",
                "P2: arrival 3, T1 service 2 alone, gang {T2 service 1, T3 service 4}",
                "P3: arrival 5, gang {T1 service 1, T2 service 2, T3 service 2}, T4 service 3 alone",
                "P4: arrival 7, T1 service 7 and T2 service 3, no braces so each runs on its own"
            ],
            "idea": "A gang starts only when all of its threads can start at the same moment on free CPUs, and the process keeps those CPUs until its longest thread in that gang ends. Threads without a brace are scheduled on their own like load sharing.",
            "steps": [
                "At 4 the ready gangs are P1's gang (2 CPUs, threads 5 and 3), P2T1 (1 CPU, 2) and P2's gang (2 CPUs, threads 1 and 4). P1 arrived first, so its gang takes CPU1 and CPU2 from 4; P2T1 takes CPU3 from 4 to 6.",
                "P2's gang needs 2 CPUs and only one is free (CPU3 from 6), so it waits. P1T2 ends at 7 but P1's gang keeps its two CPUs until P1T1 ends at 9.",
                "At 9 P1's gang ends and all three CPUs are free. P2's gang starts on CPU1 and CPU2: T2 9-10, T3 9-13. CPU3 goes to the next process in arrival order, P3, and the only part of P3 that fits in one CPU is T4 (its other three threads are a gang of 3): T4 9-12.",
                "At 12 P3T4 ends, but P3's gang of 3 still cannot start while P2's gang holds two CPUs. At 13 P2's gang ends, so P3's gang runs 13-15: T1 ends at 14, T2 and T3 at 15.",
                "At 15 P4's two threads start on two CPUs: T2 15-18 and T1 15-22."
            ],
            "answer": "P1: T1 = 9, T2 = 7.  P2: T1 = 6, T2 = 10, T3 = 13.  P3: T1 = 14, T2 = 15, T3 = 15, T4 = 12.  P4: T1 = 22, T2 = 18.\nThe sheet leaves the answer empty, so this is derived: gang starts at 4 (P1), 9 (P2), 13 (P3) and 15 (P4).",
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
                            "4 - 9"
                        ],
                        [
                            "CPU1",
                            "P2T3",
                            "9 - 13"
                        ],
                        [
                            "CPU1",
                            "P3T1",
                            "13 - 14"
                        ],
                        [
                            "CPU1",
                            "P4T1",
                            "15 - 22"
                        ],
                        [
                            "CPU2",
                            "P1T2",
                            "4 - 7"
                        ],
                        [
                            "CPU2",
                            "P2T2",
                            "9 - 10"
                        ],
                        [
                            "CPU2",
                            "P3T2",
                            "13 - 15"
                        ],
                        [
                            "CPU2",
                            "P4T2",
                            "15 - 18"
                        ],
                        [
                            "CPU3",
                            "P2T1",
                            "4 - 6"
                        ],
                        [
                            "CPU3",
                            "P3T4",
                            "9 - 12"
                        ],
                        [
                            "CPU3",
                            "P3T3",
                            "13 - 15"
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
                            "9"
                        ],
                        [
                            "P1",
                            "T2",
                            "3",
                            "7"
                        ],
                        [
                            "P2",
                            "T1",
                            "2",
                            "6"
                        ],
                        [
                            "P2",
                            "T2",
                            "1",
                            "10"
                        ],
                        [
                            "P2",
                            "T3",
                            "4",
                            "13"
                        ],
                        [
                            "P3",
                            "T1",
                            "1",
                            "14"
                        ],
                        [
                            "P3",
                            "T2",
                            "2",
                            "15"
                        ],
                        [
                            "P3",
                            "T3",
                            "2",
                            "15"
                        ],
                        [
                            "P3",
                            "T4",
                            "3",
                            "12"
                        ],
                        [
                            "P4",
                            "T1",
                            "7",
                            "22"
                        ],
                        [
                            "P4",
                            "T2",
                            "3",
                            "18"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each thread"
                }
            ],
            "trap": "خد بالك: الـ gang مش بس على الـ threads اللي بينها قوس. T1 في P2 و T4 في P3 مالهمش قوس، فبيشتغلوا لوحدهم على معالج واحد. لو حسبتهم جوه الـ gang، P3 كانت هتستنى لحد 15 ومش هتشتغل خالص بدري.",
            "q": "تلات معالجات، gang scheduling، والوقت الحالي 4. الـ threads المرتبطة ببعض (اللي بينها قوس) لازم تشتغل مع بعض. اعرض trace كل معالج واحسب وقت إنهاء كل thread."
        },
        {
            "n": 6,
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
            "n": 7,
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
        },
        {
            "n": 8,
            "qEn": "Q4: Load-share (SPN)\nConsider the following information about a set of processes and their threads. Assume a multi-processor system uses a load-sharing scheduling on TWO CPUs. The scheduling scheme is shortest process next (SPN). Time now is 0. Calculate the finish time of each thread in each process? (Note: during the thread scheduling, if more than one processor is available, schedule on the first one)",
            "qWant": "معالجين، load sharing، والسياسة SPN، والوقت الحالي 0. احسب وقت إنهاء كل thread.",
            "qGiven": [
                "CPUs: 2, load-sharing, scheme SPN, time now 0",
                "P1: arrival 0, T1 service 5, T2 service 3",
                "P2: arrival 3, T1 service 2, T2 service 1, T3 service 4",
                "P3: arrival 5, T1 service 1, T2 service 2, T3 service 3",
                "P4: arrival 7, T1 service 7, T2 service 3"
            ],
            "idea": "Each thread is its own job in the ready queue, and a free CPU always takes the shortest remaining service time among the ready threads.",
            "steps": [
                "At 0 the two threads of P1 are the only ones ready, so the shorter goes first on CPU1: P1T2 0-3, and P1T1 runs 0-5 on CPU2.",
                "At 3 P1T2 ends and P2's three threads arrive. The shortest is P2T2 (1), so it runs 3-4; then P2T1 (2) runs 4-6.",
                "At 5 P1T1 ends and P3 arrives. The ready set is P2T3 (4), P3T1 (1), P3T2 (2), P3T3 (3), so CPU2 takes P3T1 (5-6).",
                "At 6 both CPUs free at once. The shortest are P3T2 (2) and P3T3 (3): P3T2 6-8, P3T3 6-9.",
                "At 7 P4 arrives (T1 7, T2 3) and waits. At 8 P3T2 ends, and the shortest ready is P4T2 (3), so it runs 8-11.",
                "At 9 P3T3 ends, and the shortest ready is P2T3 (4) against P4T1 (7), so P2T3 runs 9-13.",
                "At 11 P4T2 ends, so P4T1 runs 11-18."
            ],
            "answer": "Finish times: P1T1 = 5, P1T2 = 3, P2T1 = 6, P2T2 = 4, P2T3 = 13, P3T1 = 6, P3T2 = 8, P3T3 = 9, P4T1 = 18, P4T2 = 11.\nThis matches the sheet's own answer table exactly.",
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
                            "P1T2",
                            "0 - 3"
                        ],
                        [
                            "CPU1",
                            "P2T2",
                            "3 - 4"
                        ],
                        [
                            "CPU1",
                            "P2T1",
                            "4 - 6"
                        ],
                        [
                            "CPU1",
                            "P3T2",
                            "6 - 8"
                        ],
                        [
                            "CPU1",
                            "P4T2",
                            "8 - 11"
                        ],
                        [
                            "CPU1",
                            "P4T1",
                            "11 - 18"
                        ],
                        [
                            "CPU2",
                            "P1T1",
                            "0 - 5"
                        ],
                        [
                            "CPU2",
                            "P3T1",
                            "5 - 6"
                        ],
                        [
                            "CPU2",
                            "P3T3",
                            "6 - 9"
                        ],
                        [
                            "CPU2",
                            "P2T3",
                            "9 - 13"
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
                            "6"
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
                            "13"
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
                            "8"
                        ],
                        [
                            "P3",
                            "T3",
                            "3",
                            "9"
                        ],
                        [
                            "P4",
                            "T1",
                            "7",
                            "18"
                        ],
                        [
                            "P4",
                            "T2",
                            "3",
                            "11"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time of each thread"
                }
            ],
            "trap": "خد بالك: P4T1 خدمتها 7، وبتستنى من 7 لحد 11 مع إن في thread أقصر منها بياخد المعالج قبلها. ده طبيعي في SPN: العملية الطويلة بتتأجل كل ما يظهر أقصر منها، وده اللي بيخليها معرّضة للـ starvation.",
            "q": "معالجين، load sharing، والسياسة SPN، والوقت الحالي 0. احسب وقت إنهاء كل thread."
        },
        {
            "n": 9,
            "qEn": "Q5: Time now & load-share (FCFS)\nConsider the following information about a set of processes and their threads. Assume a multi-processor system uses a load-sharing scheduling on FOUR CPUs. The scheduling scheme is first come first serve (FCFS). Time now is 5. Calculate the finish time of each thread in each process? (Note: during the thread scheduling, if more than one processor is available, schedule on the first one)",
            "qWant": "أربع معالجات، load sharing، FCFS، والوقت الحالي 5، وخمس عمليات. احسب وقت إنهاء كل thread.",
            "qGiven": [
                "CPUs: 4, load-sharing, scheme FCFS, time now 5",
                "P1: arrival 0, T1 service 5, T2 service 3",
                "P2: arrival 3, T1 service 2, T2 service 1, T3 service 4",
                "P3: arrival 5, T1 service 1, T2 service 2, T3 service 2, T4 service 3",
                "P4: arrival 7, T1 service 7, T2 service 3",
                "P5: arrival 10, T1 service 7"
            ],
            "idea": "Time now is 5 means the schedule starts at 5 with every thread that has arrived by then already in the ready queue, in arrival order. P4 and P5 arrive later and join the queue at their own times.",
            "steps": [
                "At 5 the queue in order is P1T1, P1T2, P2T1, P2T2, P2T3, P3T1, P3T2, P3T3, P3T4. Four CPUs take the first four: P1T1 5-10, P1T2 5-8, P2T1 5-7, P2T2 5-6.",
                "At 6 P2T2 ends and P2T3 takes the CPU: 6-10.",
                "At 7 P2T1 ends and P3T1 takes the CPU: 7-8. At 8 P3T1 ends and P3T3 takes it: 8-10, and P3T2 also runs 8-10.",
                "At 10 all four CPUs are free at the same moment, so the next four threads in the queue start together: P3T4 (10-13), P4T1 (10-17), P4T2 (10-13) and P5T1 (10-17)."
            ],
            "answer": "Finish times: P1T1 = 10, P1T2 = 8, P2T1 = 7, P2T2 = 6, P2T3 = 10, P3T1 = 8, P3T2 = 10, P3T3 = 10, P3T4 = 13, P4T1 = 17, P4T2 = 13, P5T1 = 17.\nThis matches the sheet's own answer table exactly.",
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
                            "5 - 10"
                        ],
                        [
                            "CPU1",
                            "P3T4",
                            "10 - 13"
                        ],
                        [
                            "CPU2",
                            "P1T2",
                            "5 - 8"
                        ],
                        [
                            "CPU2",
                            "P3T2",
                            "8 - 10"
                        ],
                        [
                            "CPU2",
                            "P4T2",
                            "10 - 13"
                        ],
                        [
                            "CPU3",
                            "P2T1",
                            "5 - 7"
                        ],
                        [
                            "CPU3",
                            "P3T1",
                            "7 - 8"
                        ],
                        [
                            "CPU3",
                            "P3T3",
                            "8 - 10"
                        ],
                        [
                            "CPU3",
                            "P4T1",
                            "10 - 17"
                        ],
                        [
                            "CPU4",
                            "P2T2",
                            "5 - 6"
                        ],
                        [
                            "CPU4",
                            "P2T3",
                            "6 - 10"
                        ],
                        [
                            "CPU4",
                            "P5T1",
                            "10 - 17"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Execution pattern"
                }
            ],
            "trap": "خد بالك: P5T1 بتوصل عند 10 بس مفيش معالج فاضي وقتها (أربع معالجات كلهم شغالين)، فبتستنى لأول لحظة يفضى فيها معالج. الوقت الحالي 5 مش معناه إن كل حاجة بتبدأ من 0، ولا إن اللي وصل قبل 5 خلص.",
            "q": "أربع معالجات، load sharing، FCFS، والوقت الحالي 5، وخمس عمليات. احسب وقت إنهاء كل thread."
        },
        {
            "n": 10,
            "qEn": "Q6: load-share (Round Robin)\nConsider the following information about a set of processes and their threads. Assume a multi-processor system with dynamic assignment uses a load-share thread scheduling on TWO processors. The scheduling scheme is round robin (RR) with quantum equals 2. Time now at which the CPUs available is 0.\n1. Calculate the finish time of each thread in each process?\n2. Calculate the total wait time of each process?\nNote#1: threads of each process are placed in the ready queue in their order (i.e. T1 first, then T2, ...etc).\nNote#2: during the thread scheduling, if more than one processor is available, schedule on the first one.",
            "qWant": "معالجين، load sharing، RR بـ quantum = 2، والوقت الحالي 0. احسب وقت إنهاء كل thread، ومجموع زمن الانتظار لكل عملية.",
            "qGiven": [
                "CPUs: 2, load-sharing, scheme RR, quantum = 2, time now 0",
                "P1: arrival 0, T1 service 5",
                "P2: arrival 3, T1 service 2, T2 service 1, T3 service 3",
                "P3: arrival 8, T1 service 2, T2 service 2",
                "Threads enter the ready queue in their order inside the process (T1, then T2, ...)"
            ],
            "idea": "Every thread gets at most 2 units of CPU, then goes to the back of the queue. A free CPU takes the thread at the head of the queue.",
            "steps": [
                "At 0 only P1T1 is ready, so it runs 0-2 and then goes back to the queue with 3 left; it is still the only thread, so it runs 2-4 and 4-6 and ends at 6.",
                "At 3 P2's threads join the queue and CPU2 takes P2T1 (2 units): 3-5.",
                "At 4 P1T1's slice ends and CPU1 takes P2T2 (1 unit): 4-5.",
                "At 5 both P2T1 and P2T2 end. CPU1 takes P1T1 (1 left): 5-6, and CPU2 takes P2T3 (2 of its 3 units): 5-7.",
                "At 7 P2T3's slice ends with 1 left; it is alone in the queue, so it runs 7-8 and ends at 8.",
                "At 8 P3's threads arrive and both CPUs are free: P3T1 runs 8-10 and P3T2 runs 8-10."
            ],
            "answer": "Finish times: P1T1 = 6, P2T1 = 5, P2T2 = 5, P2T3 = 8, P3T1 = 10, P3T2 = 10.\nTotal wait time: P1 = 1, P2 = 3, P3 = 0.\nAll of this matches the sheet's own answer.",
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
                            "0 - 2"
                        ],
                        [
                            "CPU1",
                            "P1T1",
                            "2 - 4"
                        ],
                        [
                            "CPU1",
                            "P2T2",
                            "4 - 5"
                        ],
                        [
                            "CPU1",
                            "P1T1",
                            "5 - 6"
                        ],
                        [
                            "CPU1",
                            "P3T1",
                            "8 - 10"
                        ],
                        [
                            "CPU2",
                            "P2T1",
                            "3 - 5"
                        ],
                        [
                            "CPU2",
                            "P2T3",
                            "5 - 7"
                        ],
                        [
                            "CPU2",
                            "P2T3",
                            "7 - 8"
                        ],
                        [
                            "CPU2",
                            "P3T2",
                            "8 - 10"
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
                        "Finish",
                        "Wait"
                    ],
                    "rows": [
                        [
                            "P1",
                            "T1",
                            "5",
                            "6",
                            "1"
                        ],
                        [
                            "P2",
                            "T1",
                            "2",
                            "5",
                            "0"
                        ],
                        [
                            "P2",
                            "T2",
                            "1",
                            "5",
                            "1"
                        ],
                        [
                            "P2",
                            "T3",
                            "3",
                            "8",
                            "2"
                        ],
                        [
                            "P3",
                            "T1",
                            "2",
                            "10",
                            "0"
                        ],
                        [
                            "P3",
                            "T2",
                            "2",
                            "10",
                            "0"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Finish time and waiting time per thread"
                }
            ],
            "trap": "خد بالك: الـ quantum بيتحسب لكل thread لوحده، والـ wait لكل عملية هو مجموع waits الـ threads بتاعتها (P2 = 0 + 1 + 2 = 3). ولو الـ queue فيها thread واحد بس، بيكمل شغل عادي من غير ما تخصم منه حاجة، زي P1T1 من 0 لـ 6.",
            "q": "معالجين، load sharing، RR بـ quantum = 2، والوقت الحالي 0. احسب وقت إنهاء كل thread، ومجموع زمن الانتظار لكل عملية."
        },
        {
            "n": 11,
            "qEn": "Q7: Load-share (HRRN) & Time Now\nConsider the following information about a set of processes and their threads. Assume a multi-processor system uses a load-sharing scheduling on THREE CPUs. The scheduling scheme is highest response ratio next (HRRN). Time now is 7.\n1. Show the complete execution trace of each CPU?\n2. Calculate the finish time of each thread in each process?",
            "qWant": "تلات معالجات، load sharing، HRRN، والوقت الحالي 7. اعرض trace كل معالج، واحسب وقت إنهاء كل thread.",
            "qGiven": [
                "CPUs: 3, load-sharing, scheme HRRN, time now 7",
                "Response ratio = (waiting time + service time) / service time",
                "P1: arrival 0, T1 service 5, T2 service 3",
                "P2: arrival 3, T1 service 2, T2 service 1, T3 service 4",
                "P3: arrival 5, T1 service 1, T2 service 2, T3 service 2, T4 service 3",
                "P4: arrival 7, T1 service 7, T2 service 3"
            ],
            "idea": "HRRN picks the thread with the highest (wait + service) / service, so waiting longer raises a thread's priority. Recompute the ratio for every ready thread at each moment a CPU frees.",
            "steps": [
                "At 7 the ratios are P2T2 = 5/1 = 5 (highest), P1T2 = 10/3 = 3.33, and a tie at 3 between P2T1 (6/2) and P3T1 (3/1). The three CPUs take P2T2, P1T2 and P2T1; P3T1 waits only one unit.",
                "At 8 P2T2 ends. The best ratio now is P3T1 = 4/1 = 4, so it runs 8-9. P1T2 still runs 7-10 and P2T1 7-9.",
                "At 9 two CPUs free. Ratios: P1T1 = 16/5 = 3.2, P3T2 = 6/2 = 3, P3T3 = 6/2 = 3, P2T3 = 10/4 = 2.5. So P1T1 runs 9-14 and P3T2 runs 9-11.",
                "At 10 P1T2 ends and the best ratio is P3T3 = 7/2 = 3.5, so it runs 10-12. This is the step where the sheet's first solution slips.",
                "At 11 P3T2 ends. Ratios: P2T3 = 12/4 = 3 and P3T4 = 9/3 = 3 tie at the top, then P4T2 = 7/3 = 2.33 and P4T1 = 11/7 = 1.57. One CPU is free, so queue order gives it to P2T3: 11-15.",
                "At 12 P3T3 ends and P3T4 has the best ratio (10/3 = 3.33), so it runs 12-15.",
                "At 14 P1T1 ends, so P4T1 starts 14-21. At 15 P2T3 and P3T4 end together, so P4T2 runs 15-18."
            ],
            "answer": "Finish times: P1T1 = 14, P1T2 = 10, P2T1 = 9, P2T2 = 8, P2T3 = 15, P3T1 = 9, P3T2 = 11, P3T3 = 12, P3T4 = 15, P4T1 = 21, P4T2 = 18.\nThe sheet prints two solutions that disagree with each other. The first one has a real slip at t = 10: it runs P2T3 with ratio 2.5 while P3T3 has 3.5, and every finish time after that follows from the wrong choice. The second solution is consistent with HRRN at every step, except that at t = 7 it breaks the tie between P2T1 and P3T1 (both 3) in favour of P3T1. This page breaks that tie in queue order (P2T1 first), which is why P1T1 ends at 14 here and at 13 in Sol.2, and P4T1 at 21 here and 22 there.",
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
                            "P2T2",
                            "7 - 8"
                        ],
                        [
                            "CPU1",
                            "P3T1",
                            "8 - 9"
                        ],
                        [
                            "CPU1",
                            "P1T1",
                            "9 - 14"
                        ],
                        [
                            "CPU1",
                            "P4T1",
                            "14 - 21"
                        ],
                        [
                            "CPU2",
                            "P1T2",
                            "7 - 10"
                        ],
                        [
                            "CPU2",
                            "P3T3",
                            "10 - 12"
                        ],
                        [
                            "CPU2",
                            "P3T4",
                            "12 - 15"
                        ],
                        [
                            "CPU3",
                            "P2T1",
                            "7 - 9"
                        ],
                        [
                            "CPU3",
                            "P3T2",
                            "9 - 11"
                        ],
                        [
                            "CPU3",
                            "P2T3",
                            "11 - 15"
                        ],
                        [
                            "CPU3",
                            "P4T2",
                            "15 - 18"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Execution trace derived here"
                },
                {
                    "k": "table",
                    "head": [
                        "t",
                        "Best ratios",
                        "Chosen"
                    ],
                    "rows": [
                        [
                            "7",
                            "P2T2 5 | P1T2 3.33 | P2T1 3 | P3T1 3",
                            "P2T2, P1T2, P2T1"
                        ],
                        [
                            "8",
                            "P3T1 4",
                            "P3T1"
                        ],
                        [
                            "9",
                            "P1T1 3.2 | P3T2 3 | P3T3 3",
                            "P1T1, P3T2"
                        ],
                        [
                            "10",
                            "P3T3 3.5 | P2T3 2.5",
                            "P3T3 (the sheet's Sol.1 picked P2T3 here)"
                        ],
                        [
                            "12",
                            "P3T4 3 | P2T3 3.25 | P4T2 2.67",
                            "P2T3, then P3T4"
                        ],
                        [
                            "14",
                            "P4T1 2",
                            "P4T1"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Ratio at each decision point"
                }
            ],
            "trap": "خد بالك: الشيت فيه حلين متضاربين، وSol.1 بيختار P2T3 عند t = 10 رغم إن نسبة P3T3 أعلى (3.5 مقابل 2.5). لما تحسب النسبة بنفسك في كل لحظة، الأرقام اللي بتطلع هي اللي في Sol.2.",
            "q": "تلات معالجات، load sharing، HRRN، والوقت الحالي 7. اعرض trace كل معالج، واحسب وقت إنهاء كل thread."
        }
    ]
};
