import type { Sheet } from './types';

/**
 * Sheet 6: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S6N: Sheet = {
    "slug": "concurrency",
    "num": "6",
    "titleAr": "شيت 6: التزامن (Concurrency)",
    "titleEn": "Sheet VI: Concurrency",
    "source": "ملف [6] SHEET - Concurrency.pdf (23 صفحة) من فولدر 3. Sheets في الدرايف",
    "covers": "الـ MCQ في التزامن، ومسائل الـ race condition، وtraces الـ semaphores، ومسائل semaphore كاملة، ومسألة monitor",
    "problems": [
        {
            "n": 1,
            "qEn": "1- A relationship between processes such that each has some part (critical section) which must not be executed while the critical section of another is being executed, is known as\na. semaphore\nb. multiprogramming\nc. mutual exclusion\nd. multitasking",
            "qWant": "اختار الاسم الصح للعلاقة اللي بتمنع تنفيذ critical section لعملية وقت تنفيذ critical section لعملية تانية.",
            "qGiven": [
                "Choices: a. semaphore   b. multiprogramming   c. mutual exclusion   d. multitasking"
            ],
            "idea": "The question describes a requirement (only one process inside its critical section at a time) and asks for its name. Match the definition to the term, not the mechanism to the term.",
            "steps": [
                "A semaphore is a tool that can enforce the rule, not the rule itself.",
                "Multiprogramming and multitasking are ways of running several programs, and neither says anything about a critical section.",
                "The definition given is exactly mutual exclusion: while one process is in its critical section, no other process may be in its own.",
                "So the answer is c."
            ],
            "answer": "c) mutual exclusion",
            "trap": "خد بالك: الـ semaphore هو الأداة اللي بننفذ بيها mutual exclusion، مش الاسم نفسه. لو السؤال بيسأل عن \"العلاقة\" أو \"الخاصية\" فالإجابة mutual exclusion، ولو بيسأل عن \"الأداة\" فالإجابة semaphore.",
            "q": "اختار الاسم الصح للعلاقة اللي بتمنع تنفيذ critical section لعملية وقت تنفيذ critical section لعملية تانية."
        },
        {
            "n": 2,
            "qEn": "2- Part of a program where the shared memory is accessed is called\na. semaphores\nb. directory\nc. critical section\nd. mutual exclusion",
            "qWant": "اختار اسم الجزء من البرنامج اللي بيوصل فيه للذاكرة المشتركة.",
            "qGiven": [
                "Choices: a. semaphores   b. directory   c. critical section   d. mutual exclusion"
            ],
            "idea": "The shared memory access is the code that must be protected. Its name is the same in every textbook, and it is not the name of the protection rule.",
            "steps": [
                "The part of the code that reads or writes shared data is the critical section.",
                "Semaphores are the synchronisation variables used around it; mutual exclusion is the property we want; a directory is a file-system structure.",
                "So the answer is c."
            ],
            "answer": "c) critical section",
            "trap": "خد بالك: الـ critical section هي الكود، والـ mutual exclusion هي الشرط، والـ semaphore هو المتغير. السؤال بيسأل عن الكود، فالإجابة critical section.",
            "q": "اختار اسم الجزء من البرنامج اللي بيوصل فيه للذاكرة المشتركة."
        },
        {
            "n": 3,
            "qEn": "3- To avoid the race condition, the number of processes that may be simultaneously inside their critical section is\na. 8\nb. 1\nc. 16\nd. 0",
            "qWant": "كام عملية مسموح تدخل الـ critical section في نفس اللحظة عشان نتجنب race condition؟",
            "qGiven": [
                "Choices: a. 8   b. 1   c. 16   d. 0"
            ],
            "idea": "A race condition happens when two processes touch the shared data at the same time. Removing the simultaneity removes the race.",
            "steps": [
                "If two processes are inside at once, the result depends on the interleaving, which is exactly the race condition.",
                "So the only safe number is one process at a time.",
                "Zero is impossible: then no process could ever enter and no work would be done.",
                "So the answer is b."
            ],
            "answer": "b) 1",
            "trap": "خد بالك: الإجابة 1 مش 0. لو منعنا الكل، البرنامج مش هيشتغل خالص؛ المطلوب إن عملية واحدة بس تكون جوه، والباقي يستنى.",
            "q": "كام عملية مسموح تدخل الـ critical section في نفس اللحظة عشان نتجنب race condition؟"
        },
        {
            "n": 4,
            "qEn": "4- The initial value of the semaphore that allows only one of the many processes to enter their critical sections, is\na. 1\nb. 8\nc. 16\nd. 0",
            "qWant": "القيمة الابتدائية للـ semaphore اللي بتسمح لعملية واحدة بس تدخل الـ critical section.",
            "qGiven": [
                "Choices: a. 1   b. 8   c. 16   d. 0"
            ],
            "idea": "A counting semaphore starts at the number of processes it will admit at the same time. One at a time means it starts at one.",
            "steps": [
                "wait() decrements the semaphore and blocks when the value would go negative.",
                "If the initial value is 1, the first wait takes it to 0 and lets the process in; the second wait takes it to -1 and blocks.",
                "If it started at 0, no process could ever enter without a signal first, which is not what a mutex is.",
                "So the answer is a."
            ],
            "answer": "a) 1",
            "trap": "خد بالك: القيمة 1 معناها mutex (عملية واحدة). القيمة n معناها counting semaphore بيسمح لـ n عملية في نفس الوقت. لو الشيت قال \"only one\" تبقى 1.",
            "q": "القيمة الابتدائية للـ semaphore اللي بتسمح لعملية واحدة بس تدخل الـ critical section."
        },
        {
            "n": 5,
            "qEn": "5- A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called :\na. data consistency\nb. race condition\nc. aging\nd. starvation",
            "qWant": "اختار اسم الحالة اللي النتيجة فيها بتعتمد على ترتيب وصول العمليات للبيانات المشتركة.",
            "qGiven": [
                "Choices: a. data consistency   b. race condition   c. aging   d. starvation"
            ],
            "idea": "The key phrase is \"the outcome depends on the order\". That is the definition of one specific term, and the other three are about different problems.",
            "steps": [
                "Data consistency is the property we want (the data stays correct), not the problem.",
                "Aging and starvation belong to scheduling: aging is the fix for starvation.",
                "When the result depends on which process ran first, the situation is a race condition.",
                "So the answer is b."
            ],
            "answer": "b) race condition",
            "trap": "خد بالك: الـ aging والـ starvation مشاكل جدولة (CPU scheduling)، مش مشاكل تزامن. لو الكلام عن ترتيب الوصول للبيانات المشتركة، تبقى race condition.",
            "q": "اختار اسم الحالة اللي النتيجة فيها بتعتمد على ترتيب وصول العمليات للبيانات المشتركة."
        },
        {
            "n": 6,
            "qEn": "6- Mutual exclusion implies that :\na. if a process is executing in its critical section, then no other process must be executing in their critical sections\nb. if a process is executing in its critical section, then other processes must be executing in their critical sections\nc. if a process is executing in its critical section, then all the resources of the system must be blocked until it finishes execution\nd. None of above",
            "qWant": "إيه اللي mutual exclusion بتعنيه بالظبط؟",
            "qGiven": [
                "Choices: a. no other process in its critical section while one is inside",
                "b. other processes must be in their critical sections at the same time",
                "c. all system resources are blocked until the process finishes",
                "d. None of the above"
            ],
            "idea": "Mutual exclusion talks about the critical sections only, and it forbids simultaneous entry. It does not freeze the whole machine.",
            "steps": [
                "Option b says the opposite of mutual exclusion.",
                "Option c goes too far: only the shared resource protected by the critical section is held, not every resource in the system. Other processes keep running their own non-critical code.",
                "Option a states the definition exactly.",
                "So the answer is a."
            ],
            "answer": "a) if a process is executing in its critical section, then no other process must be executing in their critical sections",
            "trap": "خد بالك: mutual exclusion مش معناها إن الجهاز كله يقف. العمليات التانية بتكمل شغلها العادي، اللي بيتقفل هو الجزء المشترك بس.",
            "q": "إيه اللي mutual exclusion بتعنيه بالظبط؟"
        },
        {
            "n": 7,
            "qEn": "7- The two atomic operations permissible on semaphores are\na. Hold and Wait\nb. Stop and Signal\nc. Signal and Hold\nd. Wait and Signal",
            "qWant": "إيه العمليتين الـ atomic المسموح بيهم على الـ semaphore؟",
            "qGiven": [
                "Choices: a. Hold and Wait   b. Stop and Signal   c. Signal and Hold   d. Wait and Signal"
            ],
            "idea": "A semaphore has exactly two operations, and both must be atomic. Their names are standard: one to ask for the resource, one to release it.",
            "steps": [
                "wait(S) (also called P or down) decrements the semaphore and blocks if the value is negative.",
                "signal(S) (also called V or up) increments it and wakes one waiting process.",
                "Hold and Stop are not semaphore operations at all.",
                "So the answer is d."
            ],
            "answer": "d) Wait and Signal",
            "trap": "خد بالك: نفس العمليتين بأسماء تانية في بعض الكتب: P = wait و V = signal. لو الشيت كتب P و V، هما هما Wait و Signal.",
            "q": "إيه العمليتين الـ atomic المسموح بيهم على الـ semaphore؟"
        },
        {
            "n": 8,
            "qEn": "8- If the semaphore value is negative :\na. its magnitude is the number of processes waiting on that semaphore\nb. it is invalid\nc. No operation can be further performed on it until the signal operation is performed on it\nd. None the above",
            "qWant": "لو قيمة الـ semaphore بقت سالبة، الرقم ده بيعني إيه؟",
            "qGiven": [
                "Choices: a. the magnitude is the number of waiting processes",
                "b. it is invalid",
                "c. no operation can be performed until a signal",
                "d. None of the above"
            ],
            "idea": "In the classic definition a semaphore may go negative, and the absolute value then counts the processes blocked in its queue.",
            "steps": [
                "wait() decrements: 1 → 0 lets one process in, and 0 → -1 blocks the next one and adds it to the queue.",
                "So -3 means three processes are waiting on that semaphore.",
                "It is not invalid, and wait() can still be called (it just blocks more processes).",
                "So the answer is a."
            ],
            "answer": "a) its magnitude is the number of processes waiting on that semaphore",
            "trap": "خد بالك: في تعريف تاني للـ semaphore القيمة مبتنزلش تحت الصفر، وعدد المنتظرين بيتحفظ في قائمة منفصلة. الشيت هنا بيمشي على التعريف الكلاسيكي اللي بيسمح بقيمة سالبة، فالإجابة a.",
            "q": "لو قيمة الـ semaphore بقت سالبة، الرقم ده بيعني إيه؟"
        },
        {
            "n": 9,
            "qEn": "9- The following program consists of 3 concurrent processes and 3 semaphores. The semaphores are initialized as S0 = 1, S1 = 0, S2 = 0. How many times will process P0 print '0'?\nProcess P0\n{\n    while(true)\n    {\n        wait(S0);\n        print '0';\n        signal(S1);\n        signal (S2);\n    }\n}\nProcess P1\n{\n    wait(S1);\n    signal (S0);\n}\nProcess P2\n{\n    wait(S2);\n    signal (S0);\n}",
            "qWant": "تلات عمليات وتلات semaphores، والابتدائي S0=1 و S1=0 و S2=0. P0 هيطبع '0' كام مرة؟",
            "qGiven": [
                "S0 = 1, S1 = 0, S2 = 0",
                "P0: loop { wait(S0); print '0'; signal(S1); signal(S2); }",
                "P1: wait(S1); signal(S0);   (runs once)",
                "P2: wait(S2); signal(S0);   (runs once)"
            ],
            "idea": "Count the signals that come back to S0. Every print costs one S0, and S0 is refilled only by P1 and P2, and each of them runs exactly once.",
            "steps": [
                "Start: S0 = 1. P0 passes wait(S0), prints the first '0', then signals S1 and S2.",
                "P1 can now pass wait(S1) and signal(S0), and P2 can pass wait(S2) and signal(S0). So S0 gets two signals in total.",
                "Those two signals pay for two more prints: the second and the third.",
                "After that S0 = 0 and both P1 and P2 have already terminated, so nobody can signal S0 again and P0 blocks in wait(S0) forever.",
                "Total prints = 3."
            ],
            "answer": "c) Exactly thrice",
            "trap": "خد بالك: P0 هيطبع 3 مرات بالظبط، وبعدها هيتعلق (block) للأبد لأن P1 و P2 خلصوا. لو حسبت الـ loop إنه مالوش نهاية هتغلط: الـ loop مفتوح بس الـ semaphore هو اللي بيوقفه.",
            "q": "تلات عمليات وتلات semaphores، والابتدائي S0=1 و S1=0 و S2=0. P0 هيطبع '0' كام مرة؟"
        },
        {
            "n": 10,
            "qEn": "10- Two processes, P1 and P2, need to access a critical section of code. Consider the following synchronization construct used by the processes. Here, w1 and w2 are shared variables, which are initialized to false. Which one is TRUE about the given construct?\nProcess P1: { while(true) { w1 = true; while(w2 == true); Critical section; w1 = false; } }\nProcess P2: { while(true) { w2 = true; while(w1 == true); Critical section; w2 = false; } }\na. It does not ensure mutual exclusion\nb. It does not ensure bounded waiting\nc. It requires that processes enter the critical section in strict alternation\nd. It does not prevent deadlocks, but ensures mutual exclusion",
            "qWant": "العملية P1 بترفع علمها وتستنى علم التانية يقل، والعكس. إيه الصح عن البناء ده؟",
            "qGiven": [
                "w1 = w2 = false initially",
                "P1: w1 = true; while(w2 == true); CS; w1 = false;",
                "P2: w2 = true; while(w1 == true); CS; w2 = false;"
            ],
            "idea": "Try to break it: first check whether both processes can be inside at once, then check what happens when both raise their flags at the same moment.",
            "steps": [
                "Can both be inside? To enter, P1 needs w2 == false and P2 needs w1 == false. If P1 is inside, w1 is true, so P2 is stuck in its while loop. Mutual exclusion holds.",
                "Now the bad case: P1 sets w1 = true and P2 sets w2 = true before either checks the other's flag. Each one then waits for the other's flag to drop, and neither drops it. Both spin forever.",
                "That is a deadlock, and it is not bounded waiting or strict alternation, it is a full stop.",
                "So the construct ensures mutual exclusion but does not prevent deadlock."
            ],
            "answer": "d) It does not prevent deadlocks, but ensures mutual exclusion",
            "trap": "خد بالك: mutual exclusion لوحدها مش كفاية. البناء ده بيمنع الاتنين يدخلوا مع بعض، بس بيسيب احتمال إنهم يقفوا للأبد لو رفعوا العلمين في نفس اللحظة. الحل الصح بيحتاج إن العلم يترفع ويختبر في خطوة واحدة (زي TestAndSet).",
            "q": "العملية P1 بترفع علمها وتستنى علم التانية يقل، والعكس. إيه الصح عن البناء ده؟"
        },
        {
            "n": 11,
            "qEn": "11- Consider the methods used by processes P1 and P2 for accessing their critical sections whenever needed, as given below. The initial values of shared boolean variables S1 and S2 are randomly assigned.\nProcess P1: { while(S1 == S2); Critical section; S1 = S2; }\nProcess P2: { while(S1 != S2); Critical section; S2 = not(S1); }\nWhich one of the following statements is TRUE about the above construct?\na) It does not ensure mutual exclusion\nb) It does not ensure bounded waiting\nc) It requires that processes enter the critical section in strict alternation\nd) It does not prevent deadlocks but ensures mutual exclusion",
            "qWant": "P1 بتستنى لحد ما S1 يساوي S2، وP2 بتستنى لحد ما يختلفوا، وبعد الـ critical section كل واحدة بتقلب القيمة. إيه الصح؟",
            "qGiven": [
                "S1 and S2 start with random values",
                "P1: while(S1 == S2); CS; S1 = S2;",
                "P2: while(S1 != S2); CS; S2 = not(S1);"
            ],
            "idea": "Follow the values through one full round. The two conditions are complementary, so exactly one process can be inside at any time, and the flags force them to take turns.",
            "steps": [
                "Assume S1 == S2 at the start. P2's condition (S1 != S2) is false, so P2 may enter, while P1 is stuck in its loop.",
                "When P2 finishes it sets S2 = not(S1), so now S1 != S2. P1's condition becomes false and P1 enters; P2 is now the one waiting.",
                "So the two processes alternate, one after the other, and mutual exclusion holds.",
                "Bounded waiting also holds, because the other process cannot enter twice in a row: after its turn the condition flips against it.",
                "The construct therefore forces strict alternation."
            ],
            "answer": "c) It requires that processes enter the critical section in strict alternation",
            "trap": "خد بالك: strict alternation عيب مش ميزة في الحياة الحقيقية. لو P1 محتاجة الـ critical section مرتين ورا بعض، مش هتقدر، لأنها لازم تستنى P2 تدخل مرة الأول. ده اسمه مشكلة إن العملية البطيئة بتعطّل السريعة.",
            "q": "P1 بتستنى لحد ما S1 يساوي S2، وP2 بتستنى لحد ما يختلفوا، وبعد الـ critical section كل واحدة بتقلب القيمة. إيه الصح؟"
        },
        {
            "n": 12,
            "qEn": "12- Concurrent access to shared data may result in ____________\na) data consistency\nb) data insecurity\nc) data inconsistency\nd) none of the mentioned",
            "qWant": "الوصول المتزامن للبيانات المشتركة ممكن يؤدي لإيه؟",
            "qGiven": [
                "Choices: a. data consistency   b. data insecurity   c. data inconsistency   d. none of the mentioned"
            ],
            "idea": "Concurrency without synchronisation damages the data, so the answer must name the damage, not the healthy state.",
            "steps": [
                "Data consistency is the good state; concurrent access is what destroys it.",
                "Data insecurity is not a term used for this problem.",
                "The result of unsynchronised concurrent access is data inconsistency: the values no longer match what the program expects.",
                "So the answer is c."
            ],
            "answer": "c) data inconsistency",
            "trap": "خد بالك: السؤال بيقول \"may result in\" يعني بيسأل عن النتيجة الوحشة. data consistency هي الحالة السليمة اللي بنحميها، مش النتيجة.",
            "q": "الوصول المتزامن للبيانات المشتركة ممكن يؤدي لإيه؟"
        },
        {
            "n": 13,
            "qEn": "13- All processes share a semaphore variable mutex, initialized to 1. Each process must execute wait(mutex) before entering the critical section and signal(mutex) afterward. Suppose a process executes in the following manner:\nsignal(mutex);\n.....\ncritical section\n.....\nwait(mutex);\nIn this situation:\na) a deadlock will occur\nb) processes will starve to enter critical section\nc) several processes maybe executing in their critical section\nd) all of the mentioned",
            "qWant": "العملية بتعمل signal قبل الـ critical section و wait بعدها، يعني عكست الترتيب. إيه اللي هيحصل؟",
            "qGiven": [
                "mutex = 1 initially",
                "Wrong order used by the process: signal(mutex); ... CS ... wait(mutex);"
            ],
            "idea": "Trace the semaphore value with the operations reversed. The signal lets someone else in, and the wait at the end takes a permit instead of releasing one.",
            "steps": [
                "signal(mutex) first increments the value to 2, so the semaphore now admits two processes instead of one.",
                "The process enters the critical section, and another process can pass its own wait(mutex) at the same time because the value is still positive.",
                "The wait(mutex) at the end does not release anything; it consumes a permit, so the count drifts and several processes end up inside together.",
                "Mutual exclusion is lost, but nothing deadlocks and nobody starves as a direct result.",
                "So the answer is c."
            ],
            "answer": "c) several processes maybe executing in their critical section",
            "trap": "خد بالك: الترتيب هو كل حاجة: wait قبل الـ CS و signal بعدها. لو عكستهم، الـ semaphore بيسمح لأكتر من عملية تدخل، ومش هتحصل deadlock ولا starvation، هتخسر mutual exclusion بس.",
            "q": "العملية بتعمل signal قبل الـ critical section و wait بعدها، يعني عكست الترتيب. إيه اللي هيحصل؟"
        },
        {
            "n": 14,
            "qEn": "5.6. Consider the following processes P1 and P2 that update the value of the shared variables, x and y, as follows:\nProcess P1: (performs the operations: x := x * y ; y ++)\nLOAD R1, X\nLOAD R2, Y\nMUL R1, R2\nSTORE X, R1\nINC R2\nSTORE Y, R2\nProcess P2: (performs the operations: x ++ ; y := x * y)\nLOAD R3, X\nINC R3\nLOAD R4, Y\nMUL R4, R3\nSTORE X, R3\nSTORE Y, R4\nAssume that the initial values of x and y are 2 and 3 respectively. P1 enters the system first and so it is required that the output is equivalent to a serial execution of P1 followed by P2. The scheduler in the uniprocessor system implements a pseudo-parallel execution of these two concurrent processes by interleaving their instructions without restricting the order of the interleaving.\na. If the processes P1 and P2 had executed serially, what would the values of x and y have been after the execution of both processes?\nb. Write an interleaved concurrent schedule that gives the same output as a serial schedule.\nc. Write an interleaved concurrent schedule that gives an output that is different from that of a serial schedule.",
            "qWant": "x و y بيتشاركوا بين عمليتين. احسب النتيجة لو P1 ثم P2 بالترتيب، واكتب interleaving بيطلع نفس النتيجة، وواحد تاني بيطلع نتيجة مختلفة.",
            "qGiven": [
                "Initial values: x = 2, y = 3",
                "P1: LOAD R1,X | LOAD R2,Y | MUL R1,R2 | STORE X,R1 | INC R2 | STORE Y,R2   (x = x*y, then y++)",
                "P2: LOAD R3,X | INC R3 | LOAD R4,Y | MUL R4,R3 | STORE X,R3 | STORE Y,R4   (x++, then y = x*y)",
                "Uniprocessor: one instruction at a time, any interleaving allowed"
            ],
            "idea": "The shared variables only change at the STORE instructions, so the whole question is which loads read a value before or after another process's store.",
            "steps": [
                "(a) Serial P1 then P2. P1: R1 = 2, R2 = 3, R1 = 6, x = 6, R2 = 4, y = 4. P2: R3 = 6, R3 = 7, R4 = 4, R4 = 28, x = 7, y = 28. So x = 7 and y = 28.",
                "(b) Same output needs P2's two loads to happen after P1's two stores. One interleaving that does it: P1's LOAD R1,X, LOAD R2,Y, MUL R1,R2, STORE X,R1, then P2's LOAD R3,X (reads 6) and INC R3 (7), then P1's INC R2 (4) and STORE Y,R2 (y = 4), then P2's LOAD R4,Y (reads 4), MUL R4,R3 (28), STORE X,R3 (7) and STORE Y,R4 (28). Final x = 7, y = 28, the same as serial.",
                "(c) A different output: P1's LOAD R1,X (2), then P2's LOAD R3,X (2) and INC R3 (3), then P1's LOAD R2,Y (3), then P2's LOAD R4,Y (3), then P1's MUL R1,R2 (6) and STORE X,R1 (6), then P2's MUL R4,R3 (9) and STORE X,R3 (9), then P1's INC R2 (4) and STORE Y,R2 (4), then P2's STORE Y,R4 (9). Final x = 9, y = 9, which is neither serial result."
            ],
            "answer": "(a) Serial P1 then P2 gives x = 7 and y = 28.\n(b) Interleave P1's first four instructions, then P2's LOAD R3,X and INC R3, then P1's INC R2 and STORE Y,R2, then the rest of P2. Output x = 7, y = 28.\n(c) Interleave so that both processes load x while it is still 2 and both load y while it is still 3, then let P2 store last: output x = 9, y = 9.\nThe sheet prints only the question for this one, with no answer.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Schedule",
                        "x",
                        "y",
                        "Why"
                    ],
                    "rows": [
                        [
                            "P1 then P2 (serial)",
                            "7",
                            "28",
                            "each process sees the other's stores"
                        ],
                        [
                            "Interleaving in (b)",
                            "7",
                            "28",
                            "same stores, different instruction order"
                        ],
                        [
                            "Interleaving in (c)",
                            "9",
                            "9",
                            "both loaded the old values, P2 stored last"
                        ],
                        [
                            "P2 then P1 (serial)",
                            "27",
                            "10",
                            "the other serial order, for comparison"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Results"
                }
            ],
            "trap": "خد بالك: السؤال بيقول إن المطلوب serial P1 ثم P2، لكن الترتيب التاني (P2 ثم P1) بيدي 27 و 10. لو الشيت أو الدكتور سأل عن \"serial schedule\" من غير ما يحدد الترتيب، لازم تحدد أنهي واحد، لأن الاتنين serial ونتايجهم مختلفة.",
            "q": "x و y بيتشاركوا بين عمليتين. احسب النتيجة لو P1 ثم P2 بالترتيب، واكتب interleaving بيطلع نفس النتيجة، وواحد تاني بيطلع نتيجة مختلفة."
        },
        {
            "n": 15,
            "qEn": "5.7. Consider the following program:\nconst int n = 50;\nint tally;\nvoid total()\n{\n    int count;\n    for (count = 1; count <= n; count++) {\n        tally++;\n    }\n}\nvoid main()\n{\n    tally = 0;\n    parbegin (total(), total());\n    write (tally);\n}\na. Determine the proper lower bound and upper bound on the final value of the shared variable tally output by this concurrent program. Assume processes can execute at any relative speed, and a value can only be incremented after it has been loaded into a register by a separate machine instruction.\nb. Suppose that an arbitrary number of these processes are permitted to execute in parallel under the assumptions of part (a). What effect will this modification have on the range of final values of tally?",
            "qWant": "البرنامج بيعمل tally++ خمسين مرة في عمليتين متوازيتين. احسب أقل وأكبر قيمة ممكنة لـ tally، وبعدين لو خليت أي عدد من العمليات بيشتغلوا بالتوازي، المدى بيتغير إزاي؟",
            "qGiven": [
                "n = 50, tally starts at 0",
                "Two processes run total() in parallel, each doing 50 increments",
                "tally++ is three machine steps: load tally, increment the register, store tally",
                "Any relative speed and any interleaving is allowed"
            ],
            "idea": "The upper bound is easy: if nothing is lost, every increment lands. The lower bound is about lost updates: a store that overwrites another process's work.",
            "steps": [
                "Upper bound: the two processes run one after the other and nothing is lost, so tally = 50 + 50 = 100.",
                "Lower bound: A loads 0, increments its register to 1 but does not store. B then runs 49 complete increments, so tally becomes 49. A stores its 1, overwriting the 49. B now has one increment left: it loads 1, increments to 2, stores 2. A then runs its remaining 49 increments on top of that and ends at 50, and B's last store puts 2. Final value 2.",
                "So the range with two processes is 2 to 100.",
                "(b) With k processes, each doing 50 increments, the upper bound becomes 50 x k, because every increment can land.",
                "The lower bound stays 2 however many processes there are: the same trick works, one process's late store wipes out everybody else's work and the last store leaves 2."
            ],
            "answer": "a) Lower bound = 2, upper bound = 100. The sheet's own answer says exactly this and gives the six-step explanation for the lower bound.\nb) With an arbitrary number of processes k the upper bound becomes 50 x k, while the lower bound stays 2.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Processes in parallel",
                        "Lower bound",
                        "Upper bound"
                    ],
                    "rows": [
                        [
                            "2",
                            "2",
                            "100"
                        ],
                        [
                            "k",
                            "2",
                            "50 x k"
                        ]
                    ],
                    "ltr": true,
                    "caption": "Range of the final value of tally"
                }
            ],
            "trap": "خد بالك: الحد الأدنى بيفضل 2 مهما زودت عمليات، مش بيقل. اللي بيكبر هو الحد الأعلى بس. والسبب إن خسارة التحديثات مش بتتراكم للأبد: آخر store هو اللي بيحدد القيمة النهائية، وممكن يكون 2.",
            "q": "البرنامج بيعمل tally++ خمسين مرة في عمليتين متوازيتين. احسب أقل وأكبر قيمة ممكنة لـ tally، وبعدين لو خليت أي عدد من العمليات بيشتغلوا بالتوازي، المدى بيتغير إزاي؟"
        },
        {
            "n": 16,
            "qEn": "5.8. The following pair of processes share a common variable X. X is set to 5 before either process begins execution. As usual, statements within a process are executed sequentially, but statements in process A may execute in any order with respect to statements in process B.\nHow many different values of X are possible after both processes finish executing?\nProcess A: { 1: int Y; 2: Y = X x 2; 3: X = Y; }\nProcess B: { 4: int Z; 5: Z = X + 1; 6: X = Z; }",
            "qWant": "X بيبدأ بـ 5، وA بتضرب في 2 وB بتزيد 1. كام قيمة مختلفة ممكن X تاخدها بعد ما الاتنين يخلصوا؟",
            "qGiven": [
                "X = 5 before either process starts",
                "A: Y = X x 2, then X = Y",
                "B: Z = X + 1, then X = Z",
                "Statements inside a process keep their order; the two processes can interleave freely"
            ],
            "idea": "Each process reads X once and writes it once, so the result depends only on which value each one read and who writes last.",
            "steps": [
                "A then B: A reads 5, writes 10; B reads 10, writes 11. Result 11.",
                "B then A: B reads 5, writes 6; A reads 6, writes 12. Result 12.",
                "Both read the old X = 5, and B writes last: A computes 10, B computes 6, B's store lands last. Result 6.",
                "Both read the old X = 5, and A writes last: A computes 10, B computes 6, A's store lands last. Result 10.",
                "Can we get anything else? A store of 10 followed by a read of 10 gives 11; a store of 6 followed by a read of 6 gives 12. Those are the four cases, so four values."
            ],
            "answer": "4 different values: 6, 10, 11 and 12. This matches the sheet's own answer.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Order",
                        "X finally"
                    ],
                    "rows": [
                        [
                            "A reads 5, B reads 5, B stores last",
                            "6"
                        ],
                        [
                            "A reads 5, B reads 5, A stores last",
                            "10"
                        ],
                        [
                            "A then B (serial)",
                            "11"
                        ],
                        [
                            "B then A (serial)",
                            "12"
                        ]
                    ],
                    "ltr": true,
                    "caption": "The four possible values"
                }
            ],
            "trap": "خد بالك: عدد القيم مش 2 ولا 3. في حالتين الوسط (6 و 10) الاتنين بيقروا القيمة القديمة 5، والفرق بس مين بيخزن الأخير. لازم تعدّ الحالات بالشكل ده، مش بالترتيب الكامل للعمليات.",
            "q": "X بيبدأ بـ 5، وA بتضرب في 2 وB بتزيد 1. كام قيمة مختلفة ممكن X تاخدها بعد ما الاتنين يخلصوا؟"
        },
        {
            "n": 17,
            "qEn": "Q1: Semaphore Trace I\nT is set to 0 before either process begins execution and, as before, X is set to 5. Now, how many different values of X are possible after both processes finish executing?\nProcess A: { int Y; Y = X*2; X = Y; signal(T); }\nProcess B: { int Z; wait(T); Z = X+1; X = Z; }",
            "qWant": "T بتساوي 0 و X بتساوي 5، وفيه semaphore بين العمليتين. كام قيمة مختلفة ممكن X تاخدها؟",
            "qGiven": [
                "T = 0, X = 5 before either process starts",
                "A: Y = X*2, X = Y, signal(T)",
                "B: wait(T), Z = X+1, X = Z"
            ],
            "idea": "The semaphore puts an order on the two processes: B cannot read X until A has signalled, and A signals only after it has written X.",
            "steps": [
                "B starts with wait(T). T is 0, so B blocks immediately.",
                "A runs freely: Y = 5*2 = 10, X = 10, then signal(T) which wakes B.",
                "B now reads X = 10, computes Z = 11, and writes X = 11.",
                "There is no interleaving that changes this: B's read of X is always after A's store, and A's store always happens before its signal.",
                "So X has exactly one possible final value, 11."
            ],
            "answer": "1 value (X = 11). This matches the sheet's answer.",
            "trap": "خد بالك: في سؤال 5.8 من غير semaphore كانت القيم 4 (6, 10, 11, 12). الـ semaphore هو اللي قلّلها لقيمة واحدة، لأن الترتيب بقى محكوم. أي سؤال فيه wait/signal بيقلل عدد الحالات الممكنة، وممكن يخليها واحدة.",
            "q": "T بتساوي 0 و X بتساوي 5، وفيه semaphore بين العمليتين. كام قيمة مختلفة ممكن X تاخدها؟"
        },
        {
            "n": 18,
            "qEn": "Q2: Semaphore Trace II\nThe following is a set of three interacting processes that can access two shared semaphores:\nsemaphore U = 3;\nsemaphore V = 0;\n[Process 1]  L1: wait(U); type(\"C\"); signal(V); goto L1\n[Process 2]  L2: wait(V); type(\"A\"); type(\"B\"); signal(V); goto L2\n[Process 3]  L3: wait(V); type(\"D\"); goto L3\nmain() parbegin (process1, process2, process3);\nGive the answer to the following questions and explain your answer with trace. When answering the questions, assume that once execution begins, the processes will be allowed to run until all 3 processes are stuck in a wait() statement, at which point execution is halted.\n1) Assuming execution is eventually halted, how many C's are printed when the set of processes runs?\n2) Assuming execution is eventually halted, how many D's are printed when this set of processes runs?\n3) What is the smallest number of A's that might be printed when this set of processes runs?\n4) Is it possible for execution to be halted with either U or V having a non-zero value?",
            "qWant": "تلات عمليات واتنين semaphores، والتنفيذ بيقف لما التلاتة يتعلقوا في wait. احسب عدد C وعدد D وأقل عدد A، وهل ممكن التنفيذ يقف والـ semaphore مش صفر؟",
            "qGiven": [
                "U = 3, V = 0",
                "P1: loop { wait(U); type C; signal(V); }",
                "P2: loop { wait(V); type A; type B; signal(V); }",
                "P3: loop { wait(V); type D; }",
                "Execution halts when all three processes are blocked in a wait"
            ],
            "idea": "U has no signal anywhere, so P1 can run exactly U = 3 times and then it is stuck forever. V is fed by P1's three signals and drained by P3; P2 only passes a permit along.",
            "steps": [
                "U starts at 3 and only wait(U) touches it, so P1 passes 3 times: three C's, then U = 0 and the fourth wait(U) blocks it for good.",
                "Each of those three passes signals V, so V receives exactly three signals in total.",
                "P3's wait(V) consumes one permit each time and never gives it back, so if P3 always wins the race for the permit, it prints D three times. That is the maximum for D, and it is reached when P3 takes every permit.",
                "P2 also consumes a permit but signals it back immediately (wait(V) ... signal(V)), so P2 adds no permits and takes none away in the long run.",
                "Smallest number of A's: if P3 takes each permit as soon as it is available, P2 never gets past its wait(V) and prints nothing, so the answer is 0.",
                "At the halt, U = 0 by definition (P1 is blocked on it). V = 0 too: if V were positive, P3 could still run, and if P3 were blocked on V with V = 0 then nothing could be left to signal it."
            ],
            "answer": "A. Exactly 3 C's.  B. Exactly 3 D's.  C. Smallest number of A's = 0.  D. No, execution cannot halt with U or V non-zero.\nAll four match the sheet's answers.",
            "trap": "خد بالك: P2 هي اللي بتخدع. هي بتاخد permit من V وبترجّعه فورًا، فمش بتغيّر قيمة V، وعشان كده عدد D بيتحدد بعدد C بس. وأقل عدد A هو صفر، لأن P3 ممكن تاخد كل permit قبل P2.",
            "q": "تلات عمليات واتنين semaphores، والتنفيذ بيقف لما التلاتة يتعلقوا في wait. احسب عدد C وعدد D وأقل عدد A، وهل ممكن التنفيذ يقف والـ semaphore مش صفر؟"
        },
        {
            "n": 19,
            "qEn": "Q3: Semaphore Problem I [with solution]\nIn a tennis club, there are 3 courts. When a player arrives, he either wishes to play a single or double. Then he is assigned to a court and waits for the other players. When the number is complete in the court (2 or 4), the game starts. When the game is over (random time), the player exit and the court is free. 20 players arrived today. Write some code to organize access to the courts.",
            "qWant": "نادي تنس فيه 3 ملاعب، وكل لاعب عايز single (2 لاعبين) أو double (4). اكتب كود بالـ semaphores ينظّم الدخول والملاعب.",
            "qGiven": [
                "Courts: 3",
                "Players: 20, each picks single or double at random",
                "A single needs 2 players, a double needs 4",
                "Match time is random"
            ],
            "idea": "Two kinds of matching processes (Match_Single and Match_Double) collect players from two queues, take a court, run the match, then release the players and the court.",
            "steps": [
                "Each player draws its type under mutex1 and then signals its queue: signal(ready_single) or signal(ready_double), then waits on finished_single or finished_double for the match to end.",
                "Match_Single waits twice on ready_single to collect 2 players, then wait(court) to take one of the 3 courts, plays, then signals finished_single twice and signals court.",
                "Match_Double does the same with 4 players: four wait(ready_double), one wait(court), four signal(finished_double), signal(court).",
                "main starts three Match_Single and three Match_Double processes plus the 20 players in a parbegin.",
                "The sheet calls this the unfair solution because a player who picked single can be counted in a double match if the matching processes are not careful, and some players may wait a long time."
            ],
            "answer": "The sheet's own solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Semaphores: ready_single = 0, finished_single = 0, mutex1 = 1\n           ready_double = 0, finished_double = 0, court = 3\n\nPlayer()\n{\n  int type\n  wait(mutex1); type = random(1-2); signal(mutex1)\n  if (type == 1) { signal(ready_single); wait(finished_single); }\n  else            { signal(ready_double); wait(finished_double); }\n}\n\nMatch_Single()\n{\n  int cnt\n  while(true)\n  {\n    cnt = 0\n    while (cnt != 2) { wait(ready_single); cnt = cnt + 1 }\n    wait(court)\n    // start single-players match, then end it\n    while (cnt != 0) { signal(finished_single); cnt = cnt - 1 }\n    signal(court)\n  }\n}\n\nMatch_Double()   // same shape with 4 instead of 2\n{\n  int cnt\n  while(true)\n  {\n    cnt = 0\n    while (cnt != 4) { wait(ready_double); cnt = cnt + 1 }\n    wait(court)\n    // start double-players match, then end it\n    while (cnt != 0) { signal(finished_double); cnt = cnt - 1 }\n    signal(court)\n  }\n}\n\nmain() { parbegin Match_Single(), Match_Single(), Match_Single(),\n         Match_Double(), Match_Double(), Match_Double(),\n         Player(), Player(), ... (20 times) ... Player() parend }",
                    "caption": "The sheet's unfair solution"
                }
            ],
            "trap": "خد بالك: court = 3 هو counting semaphore للملاعب، وready/finished هما قنوات بين اللاعبين والـ matching processes. الشيت نفسه بيسميها unfair: اللاعب اللي طالب single ممكن يتجمع مع تلاتة تانيين في double، وممكن يفضل مستني فترة طويلة.",
            "q": "نادي تنس فيه 3 ملاعب، وكل لاعب عايز single (2 لاعبين) أو double (4). اكتب كود بالـ semaphores ينظّم الدخول والملاعب."
        },
        {
            "n": 20,
            "qEn": "Q4: Semaphore Problem II [with solution]\nWrite a program to simulate the FCFS CPU scheduling algorithm. There are 5 processes in the system. When a process arrived, it places both the number and the service time of it in the ready queue. Then, the OS kernel process should take the process from the ready queue (According to FCFS) and start executing it on the CPU. After finishing the execution, the process should be terminated. When there are no processes arrived yet, the OS kernel process should wait. (Hints: you should consider the fairness between processes. The process service time can be random from 5 - 20)",
            "qWant": "اكتب برنامج بالـ semaphores بيحاكي FCFS: 5 عمليات بتحط رقمها ووقت خدمتها في الطابور، والـ kernel بياخدها بالترتيب وينفذها.",
            "qGiven": [
                "Processes: 5",
                "Service time random 5-20",
                "Queue holds the process number and its service time",
                "Kernel takes the head of the queue, runs it, then terminates it",
                "Fairness must be respected"
            ],
            "idea": "Two semaphores do the work: mutex2 protects the queue, and ready counts the processes waiting in it. Each process then blocks on its own finished[num] until the kernel releases it.",
            "steps": [
                "Process(num) draws its service time under mutex1, then under mutex2 enqueues num and service, signals ready, and releases mutex2.",
                "The signal(ready) is what wakes the kernel; it happens inside the mutex so the queue is consistent when the kernel looks at it.",
                "The process then waits on finished[num], its own private semaphore.",
                "The kernel loops: wait(ready), take mutex2, dequeue the number and the time, release mutex2, execute the process, then signal(finished[p_num]).",
                "Fairness comes from the queue being FIFO and from the kernel taking exactly one process per wait(ready)."
            ],
            "answer": "The sheet's solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Semaphores: mutex1 = mutex2 = 1; ready = 0; finished[1..5] = 0\n\nProcess(num)\n{\n  int service\n  wait(mutex1); service = random(5-20); signal(mutex1)\n  wait(mutex2)\n     enqueue1(num); enqueue2(service)\n     signal(ready)\n  signal(mutex2)\n  wait(finished[num])\n}\n\nKernel()\n{\n  int p_num, p_time\n  while(true)\n  {\n     wait(ready)\n     wait(mutex2)\n        dequeue1(p_num); dequeue2(p_time)\n     signal(mutex2)\n     // execute the current process\n     signal(finished[p_num])\n  }\n}\n\nmain() { parbegin Kernel(), Process(1), Process(2), Process(3), Process(4), Process(5) parend }",
                    "caption": "The sheet's solution"
                }
            ],
            "trap": "خد بالك: signal(ready) جوه الـ mutex2 مش براها. لو سيبتها بره، الـ kernel ممكن تصحى وتلاقي الطابور لسه ما اتظبطش. والقاعدة العامة في كل مسائل الـ simulation: mutex لحماية البيانات المشتركة، وsemaphore تانية للعدّ أو للإشارة.",
            "q": "اكتب برنامج بالـ semaphores بيحاكي FCFS: 5 عمليات بتحط رقمها ووقت خدمتها في الطابور، والـ kernel بياخدها بالترتيب وينفذها."
        },
        {
            "n": 21,
            "qEn": "Q5: Semaphore Problem III [with solution]\nShow a pseudo code solution using Semaphores:\nA barbershop consists of a waiting room with n chairs, and the barber room containing the barber chair. If there are no customers to be served the barber goes to sleep. If a customer enters the barbershop and all chairs are occupied, then the customer leaves the shop. If the barber is busy, then the customer sits in one of the available free chairs. If the barber is asleep, the customer wakes the barber up. Your program should coordinate the barber and the customers. Use very clear comments.",
            "qWant": "حلاق عنده n كرسي في غرفة الانتظار وكرسي حلاقة واحد. اكتب كود بالـ semaphores ينسّق بين الحلاق والزباين، والزبون يمشي لو الكراسي مليانة.",
            "qGiven": [
                "Waiting room chairs: n (ChairsCnt = N)",
                "One barber chair",
                "Customers: 50 in the sheet's main",
                "If no free chair the customer leaves",
                "The customer wakes the barber if he is asleep"
            ],
            "idea": "ChairsCnt counts the free chairs, X protects it, and B_Chair is the single barber chair. Ready/Finished/Leave_B_Chair are the handshake between one customer and the barber.",
            "steps": [
                "The customer takes X, checks ChairsCnt > 0, decrements it and sets Enter = true; otherwise Enter stays false and he leaves.",
                "If he entered, he waits on B_Chair (only one customer can be in the barber chair), then under X gives his waiting chair back (ChairsCnt + 1), signals Ready to wake the barber, waits for Finished, and signals Leave_B_Chair.",
                "The barber loops: wait(Ready), cut the hair, signal(Finished), wait(Leave_B_Chair), then signal(B_Chair) so the next customer can sit.",
                "B_Chair is what keeps the barber chair exclusive; Leave_B_Chair is what stops the next customer from sitting before the previous one has actually left."
            ],
            "answer": "The sheet's solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Global Var: ChairsCnt = N\nSemaphores: X = 1 (protects ChairsCnt)\n            B_Chair = 1 (only one barber chair)\n            Ready = Finished = Leave_B_Chair = 0\n\nCustomer()\n{\n  bool Enter = false\n  wait(X)\n  if (ChairsCnt > 0) { ChairsCnt = ChairsCnt - 1; Enter = true }\n  signal(X)\n\n  if (Enter)\n  {\n     wait(B_Chair)\n     wait(X); ChairsCnt = ChairsCnt + 1; signal(X)\n     signal(Ready)\n     wait(Finished)\n     signal(Leave_B_Chair)\n  }\n}\n\nBarber()\n{\n  while (true)\n  {\n     wait(Ready)\n     // CUT CUSTOMER'S HAIR\n     signal(Finished)\n     wait(Leave_B_Chair)\n     signal(B_Chair)\n  }\n}",
                    "caption": "The sheet's solution"
                }
            ],
            "trap": "خد بالك: الزبون بيرجّع كرسي الانتظار بمجرد ما يقعد على كرسي الحلاقة (ChairsCnt + 1)، مش بعد ما يخلص. لو رجّعته بعد الحلاقة، الحلاق هيشتغل على زبون واحد والكراسي هتفضل مشغولة من غير داعي.",
            "q": "حلاق عنده n كرسي في غرفة الانتظار وكرسي حلاقة واحد. اكتب كود بالـ semaphores ينسّق بين الحلاق والزباين، والزبون يمشي لو الكراسي مليانة."
        },
        {
            "n": 22,
            "qEn": "Q6: Semaphore Problem IV [with solution]\nWrite a program to simulate the dynamic partitioning memory management algorithm. The memory size equal 128 MB. There are 8 processes in the system. When a process arrived, it places both the number and the size of it in the ready queue. Then, the OS kernel process should take the process from the ready queue (According to FCFS) and place it in the memory if there is free space to it. If there is no free space, then the OS process should keep checking the memory size until the required free space is available. After the process finished, it free the memory (by itself) that it was occupied (i.e. adding the occupied space to the free memory space). When there are no processes arrived yet, the OS kernel process should wait. (Hints: you should consider the fairness between processes. The process size can be random from 1 - 32 MB)",
            "qWant": "نفس فكرة الـ FCFS بس مع ذاكرة 128 ميجا و8 عمليات: الـ kernel بيحجز مساحة لو فيه مكان، ويفضل يستنى لو مفيش، والعملية بترجّع المساحة لما تخلص.",
            "qGiven": [
                "Memory = 128 MB",
                "Processes: 8",
                "Process size random 1-32 MB",
                "Kernel keeps checking until the space is available",
                "The process frees its own memory when it finishes"
            ],
            "idea": "The same two queue semaphores as the FCFS simulation, plus mutex3 guarding mem_size, and the kernel spins on mem_size until the request fits.",
            "steps": [
                "Process(num) draws its size under mutex1, enqueues num and size under mutex2, signals ready, then waits on finished[num].",
                "The kernel waits for ready, dequeues the pair, then loops with placed = false: under mutex3 it checks mem_size >= p_size, and if it fits it subtracts and sets placed = true.",
                "Only when placed is true does the kernel signal finished[p_num], so the process starts running only after its memory is reserved.",
                "When the process finishes it takes mutex3 and adds its size back to mem_size, which is what lets a waiting request succeed later.",
                "Fairness: FCFS on the queue, one process per wait(ready)."
            ],
            "answer": "The sheet's solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Global Var: queue1, queue2, mem_size\nSemaphores: mutex1 = mutex2 = mutex3 = 1; ready = 0; finished[1..8] = 0\n\nProcess(num)\n{\n  int size\n  wait(mutex1); size = random(1-32); signal(mutex1)\n  wait(mutex2)\n     enqueue1(num); enqueue2(size); signal(ready)\n  signal(mutex2)\n  wait(finished[num])\n  wait(mutex3); mem_size = mem_size + size; signal(mutex3)\n}\n\nKernel()\n{\n  int p_num, p_size; bool placed\n  while(true)\n  {\n     wait(ready)\n     wait(mutex2); dequeue1(p_num); dequeue2(p_size); signal(mutex2)\n     placed = false\n     while (not placed)\n     {\n        wait(mutex3)\n           if (mem_size >= p_size) { mem_size = mem_size - p_size; placed = true }\n        signal(mutex3)\n     }\n     signal(finished[p_num])\n  }\n}\n\nmain() { mem_size = 128; parbegin Kernel(), Process(1) ... Process(8) parend }",
                    "caption": "The sheet's solution"
                }
            ],
            "trap": "خد بالك: mem_size هو المتغير المشترك، وعشان كده كل قراءة أو تعديل ليه لازم يكون جوه mutex3. والـ kernel بتلف في while (not placed) من غير ما تسيب المعالج، فممكن تاكل CPU كتير، بس ده اللي الشيت طلبه (keep checking).",
            "q": "نفس فكرة الـ FCFS بس مع ذاكرة 128 ميجا و8 عمليات: الـ kernel بيحجز مساحة لو فيه مكان، ويفضل يستنى لو مفيش، والعملية بترجّع المساحة لما تخلص."
        },
        {
            "n": 23,
            "qEn": "Q7: Semaphore Problem V [with solution]\nA shop has 4 sales persons. Each customer entering will need the attention of two sales persons to finish his business. He will then (after finishing his business) go to pay at the cashier desk where one of the 4 sales persons will take his money (no need to generate a receipt). There is no waiting area, and a customer only enters if he can be attended to. There are ten customers waiting at the door. Write some pseudo-code using semaphores to simulate this shop. Please show clearly what each semaphore is used for and what each process represents. You do not need to consider fairness.",
            "qWant": "محل فيه 4 بيّاعين، وكل زبون محتاج اتنين منهم، وبعد كده يدفع عند الكاشير اللي هو واحد من الأربعة. مفيش منطقة انتظار. اكتب الكود بالـ semaphores.",
            "qGiven": [
                "Sales persons: 4",
                "Each customer needs 2 sales persons at the same time",
                "Payment needs 1 of the 4 sales persons as cashier",
                "Customers: 10",
                "No waiting area"
            ],
            "idea": "SalesCnt counts the free sales persons. A customer takes 2 of them, does his business, gives them back, then waits his turn at the cashier, which also needs one of the four.",
            "steps": [
                "Customer loops until it can take two: under X it checks SalesCnt >= 2, subtracts 2 and sets Enter = true.",
                "If he entered, he signals Ready, waits for Finished, then under X adds 2 back to SalesCnt and signals LeavePerson twice (once per sales person).",
                "Then he signals Pay and waits his turn at the cashier.",
                "Service (2 instances) waits for Ready, signals RequestPerson twice, waits for PersonAvailable twice, serves the customer, then signals Finished.",
                "SalesPerson (4 instances) waits RequestPerson, waits Coord (only 4 persons exist, so at most 4 can be busy), signals PersonAvailable, waits LeavePerson and signals Coord.",
                "Cashier (1 instance) waits Pay, waits Coord, takes the money, signals Coord."
            ],
            "answer": "The sheet's solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Global Var: SalesCnt = 4\nSemaphores: X = 1 (protects SalesCnt)\n            Coord = 4 (5 jobs, only 4 persons)\n            Ready = Finished = RequestPerson = PersonAvailable = LeavePerson = Pay = 0\n\nCustomer()\n{\n  bool Enter = false\n  while (not Enter)\n  {\n     wait(X)\n     if (SalesCnt >= 2) { SalesCnt = SalesCnt - 2; Enter = true }\n     else Enter = false\n     signal(X)\n\n     if (Enter)\n     {\n        signal(Ready)\n        wait(Finished)\n        wait(X)\n           SalesCnt = SalesCnt + 2\n           signal(LeavePerson); signal(LeavePerson)\n        signal(X)\n        signal(Pay)\n     }\n  }\n}\n\nService()\n{\n  while (true)\n  {\n     wait(Ready)\n     signal(RequestPerson); wait(PersonAvailable)\n     signal(RequestPerson); wait(PersonAvailable)\n     // SERVE THE CUSTOMER\n     signal(Finished)\n  }\n}\n\nSalesPerson()\n{\n  while(true)\n  {\n     wait(RequestPerson); wait(Coord); signal(PersonAvailable)\n     wait(LeavePerson); signal(Coord)\n  }\n}\n\nCashier()\n{\n  while(true) { wait(Pay); wait(Coord); /* ACCEPT PAY */ signal(Coord) }\n}",
                    "caption": "The sheet's solution"
                }
            ],
            "trap": "خد بالك: Coord = 4 مش 5، لأن الشغل كله بيتعمل بـ 4 أشخاص بس، والكاشير واحد منهم. ولاحظ إن الزبون بيرجّع الاتنين SalesCnt + 2 وبعدها بيستنى الكاشير، مش بيدفع وهو لسه محتجز البيّاعين.",
            "q": "محل فيه 4 بيّاعين، وكل زبون محتاج اتنين منهم، وبعد كده يدفع عند الكاشير اللي هو واحد من الأربعة. مفيش منطقة انتظار. اكتب الكود بالـ semaphores."
        },
        {
            "n": 24,
            "qEn": "Q8: Semaphore Problem VI [with solution]\nUse semaphores to implement the shown dependence graph.\nThe graph: S0 at the top; S0 -> S1 and S0 -> S2; S1 -> S3 and S1 -> S4; S2 -> S4 and S2 -> S5; S3 -> S6; S4 -> S6; S5 -> S6; S6 at the bottom.",
            "qWant": "اكتب الـ semaphores اللي بتنفذ الـ dependence graph ده، بحيث كل عقدة تستنى اللي قبلها.",
            "qGiven": [
                "Nodes: S0 to S6",
                "Edges: S0->S1, S0->S2, S1->S3, S1->S4, S2->S4, S2->S5, S3->S6, S4->S6, S5->S6"
            ],
            "idea": "One semaphore per edge, starting at 0. Every node waits on all the semaphores of its incoming edges and signals all the semaphores of its outgoing edges.",
            "steps": [
                "Count the edges: nine of them, so nine semaphores, all initialised to 0.",
                "S0 has no incoming edges, so it just runs and signals Sem01 and Sem02.",
                "S1 waits Sem01, runs, then signals Sem13 and Sem14. S2 waits Sem02, runs, then signals Sem24 and Sem25.",
                "S3 waits Sem13. S4 waits Sem14 and Sem24 (both parents). S5 waits Sem25.",
                "S6 waits Sem36, Sem46 and Sem56, so it starts only after S3, S4 and S5 have all finished.",
                "A second solution uses fewer semaphores: Sem0, Sem1, Sem2, Sem6 with repeated signals, which is the same graph with less bookkeeping."
            ],
            "answer": "The sheet's normal solution, reproduced, plus its shorter version:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Normal solution\nSemaphores: Sem01 = Sem02 = Sem13 = Sem14 = Sem24 = Sem25 = Sem36 = Sem46 = Sem56 = 0\n\nS0 new:  S0 ; signal(Sem01) ; signal(Sem02)\nS1 new:  wait(Sem01) ; S1 ; signal(Sem13) ; signal(Sem14)\nS2 new:  wait(Sem02) ; S2 ; signal(Sem24) ; signal(Sem25)\nS3 new:  wait(Sem13) ; S3 ; signal(Sem36)\nS4 new:  wait(Sem14) ; wait(Sem24) ; S4 ; signal(Sem46)\nS5 new:  wait(Sem25) ; S5 ; signal(Sem56)\nS6 new:  wait(Sem36) ; wait(Sem46) ; wait(Sem56) ; S6",
                    "caption": "One semaphore per edge"
                },
                {
                    "k": "code",
                    "t": "Other solution with fewer semaphores\nSemaphores: Sem0 = Sem1 = Sem2 = Sem6 = 0\n\nS0 new:  S0 ; signal(Sem0) ; signal(Sem0)\nS1 new:  wait(Sem0) ; S1 ; signal(Sem1) ; signal(Sem1)\nS2 new:  wait(Sem0) ; S2 ; signal(Sem2) ; signal(Sem2)\nS3 new:  wait(Sem1) ; S3 ; signal(Sem6)\nS4 new:  wait(Sem1) ; wait(Sem2) ; S4 ; signal(Sem6)\nS5 new:  wait(Sem2) ; S5 ; signal(Sem6)\nS6 new:  wait(Sem6) ; wait(Sem6) ; wait(Sem6) ; S6",
                    "caption": "Four semaphores, signalled twice"
                }
            ],
            "trap": "خد بالك: عدد الـ wait في أي عقدة = عدد الأسهم الداخلة، وعدد الـ signal = عدد الأسهم الخارجة. لو غلطت في العدد، الترتيب هيتكسر أو العقدة هتستنى للأبد. S6 ليها تلات أسهم داخلة، فبتستنى تلات مرات.",
            "q": "اكتب الـ semaphores اللي بتنفذ الـ dependence graph ده، بحيث كل عقدة تستنى اللي قبلها."
        },
        {
            "n": 25,
            "qEn": "Q9: Semaphore Problem I [without solution]\nShow the precedence graph for the following sequential statements, and then show how semaphores can be used to realize the obtained concurrency:\nbegin\nS0: x := 6; y := 7; z := 9;\nS1: a := x + y;\nS2: b := y + z;\nS3: c := x + z;\nS4: m := a + b + c;\nend;",
            "qWant": "ارسم الـ precedence graph للجمل دي، وبعدين ورّي إزاي الـ semaphores بتنفذ نفس الترتيب.",
            "qGiven": [
                "S0: x := 6; y := 7; z := 9",
                "S1: a := x + y",
                "S2: b := y + z",
                "S3: c := x + z",
                "S4: m := a + b + c"
            ],
            "idea": "Two statements are connected only if one writes a variable the other reads. S1, S2 and S3 all read what S0 wrote, and S4 reads what all three wrote, so the graph is a diamond.",
            "steps": [
                "S0 writes x, y and z. S1 reads x and y, S2 reads y and z, S3 reads x and z, so each of them depends on S0.",
                "S4 reads a, b and c, which are written by S1, S2 and S3 respectively, so S4 depends on all three.",
                "There is no edge between S1, S2 and S3: they read different pairs and none of them writes what another reads. So they can run in parallel.",
                "The graph is therefore S0 -> S1, S0 -> S2, S0 -> S3, and S1 -> S4, S2 -> S4, S3 -> S4.",
                "With semaphores: one semaphore per edge, all starting at 0. S0 signals three times, each of S1, S2, S3 waits once and signals its own semaphore, and S4 waits three times."
            ],
            "answer": "Graph: S0 fans out to S1, S2, S3, and they fan back into S4.\nSemaphores: sem01 = sem02 = sem03 = sem14 = sem24 = sem34 = 0.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "S0 new:  x := 6; y := 7; z := 9;  signal(sem01); signal(sem02); signal(sem03)\nS1 new:  wait(sem01); a := x + y;   signal(sem14)\nS2 new:  wait(sem02); b := y + z;   signal(sem24)\nS3 new:  wait(sem03); c := x + z;   signal(sem34)\nS4 new:  wait(sem14); wait(sem24); wait(sem34); m := a + b + c",
                    "caption": "Solution with one semaphore per edge"
                }
            ],
            "trap": "خد بالك: الشيت كتب رقم S3 مرتين (S3 لكود c و S3 لكود m). الترقيم الصح S4 لكود m، وإلا الرسم هيبقى غلط. الـ precedence graph بيتبني على المتغيرات اللي بتتكتب وتتقرا، مش على ترتيب السطور.",
            "q": "ارسم الـ precedence graph للجمل دي، وبعدين ورّي إزاي الـ semaphores بتنفذ نفس الترتيب."
        },
        {
            "n": 26,
            "qEn": "Q10: Semaphore Problem II [without solution]\nWrite a pseudocode using semaphores to simulate the following problem? Ensure the fairness in your solution?\nJurassic Park consists of a dinosaur museum and a park for safari riding. There are m passengers and n single-passenger cars. Passengers wander around the museum for a while, then line up to take a ride in a safari car. When a car is available, it loads the one passenger it can hold and rides around the park for a random amount of time. If the n cars are all out riding passengers around, then a passenger who wants to ride waits; if a car is ready to load but there are no waiting passengers, then the car waits. Use semaphores to synchronize the m passenger processes and the n car processes.",
            "qWant": "حديقة فيها m زبون و n عربية، كل عربية بتشيل واحد. اكتب الكود بالـ semaphores مع ضمان الـ fairness.",
            "qGiven": [
                "Passengers: m",
                "Cars: n, one passenger each",
                "Ride time random",
                "A passenger waits if all cars are out",
                "A car waits if no passenger is waiting"
            ],
            "idea": "Two counting semaphores do all the work: one counts the free cars, the other counts the waiting passengers. A passenger takes a car permit and announces himself; the car waits for an announcement, loads, rides and then releases the car permit.",
            "steps": [
                "Semaphores: cars = n (free cars), waiting = 0 (passengers waiting to be loaded), boarded = 0 (a car has loaded its passenger), ride_over = 0.",
                "Passenger: wait(cars) blocks while all n cars are out. Then signal(waiting) to announce himself, wait(boarded) until a car loads him, and after the ride wait(ride_over) so he does not leave before the car stops.",
                "Car: wait(waiting) blocks while nobody is waiting. Then signal(boarded) to load the passenger, ride for a random time, signal(ride_over), and finally signal(cars) to make the car available again.",
                "Fairness comes from the semaphore queues being FIFO: passengers queue in arrival order on wait(cars) and on wait(waiting), so nobody is overtaken.",
                "Both blocking cases in the question are covered: all cars out means wait(cars) blocks the passenger, and no waiting passenger means wait(waiting) blocks the car."
            ],
            "answer": "Semaphores: cars = n, waiting = 0, boarded = 0, ride_over = 0.\nPassenger(): wait(cars); signal(waiting); wait(boarded); ride; wait(ride_over).\nCar(): wait(waiting); signal(boarded); ride(random); signal(ride_over); signal(cars).\nThe sheet gives no solution for this one, so this is derived.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "semaphore cars = n;      // free cars\nsemaphore waiting = 0;   // passengers waiting for a car\nsemaphore boarded = 0;   // the car has loaded its passenger\nsemaphore ride_over = 0; // the ride has finished\n\nPassenger()\n{\n  while (true)\n  {\n     wander_around_museum();\n     wait(cars);        // wait for a free car (blocks if all n are out)\n     signal(waiting);   // tell a car I am ready\n     wait(boarded);     // wait until the car loads me\n     // riding\n     wait(ride_over);   // wait until the ride ends\n  }\n}\n\nCar()\n{\n  while (true)\n  {\n     wait(waiting);     // wait for a passenger (blocks if nobody is waiting)\n     signal(boarded);   // load the passenger\n     ride_for_random_time();\n     signal(ride_over);\n     signal(cars);      // the car is free again\n  }\n}",
                    "caption": "Solution with two counting semaphores plus a two-way handshake"
                }
            ],
            "trap": "خد بالك: cars = n هو اللي بيمنع أكتر من n راكب في نفس الوقت، وwaiting هو اللي بيمنع العربية إنها تلف فاضية. لو خليت العربية تستنى على waiting من غير cars، الركاب هيبقوا أكتر من العربيات. والـ fairness جاية من إن طوابير الـ semaphore FIFO.",
            "q": "حديقة فيها m زبون و n عربية، كل عربية بتشيل واحد. اكتب الكود بالـ semaphores مع ضمان الـ fairness."
        },
        {
            "n": 27,
            "qEn": "Q11: Semaphore Problem III [without solution]\n5.15. Consider the following definition of semaphores:\nvoid semWait(s)\n{\n    if (s.count > 0) { s.count--; }\n    else { place this process in s.queue; block; }\n}\nvoid semSignal(s)\n{\n    if (there is at least one process blocked on semaphore s) { remove a process P from s.queue; place process P on ready list; }\n    else s.count++;\n}\nCompare this set of definitions with that of Figure 5.6. Note one difference: With the preceding definition, a semaphore can never take on a negative value. Is there any difference in the effect of the two sets of definitions when used in programs? That is, could you substitute one set for the other without altering the meaning of the program?",
            "qWant": "قارن تعريف الـ semaphore ده بالتعريف اللي بيسمح بقيمة سالبة. هل فيه فرق في تأثيرهم على البرنامج، وهل ينفع تبدل واحد بالتاني؟",
            "qGiven": [
                "semWait: if count > 0 then count-- else block in s.queue",
                "semSignal: if someone is blocked then wake one else count++",
                "The classic definition (Figure 5.6) allows a negative count, where the magnitude is the number of blocked processes"
            ],
            "idea": "Both definitions implement the same abstract object; the only thing that differs is where the blocked processes are counted, in the count itself or in a queue.",
            "steps": [
                "In the classic version, wait always decrements and the count may go negative; the negative value is the number of blocked processes.",
                "In this version, wait decrements only when the count is positive, and a blocked process is recorded in s.queue instead of in the count.",
                "Signal does the mirror image: the classic version increments and may wake someone; this version wakes a blocked process if there is one and increments otherwise.",
                "For a program that only calls semWait and semSignal, the two behave identically: the same processes proceed and the same processes block.",
                "The difference appears only if a program reads s.count directly, because then one version can show a negative number and the other never does."
            ],
            "answer": "No difference in effect. The two definitions are equivalent for any program that uses only wait and signal, so you can substitute one for the other without changing the meaning. The only observable difference is the value of the semaphore itself: the classic version can go negative (the magnitude is the number of waiters), while this version stays non-negative and keeps its waiters in a queue.\nThe sheet gives no answer for this one, so this is derived.",
            "trap": "خد بالك: الإجابة \"مفيش فرق\" مش معناها إن القيمة زي بعض. القيمة بتختلف (واحدة بتنزل تحت الصفر والتانية لأ)، لكن سلوك البرنامج واحد. لو السؤال بيسأل عن القيمة، فيه فرق؛ ولو بيسأل عن معنى البرنامج، مفيش فرق.",
            "q": "قارن تعريف الـ semaphore ده بالتعريف اللي بيسمح بقيمة سالبة. هل فيه فرق في تأثيرهم على البرنامج، وهل ينفع تبدل واحد بالتاني؟"
        },
        {
            "n": 28,
            "qEn": "Q12: Semaphore Problem IV [without solution]\n5.26. This problem demonstrates the use of semaphores to coordinate three types of processes. Santa Claus sleeps in his shop at the North Pole and can only be awakened by either (1) all nine reindeer being back from their vacation in the South Pacific, or (2) some of the elves having difficulties making toys; to allow Santa to get some sleep, the elves can only wake him when three of them have problems. When three elves are having their problems solved, any other elves wishing to visit Santa must wait for those elves to return. If Santa wakes up to find three elves waiting at his shop's door, along with the last reindeer having come back from the tropics, Santa has decided that the elves can wait until after Christmas, because it is more important to get his sleigh ready. (It is assumed the reindeer do not want to leave the tropics, and therefore they stay there until the last possible moment.) The last reindeer to arrive must get Santa while the others wait in a warming hut before being harnessed to the sleigh. Solve this problem using semaphores.",
            "qWant": "سانتا بينام ومحدش يصحيه غير لما التسعة رنة يرجعوا، أو تلاتة أقزام يكون عندهم مشكلة. حل بالـ semaphores مع مراعاة إن الرنة أولوية عن الأقزام.",
            "qGiven": [
                "Santa sleeps until: all 9 reindeer are back, or 3 elves have problems",
                "Only 3 elves can be with Santa at a time; other elves wait",
                "If both are ready, the reindeer win",
                "The last reindeer must get Santa; the others wait in the warming hut"
            ],
            "idea": "Two counters (reindeer, elves) guarded by one mutex, one semaphore for Santa to sleep on, and one semaphore per group to wait on while Santa does the work.",
            "steps": [
                "Semaphores: santaSem = 0 (Santa sleeps on it), reindeerSem = 0, elfSem = 0, mutex = 1. Counters: reindeer = 0, elves = 0.",
                "A reindeer arrives: lock mutex, reindeer++, and if reindeer == 9 signal(santaSem) to wake Santa, unlock, then wait(reindeerSem) in the warming hut.",
                "An elf arrives: lock mutex, elves++, and if elves == 3 signal(santaSem), unlock, then wait(elfSem) for help.",
                "Santa: wait(santaSem), then lock mutex and check the reindeer first. If reindeer == 9 he prepares the sleigh and signals reindeerSem nine times, which releases the nine reindeer from the hut.",
                "Only if the reindeer are not all back does he look at the elves: if elves == 3 he helps them and signals elfSem three times, so exactly those three elves return and other elves keep waiting.",
                "Checking the reindeer first is what implements the stated priority: when both are ready, the elves wait until after Christmas."
            ],
            "answer": "Semaphores: santaSem = 0, reindeerSem = 0, elfSem = 0, mutex = 1; counters reindeer = 0, elves = 0.\nThe last reindeer is the one that hits 9 and signals Santa, and it is released only by Santa's nine signals.\nThe sheet gives no solution for this one, so this is derived.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "semaphore santaSem = 0;   // Santa sleeps here\nsemaphore reindeerSem = 0; // reindeer wait in the warming hut\nsemaphore elfSem = 0;      // elves wait for help\nsemaphore mutex = 1;       // protects the two counters\nint reindeer = 0, elves = 0;\n\nSanta()\n{\n  while (true)\n  {\n     wait(santaSem);\n     wait(mutex);\n        if (reindeer == 9) { prepareSleigh(); for (i=1;i<=9;i++) signal(reindeerSem); }\n        else if (elves == 3) { helpElves(); for (i=1;i<=3;i++) signal(elfSem); }\n     signal(mutex);\n  }\n}\n\nReindeer()\n{\n  while (true)\n  {\n     wait(mutex); reindeer++;\n        if (reindeer == 9) signal(santaSem);\n     signal(mutex);\n     wait(reindeerSem);   // wait in the warming hut\n     getHitched();\n     wait(mutex); reindeer--; signal(mutex);\n  }\n}\n\nElf()\n{\n  while (true)\n  {\n     wait(mutex); elves++;\n        if (elves == 3) signal(santaSem);\n     signal(mutex);\n     wait(elfSem);        // wait for help\n     wait(mutex); elves--; signal(mutex);\n  }\n}",
                    "caption": "Solution with one sleep semaphore per group"
                }
            ],
            "trap": "خد بالك: ترتيب الفحص في Santa هو اللي بيحدد الأولوية. لو فحصت الأقزام الأول، هياخدوا سانتا قبل الرنة، وده عكس اللي المسألة قالته. وكمان الأقزام لازم يكونوا تلاتة بالظبط قبل ما يصحوا سانتا، والباقي يستنى بره.",
            "q": "سانتا بينام ومحدش يصحيه غير لما التسعة رنة يرجعوا، أو تلاتة أقزام يكون عندهم مشكلة. حل بالـ semaphores مع مراعاة إن الرنة أولوية عن الأقزام."
        },
        {
            "n": 29,
            "qEn": "Q1: Monitor Problem I [with solution]\nWrite a program using monitors to solve the following problem (your comments must be clear and short): Two processes, A and B, communicate continuously through a single space shared buffer. Process A produces a message in the buffer which is to be consumed by B. B then produces a reply to A in the buffer which is to be consumed by A. Write the pseudo code to implement such a scheme.",
            "qWant": "عمليتين A و B بيتبادلوا رسايل في buffer واحد. اكتب الحل بالـ monitor مع تعليقات قصيرة وواضحة.",
            "qGiven": [
                "One shared buffer of a single message",
                "A writes a message, B reads it and writes a reply, A reads the reply",
                "Use a monitor, not raw semaphores"
            ],
            "idea": "The monitor keeps two things: the buffer and who wrote last. A process may write only if it was not the last writer, and it may read only if it was not the last writer either, because a message is always for the other one.",
            "steps": [
                "The monitor M holds string b (the buffer), int lo (last operator, 0 for A and 1 for B) and a semaphore array turn[0..1].",
                "append(x, i): if lo != i, wait(turn[i]); then set lo = i, b = x, and signal(turn[1-i]) so the other process can go.",
                "take(x, i): if lo == i the last message is your own, so wait(turn[i]); then set lo = i and x = b.",
                "Process A: produce(x); append(x, 0); take(y, 0); consume(y). Process B: take(x, 1); consume(x); produce(y); append(y, 1).",
                "The condition lo == i in take is what forces the alternation: a process cannot consume the message it just produced."
            ],
            "answer": "The sheet's monitor solution, reproduced:",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "Monitor M\n{\n   string b          // buffer\n   int lo            // last operator\n   semaphore [0,1] turn\n\n   void append(x, i)\n   {\n      if (lo != i) wait(turn[i]);\n      lo = i;\n      b = x;\n      signal(turn[1-i]);   // after someone writes, the other one may read\n   }\n\n   void take(x, i)\n   {\n      if (lo == i)         // I wrote the last message, so it is not mine to consume\n         wait(turn[i]);\n      lo = i;\n      x = b;\n   }\n\n   { lo = 0; }             // initialisation\n}\n\nvoid A()\n{\n   while(true) { produce(x); append(x, 0); take(y, 0); consume(y); }\n}\n\nvoid B()\n{\n   while(true) { take(x, 1); consume(x); produce(y); append(y, 1); }\n}",
                    "caption": "The sheet's monitor solution"
                }
            ],
            "trap": "خد بالك: الفكرة كلها إن اللي كتب الرسالة ما يقدرش ياخدها. عشان كده الشرط في take هو lo == i (أنا اللي كتبت آخر رسالة) وفي append هو lo != i. لو عكست أي شرط منهم، العملية هتستهلك رسالتها هي نفسها.",
            "q": "عمليتين A و B بيتبادلوا رسايل في buffer واحد. اكتب الحل بالـ monitor مع تعليقات قصيرة وواضحة."
        }
    ]
};
