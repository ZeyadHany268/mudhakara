import type { Sheet } from './types';
import { S6_THIRD } from './sheetsS6b';

/**
 * Sheet 6 rebuilt from [6] SHEET - Concurrency.pdf (23 pages).
 * Question text, options, answers and every line of the sheet's own
 * solutions are the sheet's, kept verbatim. The Arabic lines are the
 * reading help: what the question is really asking, and the one rule it tests.
 */
export const S6: Sheet = {
    slug: 'concurrency',
    num: '6',
    titleAr: 'شيت 6: التزامن',
    titleEn: 'Sheet VI: Concurrency',
    source: 'ملف [6] SHEET - Concurrency.pdf (23 صفحة) من فولدر 3. Sheets في الدرايف',
    covers:
        'أربع أقسام: FIRST أسئلة عامة (13 سؤال MCQ وT/F بإجاباتها)، SECOND مسائل تزامن محلولة، THIRD اثنا عشر سؤال سيمافور (ثمانية محلولين وأربعة من غير حل في الشيت)، FOURTH سؤال مونيتور محلول.',
    problems: [
        // ---------------------------------------------------------------- FIRST
        {
            n: 1,
            q: 'القسم الأول — 1- A relationship between processes such that each has some part (critical section) which must not be executed while the critical section of another is being executed, is known as',
            qBlocks: [
                { k: 'ul', items: ['a. semaphore', 'b. multiprogramming', 'c. mutual exclusion', 'd. multitasking'] },
            ],
            idea: 'تعريف الاستبعاد المتبادل نفسه: عمليتين، كل واحدة ليها جزء ممنوع يتنفذ مع جزء التانية.',
            steps: ['الجزء الممنوع = critical section، والعلاقة اللي بتمنع التنفيذ المتزامن = mutual exclusion.'],
            answer: 'c. mutual exclusion',
        },
        {
            n: 2,
            q: 'القسم الأول — 2- Part of a program where the shared memory is accessed is called',
            qBlocks: [
                { k: 'ul', items: ['a. semaphores', 'b. directory', 'c. critical section', 'd. mutual exclusion'] },
            ],
            idea: 'الاسم على الجزء اللي بيلمس الذاكرة المشتركة، مش على الأداة اللي بتحميه.',
            steps: ['الجزء = critical section. السيمافور أداة، والاستبعاد المتبادل هو الخاصية.'],
            answer: 'c. critical section',
        },
        {
            n: 3,
            q: 'القسم الأول — 3- To avoid the race condition, the number of processes that may be simultaneously inside their critical section is',
            qBlocks: [
                { k: 'ul', items: ['a. 8', 'b. 1', 'c. 16', 'd. 0'] },
            ],
            idea: 'عدد العمليات المسموح لها في الجزء الحرج في نفس اللحظة.',
            steps: ['واحد بس. لو أكتر من واحد بقى فيه race condition.'],
            answer: 'b. 1',
        },
        {
            n: 4,
            q: 'القسم الأول — 4- The initial value of the semaphore that allows only one of the many processes to enter their critical sections, is',
            qBlocks: [
                { k: 'ul', items: ['a. 1', 'b. 8', 'c. 16', 'd. 0'] },
            ],
            idea: 'قيمة السيمافور الابتدائية اللي بتسمح لواحد بس.',
            steps: ['القيمة 1: أول wait بتنزّلها لصفر وتدخل، والتانية بتلاقيها صفر فتنقص لسالب وتتحجب.'],
            answer: 'a. 1',
        },
        {
            n: 5,
            q: 'القسم الأول — 5- A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called',
            qBlocks: [
                { k: 'ul', items: ['a. data consistency', 'b. race condition', 'c. aging', 'd. starvation'] },
            ],
            idea: 'لو النتيجة بتتغير حسب ترتيب الوصول، يبقى ده race condition.',
            steps: ['الترتيب هو اللي بيحدد النتيجة = race condition.'],
            answer: 'b. race condition',
        },
        {
            n: 6,
            q: 'القسم الأول — 6- Mutual exclusion implies that',
            qBlocks: [
                {
                    k: 'ul',
                    items: [
                        'a. if a process is executing in its critical section, then no other process must be executing in their critical sections',
                        'b. if a process is executing in its critical section, then other processes must be executing in their critical sections',
                        'c. if a process is executing in its critical section, then all the resources of the system must be blocked until it finishes execution',
                        'd. None of above',
                    ],
                },
            ],
            idea: 'الاستبعاد المتبادل بيمنع، مش بيوجب، ومش بيقفل موارد النظام كلها.',
            steps: ['a هي التعريف: مفيش عملية تانية جوه الجزء الحرج في نفس الوقت.'],
            answer: 'a',
        },
        {
            n: 7,
            q: 'القسم الأول — 7- The two atomic operations permissible on semaphores are',
            qBlocks: [
                { k: 'ul', items: ['a. Hold and Wait', 'b. Stop and Signal', 'c. Signal and Hold', 'd. Wait and Signal'] },
            ],
            idea: 'العمليتين الذريتين على السيمافور.',
            steps: ['wait (أو semWait) وsignal (أو semSignal)، وكل واحدة atomic.'],
            answer: 'd. Wait and Signal',
        },
        {
            n: 8,
            q: 'القسم الأول — 8- If the semaphore value is negative',
            qBlocks: [
                {
                    k: 'ul',
                    items: [
                        'a. its magnitude is the number of processes waiting on that semaphore',
                        'b. it is invalid',
                        'c. No operation can be further performed on it until the signal operation is performed on it',
                        'd. None the above',
                    ],
                },
            ],
            idea: 'القيمة السالبة معناها عدد المنتظرين، مش خطأ.',
            steps: ['لو القيمة -3 يبقى 3 عمليات محجوبة على السيمافور ده.'],
            answer: 'a',
        },
        {
            n: 9,
            q: 'القسم الأول — 9- The following program consists of 3 concurrent processes and 3 semaphores. The semaphores are initialized as S0 = 1, S1 = 0, S2 = 0. How many times will process P0 print \'0\'?',
            qBlocks: [
                {
                    k: 'code',
                    t: 'Process P0\n{\n     while(true)\n     {\n         wait(S0);\n         print \'0\';\n         signal(S1);\n         signal (S2);\n     }\n}\n\nProcess P1\n{\n     wait(S1);\n     signal (S0);\n}\n\nProcess P2\n{\n    wait(S2);\n    signal (S0);\n}',
                },
                { k: 'ul', items: ['a. At least twice', 'b. Exactly twice', 'c. Exactly thrice', 'd. Exactly once'] },
            ],
            idea: 'اتبع العدّادات: S0 هو اللي بيسمح لـ P0 تطبع، وP1 وP2 بيرجّعوه.',
            steps: [
                'P0 تاخد S0 (تبقى 0) وتطبع 0، وتدي S1 وS2 (يبقوا 1 و1).',
                'P1 تاخد S1 وترجّع S0، وP2 تاخد S2 وترجّع S0.',
                'P1 وP2 مش فيهم loop، فكل واحد بيشتغل مرة واحدة ويرجّع S0 مرة واحدة بس، فالطبعة التالتة هي آخر واحدة.',
            ],
            answer: 'c. Exactly thrice (الطبعة الأولى من S0 الابتدائي، والتانية والتالتة من signal بتاع P1 وP2).',
        },
        {
            n: 10,
            q: 'القسم الأول — 10- Two processes, P1 and P2, need to access a critical section of code. Consider the following synchronization construct used by the processes. Here, w1 and w2 are shared variables, which are initialized to false. Which one is TRUE about the given construct?',
            qBlocks: [
                {
                    k: 'code',
                    t: 'Process P1:                    Process P2:\n{                              {\n   while(true)                    while(true)\n   {                              {\n   w1 = true;                     w2 = true;\n   while(w2 == true);             while(w1 == true);\n   Critical section               Critical section\n   w1 = false;                    w2 = false;\n   }                              }\n}                              }',
                },
                {
                    k: 'ul',
                    items: [
                        'a. It does not ensure mutual exclusion',
                        'b. It does not ensure bounded waiting',
                        'c. It requires that processes enter the critical section in strict alternation',
                        'd. It does not prevent deadlocks, but ensures mutual exclusion',
                    ],
                },
            ],
            idea: 'كل واحد بيعلّم على نفسه وبعدين يستنى التاني يفضى. لو الاتنين علّموا في نفس اللحظة، كل واحد بيستنى التاني.',
            steps: [
                'الاستبعاد المتبادل مضمون: مفيش واحد بيدخل غير لما يتأكد إن علم التاني false.',
                'لكن لو الاتنين حطوا true قبل أي واحد يشوف التاني، كل واحد بيلف في while للأبد = deadlock.',
            ],
            answer: 'd. It does not prevent deadlocks, but ensures mutual exclusion',
        },
        {
            n: 11,
            q: 'القسم الأول — 11- Consider the methods used by processes P1 and P2 for accessing their critical sections whenever needed, as given below. The initial values of shared boolean variables S1 and S2 are randomly assigned. Which one of the following statements is TRUE about the above construct?',
            qBlocks: [
                {
                    k: 'code',
                    t: 'Process P1:                    Process P2:\n{                              {\n   while(S1==S2);                 while(S1 != S2);\n      Critical section               Critical section\n    S1 = S2;                       S2 = not(S1);\n}                              }',
                },
                {
                    k: 'ul',
                    items: [
                        'a. It does not ensure mutual exclusion',
                        'b. It does not ensure bounded waiting',
                        'c. It requires that processes enter the critical section in strict alternation',
                        'd. It does not prevent deadlocks but ensures mutual exclusion',
                    ],
                },
            ],
            idea: 'ده تركيب «الدور» (turn): كل واحد بيقلب المتغير عشان يدي الدور للتاني.',
            steps: [
                'الدخول بالتناوب: بعد ما P1 تخرج بتحط S1 = S2، فبتخلي P2 هي اللي تقدر تدخل.',
                'الاستبعاد المتبادل مضمون، والجمود مستبعد، لكن من غير تناوب صريح مفيش تنفيذ.',
            ],
            answer: 'c. It requires that processes enter the critical section in strict alternation',
        },
        {
            n: 12,
            q: 'القسم الأول — 12- Concurrent access to shared data may result in',
            qBlocks: [
                { k: 'ul', items: ['a. data consistency', 'b. data insecurity', 'c. data inconsistency', 'd. none of the mentioned'] },
            ],
            idea: 'الوصول المتزامن بلا حماية بيكسر اتساق البيانات.',
            steps: ['لو عمليتين كتبوا فوق بعض، القيمة النهائية مش متسقة = data inconsistency.'],
            answer: 'c. data inconsistency',
        },
        {
            n: 13,
            q: 'القسم الأول — 13- All processes share a semaphore variable mutex, initialized to 1. Each process must execute wait(mutex) before entering the critical section and signal(mutex) afterward. Suppose a process executes in the following manner: signal(mutex); ….. critical section ….. wait(mutex). In this situation:',
            qBlocks: [
                {
                    k: 'code',
                    t: 'signal(mutex);\n.....\ncritical section\n.....\nwait(mutex);',
                },
                {
                    k: 'ul',
                    items: [
                        'a. a deadlock will occur',
                        'b. processes will starve to enter critical section',
                        'c. several processes maybe executing in their critical section',
                        'd. all of the mentioned',
                    ],
                },
            ],
            idea: 'الترتيب مقلوب: signal قبل الدخول وwait بعده.',
            steps: [
                'الـ signal بتزوّد العدّاد قبل الجزء الحرج، فالسيمافور بيكبر ومش بينزل لصفر.',
                'الـ wait اللي بعد الجزء الحرج بتنقص، بس مفيش حماية أثناء الدخول = أكتر من عملية جوه في نفس الوقت.',
            ],
            answer: 'c. several processes maybe executing in their critical section',
        },

        // --------------------------------------------------------------- SECOND
        {
            n: 14,
            q: 'القسم التاني — سؤال 1 (5.6): Consider the following processes P1 and P2 that update the value of the shared variables, x and y, as follows. Assume that the initial values of x and y are 2 and 3 respectively. P1 enters the system first and so it is required that the output is equivalent to a serial execution of P1 followed by P2. The scheduler implements a pseudo-parallel execution of these two concurrent processes by interleaving their instructions without restricting the order of the interleaving. a. If the processes P1 and P2 had executed serially, what would the values of x and y have been after the execution of both processes? b. Write an interleaved concurrent schedule that gives the same output as a serial schedule. c. Write an interleaved concurrent schedule that gives an output that is different from that of a serial schedule.',
            qBlocks: [
                {
                    k: 'code',
                    t: 'Process P1 :                    Process P2 :\n(  performs the operations:     (  performs the operations:\n     x := x * y                     x ++\n     y ++                           y := x * y\n)                               )\nLOAD R1, X                      LOAD R3, X\nLOAD R2, Y                      INC R3\nMUL R1, R2                      LOAD R4, Y\nSTORE X, R1                     MUL R4, R3\nINC R2                          STORE X, R3\nSTORE Y, R2                     STORE Y, R4',
                },
            ],
            idea: 'كل عملية بتتنفذ على مستوى التعليمات، فالتداخل بيغيّر النتيجة. المطلوب تلات حاجات: الترتيب المتسلسل، تداخل بيعطي نفس النتيجة، وتداخل بيعطي نتيجة مختلفة.',
            steps: [
                'الترتيب المتسلسل: P1 الأول (x = 2×3 = 6، y = 3+1 = 4)، وبعدها P2 (x = 6+1 = 7، y = 7×6 = 42).',
                'تداخل بنفس النتيجة: خلّي كل تعليمات P1 تخلص قبل أي تعليمة من P2، أو العكس بحيث تفضل القيم متسقة.',
                'تداخل مختلف: خلّي P2 تحمّل X وY قبل ما P1 تكتب، فتشوف القيم القديمة وتكتب فوق شغل P1.',
            ],
            answer:
                'a) x = 7 و y = 42.\nb) و c) الشيت مش كاتب جدول تداخل جاهز؛ المطلوب فيه إنك تكتب ترتيب التعليمات بنفسك. القاعدة: أي تداخل بتخلّي كل تعليمة تحمّل قيمة قبل ما التانية تكتبها بيدي نتيجة مختلفة.',
        },
        {
            n: 15,
            q: 'القسم التاني — سؤال 2 (5.7): Consider the following program. a. Determine the proper lower bound and upper bound on the final value of the shared variable tally output by this concurrent program. Assume processes can execute at any relative speed, and a value can only be incremented after it has been loaded into a register by a separate machine instruction. b. Suppose that an arbitrary number of these processes are permitted to execute in parallel under the assumptions of part (a). What effect will this modification have on the range of final values of tally?',
            qBlocks: [
                {
                    k: 'code',
                    t: 'const int n = 50;\nint tally;\nvoid total ()\n{\n     int count;\n     for (count = 1; count<= n; count++) {\n          tally++;\n     }\n}\nvoid main ()\n{\n     tally = 0;\n     parbegin (total (), total ());\n     write (tally);\n}',
                },
            ],
            idea: 'كل زيادة = load ثم increment ثم store. لو عملية كتبت قيمة قديمة فوق شغل التانية، الزيادات بتضيع.',
            steps: [
                'الحد الأعلى 100 لو التنفيذ متسلسل من غير تداخل.',
                'الحد الأدنى 2: A تحمّل 0 وتزوّد في الرجستر، B تعمل 49 زيادة كاملة وتكتب 49، A تكتب 1 فوقها، B تحمّل 1 (آخر تحميل لها)، A تخلص الـ 49 الباقيين وتكتب 50، B تزوّد وتكتب 2.',
            ],
            answer:
                'a) Lower bound: 2 & Upper bound: 100.\nExplanation of lower bound:\n1. Process A loads the value of tally, increments tally, but then loses the processor (it has incremented its register to 1, but has not yet stored this value.\n2. Process B loads the value of tally (still zero) and performs 49 complete increment operations, losing the processor after it has stored the value 49 into the shared variable tally.\n3. Process A regains control long enough to perform its first store operation (replacing the previous tally value of 49 with 1) but is then immediately forced to relinquish the processor.\n4. Process B resumes long enough to load 1 (the current value of tally) into its register, but then it too is forced to give up the processor (note that this was B\'s final load).\n5. Process A is rescheduled, but this time it is not interrupted and runs to completion, performing its remaining 49 load, increment, and store operations, which results in setting the value of tally to 50.\n6. Process B is reactivated with only one increment and store operation to perform before it terminates. It increments its register value to 2 and stores this value as the final value of the shared variable.\n\nb) الشيت سايب الجزء (b) من غير إجابة. اللي بيتغير مع أي عدد من العمليات إن كل عملية ممكن تضيّع كل زيادات التانية، فالحد الأدنى بيفضل 2 (نفس سيناريو A وB اللي فوق، والباقي بيضيع) والحد الأعلى بيفضل 100.',
        },
        ...S6_THIRD,
    ],
};
