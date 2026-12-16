import type { Sheet } from './types';

/**
 * Sheet 6, THIRD (semaphore) and FOURTH (monitor) sections, verbatim from
 * [6] SHEET - Concurrency.pdf. Q1-Q8 carry the sheet's own solution, Q9-Q12
 * have none in the sheet and say so.
 */
export const S6_THIRD: Sheet['problems'] = [
    {
        n: 16,
        q: 'القسم التالت — سؤال 1: Semaphore Trace I. T is set to 0 before either process begins execution and, as before, X is set to 5. Now, how many different values of X are possible after both processes finish executing?',
        qBlocks: [
            {
                k: 'code',
                t: `Process A                    Process B
{                            {
   int Y;                       int Z;
   Y = X*2;                     wait(T);
   X = Y;                       Z = X+1;
   signal(T);                   X = Z;
}                            }`,
            },
        ],
        idea: 'السيمافور T = 0 بيجبر الترتيب: B مش هتعدي wait(T) غير بعد ما A تخلص وتحط signal(T).',
        steps: [
            'A بتقرا X = 5، تحسب Y = 10، وتكتب X = 10، وبعدها signal(T).',
            'B بتفك الحجب، تقرا X = 10، تحسب Z = 11، وتكتب X = 11.',
            'مفيش تداخل ممكن، فالنتيجة واحدة دايمًا.',
        ],
        answer: '1 value',
    },
    {
        n: 17,
        q: 'القسم التالت — سؤال 2: Semaphore Trace II. The following is a set of three interacting processes that can access two shared semaphores. Give the answer to the following questions and explain your answer with trace. When answering the questions, assume that once execution begins, the processes will be allowed to run until all 3 processes are stuck in a wait() statement, at which point execution is halted. 1) How many C\'s are printed when the set of processes runs? 2) How many D\'s are printed when this set of processes runs? 3) What is the smallest number of A\'s that might be printed when this set of processes runs? 4) Is it possible for execution to be halted with either U or V having a non-zero value?',
        qBlocks: [
            {
                k: 'code',
                t: `semaphore U = 3;
semaphore V = 0;

[Process 1]     [Process 2]     [Process 3]
L1:wait(U)      L2:wait(V);     L3:wait(V)
type("C")       type("A")       type("D")
signal(V)       type("B")       goto L3
goto L1         signal(V)
                goto L2

main() parbegin (process1, process2,
    process3);,`,
            },
        ],
        idea: 'U بتبدأ 3 ومفيش حد بيدي signal عليها، فبتخلص بعد 3 لفات. V بتبدأ 0 وبس Process 1 اللي بتديها signal.',
        steps: [
            'Process 1 بتلف 3 مرات (قيمة U) وبتطبع C كل مرة، وبعدها بتتحجب في اللفة الرابعة.',
            'كل signal(V) من Process 1 بتسمح لـ Process 2 أو Process 3 يعدّوا، فعدد اللي بيعدّوا محدود بعدد لفات Process 1.',
            'أقل عدد A: لو Process 3 أخدت الدور على طول، Process 2 تفضل محجوبة عند wait(V) ومتطبعش حاجة.',
        ],
        answer: `A. Exactly 3. Each time Process 1 executes the "wait(U)" statement, the value of semaphore U is decremented by 1. Since there are no "signal(U)" statements, the loop in Process 1 will execute only 3 times (ie, the initial value of U) and then stall the fourth time "wait(U)" is executed.

B. Exactly 3. Process 1 will execute its loop three times (see the answer to the previous question), incrementing "signal(V)" each time through the loop. This will permit "wait(V)" to complete three times. For every "wait(V)" Process 2 executes, it also executes a "signal(V)" so there is no net change in the value of semaphore V caused by Process 2. Process 3 does decrement the value of semaphore V, typing out "D" each time it does so. So Process 3 will eventually loop as many times as Process 1.

C. 0. If Process 3 is scheduled immediately after Process 1 executes "signal(V)", then Process 2 might continue being stalled at its "wait(V)" statement and hence never execute its "type" statements.

D. No. If U has a non-zero value, Process 1 will be able to run. If V has a non-zero value, Process 3 will be able to run.`,
    },
    {
        n: 18,
        q: 'القسم التالت — سؤال 3: Semaphore Problem I [with solution]. In a tennis club, there are 3 courts. When a player arrives, he either wishes to play a single or double. Then he is assigned to a court and waits for the other players. When the number is complete in the court (2 or 4), the game starts. When the game is over (random time), the player exit and the court is free. 20 players arrived today. Write some code to organize access to the courts.',
        idea: 'الشيت بيحلها بـ UNFAIR SOLUTION: الحجز بيتم بعدد لاعبي الماتش، والملعب نفسه سيمافور قيمته 3.',
        steps: [
            'ready_single وready_double: كل لاعب بيعلّم إنه جاهز لنوعه.',
            'Match_Single بتستنى لاعبين، تاخد ملعب (wait(court))، تلعب، وبعدها تصحّي اللاعبين (finished_single) وتفضي الملعب.',
            'Match_Double نفس الفكرة بأربعة لاعبين.',
            'الحل مش عادل: مفيش ترتيب وصول، وممكن لاعب يفضل مستني.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `UNFAIR SOLUTION

Global Variables:
    queue1, queue2
Semaphores:
ready_single = 0    finished_single = 0
        mutex1 = 1
ready_double = 0    finished_double = 0
        court = 3

Functions:
    Player()
    {
          int type
          wait(mutex1)
               type = random(1 - 2)
          signal(mutex1)

          if (type == 1)
          {
               signal(ready_single)
               wait(finished_single)
          }
          else
          {
               signal(ready_double)
               wait(finished_double)
          }
    }

Match_Single()
{
     int cnt
     while(true)
     {
          // wait for 2 single-game players
          cnt = 0
          while (cnt != 2)
          {
               wait(ready_single)
               cnt = cnt + 1
          }

          // wait for a free court
          wait(court)

          // start single-players match
          //end the match and exit the players
          while (cnt != 0)
          {
               signal(finished_single)
               cnt = cnt - 1
          }

          //leave the court
          signal(court)
     }
}

Match_Double()
{
     int cnt
     while(true)
     {
          // wait for 4 double-game players
          cnt = 0
          while (cnt != 4)
          {
               wait(ready_double)
               cnt = cnt + 1
          }

          // wait for a free court
          wait(court)
          // start double-players match
          //end the match and exit the players
          while (cnt != 0)
          {
               signal(finished_double)
               cnt = cnt - 1
          }
          //leave the court
          signal(court)
     }
}

main()
{
     parbegin
          Match_Single(),Match_Single(),
          Match_Single(),
          Match_Double(),Match_Double(),
          Match_Double(),
          Player(),Player() ...(20 times)...
          Player()
     parend
}`,
            },
        ],
    },
    {
        n: 19,
        q: 'القسم التالت — سؤال 4: Semaphore Problem II [with solution]. Write a program to simulate the FCFS CPU scheduling algorithm. There are 5 processes in the system. When a process arrived, it places both the number and the service time of it in the ready queue. Then, the OS kernel process should take the process from the ready queue (According to FCFS) and start executing it on the CPU. After finishing the execution, the process should be terminated. When there are no processes arrived yet, the OS kernel process should wait. (Hints: you should consider the fairness between processes. The process service time can be random from 5 - 20)',
        idea: 'طابور واحد للطلبات: العملية بتحط رقمها ووقت خدمتها في الطابور وتستنى finished[num]، والكيرنل بيسحب من الطابور بالترتيب (FCFS) ويصحّي العملية.',
        steps: [
            'mutex1 بتحمي توليد وقت الخدمة العشوائي، mutex2 بتحمي الطابور.',
            'ready سيمافور عدّاد: كل عملية بتزوّده، والكيرنل بتستناه (بتنقصه) قبل ما تسحب.',
            'finished[1..5] كل واحدة صفر: الكيرنل بتدي signal لصاحبها لما توصل لدورها.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Global Variables:
    queue1, queue2

Semaphores:
mutex1 = mutex2 = 1    ready = 0
        finished[1...5] = 0's

Functions:
    Process(num)
    {
          int service
          wait(mutex1)
               service = random(5 - 20)
          signal(mutex1)
           wait(mutex2)
                enqueue1(num)
                enqueue2(service)
                signal(ready)
           signal(mutex2)
        wait(finished[num])
    }
    Kernel()
    {
          int p_num, p_time
          while(true)
          {
               wait(ready)
               wait(mutex2)
                    dequeue1(p_num)
                    dequeue2(p_time)
               signal(mutex2)
                // execute the current process
                signal(finished[p_num])
           }
    }
    main()
    {
           parbegin
           Kernel(),Process(1),Process(2),
           Process(3),Process(4),
           Process(5)
           parend
    }`,
            },
        ],
    },
    {
        n: 20,
        q: 'القسم التالت — سؤال 5: Semaphore Problem III [with solution]. Show a pseudo code solution using Semaphores: A barbershop consists of a waiting room with n chairs, and the barber room containing the barber chair. If there are no customers to be served the barber goes to sleep. If a customer enters the barbershop and all chairs are occupied, then the customer leaves the shop. If the barber is busy, then the customer sits in one of the available free chairs. If the barber is asleep, the customer wakes the barber up. Your program should coordinate the barber and the customers. Use very clear comments.',
        idea: 'عدّاد كراسي محمي بـ X: لو فيه كرسي فاضي الزبون يقعد، ولو مفيش يمشي. كرسي الحلاقة نفسه سيمافور قيمته 1.',
        steps: [
            'ChairsCnt = N بتحمي عدد الكراسي الفاضية، وX بتحمي العدّاد نفسه.',
            'B_Chair = 1 لأن فيه حلاق واحد وكرسي واحد.',
            'Ready بتصحّي الحلاق، Finished بتقول للزبون إن الحلاقة خلصت، وLeave_B_Chair بتفضي كرسي الحلاقة.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Functions : Customer (50 instances) ,
    Barber (1 instance).,

Global Var : ChairsCnt = N

Semaphores :
X = 1                ;to protect ChairsCnt
B_Chair = 1
    ; since there is only 1 barber chair

Ready, Finished, Leave_B_Chair = 0

Customer()
{
   bool Enter = false ;
   wait(X)
   if (ChairsCnt > 0) then
   {
     ChairsCnt = ChairsCnt - 1
     Enter = true
   }
Signal (X)

If (Enter)
{
     wait (B_Chair)
     wait(X)
           ChairsCnt = ChairsCnt + 1
Signal (X)
     signal (Ready)
     wait (Finished)
     signal (Leave_B_Chair)
}
   }

Barber()
{
     while (true)
     {
     wait(Ready)

       // CUT CUSTOMER'S HAIR

       signal(Finished)
       wait(Leave_B_Chair)
       signal(B_Chair)
       }
}`,
            },
        ],
    },
    {
        n: 21,
        q: 'القسم التالت — سؤال 6: Semaphore Problem IV [with solution]. Write a program to simulate the dynamic partitioning memory management algorithm. The memory size equal 128 MB. There are 8 processes in the system. When a process arrived, it places both the number and the size of it in the ready queue. Then, the OS kernel process should take the process from the ready queue (According to FCFS) and place it in the memory if there is free space to it. If there is no free space, then the OS process should keep checking the memory size until the required free space is available. After the process finished, it free the memory (by itself) that it was occupied (i.e. adding the occupied space to the free memory space). When there are no processes arrived yet, the OS kernel process should wait. (Hints: you should consider the fairness between processes. The process size can be random from 1 - 32 MB)',
        idea: 'نفس هيكل FCFS، وزيادة: الكيرنل بيلف يفحص mem_size لحد ما يلاقي مساحة، والعملية نفسها بترجّع مساحتها لما تخلص.',
        steps: [
            'mem_size = 128 هي المساحة الحرة، وmutex3 بتحميها.',
            'الكيرنل بيسحب (رقم، حجم) من الطابور، وبعدين while (not placed) يفحص المساحة.',
            'لو المساحة كفاية بينقصها وبيعلّم placed، وبعدها بيصحّي العملية.',
            'العملية بعد wait(finished[num]) بتزوّد مساحتها تاني لـ mem_size.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Global Variables:
    queue1, queue2, mem_size

Semaphores:
mutex1 = mutex2 = mutex3 = 1    ready = 0
        finished[1...8] = 0's

Functions:
    Process(num)
    {
          int size
          wait(mutex1)
               size = random(1 - 32)
          signal(mutex1)

            wait(mutex2)
           enqueue1(num)
           enqueue2(size)
           signal(ready)
      signal(mutex2)

      wait(finished[num])

      wait(mutex3)
           mem_size = mem_size + size
      signal(mutex3)

}

Kernel()
{
   int p_num, p_size
   bool placed
   while(true)
   {
        wait(ready)
        wait(mutex2)
             dequeue1(p_num)
             dequeue2(p_size)
        signal(mutex2)

      // keep checking until a free
      // space become available
           placed = false
           while (not placed)
           {
                wait(mutex3)
                     if (mem_size >= p_size)
                     {
                // place the current process
                // in the memory
                    mem_size = mem_size - p_size
                          placed = true
                     }
                signal(mutex3)
           }

           signal(finished[p_num])
      }
}

main()
{
      mem_size = 128
      parbegin
           Kernel(), Process(1) , Process(2)
           ... Process(8)
            parend
    }`,
            },
        ],
    },
    {
        n: 22,
        q: 'القسم التالت — سؤال 7: Semaphore Problem V [with solution]. A shop has 4 sales persons. Each customer entering will need the attention of two sales persons to finish his business. He will then (after finishing his business) go to pay at the cashier desk where one of the 4 sales persons will take his money (no need to generate a receipt). There is no waiting area, and a customer only enters if he can be attended to. There are ten customers waiting at the door. Write some pseudo-code using semaphores to simulate this shop. Please show clearly what each semaphore is used for and what each process represents (i.e. clear comments). You do not need to consider fairness.',
        idea: 'عدّاد بائعين متاحين (SalesCnt = 4) محمي بـ X، وCoord = 4 بيمثل عدد الوظائف الخمسة اللي بيتشاركوا في أربع أشخاص.',
        steps: [
            'الزبون بيحجز بائعين اتنين (SalesCnt -= 2) ولو مش متاحين بيلف في while (not Enter).',
            'Service بتطلب بائعين واحد واحد (RequestPerson / PersonAvailable) لحد ما تجمع اتنين، تخدم، وتدي Finished.',
            'الزبون بعد الخدمة بيرجّع البائعين (signal(LeavePerson) مرتين) وبعدها بيروح يدفع (signal(Pay)).',
            'SalesPerson بتستنى RequestPerson، بتاخد Coord، وبعدين تستنى LeavePerson وترجّع Coord. Cashier بتاخد Pay وCoord وتقبض.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Functions : Customer (10 instances) ,
    Service (2 instances) ,
    SalesPerson (4 instances) ,
    Cachier (1 instance),

Global Var : SalesCnt = 4

Semaphores :
    X=1                  ;to protect SalesCnt
    Coord = 4      ; there are 5 jobs (4 Sales
                   ; Persons and 1 Cachier) and
                   ; only 4 Persons

Ready, Finished, RequestPerson,
    PersonAvailable, LeavePerson, Pay = 0,

Customer()
{
      bool Enter = false ;
      while (not Enter)
      {
     wait(X)
        if (SalesCnt >= 2) then
          SalesCnt = SalesCnt - 2
          Enter = true
        Else
          Enter = false
     Signal (X)

       If (Enter)
        {
            signal (Ready)
            wait(Finished)
            wait(X)
                 SalesCnt = SalesCnt + 2
                 signal(LeavePerson)
                 signal(LeavePerson)
            Signal (X)

            Signal(Pay)
        }
        }
}
Service()
{
     while (true)
     {
     wait(Ready)
     signal(RequestPerson)
     wait(PersonAvailable)
     signal(RequestPerson)
     wait(PersonAvailable)

        // SERVE THE CUSTOMER

        signal(Finished)
        }
}
SalesPerson()
{
    while(true)
    {
      wait(RequestPerson)
      wait(Coord)
      signal(PersonAvailable)

        wait(LeavePerson)
        signal(Coord)
    }
}
Cashier()
{
    while(true)
    {
      wait(Pay)
      wait(Coord)

        // ACCEPT PAY

        signal(Coord)
    }
}`,
            },
        ],
    },
    {
        n: 23,
        q: 'القسم التالت — سؤال 8: Semaphore Problem VI [with solution]. Use semaphores to implement the shown dependence graph. (S0 فوق، وبعده S1 وS2، وبعدهم S3 وS4 وS5، وفي الآخر S6. S4 بتستنى S1 وS2، وS6 بتستنى S3 وS4 وS5.)',
        idea: 'كل سهم في الرسم = سيمافور قيمته 0: العقدة اللي بعد السهم بتعمل wait، واللي قبله بتعمل signal. حل تاني بيستخدم أربع سيمافورات بس.',
        steps: [
            'الحل العادي: سيمافور لكل سهم (تسعة سيمافورات).',
            'الحل التاني: Sem0 للفرعين اللي طالعين من S0 (بتتعمل signal مرتين)، Sem1 وSem2 للفرعين، وSem6 بتستقبل ثلاث signals من S3 وS4 وS5.',
            'S6 بتعمل wait(Sem6) تلات مرات، فمش بتكمل غير لما التلاتة يخلصوا.',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Normal Solution
Semaphores:
    Sem01 = Sem02 = Sem13 = Sem14 = Sem24 =
    Sem25 = Sem36 = Sem46 = Sem56 = 0's

S0 new:    S0    ;    signal(Sem01) ;
    signal(Sem02)

S1 new:    wait(Sem01); S1;
    signal(Sem13) ;signal(Sem14)

S2 new:    wait(Sem02); S2;
    signal(Sem24) ;signal(Sem25)

S3 new:     wait(Sem13); S3;    signal(Sem36)

S4 new:    wait(Sem14); wait(Sem24); S4;
    signal(Sem46)

S5 new:     wait(Sem25); S5;    signal(Sem56)

S6 new:
    wait(Sem36); wait(Sem46); wait(Sem56); S6


Other Solution with Less Number of Semaphores
Semaphores:
    Sem0 = Sem1 = Sem2 = Sem6 = 0's

S0 new:    S0    ;    signal(Sem0) ;
    signal(Sem0)

S1 new:    wait(Sem0)    ;    S1    ;
    signal(Sem1) ;    signal(Sem1)

S2 new:    wait(Sem0)    ;    S2    ;
    signal(Sem2) ;    signal(Sem2)

S3 new:    wait(Sem1)    ;    S3    ;
    signal(Sem6)

S4 new:    wait(Sem1)    ;    wait(Sem2)    ;
    S4    ;    signal(Sem6)

S5 new:    wait(Sem2)    ;    S5    ;
    signal(Sem6)

S6 new:    wait(Sem6)    ;    wait(Sem6)    ;
    wait(Sem6)    ;    S6`,
            },
        ],
    },
    {
        n: 24,
        q: 'القسم التالت — سؤال 9: Semaphore Problem I [without solution]. Show the precedence graph for the following sequential statements, and then show how semaphores can be used to realize the obtained concurrency:',
        qBlocks: [
            {
                k: 'code',
                t: `begin
S0: x:= 6; y:=7; z:= 9;
S1: a := x + y;
S2: b := y + z;
S3: c := x + z;
S3: m := a + b + c;
end;`,
                caption: 'الشيت كاتب S3 مرتين، والتانية المفروض S4.',
            },
        ],
        idea: 'ارسم الاعتماديات: S1 وS2 وS3 كلهم بيقروا من S0، وS4 بيقرا من التلاتة.',
        steps: [
            'الرسم: S0 فوق، وبعده S1 وS2 وS3 على التوازي، وبعدهم S4.',
            'الحل بالسيمافورات: سيمافور لكل سهم بقيمة 0، S0 بتدي signal للتلاتة، وكل واحدة منهم بتدي signal لـ S4، وS4 بتعمل wait تلات مرات.',
        ],
        answer:
            'الشيت سايب السؤال ده من غير حل. اللي مطلوب: الرسم (S0 ← S1, S2, S3 ← S4) وبعده نفس فكرة Q8 بثلاثة سيمافورات للفرع وواحد للتجميع.',
    },
    {
        n: 25,
        q: 'القسم التالت — سؤال 10: Semaphore Problem II [without solution]. Write a pseudocode using semaphores to simulate the following problem? Ensure the fairness in your solution? Jurassic Park consists of a dinosaur museum and a park for safari riding. There are m passengers and n single-passenger cars. Passengers wander around the museum for a while, then line up to take a ride in a safari car. When a car is available, it loads the one passenger it can hold and rides around the park for a random amount of time. If the n cars are all out riding passengers around, then a passenger who wants to ride waits; if a car is ready to load but there are no waiting passengers, then the car waits. Use semaphores to synchronize the m passenger processes and the n car processes.',
        idea: 'نفس producer-consumer لكن العربية بتحمل راكب واحد: سيمافور للركاب المنتظرين، وسيمافور للعربيات الفاضية.',
        steps: [
            'سيمافور passengers = 0 (عدد الركاب الجاهزين)، وسيمافور cars = n (عدد العربيات الفاضية).',
            'الراكب: signal(passengers) وبعدها wait(cars) وبعدها يركب.',
            'العربية: wait(passengers) وبعدها signal(cars) وبعدها تلف.',
            'العدالة: طابور انتظار (FIFO) محمي بـ mutex بدل ما الركاب يتزاحموا على السيمافور.',
        ],
        answer: 'الشيت سايب السؤال ده من غير حل، والمطلوب فيه إنك تكتب الـ pseudocode بنفسك.',
    },
    {
        n: 26,
        q: 'القسم التالت — سؤال 11: Semaphore Problem III [without solution]. 5.15. Consider the following definition of semaphores: (semWait بتفحص s.count، لو أكبر من صفر بتنقصه، وإلا بتحط العملية في s.queue وتحجبها. semSignal بتشيل عملية محجوبة من s.queue وتحطها في الـ ready list، وإلا بتزوّد s.count). Compare this set of definitions with that of Figure 5.6. Note one difference: With the preceding definition, a semaphore can never take on a negative value. Is there any difference in the effect of the two sets of definitions when used in programs? That is, could you substitute one set for the other without altering the meaning of the program?',
        qBlocks: [
            {
                k: 'code',
                t: `void semWait(s)
{
   if (s.count > 0) {
       s.count--;
   }
   else {
       place this process in s.queue;
       block;
   }
}

void semSignal (s)
{
   if (there is at least one process
       blocked on semaphore s) {
       remove a process P from s.queue;
       place process P on ready list;
   }
   else
       s.count++;
}`,
            },
        ],
        idea: 'التعريف ده بيمنع القيمة السالبة: العدد بيفضل صفر والمحجوبين في الطابور. التعريف التاني بيخلّي القيمة السالبة = عدد المحجوبين.',
        steps: [
            'الفرق شكلي في التمثيل: سالب = عدد المنتظرين، ولا صفر + طابور.',
            'السلوك البرمجي واحد: مفيش برنامج بيفرّق بينهم، فممكن تبدّل واحد بالتاني من غير ما المعنى يتغير.',
        ],
        answer: 'الشيت سايب السؤال ده من غير حل، والجواب المطلوب مقارنة التعريفين (الفكرة فوق).',
    },
    {
        n: 27,
        q: 'القسم التالت — سؤال 12: Semaphore Problem IV [without solution]. 5.26. This problem demonstrates the use of semaphores to coordinate three types of processes. Santa Claus sleeps in his shop at the North Pole and can only be awakened by either (1) all nine reindeer being back from their vacation in the South Pacific, or (2) some of the elves having difficulties making toys; to allow Santa to get some sleep, the elves can only wake him when three of them have problems. When three elves are having their problems solved, any other elves wishing to visit Santa must wait for those elves to return. If Santa wakes up to find three elves waiting at his shop\'s door, along with the last reindeer having come back from the tropics, Santa has decided that the elves can wait until after Christmas, because it is more important to get his sleigh ready. (It is assumed the reindeer do not want to leave the tropics, and therefore they stay there until the last possible moment.) The last reindeer to arrive must get Santa while the others wait in a warming hut before being harnessed to the sleigh. Solve this problem using semaphores.',
        idea: 'تلات أنواع عمليات: بابا نويل، الرنة (9)، والـ elves. لازم تفرّق بين الحالتين اللي بيصحّوا بابا نويل، وتحدد مين له الأولوية.',
        steps: [
            'عدّادات محمية: عدد الرنة اللي رجعوا، وعدد الـ elves اللي عندهم مشاكل.',
            'سيمافور لكل مجموعة عشان تصحّي بابا نويل، وسيمافور تاني يخليه يستنى الرنة تكمل.',
            'الأولوية للرنة لو الاتنين جاهزين في نفس الوقت.',
        ],
        answer: 'الشيت سايب السؤال ده من غير حل، والمطلوب فيه إنك تكتب الـ pseudocode بنفسك.',
    },
    {
        n: 28,
        q: 'القسم الرابع — سؤال 1 (Monitor): Write a program using monitors to solve the following problem (your comments must be clear and short): Two processes, A and B, communicate continuously through a single space shared buffer. Process A produces a message in the buffer which is to be consumed by B. B then produces a reply to A in the buffer which is to be consumed by A. Write the pseudo code to implement such a scheme.',
        idea: 'الفكرة اللي في الحل: اللي أنتج رسالة ميقدرش يستهلكها بنفسه. متغير lo بيقول آخر واحد كتب، والـ turn[0,1] سيمافور لكل جهة.',
        steps: [
            'append(x, i): لو آخر واحد كتب مش أنا، استنى turn[i]. بعدها اكتب، وحدّث lo، وsignal(turn[1-i]) للطرف التاني.',
            'take(x, i): لو آخر واحد كتب هو أنا، استنى turn[i] (مستحيل أستهلك رسالتي). بعدها اقرا من b.',
            'A بتنادي append(x,0) ثم take(y,0)، وB بتنادي take(x,1) ثم append(y,1).',
        ],
        answer: 'الحل الكامل زي ما هو في الشيت:',
        answerBlocks: [
            {
                k: 'code',
                t: `Monitor M
       string b //buffer
       int lo //last operator
       semaphore [0,1]turn

       void append(x,i)
       {
          if(lo != i)
             wait(turn[i]);

          lo = i;
          b = x;
          signal(turn[1-i]);
          //after some one write in the buffer
          //he signals for the other one to read
          //his message
       }

       void take(x,i)
       {
          if(lo == i)
          //he was the one who wrote the message
          //so he can't consume his own, it's for
          //the other so he must wait
             wait(turn[i]);
          lo = i;
          x = b;
       }

       {
           lo = 0;
       }


void A()
{
    while(true)
    {
      produce(x);
      append(x,0);
      take(y,0);
      consume(y);
    }
}

void B()
{
    while(true)
    {
      take(x,1);
      consume(x);
      produce(y);
      append(y,1);
    }
}

the idea i depended on was that if any body
produces some thing he can't be the one to
consume it.`,
            },
        ],
    },
];
