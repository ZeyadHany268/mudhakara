import type { Sheet } from './types';

/**
 * Sheet 3: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S3: Sheet = {
    "slug": "vm-os",
    "num": "3",
    "titleAr": "شيت 3: الذاكرة الوهمية — دور نظام التشغيل",
    "titleEn": "Sheet III: Virtual Memory [OS Role]",
    "source": "ملف [3] SHEET - Virtual Memory - OS Role.pdf من فولدر 3. Sheets في الدرايف",
    "covers": "الاستبدال بـ LRU وOPT وClock، والـ pre-paging، والـ page buffering، والـ working set policy، وحدود الـ page faults، ومحاضرة L05",
    "problems": [
        {
            "n": 1,
            "qEn": "8.6. A process contains eight virtual pages on disk and is assigned a fixed allocation of four page frames in main memory. The following page trace occurs: 1, 0, 2, 2, 1, 7, 6, 7, 0, 1, 2, 0, 3, 0, 4, 5, 1, 5, 2, 4, 5, 6, 7, 6, 7, 2, 4, 2, 7, 3, 3, 2, 3. a. Show the successive pages residing in the four frames using the LRU replacement policy. Compute the hit ratio in main memory. Assume the frames are initially empty. b. Repeat part (a) for the FIFO replacement policy. c. Compare the two hit ratios and comment on the effectiveness of using FIFO to approximate LRU with respect to this particular trace.",
            "qWant": "محتوى الفريمات الأربع مع LRU وFIFO، ونسبة الإصابة في كل واحدة، وهل FIFO بيقرّب LRU على الـ trace دي.",
            "qGiven": [
                "Eight virtual pages on disk",
                "Fixed allocation of four page frames in main memory",
                "Page trace: 1, 0, 2, 2, 1, 7, 6, 7, 0, 1, 2, 0, 3, 0, 4, 5, 1, 5, 2, 4, 5, 6, 7, 6, 7, 2, 4, 2, 7, 3, 3, 2, 3",
                "Frames start empty"
            ],
            "q": "8.6. A process contains eight virtual pages on disk and is assigned a fixed allocation of four page frames in main memory. The following page trace occurs: 1, 0, 2, 2, 1, 7, 6, 7, 0, 1, 2, 0, 3, 0, 4, 5, 1, 5, 2, 4, 5, 6, 7, 6, 7, 2, 4, 2, 7, 3, 3, 2, 3. a. Show the successive pages residing in the four frames using the LRU replacement policy. Compute the hit ratio in main memory. Assume the frames are initially empty. b. Repeat part (a) for the FIFO replacement policy. c. Compare the two hit ratios and comment on the effectiveness of using FIFO to approximate LRU with respect to this particular trace.",
            "idea": "LRU evicts the page used longest ago; FIFO evicts the page that was loaded longest ago. They differ only when the oldest loaded page is still in use.",
            "steps": [
                "LRU: a first reference to a new page takes a free frame, and once the frames are full the least recently used page leaves.",
                "FIFO: the same, except the page that was loaded first leaves, whatever its use.",
                "A reference to a page already in memory is a hit; a reference to any other page is a fault and takes someone's frame.",
                "33 references on 4 frames: the hit ratio is hits / 33."
            ],
            "answer": "LRU = 16/33 and FIFO = 16/33: both have 17 faults and 16 hits, but the decisions differ. LRU keeps page 1 until reference 14 because it was used at reference 5, while FIFO evicts it at reference 7 as the oldest loaded page. The faults land on different references (LRU: 9, 11, 26 and FIFO: 10, 12, 32) and the totals happen to match on this trace. FIFO approximated LRU here at no cost, which is not a rule: on another trace FIFO can evict a page that is still in constant use and do worse.",
            "answerBlocks": [
                {
                    "k": "code",
                    "t": "LRU\n       1 0 2 2 1 7 6 7 0 1 2 0 3 0 4 5 1 5 2 4 5 6 7 6 7 2 4 2 7 3 3 2 3\nF1     1 1 1 1 1 1 1 1 1 1 1 1 1 1 4 4 4 4 4 4 4 4 4 4 4 2 2 2 2 2 2 2 2\nF2     - 0 0 0 0 0 6 6 6 6 2 2 2 2 2 5 5 5 5 5 5 5 5 5 5 5 4 4 4 4 4 4 4\nF3     - - 2 2 2 2 2 2 0 0 0 0 0 0 0 0 0 0 2 2 2 2 7 7 7 7 7 7 7 7 7 7 7\nF4     - - - - - 7 7 7 7 7 7 7 3 3 3 3 1 1 1 1 1 6 6 6 6 6 6 6 6 3 3 3 3\nF      F F F     F F   F   F   F   F F F   F     F F     F F     F      \nfaults = 17   hits = 16   hit ratio = 16/33",
                    "caption": "LRU trace: one column per reference, F = fault."
                },
                {
                    "k": "code",
                    "t": "FIFO\n       1 0 2 2 1 7 6 7 0 1 2 0 3 0 4 5 1 5 2 4 5 6 7 6 7 2 4 2 7 3 3 2 3\nF1     1 1 1 1 1 1 6 6 6 6 6 6 6 6 4 4 4 4 4 4 4 6 6 6 6 6 6 6 6 6 6 2 2\nF2     - 0 0 0 0 0 0 0 0 1 1 1 1 1 1 5 5 5 5 5 5 5 7 7 7 7 7 7 7 7 7 7 7\nF3     - - 2 2 2 2 2 2 2 2 2 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 4 4 4 4 4 4 4\nF4     - - - - - 7 7 7 7 7 7 7 3 3 3 3 3 3 2 2 2 2 2 2 2 2 2 2 2 3 3 3 3\nF      F F F     F F     F   F F   F F F   F     F F       F     F   F  \nfaults = 17   hits = 16   hit ratio = 16/33",
                    "caption": "FIFO trace on the same reference string."
                }
            ],
            "trap": "الشيت بيطلّع 16/33 للاتنين، بس ده مش معناه إن FIFO زي LRU دايمًا: الـ faults وقعت في مراجع مختلفة، والاتفاق هنا بالصدفة."
        },
        {
            "n": 2,
            "qEn": "b) Consider the following sequence of virtual addresses (in decimals) from a 460 byte program: 10, 11, 104, 170, 73, 309, 185, 245, 246, 434, 358, 54. Assume we use the paging scheme and the page size is 100 B. - Give the logical address (page #, offset) values for each of the above addresses assuming that we start page numbering from 0. - Trace the content of memory frames and find the faults for each of the following replacement algorithms: Least Recently Used (LRU), Optimal and Clock (explain the pointer position by arrow and the use by *). Given that the physical memory size is 200 B.",
            "qWant": "رقم الصفحة والإزاحة لكل عنوان، ثم محتوى الفريمات والـ faults مع LRU وOPT وClock.",
            "qGiven": [
                "Program size: 460 bytes",
                "Page size: 100 bytes",
                "Physical memory: 200 bytes",
                "Virtual addresses: 10, 11, 104, 170, 73, 309, 185, 245, 246, 434, 358, 54",
                "Page numbering starts from 0"
            ],
            "q": "b) Consider the following sequence of virtual addresses (in decimals) from a 460 byte program: 10, 11, 104, 170, 73, 309, 185, 245, 246, 434, 358, 54. Assume we use the paging scheme and the page size is 100 B. - Give the logical address (page #, offset) values for each of the above addresses assuming that we start page numbering from 0. - Trace the content of memory frames and find the faults for each of the following replacement algorithms: Least Recently Used (LRU), Optimal and Clock (explain the pointer position by arrow and the use by *). Given that the physical memory size is 200 B.",
            "idea": "Page number = address / page size and offset = the remainder; frames = physical memory / page size.",
            "steps": [
                "460 / 100 = 5 pages, with page 4 covering addresses 400 to 460.",
                "Physical memory 200 bytes / 100 = 2 frames, so every new page has to push one of the two out.",
                "OPT evicts the page whose next use is furthest away; Clock gives a page with use bit 1 a second chance.",
                "Clock walks with its pointer: a use bit of 1 becomes 0 and the pointer moves on, a use bit of 0 is replaced and set to 1.",
                "The page trace: 0, 0, 1, 1, 0, 3, 1, 2, 2, 4, 3, 0."
            ],
            "answer": "LRU: 8 faults and 4 hits (4/12). OPT: 6 faults and 6 hits. Clock: 7 faults and 5 hits, one more than OPT: at reference 10 its second chance kept page 3, and page 3 was needed again at reference 11. The sheet's F row marks faults only after memory is full, so the counts here include the first load of each page.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "العنوان الوهمي",
                        "رقم الصفحة",
                        "الإزاحة"
                    ],
                    "rows": [
                        [
                            "10",
                            "0",
                            "10"
                        ],
                        [
                            "11",
                            "0",
                            "11"
                        ],
                        [
                            "104",
                            "1",
                            "4"
                        ],
                        [
                            "170",
                            "1",
                            "70"
                        ],
                        [
                            "73",
                            "0",
                            "73"
                        ],
                        [
                            "309",
                            "3",
                            "9"
                        ],
                        [
                            "185",
                            "1",
                            "85"
                        ],
                        [
                            "245",
                            "2",
                            "45"
                        ],
                        [
                            "246",
                            "2",
                            "46"
                        ],
                        [
                            "434",
                            "4",
                            "34"
                        ],
                        [
                            "358",
                            "3",
                            "58"
                        ],
                        [
                            "54",
                            "0",
                            "54"
                        ]
                    ],
                    "caption": "Address translation: 12 addresses over 5 pages."
                },
                {
                    "k": "code",
                    "t": "LRU\n        0   0   1   1   0   3   1   2   2   4   3   0\nF1      0   0   0   0   0   0   1   1   1   4   4   0\nF2      -   -   1   1   1   3   3   2   2   2   3   3\nF       F       F           F   F   F       F   F   F\nfaults = 8   hits = 4",
                    "caption": "LRU on two frames."
                },
                {
                    "k": "code",
                    "t": "OPT\n        0   0   1   1   0   3   1   2   2   4   3   0\nF1      0   0   0   0   0   3   3   3   3   3   3   0\nF2      -   -   1   1   1   1   1   2   2   4   4   4\nF       F       F           F       F       F       F\nfaults = 6   hits = 6",
                    "caption": "OPT on two frames."
                },
                {
                    "k": "code",
                    "t": "Clock  (* = use bit 1,  > = pointer)\n        0   0   1   1   0   3   1   2   2   4   3   0\nF1     0*  0* >0* >0* >0*  3*  3* >3  >3   4* >4   0*\nF2     >-  >-  1*  1*  1* >1  >1*  2*  2* >2*  3* >3*\nF       F       F           F       F       F   F   F\nfaults = 7   hits = 5",
                    "caption": "Clock: * = use bit 1, > = replacement pointer."
                }
            ],
            "trap": "الشيت بيعلّم الـ F بعد ما الذاكرة تتملي بس، فالعدّ الكامل بيشمل أول تحميل لكل صفحة."
        },
        {
            "n": 3,
            "qEn": "In a system using a virtual paging, the page size is 1 KB, the program virtual memory size is 1 GB and the physical memory size is 16 MB. Assume that the fetch policy is pre-paging and a fixed size resident set with local replacement is used. The resident set size is 4 pages per program. The pre-paged pages are 1, 2 and 3. Consider a program of size 7 KB has the following sequence of virtual addresses: 7916 (r), 3285 (r), 3736 (r), 1986 (w), 3945 (w), 6923 (r), 4315 (w), 5615 (r), 3388 (w). Answer the following questions: Using a LRU replacement, what's the content of the resident set after the 5th reference? after the last reference? What's the total number of page faults?",
            "qWant": "محتوى الـ resident set بعد المرجع الخامس وبعد الأخير، وعدد الـ faults الكلي مع LRU.",
            "qGiven": [
                "Page size: 1 KB",
                "Program virtual memory: 1 GB",
                "Physical memory: 16 MB",
                "Fetch policy: pre-paging, fixed resident set of 4 pages, local replacement",
                "Pre-paged pages: 1, 2 and 3",
                "Program size: 7 KB",
                "References: 7916 (r), 3285 (r), 3736 (r), 1986 (w), 3945 (w), 6923 (r), 4315 (w), 5615 (r), 3388 (w)"
            ],
            "q": "In a system using a virtual paging, the page size is 1 KB, the program virtual memory size is 1 GB and the physical memory size is 16 MB. Assume that the fetch policy is pre-paging and a fixed size resident set with local replacement is used. The resident set size is 4 pages per program. The pre-paged pages are 1, 2 and 3. Consider a program of size 7 KB has the following sequence of virtual addresses: 7916 (r), 3285 (r), 3736 (r), 1986 (w), 3945 (w), 6923 (r), 4315 (w), 5615 (r), 3388 (w). Answer the following questions: Using a LRU replacement, what's the content of the resident set after the 5th reference? after the last reference? What's the total number of page faults?",
            "idea": "With pre-paging, pages 1, 2 and 3 are already in memory before the program starts and a fourth frame is free, so the first reference to a new page evicts nothing.",
            "steps": [
                "Page number = address / 1024: 7916 -> 7, 3285 -> 3, 3736 -> 3, 1986 -> 1, 3945 -> 3, 6923 -> 6, 4315 -> 4, 5615 -> 5, 3388 -> 3.",
                "Start {1, 2, 3} plus one free frame. Reference 7 is a fault and takes the free frame.",
                "References 3, 3, 1, 3 are all hits, so after the fifth reference the resident set is {1, 2, 3, 7}.",
                "6 faults and evicts 2, the least recently used; 4 faults and evicts 7; 5 faults and evicts 1; the last reference 3 is a hit."
            ],
            "answer": "After the 5th reference: 1, 2, 3, 7. After the last reference: 3, 6, 4, 5. Total faults = 4, the last three after the frames were full.",
            "trap": "الصفحات 1 و2 و3 محمّلة قبل أول مرجع بفضل الـ pre-paging، فمتعدّهمش faults."
        },
        {
            "n": 4,
            "qEn": "In a system using a virtual paging, the page size is 4 MB, the program virtual memory size is 4 TB and the physical memory size is 1 GB. Assume that the fetch policy is demand paging and the resident set size is 2 pages per program. The replacement policy is Least Recently Used (LRU) with Page Buffering. The free frame list is (10, 20, 30, 40, 50). Frames allocation will be done from the list head (left most). De-allocated frames will be added to the list tail (right most). Consider a program with the following sequence of page references: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r). Answer the following questions: What's the content of the resident set after the 3rd reference [3 (w)]? What's the content of the resident set after the LAST reference? What's the total number of page faults (cold and warm)? What's the final content of the free frame list after the last reference? What's the final content of the modified list after the last reference? BONUS: how many times the H.D.D is accessed?",
            "qWant": "محتوى الـ resident set بعد المرجع التالت وبعد الأخير، وعدد الـ faults، والقائمة الحرة والـ modified list في الآخر، وعدد مرات الوصول للهارد.",
            "qGiven": [
                "Page size: 4 MB",
                "Program virtual memory: 4 TB",
                "Physical memory: 1 GB",
                "Demand paging, resident set of 2 pages, LRU with page buffering",
                "Free frame list: 10, 20, 30, 40, 50, allocated from the head, freed frames go to the tail",
                "References: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r)"
            ],
            "q": "In a system using a virtual paging, the page size is 4 MB, the program virtual memory size is 4 TB and the physical memory size is 1 GB. Assume that the fetch policy is demand paging and the resident set size is 2 pages per program. The replacement policy is Least Recently Used (LRU) with Page Buffering. The free frame list is (10, 20, 30, 40, 50). Frames allocation will be done from the list head (left most). De-allocated frames will be added to the list tail (right most). Consider a program with the following sequence of page references: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r). Answer the following questions: What's the content of the resident set after the 3rd reference [3 (w)]? What's the content of the resident set after the LAST reference? What's the total number of page faults (cold and warm)? What's the final content of the free frame list after the last reference? What's the final content of the modified list after the last reference? BONUS: how many times the H.D.D is accessed?",
            "idea": "Page buffering keeps an evicted page in its frame, on the free list when it is clean and on the modified list when it is dirty, so a quick return to it costs no disk read.",
            "steps": [
                "3 (r) faults and takes frame 10; 2 (r) faults and takes frame 20; memory is now full.",
                "3 (w) is a hit and the page becomes modified.",
                "1 (w) faults and evicts 2, which is clean: its frame 20 goes to the tail of the free list still holding page 2, and the new page takes frame 30.",
                "0 (w) faults and evicts 3, which is modified: its frame 10 goes to the modified list, and the new page takes frame 40.",
                "3 (r) is a warm fault, not a read: page 3 is still in the modified list, so it comes back without touching the disk, and the resident set evicts 1 (modified) into frame 30."
            ],
            "answer": "After the 3rd reference: 3, 2. After the last: 0, 3. Faults = 5 (two cold and three warm). Free list: frame 50 (no page, B = 0) then frame 20 (page 2, B = 1). Modified list: frame 30 (page 1, B = 1). Disk: 4 reads and 0 writes, because page 3 came back from the buffer before it was ever written.",
            "trap": "الفريم المتحرر بيروح آخر القائمة، والفريم الجديد بيتاخد من أولها، فمتبدّلش الاتجاه."
        },
        {
            "n": 5,
            "qEn": "In a system using a virtual paging, the page size is 1 KB and the virtual address is 32 bits. Each page table entry requires 16 bits. Assume process A is currently executed and the following snapshot is taken: TLB contains page 20 -> frame 200 (used 1, modified 0) and page 10 -> frame 100 (used 1, modified 1), and the most recent page is page 20. Process A resident set holds 3 pages (used, modified): 100,1 / 300,1 / 201,0, with the clock pointer marked by the arrow. The free frame list is (10, 20, 30, 40), allocation from the head and freed frames added to the tail. Assume the replacement policy is modified clock, and process A will next request the following sequence of page references: 10 (r), 40 (r), 10 (w), 30 (r). Answer the following questions: 1. What is the final content of Process A resident set? 2. How many TLB hits occur? 3. What is the final content of TLB?",
            "qWant": "محتوى الـ resident set في الآخر، وعدد TLB hits، ومحتوى الـ TLB في الآخر.",
            "qGiven": [
                "Page size: 1 KB",
                "Virtual address: 32 bits",
                "Page table entry: 16 bits",
                "TLB: page 20 -> frame 200 (used 1, modified 0), page 10 -> frame 100 (used 1, modified 1), most recent page is 20",
                "Process A resident set: 3 pages, (used, modified) = 100,1 / 300,1 / 201,0, clock pointer marked",
                "Free frame list: 10, 20, 30, 40, allocation from the head, freed frames to the tail",
                "References: 10 (r), 40 (r), 10 (w), 30 (r)"
            ],
            "q": "In a system using a virtual paging, the page size is 1 KB and the virtual address is 32 bits. Each page table entry requires 16 bits. Assume process A is currently executed and the following snapshot is taken: TLB contains page 20 -> frame 200 (used 1, modified 0) and page 10 -> frame 100 (used 1, modified 1), and the most recent page is page 20. Process A resident set holds 3 pages (used, modified): 100,1 / 300,1 / 201,0, with the clock pointer marked by the arrow. The free frame list is (10, 20, 30, 40), allocation from the head and freed frames added to the tail. Assume the replacement policy is modified clock, and process A will next request the following sequence of page references: 10 (r), 40 (r), 10 (w), 30 (r). Answer the following questions: 1. What is the final content of Process A resident set? 2. How many TLB hits occur? 3. What is the final content of TLB?",
            "idea": "Modified clock gives a page with use bit 1 a second chance and prefers a clean page over a modified one, to cut writes to disk.",
            "steps": [
                "Reference 10 is in the TLB, a hit; 10 (w) is another hit and the page becomes modified.",
                "40 is not in memory, a fault, and it loads from the head of the free list.",
                "40 takes frame 10 and evicts page 30, whose use bit is 0.",
                "30 (r) then faults and takes the next free frame 20, which is why the final TLB has page 30 in frame 20.",
                "The TLB keeps the last two pages used, so it ends with pages 30 and 10."
            ],
            "answer": "Final resident set: page 10 (used 0, modified 1), page 40 (used 0, modified 0), page 30 (used 1, modified 0). TLB hits = 2, both on page 10, once for the read and once for the write. Final TLB: page 30 -> frame 20 (used 1, modified 0) and page 10 -> frame 100 (used 1, modified 1).",
            "trap": "الـ TLB بيمسك آخر صفحتين اتستخدموا، مش آخر صفحتين اتحمّلوا."
        },
        {
            "n": 6,
            "qEn": "Consider the following program: #define Size 64 / int A[Size][Size], B[Size][Size], C[Size][Size]; / int i, j; / for (j = 0; j < Size; j++) for (i = 0; i < Size; i++) C[i][j] = A[i][j] + B[i][j]; Assume that the program is running on a system using demand paging and the page size is 1 KB. Each integer is 4 bytes long. It is clear that each array requires a 16-page space. As an example, A[0,0]-A[0,63], A[1,0]-A[1,63], A[2,0]-A[2,63] and A[3,0]-A[3,63] will be stored in the first data page. A similar storage pattern can be derived for the rest of array A and for arrays B and C. Assume that the system allocates a 4-page working set for this process. One of the pages will be used by the program and three pages can be used for the data. Also, two index registers are assigned for i and j (so no memory accesses are needed for references to these two variables). Assume the page replacement algorithm is first in first out (FIFO) and the page of the program is locked. 1. Calculate how many page faults would occur? 2. Calculate the number of page-writes to the hard disk (H.D.D) in this case? 3. Is it possible to modify the program to minimize the number of page faults? If yes, write the modified code and calculate the number of page faults. If no, explain why. 4. Does changing the replacement policy to LRU affect the number of page faults in point #1? If yes, calculate the number of page faults. If no, explain why.",
            "qWant": "عدد الـ page faults، وعدد الكتابات على الهارد، وهل تعديل البرنامج بيقلل الـ faults، وهل LRU بيغيّر النتيجة.",
            "qGiven": [
                "Page size: 1 KB",
                "Each integer: 4 bytes",
                "Array size: 64 x 64, three arrays A, B, C",
                "Each array needs 16 pages, and one page holds 4 rows",
                "Working set: 4 pages, one locked for the program and three for data",
                "i and j live in registers",
                "Replacement: FIFO"
            ],
            "q": "Consider the following program: #define Size 64 / int A[Size][Size], B[Size][Size], C[Size][Size]; / int i, j; / for (j = 0; j < Size; j++) for (i = 0; i < Size; i++) C[i][j] = A[i][j] + B[i][j]; Assume that the program is running on a system using demand paging and the page size is 1 KB. Each integer is 4 bytes long. It is clear that each array requires a 16-page space. As an example, A[0,0]-A[0,63], A[1,0]-A[1,63], A[2,0]-A[2,63] and A[3,0]-A[3,63] will be stored in the first data page. A similar storage pattern can be derived for the rest of array A and for arrays B and C. Assume that the system allocates a 4-page working set for this process. One of the pages will be used by the program and three pages can be used for the data. Also, two index registers are assigned for i and j (so no memory accesses are needed for references to these two variables). Assume the page replacement algorithm is first in first out (FIFO) and the page of the program is locked. 1. Calculate how many page faults would occur? 2. Calculate the number of page-writes to the hard disk (H.D.D) in this case? 3. Is it possible to modify the program to minimize the number of page faults? If yes, write the modified code and calculate the number of page faults. If no, explain why. 4. Does changing the replacement policy to LRU affect the number of page faults in point #1? If yes, calculate the number of page faults. If no, explain why.",
            "qBlocks": [
                {
                    "k": "code",
                    "t": "#define Size 64\nint A[Size][Size], B[Size][Size], C[Size][Size];\nint i, j;\n\nfor (j = 0; j < Size; j++)\n    for (i = 0; i < Size; i++)\n        C[i][j] = A[i][j] + B[i][j];",
                    "caption": "The program as it appears on the sheet."
                }
            ],
            "idea": "Each array is 64 x 64 x 4 bytes = 16 KB = 16 pages, and one page holds 4 rows. The faults come from the loop order making every access jump to a different page.",
            "steps": [
                "The outer loop runs over j and the inner over i, so each C[i][j] access jumps between rows instead of walking along one.",
                "A page holds 4 rows, so the inner loop touches 16 pages for its 64 values, and with only 3 data frames a page is replaced before it is used again.",
                "Faults = 1 for the program page + 3 x (64 / 4) x 64 = 3,073.",
                "Writes = the modified pages that are evicted = (64 / 4) x 64 - 1 = 1,023, or 1,024 counting the last page.",
                "Swapping the loops lets each page be read once and finished: 1 + 3 x (64 / 4) = 49 faults."
            ],
            "answer": "1) 3,073 faults.\n2) 1,023 writes (or 1,024).\n3) Yes: swapping the two loops brings it to 49 faults.\n4) No: LRU changes nothing in case 1, because the three data pages are replaced together each time in the order they are used, so no page stays longer than another.",
            "trap": "الـ 49 fault في التعديل جاية من إن كل صفحة بتتقرأ مرة وتخلص؛ الفرق كله في ترتيب الحلقتين."
        },
        {
            "n": 7,
            "qEn": "In a single-level virtual paging system, the replacement policy is Working Set (Variable Allocation, Local Scope). The max resident set size is 5 pages per process while the working set size is 4. The periodical checking is done every 6 virtual time units. Consider process A with the following sequence of page references: virtual time 1 to 16 -> 24, 15, 18, 23, 24, 17, 18, 24, 18, 17, 17, 15, 24, 17, 24, 18. 1. What's the content of the resident set after virtual time 4? 2. What's the content of the resident set after virtual time 6 and before the first periodical checking? 3. What's the content of the resident set after the first periodical checking? 4. What's the content of the resident set after the second periodical checking? 5. During the entire execution, how many times does the resident set become FULL (5 pages)? What's the min size it reached?",
            "qWant": "محتوى الـ resident set بعد الوقت 4، وبعد 6 وقبل أول فحص، وبعد أول فحص، وبعد تاني فحص، وكام مرة امتلأ وأصغر حجم وصله.",
            "qGiven": [
                "Replacement: Working Set, variable allocation, local scope",
                "Max resident set: 5 pages",
                "Working set window: 4",
                "Periodical checking every 6 virtual time units",
                "References by time: 1:24, 2:15, 3:18, 4:23, 5:24, 6:17, 7:18, 8:24, 9:18, 10:17, 11:17, 12:15, 13:24, 14:17, 15:24, 16:18"
            ],
            "q": "In a single-level virtual paging system, the replacement policy is Working Set (Variable Allocation, Local Scope). The max resident set size is 5 pages per process while the working set size is 4. The periodical checking is done every 6 virtual time units. Consider process A with the following sequence of page references: virtual time 1 to 16 -> 24, 15, 18, 23, 24, 17, 18, 24, 18, 17, 17, 15, 24, 17, 24, 18. 1. What's the content of the resident set after virtual time 4? 2. What's the content of the resident set after virtual time 6 and before the first periodical checking? 3. What's the content of the resident set after the first periodical checking? 4. What's the content of the resident set after the second periodical checking? 5. During the entire execution, how many times does the resident set become FULL (5 pages)? What's the min size it reached?",
            "idea": "In a working set policy a page that has gone 4 time units unused leaves memory, and the periodical check removes everything outside the window at once.",
            "steps": [
                "Up to time 6 the faults fill frames because the resident set is smaller than 5: {24, 15, 18, 23} and then 17.",
                "The first check at time 6: the window is the last 4 references (18, 23, 24, 17), so 15 leaves.",
                "Times 7 to 11 are all hits. At 12, page 15 returns with a fault and the resident set reaches 5 again.",
                "The second check at time 12: the last 4 references are (18, 17, 17, 15), leaving {18, 17, 15}.",
                "Then 24, 17, 24, 18: 24 faults and the rest hit, so the resident set reaches 4 pages."
            ],
            "answer": "1) 24, 15, 18, 23.\n2) 24, 15, 18, 23, 17.\n3) 18, 23, 24, 17.\n4) 18, 17, 15.\n5) It became full twice, and the smallest size it reached was 3 pages.",
            "trap": "الفحص الدوري كل 6 وحدات بيشيل كل اللي بره الـ window مرة واحدة، مش صفحة صفحة."
        },
        {
            "n": 8,
            "qEn": "8.18. Consider the following sequence of page references: A, B, B, C, A, E, D, B, D, E, A, C, E, B, A, C, A, F, D, F and consider that a working set strategy is used for page replacement. What will the contents of the working set at each stage be for the following? a. Window Size = 2 b. Window Size = 3 c. Window Size = 4",
            "qWant": "محتوى الـ working set عند كل مرجع للتلات أحجام نافذة.",
            "qGiven": [
                "References: A, B, B, C, A, E, D, B, D, E, A, C, E, B, A, C, A, F, D, F",
                "Replacement: working set strategy",
                "Window sizes: 2, 3 and 4"
            ],
            "q": "8.18. Consider the following sequence of page references: A, B, B, C, A, E, D, B, D, E, A, C, E, B, A, C, A, F, D, F and consider that a working set strategy is used for page replacement. What will the contents of the working set at each stage be for the following? a. Window Size = 2 b. Window Size = 3 c. Window Size = 4",
            "idea": "The sheet prints this question with no answer, so the table below is worked out here. The working set at any moment is the distinct pages read in the last Δ references, with the current one included.",
            "steps": [
                "Δ = 2: each step drops the reference from two steps back, so the set holds one or two pages.",
                "Δ = 3 and Δ = 4: the set grows to at most Δ pages and stays small when references repeat, as with B B or A right after A.",
                "The larger Δ is, the larger the working set, which means more memory per process."
            ],
            "answer": "The table compares the three window sizes step by step. At Δ = 2 the largest set is 2 pages, at Δ = 3 it is 3, and at Δ = 4 it is 4. The set shrinks whenever references repeat inside the window.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "#",
                        "صفحة",
                        "Δ = 2",
                        "Δ = 3",
                        "Δ = 4"
                    ],
                    "rows": [
                        [
                            "1",
                            "A",
                            "{A}",
                            "{A}",
                            "{A}"
                        ],
                        [
                            "2",
                            "B",
                            "{A,B}",
                            "{A,B}",
                            "{A,B}"
                        ],
                        [
                            "3",
                            "B",
                            "{B}",
                            "{A,B}",
                            "{A,B}"
                        ],
                        [
                            "4",
                            "C",
                            "{B,C}",
                            "{B,C}",
                            "{A,B,C}"
                        ],
                        [
                            "5",
                            "A",
                            "{A,C}",
                            "{A,B,C}",
                            "{A,B,C}"
                        ],
                        [
                            "6",
                            "E",
                            "{A,E}",
                            "{A,C,E}",
                            "{A,B,C,E}"
                        ],
                        [
                            "7",
                            "D",
                            "{D,E}",
                            "{A,D,E}",
                            "{A,C,D,E}"
                        ],
                        [
                            "8",
                            "B",
                            "{B,D}",
                            "{B,D,E}",
                            "{A,B,D,E}"
                        ],
                        [
                            "9",
                            "D",
                            "{B,D}",
                            "{B,D}",
                            "{B,D,E}"
                        ],
                        [
                            "10",
                            "E",
                            "{D,E}",
                            "{B,D,E}",
                            "{B,D,E}"
                        ],
                        [
                            "11",
                            "A",
                            "{A,E}",
                            "{A,D,E}",
                            "{A,B,D,E}"
                        ],
                        [
                            "12",
                            "C",
                            "{A,C}",
                            "{A,C,E}",
                            "{A,C,D,E}"
                        ],
                        [
                            "13",
                            "E",
                            "{C,E}",
                            "{A,C,E}",
                            "{A,C,E}"
                        ],
                        [
                            "14",
                            "B",
                            "{B,E}",
                            "{B,C,E}",
                            "{A,B,C,E}"
                        ],
                        [
                            "15",
                            "A",
                            "{A,B}",
                            "{A,B,E}",
                            "{A,B,C,E}"
                        ],
                        [
                            "16",
                            "C",
                            "{A,C}",
                            "{A,B,C}",
                            "{A,B,C,E}"
                        ],
                        [
                            "17",
                            "A",
                            "{A,C}",
                            "{A,C}",
                            "{A,B,C}"
                        ],
                        [
                            "18",
                            "F",
                            "{A,F}",
                            "{A,C,F}",
                            "{A,C,F}"
                        ],
                        [
                            "19",
                            "D",
                            "{D,F}",
                            "{A,D,F}",
                            "{A,C,D,F}"
                        ],
                        [
                            "20",
                            "F",
                            "{D,F}",
                            "{D,F}",
                            "{A,D,F}"
                        ]
                    ],
                    "caption": "The working set at each reference for the three window sizes."
                }
            ],
            "trap": "الشيت مبيحلّش السؤال ده، فالجدول تحت محلول هنا. المرجع الحالي داخل في الـ window."
        },
        {
            "n": 9,
            "qEn": "8.15. Consider the following sequence of page references (each element in the sequence represents a page number): 1, 2, 3, 4, 5, 2, 1, 3, 3, 2, 3, 4, 5, 4, 5, 1, 1, 3, 2, 5. Define the mean working set size after the kth reference as s_k(Δ) = (1/k) x Σ|W(t, Δ)| and define the missing page probability after the kth reference as m_k(Δ) = (1/k) x ΣF(t, Δ), where F(t, Δ) = 1 if a page fault occurs at virtual time t and 0 otherwise. a. Draw a diagram similar to that of Figure 8.17 for the reference sequence just defined for the values Δ = 1, 2, 3, 4, 5, 6. b. Plot s_20(Δ) as a function of Δ. c. Plot m_20(Δ) as a function of Δ.",
            "qWant": "متوسط حجم الـ working set ومتوسط نسبة الـ faults عند k = 20 لكل Δ من 1 لـ 6.",
            "qGiven": [
                "References: 1, 2, 3, 4, 5, 2, 1, 3, 3, 2, 3, 4, 5, 4, 5, 1, 1, 3, 2, 5",
                "s_k(Δ) = mean working set size after k references",
                "m_k(Δ) = mean missing page probability after k references",
                "Values of Δ: 1, 2, 3, 4, 5, 6"
            ],
            "q": "8.15. Consider the following sequence of page references (each element in the sequence represents a page number): 1, 2, 3, 4, 5, 2, 1, 3, 3, 2, 3, 4, 5, 4, 5, 1, 1, 3, 2, 5. Define the mean working set size after the kth reference as s_k(Δ) = (1/k) x Σ|W(t, Δ)| and define the missing page probability after the kth reference as m_k(Δ) = (1/k) x ΣF(t, Δ), where F(t, Δ) = 1 if a page fault occurs at virtual time t and 0 otherwise. a. Draw a diagram similar to that of Figure 8.17 for the reference sequence just defined for the values Δ = 1, 2, 3, 4, 5, 6. b. Plot s_20(Δ) as a function of Δ. c. Plot m_20(Δ) as a function of Δ.",
            "idea": "The sheet prints this question with no answer, so both tables below are worked out here. s_k is the average working set size and m_k the average fault rate, both measured over the same window: as Δ grows the set grows and the faults fall.",
            "steps": [
                "For each Δ, the working set at time t is the distinct pages in the last Δ references.",
                "A fault at t counts when the page is not in the working set at t - 1.",
                "Summing over the 20 references and dividing by 20 gives each average in the tables below."
            ],
            "answer": "At Δ = 1 the average set size is 1.00 and the fault rate 0.90; at Δ = 6 they are 3.90 and 0.50. The two curves move in opposite directions: the memory the process needs rises with Δ while the faults fall, and the fall slows after Δ = 4.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "الوقت",
                        "Δ = 1",
                        "Δ = 2",
                        "Δ = 3",
                        "Δ = 4",
                        "Δ = 5",
                        "Δ = 6"
                    ],
                    "rows": [
                        [
                            "1",
                            "1",
                            "1",
                            "1",
                            "1",
                            "1",
                            "1"
                        ],
                        [
                            "2",
                            "1",
                            "2",
                            "2",
                            "2",
                            "2",
                            "2"
                        ],
                        [
                            "3",
                            "1",
                            "2",
                            "3",
                            "3",
                            "3",
                            "3"
                        ],
                        [
                            "4",
                            "1",
                            "2",
                            "3",
                            "4",
                            "4",
                            "4"
                        ],
                        [
                            "5",
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "5"
                        ],
                        [
                            "6",
                            "1",
                            "2",
                            "3",
                            "4",
                            "4",
                            "5"
                        ],
                        [
                            "7",
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "5"
                        ],
                        [
                            "8",
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "5"
                        ],
                        [
                            "9",
                            "1",
                            "1",
                            "2",
                            "3",
                            "4",
                            "5"
                        ],
                        [
                            "10",
                            "1",
                            "2",
                            "2",
                            "3",
                            "3",
                            "4"
                        ],
                        [
                            "11",
                            "1",
                            "2",
                            "2",
                            "2",
                            "3",
                            "3"
                        ],
                        [
                            "12",
                            "1",
                            "2",
                            "3",
                            "3",
                            "3",
                            "4"
                        ],
                        [
                            "13",
                            "1",
                            "2",
                            "3",
                            "4",
                            "4",
                            "4"
                        ],
                        [
                            "14",
                            "1",
                            "2",
                            "2",
                            "3",
                            "4",
                            "4"
                        ],
                        [
                            "15",
                            "1",
                            "2",
                            "2",
                            "2",
                            "3",
                            "4"
                        ],
                        [
                            "16",
                            "1",
                            "2",
                            "3",
                            "3",
                            "3",
                            "4"
                        ],
                        [
                            "17",
                            "1",
                            "1",
                            "2",
                            "3",
                            "3",
                            "3"
                        ],
                        [
                            "18",
                            "1",
                            "2",
                            "2",
                            "3",
                            "4",
                            "4"
                        ],
                        [
                            "19",
                            "1",
                            "2",
                            "3",
                            "3",
                            "4",
                            "5"
                        ],
                        [
                            "20",
                            "1",
                            "2",
                            "3",
                            "4",
                            "4",
                            "4"
                        ]
                    ],
                    "caption": "Working set size |W(t, Δ)| at each reference."
                },
                {
                    "k": "table",
                    "head": [
                        "Δ",
                        "1",
                        "2",
                        "3",
                        "4",
                        "5",
                        "6"
                    ],
                    "rows": [
                        [
                            "s_20",
                            "1.00",
                            "1.85",
                            "2.50",
                            "3.10",
                            "3.55",
                            "3.90"
                        ],
                        [
                            "m_20",
                            "0.90",
                            "0.75",
                            "0.75",
                            "0.65",
                            "0.55",
                            "0.50"
                        ]
                    ],
                    "caption": "The averages at k = 20."
                }
            ],
            "trap": "الشيت مبيحلّش السؤال ده، والجدولين محلولين هنا؛ الـ fault بيتحسب لو الصفحة مش في الـ working set اللي قبله."
        },
        {
            "n": 10,
            "qEn": "8.12. Consider a page reference string for a process with a working set of four frames, initially all empty. The page reference string is of length 20 with six distinct page numbers in it. For any page replacement algorithm, a. What is the lower bound on the number of page faults? Justify your answer. b. What is the upper bound on the number of page faults? Justify your answer.",
            "qWant": "أقل وأكبر عدد faults ممكن، مع التعليل.",
            "qGiven": [
                "Working set: 4 frames, all empty at the start",
                "Reference string: length 20, with 6 distinct page numbers",
                "Question is for any page replacement algorithm"
            ],
            "q": "8.12. Consider a page reference string for a process with a working set of four frames, initially all empty. The page reference string is of length 20 with six distinct page numbers in it. For any page replacement algorithm, a. What is the lower bound on the number of page faults? Justify your answer. b. What is the upper bound on the number of page faults? Justify your answer.",
            "idea": "The sheet prints this question with no answer; the bounds are worked out here. The lower bound comes from the distinct pages and the upper bound from the length of the string.",
            "steps": [
                "Lower bound: each of the six distinct pages has to be loaded at least once, so the minimum is 6, reached when every other reference hits.",
                "Upper bound: 20, if the algorithm evicts the page that is needed again next, which happens with a cycle of 5 pages on 4 frames.",
                "The question asks about any algorithm, so the upper bound is the whole string, not what a good policy would do."
            ],
            "answer": "(a) 6 faults, one per distinct page in the string.\n(b) 20 faults, because a cycle of 5 pages over 4 frames faults on every reference whatever the algorithm.",
            "trap": "الشيت مبيحلّش السؤال ده. الحد الأعلى هو طول السلسلة لأن السؤال بيسأل عن أي خوارزمية، مش عن أحسنها."
        },
    ],
};
