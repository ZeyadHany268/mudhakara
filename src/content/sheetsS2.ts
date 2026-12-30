import type { Sheet } from './types';

/**
 * Sheet 2: the doctor's question in English, the given data itemised in English,
 * what is wanted in one line of Arabic, and the whole working in English.
 */
export const S2: Sheet = {
    "slug": "vm-hw",
    "num": "2",
    "titleAr": "شيت 2: الذاكرة الوهمية — دور الهاردوير",
    "titleEn": "Sheet II: Virtual Memory [HW Role]",
    "source": "ملف [2] SHEET - Virtual Memory - HW Role.pdf من فولدر 3. Sheets في الدرايف",
    "covers": "الترجمة، والـ page fault، والجداول متعددة المستويات، والـ TLB، والجدول المقلوب، والدمج مع المقاطع، ومحاضرات L03 وL04",
    "problems": [
        {
            "n": 1,
            "qEn": "Suppose the page table for the process currently executing on the processor looks like the following. All numbers are decimal, everything is numbering starting from zero, and all addresses are memory byte addresses. The page size is 1,024 bytes. What physical address, if any, would each of the following virtual addresses correspond to? (Do not try to handle any page faults, if any.) (i) 1,052 (ii) 2,221 (iii) 5,499",
            "qWant": "العنوان الفيزيائي لكل عنوان وهمي، أو page fault لو الصفحة مش في الذاكرة.",
            "qGiven": [
                "Page size: 1,024 bytes",
                "Page table (VPN -> valid, reference, modify, page frame): 0 -> 1, 1, 0, 4  |  1 -> 1, 1, 1, 7  |  2 -> 0, 0, 0, -  |  3 -> 1, 0, 0, 2  |  4 -> 0, 0, 0, -  |  5 -> 1, 0, 1, 0",
                "Virtual addresses: 1,052 / 2,221 / 5,499",
                "All numbers decimal, numbering starts from zero, all addresses are memory byte addresses"
            ],
            "q": "Suppose the page table for the process currently executing on the processor looks like the following. All numbers are decimal, everything is numbering starting from zero, and all addresses are memory byte addresses. The page size is 1,024 bytes. What physical address, if any, would each of the following virtual addresses correspond to? (Do not try to handle any page faults, if any.) (i) 1,052 (ii) 2,221 (iii) 5,499",
            "idea": "VPN = address / page size and offset = address mod page size. A page with valid bit 0 is not in memory; otherwise the physical address = frame number x page size + offset.",
            "steps": [
                "1,052 = 1,024 + 28 -> VPN 1, offset 28. VPN 1 is valid in frame 7: 7 x 1,024 + 28 = 7,196.",
                "2,221 = 2 x 1,024 + 173 -> VPN 2, offset 173. VPN 2 has valid bit 0 -> page fault.",
                "5,499 = 5 x 1,024 + 379 -> VPN 5, offset 379. VPN 5 is valid in frame 0: 0 x 1,024 + 379 = 379."
            ],
            "answer": "(i) 1,052 -> 7,196\n(ii) 2,221 -> page fault\n(iii) 5,499 -> 379",
            "trap": "الصفحتين 2 و4 الـ valid bit بتاعهم صفر، فأي عنوان جواهم page fault، مش عنوان فيزيائي غلط."
        },
        {
            "n": 2,
            "qEn": "Calculate the average instruction execution time for a system using paging given that: An instruction takes 2 micro seconds to execute. A page fault takes an ADDITIONAL 3 milli seconds. The probability of a page fault occurring (for each instruction) is 10^-2. Also, how many page faults would you expect from a program containing 2^12 instructions. What is the expected execution time for this program?",
            "qWant": "متوسط زمن تنفيذ التعليمة، وعدد الأخطاء المتوقع في البرنامج، والزمن المتوقع للبرنامج كله.",
            "qGiven": [
                "Instruction execution time: 2 micro seconds",
                "Page fault: an ADDITIONAL 3 milli seconds",
                "P(page fault) for each instruction: 10^-2",
                "Program: 2^12 instructions"
            ],
            "q": "Calculate the average instruction execution time for a system using paging given that: An instruction takes 2 micro seconds to execute. A page fault takes an ADDITIONAL 3 milli seconds. The probability of a page fault occurring (for each instruction) is 10^-2. Also, how many page faults would you expect from a program containing 2^12 instructions. What is the expected execution time for this program?",
            "idea": "Average time = P x (fault handling time) + (1 - P) x (normal instruction time), and the program's expected time is that average times the number of instructions.",
            "steps": [
                "Fault handling time = 2 + 3,000 = 3,002 micro seconds.",
                "Average instruction time = 0.01 x 3,002 + 0.99 x 2 = 30.02 + 1.98 = 32 micro seconds.",
                "Page faults in the program = 0.01 x 4,096 = 40.96, about 41 faults.",
                "Expected execution time = 32 x 4,096 = 131,072 micro seconds, about 131 ms."
            ],
            "answer": "Average instruction time = 32 micro seconds.\nPage faults = about 41.\nExpected program time = 131,072 micro seconds, about 131 ms.",
            "trap": "الـ 3 مللي \"زيادة\" على زمن التعليمة، فبتتجمع معاه مش بتستبدله."
        },
        {
            "n": 3,
            "qEn": "For an average page fault service time of 25 milliseconds, a main memory access time of 100 nanoseconds, we want the effective memory access time to be less than 120 nanoseconds. What should the probability of a page fault be?",
            "qWant": "احتمال الـ page fault اللي يخلي متوسط زمن الوصول أقل من 120 نانوثانية.",
            "qGiven": [
                "Page fault service time: 25 milli seconds",
                "Main memory access time: 100 nano seconds",
                "Required: effective access time < 120 nano seconds"
            ],
            "q": "For an average page fault service time of 25 milliseconds, a main memory access time of 100 nanoseconds, we want the effective memory access time to be less than 120 nanoseconds. What should the probability of a page fault be?",
            "idea": "Write the effective access time as P x (fault time + access) + (1 - P) x access, put it below 120 ns, and solve for P.",
            "steps": [
                "EAT = P x (100 + 25,000,000) + (1 - P) x 100.",
                "Simplify: 100 + P x 25,000,000 < 120.",
                "So P < 20 / 25,000,000 = 8 x 10^-7."
            ],
            "answer": "P < 8 x 10^-7, about one page fault every 1.25 million accesses.",
            "trap": "حوّل 25 مللي لنانو (25,000,000) قبل ما تحل، وإلا الرقم يطلع غلط بست خانات."
        },
        {
            "n": 4,
            "qEn": "8.10. Suppose the virtual space accessed by memory is 6 GB, the page size is 8 KB, and each page table entry is 6 bytes. Compute the number of virtual pages that is implied. Also, compute the space required for the whole page table.",
            "qWant": "عدد الصفحات الوهمية، والمساحة اللي محتاجها جدول الصفحات كله.",
            "qGiven": [
                "Virtual space: 6 GB",
                "Page size: 8 KB",
                "Page table entry: 6 bytes"
            ],
            "q": "8.10. Suppose the virtual space accessed by memory is 6 GB, the page size is 8 KB, and each page table entry is 6 bytes. Compute the number of virtual pages that is implied. Also, compute the space required for the whole page table.",
            "idea": "The sheet prints this question with no answer under it, so the working below is done here. Pages = virtual space / page size, and the table size = number of pages x entry size.",
            "steps": [
                "6 GB = 6 x 2^30 bytes, and the page is 8 KB = 2^13 bytes.",
                "Pages = 6 x 2^30 / 2^13 = 6 x 2^17 = 786,432 pages.",
                "Table = 786,432 x 6 = 4,718,592 bytes = 4.5 MB.",
                "If 6 GB is taken as 2^33 instead, pages = 2^20 = 1,048,576 and the table is 6 MB."
            ],
            "answer": "Pages = 786,432 (6 x 2^17).\nPage table = 4,718,592 bytes, about 4.5 MB.",
            "trap": "الإجابة بتتغير حسب ما تاخد 6 جيجا = 6 × 2 أس 30 ولا تقرّبها لـ 2 أس 33؛ المهم تكمّل بنفس التقريب."
        },
        {
            "n": 5,
            "qEn": "A user memory is 1 Mbytes. The page size is 32 Bytes. Show how this address is divided and how many page or segment tables there are at each level if the memory management scheme used is (for simplicity, assume each table entry (or list) can fit in one byte): i) single level paging ii) multiple level paging iii) segmentation/paging",
            "qWant": "تقسيم العنوان، وعدد الجداول في كل مستوى، للترقيم البسيط والمتعدد والمقاطع مع الترقيم.",
            "qGiven": [
                "User memory: 1 MB",
                "Page size: 32 bytes",
                "Each table entry: 1 byte"
            ],
            "q": "A user memory is 1 Mbytes. The page size is 32 Bytes. Show how this address is divided and how many page or segment tables there are at each level if the memory management scheme used is (for simplicity, assume each table entry (or list) can fit in one byte): i) single level paging ii) multiple level paging iii) segmentation/paging",
            "idea": "The address bits come from the user space, the offset bits from the page size, and each level holds as many entries as fit inside one page.",
            "steps": [
                "1 MB = 2^20 -> logical address 20 bits. Page 32 bytes = 2^5 -> offset 5 bits.",
                "i) Single level: page number 15 bits + offset 5 bits.",
                "ii) Multilevel: a page holds 32 one-byte entries = 5 bits per level, so the 15 bits become 3 levels of 5 bits.",
                "Tables: level 1 = 1, level 2 = 32, level 3 = 32 x 32 = 1,024.",
                "iii) Segmentation/paging: the same split, but the first level is a segment chosen by the programmer and the next two are page levels."
            ],
            "answer": "Single level: 15 + 5.\nMultilevel: 5 + 5 + 5 + 5, with 1 / 32 / 1,024 tables.\nSegmentation/paging: a segment then two page levels, same bits.",
            "trap": "عدد الجداول مش عدد المدخلات: المستوى التاني 32 جدول لأن كل مدخل في المستوى الأول بيشاور على جدول كامل."
        },
        {
            "n": 6,
            "qEn": "For a system using multilevel paging, its main memory size is 2 MBytes. Its page size is 8 Kbytes. A page table size should not exceed 8 entries. What is the minimum number of levels to be used? Show your address and how it is divided. If all page tables reside in main memory, how many memory references occur in case of a page fault?",
            "qWant": "أقل عدد مستويات، وشكل العنوان، وعدد الوصولات للذاكرة وقت الـ page fault.",
            "qGiven": [
                "Main memory: 2 MB",
                "Page size: 8 KB",
                "Page table limit: 8 entries"
            ],
            "q": "For a system using multilevel paging, its main memory size is 2 MBytes. Its page size is 8 Kbytes. A page table size should not exceed 8 entries. What is the minimum number of levels to be used? Show your address and how it is divided. If all page tables reside in main memory, how many memory references occur in case of a page fault?",
            "idea": "Physical address bits from the memory size, offset bits from the page size, and what is left split into levels of 3 bits each.",
            "steps": [
                "2 MB = 2^21 -> physical address 21 bits. Page 8 KB = 2^13 -> offset 13 bits.",
                "Page number = 21 - 13 = 8 bits.",
                "A table of 8 entries needs 3 bits per level, so 8 / 3 = 2.67 -> 3 levels, split 2 + 3 + 3.",
                "Every level is one memory reference, so detecting the page fault takes 3 references."
            ],
            "answer": "3 levels.\nAddress: 2 bits + 3 bits + 3 bits + 13 bits offset.\n3 memory references before the page fault is detected.",
            "trap": "الـ 8 بت مش بتتقسم بالتساوي: 2 + 3 + 3، والمستوى الأول بياخد الباقي."
        },
        {
            "n": 7,
            "qEn": "In a system using a virtual paging, the page size is 4 KB, the program virtual memory size is 4 GB and the physical memory size is 1 MB. The free frame list is (10, 20, 30, 40, 50). Frames allocation will be done from the list head (left most). Consider process A with size 10 KB need to load into RAM. Answer the following questions: a) Construct the process A page table? (assume that the table itself was allocated at a fixed continuous region in RAM) b) What's the physical address of program A virtual address 6 KB? If it's desired to limit the page table size to one page, answer the following questions: c) What's the size (in bytes) of a page table entry to fully support virtual paging? (include any necessary bit(s) for virtual paging) d) What's the min number of levels for the page tables? e) What's the min amount of internal fragmentation (if any) that occur in page table(s)?",
            "qWant": "جدول صفحات العملية A، والعنوان الفيزيائي للعنوان الوهمي 6 كيلو، وحجم المدخل وعدد المستويات والتفتيت لو الجدول لازم يدخل في صفحة.",
            "qGiven": [
                "Page size: 4 KB",
                "Program virtual memory: 4 GB",
                "Physical memory: 1 MB",
                "Free frame list: 10, 20, 30, 40, 50, allocated from the head",
                "Process A size: 10 KB"
            ],
            "q": "In a system using a virtual paging, the page size is 4 KB, the program virtual memory size is 4 GB and the physical memory size is 1 MB. The free frame list is (10, 20, 30, 40, 50). Frames allocation will be done from the list head (left most). Consider process A with size 10 KB need to load into RAM. Answer the following questions: a) Construct the process A page table? (assume that the table itself was allocated at a fixed continuous region in RAM) b) What's the physical address of program A virtual address 6 KB? If it's desired to limit the page table size to one page, answer the following questions: c) What's the size (in bytes) of a page table entry to fully support virtual paging? (include any necessary bit(s) for virtual paging) d) What's the min number of levels for the page tables? e) What's the min amount of internal fragmentation (if any) that occur in page table(s)?",
            "idea": "Pages of A = size / page size rounded up, and each entry must hold the frame number plus the two virtual paging bits.",
            "steps": [
                "A is 10 KB -> 3 pages (4 + 4 + 2), taking frames 10, 20, 30 from the head of the list.",
                "Virtual address 6 KB: page 1 (4 KB to 8 KB), offset 2 KB. Page 1 is in frame 20 -> 20 x 4 + 2 = 82 KB.",
                "Frame bits: 1 MB / 4 KB = 256 frames = 8 bits, plus 2 bits (P and M) = 10 bits = 2 bytes.",
                "Max entries in a one-page table = 4 KB / 2 bytes = 2,048 = 2^11 -> 11 bits per level. The page number is 20 bits -> 2 levels (11 + 9).",
                "Level 1 covers 11 bits = 2,048 entries x 2 bytes = 4,096 bytes, exactly one page, so there is no internal fragmentation in it.",
                "Level 2 covers the remaining 9 bits = 512 entries x 2 bytes = 1,024 bytes, held in a 4 KB page, so 4 KB - 1 KB = 3 KB is wasted. A's pages 0, 1 and 2 all fall in the same level-2 table, so only one such table is allocated, which makes 3 KB the minimum."
            ],
            "answer": "a) Pages 0, 1, 2 -> frames 10, 20, 30.\nb) 82 KB.\nc) 10 bits = 2 bytes.\nd) 2 levels.\ne) 3 KB.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Page number",
                        "0",
                        "1",
                        "2"
                    ],
                    "rows": [
                        [
                            "Frame number",
                            "10",
                            "20",
                            "30"
                        ]
                    ],
                    "caption": "Process A page table, frames taken from the head of the free list."
                }
            ],
            "trap": "التفتيت الداخلي هنا في جداول الصفحات نفسها، مش في صفحات العملية."
        },
        {
            "n": 8,
            "qEn": "Assuming a page size of 4 Kbytes and that a page table entry takes 4 bytes, how many levels of page tables would be required to map a 64-bit address space, if the top level page table fits into a single page?",
            "qWant": "عدد مستويات جداول الصفحات اللازمة لتغطية مساحة 64 بت.",
            "qGiven": [
                "Page size: 4 KB",
                "Page table entry: 4 bytes",
                "Address space: 64 bits",
                "Top level page table fits in a single page"
            ],
            "q": "Assuming a page size of 4 Kbytes and that a page table entry takes 4 bytes, how many levels of page tables would be required to map a 64-bit address space, if the top level page table fits into a single page?",
            "idea": "Each level covers (entries per page) x (page size), and the levels multiply until they reach the address space.",
            "steps": [
                "A one-page table = 4 KB / 4 bytes = 1,024 entries = 2^10, and each entry points to one 4 KB page = 2^12.",
                "1 level covers 2^22, 2 levels 2^32, 3 levels 2^42, 4 levels 2^52, 5 levels 2^62.",
                "2^62 is less than 2^64, so a 6th level is needed, and only 2 bits of it.",
                "That keeps the address at 64 bits instead of 72, and the top level table has only 4 entries."
            ],
            "answer": "6 levels.\nThe 6th level needs only 2 bits, so the top level page table has 4 entries.",
            "trap": "خمس مستويات بتغطي 2 أس 62 بس، فالسادس لازم، وبس 2 بت منه."
        },
        {
            "n": 9,
            "qEn": "for a 32 bit virtual address machine suppose we divide the logical address into three level paging as follows: 7 bit | 7 bit | 8 bit | 10 bit. a. Determine the page size b. No of pages for the page table c. What's the maximum no of pages for each process. d. If we use 16 bit for the frame number in page table, find the total physical memory size",
            "qWant": "حجم الصفحة، وعدد جداول الصفحات، وأقصى عدد صفحات للعملية، وحجم الذاكرة الفيزيائية.",
            "qGiven": [
                "Logical address: 32 bits, split 7 | 7 | 8 | 10",
                "Frame number: 16 bits"
            ],
            "q": "for a 32 bit virtual address machine suppose we divide the logical address into three level paging as follows: 7 bit | 7 bit | 8 bit | 10 bit. a. Determine the page size b. No of pages for the page table c. What's the maximum no of pages for each process. d. If we use 16 bit for the frame number in page table, find the total physical memory size",
            "idea": "The offset is the last field, the page number is everything before it, and the number of tables comes from the entries at each level.",
            "steps": [
                "Offset 10 bits -> page size = 2^10 = 1 KB.",
                "Tables: level 1 = 1, level 2 = 2^7 = 128, level 3 = 2^7 x 2^7 = 2^14 = 16,384, so 1 + 128 + 16,384 = 16,513 tables.",
                "Max pages per process = 2^(7 + 7 + 8) = 2^22 pages.",
                "Physical memory = 2^16 frames x 2^10 bytes = 2^26 bytes = 64 MB."
            ],
            "answer": "a) 1 KB.\nb) 1 + 2^7 + 2^14 = 16,513 tables.\nc) 2^22 pages.\nd) 2^26 bytes = 64 MB.",
            "trap": "عدد الجداول بيتحسب من المدخلات اللي في كل مستوى، مش من بتات العنوان نفسها."
        },
        {
            "n": 10,
            "qEn": "8.11. Consider a system with memory mapping done on a page basis and using a single level page table. Assume that the necessary page table is always in memory. a. If a memory reference takes 250 ns, how long does a paged memory reference take? b. Now we add an MMU that imposes an overhead of 30 ns on a hit or a miss. If we assume that 85% of all memory references hit in the MMU TLB, what is the Effective Memory Access Time (EMAT)? c. Explain how the TLB hit rate affects the EMAT.",
            "qWant": "زمن الوصول بدون TLB، والزمن الفعال مع الـ TLB، وأثر نسبة الإصابة.",
            "qGiven": [
                "Memory reference: 250 ns",
                "MMU overhead: 30 ns on a hit or a miss",
                "TLB hit rate: 85%",
                "Single level page table, always in memory"
            ],
            "q": "8.11. Consider a system with memory mapping done on a page basis and using a single level page table. Assume that the necessary page table is always in memory. a. If a memory reference takes 250 ns, how long does a paged memory reference take? b. Now we add an MMU that imposes an overhead of 30 ns on a hit or a miss. If we assume that 85% of all memory references hit in the MMU TLB, what is the Effective Memory Access Time (EMAT)? c. Explain how the TLB hit rate affects the EMAT.",
            "idea": "The effective time is the hit rate times the hit path plus the miss rate times the miss path, with the TLB overhead paid in both.",
            "steps": [
                "Without TLB: 250 ns to get the page table entry + 250 ns to reach the data = 500 ns.",
                "Hit: 30 + 250 = 280 ns. Miss: 30 + 250 + 250 = 530 ns.",
                "EMAT = 0.85 x 280 + 0.15 x 530 = 238 + 79.5 = 317.5 ns.",
                "A higher hit rate lowers the EMAT, because the extra 250 ns of a miss carries less weight."
            ],
            "answer": "a) 500 ns.\nb) EMAT = 317.5 ns.\nc) The higher the hit rate, the lower the EMAT.",
            "trap": "الـ 30 نانوثانية بتتدفع في الحالتين، إصابة أو خطأ، فمتنساهاش في حالة الخطأ."
        },
        {
            "n": 11,
            "qEn": "consider the following: TLB access time = 0.1 micro second, p(TLB hit) = 0.7. RAM access time = 1 micro sec, P(no page fault) = 0.8. page access time from hard disk into Ram is 3 milli sec. a) in case of a TLB hit, and no page fault, what will the total memory access time, T1, be? b) in case of a TLB hit, and a page fault, what will the total memory access time, T2, be? c) in case of a TLB miss, page table in Ram, and no page fault, what will the total memory access time, T3, be? d) in case of a TLB miss, page table in Ram, and page fault, what will the total memory access time, T4, be? e) write an equation for the effective memory access from all the previous cases (assume page table is always in Ram) - use the notation T1, T2, ...",
            "qWant": "أزمنة الحالات الأربعة، والمعادلة النهائية للزمن الفعال.",
            "qGiven": [
                "TLB access: 0.1 micro second",
                "P(TLB hit) = 0.7",
                "RAM access: 1 micro second",
                "P(no page fault) = 0.8",
                "Page from hard disk into RAM: 3 milli seconds"
            ],
            "q": "consider the following: TLB access time = 0.1 micro second, p(TLB hit) = 0.7. RAM access time = 1 micro sec, P(no page fault) = 0.8. page access time from hard disk into Ram is 3 milli sec. a) in case of a TLB hit, and no page fault, what will the total memory access time, T1, be? b) in case of a TLB hit, and a page fault, what will the total memory access time, T2, be? c) in case of a TLB miss, page table in Ram, and no page fault, what will the total memory access time, T3, be? d) in case of a TLB miss, page table in Ram, and page fault, what will the total memory access time, T4, be? e) write an equation for the effective memory access from all the previous cases (assume page table is always in Ram) - use the notation T1, T2, ...",
            "idea": "Add up the accesses each case pays for, then weight each case by its probability.",
            "steps": [
                "T1 (TLB hit, no fault) = 0.1 + 1 = 1.1 micro seconds.",
                "T2 (TLB hit, page fault) = 0.1 + 3,000 + 1 = 3,001.1 micro seconds.",
                "T3 (TLB miss, no fault) = 0.1 + 1 (page table) + 1 = 2.1 micro seconds.",
                "T4 (TLB miss, page fault) = 0.1 + 1 + 3,000 + 1 = 3,002.1 micro seconds.",
                "Effective time = 0.7 x 0.8 x T1 + 0.7 x 0.2 x T2 + 0.3 x 0.8 x T3 + 0.3 x 0.2 x T4."
            ],
            "answer": "T1 = 1.1, T2 = 3,001.1, T3 = 2.1, T4 = 3,002.1 micro seconds.\nEffective time = 0.7 x 0.8 x T1 + 0.7 x 0.2 x T2 + 0.3 x 0.8 x T3 + 0.3 x 0.2 x T4.",
            "trap": "احتمال الإصابة في الـ TLB واحتمال الخطأ بيتضربوا في بعض، مش بيتجمعوا."
        },
        {
            "n": 12,
            "qEn": "In a system using a virtual paging, the page size is 4 KB, the program virtual memory size is 4 GB and the physical memory size is 10 MB. The free frame list is (10, 20, 30, 40, 50). Frame allocation will be done from the list head (left most) while deallocated frame is inserted into tail. Assume that process A is just loaded into RAM with pre-paging fetch policy and a resident set of size 3 pages. No page is referenced yet. The page table of process A is as follows. Assume the replacement policy is Least Recently Used (LRU). The TLB cache size is 2. Consider the following sequence of page references for process A: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r). Answer the following questions: 1. Is process A virtual address 13 KB exist in RAM? If yes, what's the corresponding physical address (in KB/MB)? If no, explain why? 2. What's the process A virtual address that corresponds to a physical address 401 KB (in KB)? 3. What's the content of the TLB (Page number, frame number and modified bit) after the 3rd reference (3 w)? 4. What's the final content of the TLB (Page number, frame number and modified bit) after the last reference? 5. What's the total number of TLB hits?",
            "qWant": "هل العنوان 13 كيلو موجود وإيه عنوانه الفيزيائي، والعنوان الوهمي المقابل للفيزيائي 401 كيلو، ومحتوى الـ TLB بعد المرجع التالت وبعد الأخير، وعدد الإصابات.",
            "qGiven": [
                "Page size: 4 KB",
                "Program virtual memory: 4 GB",
                "Physical memory: 10 MB",
                "Free frame list: 10, 20, 30, 40, 50, allocated from the head, freed frames go to the tail",
                "Process A: just loaded, pre-paging, resident set 3 pages, no page referenced yet",
                "Page table (page -> frame, present bit): 0 -> 100, 1  |  1 -> -, 0  |  2 -> -, 0  |  3 -> 400, 1",
                "Replacement: LRU. TLB size: 2",
                "References: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r)"
            ],
            "q": "In a system using a virtual paging, the page size is 4 KB, the program virtual memory size is 4 GB and the physical memory size is 10 MB. The free frame list is (10, 20, 30, 40, 50). Frame allocation will be done from the list head (left most) while deallocated frame is inserted into tail. Assume that process A is just loaded into RAM with pre-paging fetch policy and a resident set of size 3 pages. No page is referenced yet. The page table of process A is as follows. Assume the replacement policy is Least Recently Used (LRU). The TLB cache size is 2. Consider the following sequence of page references for process A: 3 (r), 2 (r), 3 (w), 1 (w), 0 (w), 3 (r). Answer the following questions: 1. Is process A virtual address 13 KB exist in RAM? If yes, what's the corresponding physical address (in KB/MB)? If no, explain why? 2. What's the process A virtual address that corresponds to a physical address 401 KB (in KB)? 3. What's the content of the TLB (Page number, frame number and modified bit) after the 3rd reference (3 w)? 4. What's the final content of the TLB (Page number, frame number and modified bit) after the last reference? 5. What's the total number of TLB hits?",
            "idea": "Walk the references one by one: a present page costs nothing, a missing page comes from the head of the free list, and LRU evicts the least recently used page when the resident set is full.",
            "steps": [
                "13 KB = page 3 (12 KB to 16 KB), offset 1 KB. Page 3 is present in frame 400 -> 400 x 4 + 1 = 1,601 KB.",
                "The other way round: physical address 401 KB = frame 100 x 4 + offset 1 KB -> page 0, so the virtual address is 1 KB.",
                "Reference 3 (r) hits the TLB once page 3 is loaded, 2 (r) faults and takes frame 10 from the head of the free list, 3 (w) marks page 3 modified.",
                "After the 3rd reference the TLB holds page 3 (frame 400, modified 1) and page 2 (frame 10, modified 0).",
                "1 (w) faults and takes frame 20, 0 (w) hits the present page 0 in frame 100 and marks it modified, 3 (r) hits. LRU drops pages 2 and 1, so the TLB ends with page 0 (frame 100, modified 1) and page 3 (frame 400, modified 1).",
                "TLB hits: only the last reference 3 (r) hits, so 1 hit."
            ],
            "answer": "1) Yes, 1,601 KB.\n2) 1 KB.\n3) Page 3 -> frame 400, modified 1, and page 2 -> frame 10, modified 0.\n4) Page 0 -> frame 100, modified 1, and page 3 -> frame 400, modified 1.\n5) 1 TLB hit.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "TLB after",
                        "Page",
                        "Frame",
                        "Modified"
                    ],
                    "rows": [
                        [
                            "3rd reference",
                            "3",
                            "400",
                            "1"
                        ],
                        [
                            "3rd reference",
                            "2",
                            "10",
                            "0"
                        ],
                        [
                            "last reference",
                            "0",
                            "100",
                            "1"
                        ],
                        [
                            "last reference",
                            "3",
                            "400",
                            "1"
                        ]
                    ],
                    "caption": "TLB contents at the two points the question asks about."
                }
            ],
            "trap": "الـ pre-paging بتحمّل صفحات الـ resident set بس، فالصفحة 1 و2 لسه مش موجودة والمراجع هي اللي بتجيبهم."
        },
        {
            "n": 13,
            "qEn": "Assume you want to implement a hashed inverted page table for the same addressing scheme as depicted in Figure 8.4, using a hash function that maps the 20-bit page number into a 6-bit hash value. The table entry contains the page number, the frame number, and a chain pointer. If the page table allocates space for up to 3 overflow entries per hashed entry, how much memory space does the hashed inverted page table take?",
            "qWant": "حجم الجدول المقلوب بالكامل، وحجم المدخل الواحد.",
            "qGiven": [
                "Addressing scheme: 4 GB virtual memory, 4 KB pages, 4 GB physical memory",
                "Page number: 20 bits",
                "Hash value: 6 bits",
                "Overflow entries: up to 3 per hashed entry"
            ],
            "q": "Assume you want to implement a hashed inverted page table for the same addressing scheme as depicted in Figure 8.4, using a hash function that maps the 20-bit page number into a 6-bit hash value. The table entry contains the page number, the frame number, and a chain pointer. If the page table allocates space for up to 3 overflow entries per hashed entry, how much memory space does the hashed inverted page table take?",
            "idea": "A hashed inverted table has one entry per hash value plus its overflow chain, and each entry holds page number, frame number and chain pointer.",
            "steps": [
                "6-bit hash -> 2^6 = 64 hashed entries.",
                "With 3 overflow entries each: 4 x 64 = 256 entries in the table.",
                "Entry = page number 20 bits + frame number 20 bits (4 GB / 4 KB = 1 M frames = 2^20) + chain pointer 8 bits (256 entries) = 48 bits.",
                "Table = 256 x 48 bits = 12,288 bits = 1,536 bytes."
            ],
            "answer": "256 entries, each 48 bits.\nTotal = 256 x 48 bits = 12,288 bits = 1,536 bytes.",
            "trap": "الـ 3 overflow معناها 4 مدخلات لكل قيمة hash، مش 3."
        },
        {
            "n": 14,
            "qEn": "In a system using a virtual paging: page size is 4 MB, program virtual memory size is 4 GB, physical memory size is 4 GB. It's desired to limit the page table size to one page. Answer the following questions: a) What's the size (in bytes) of a page table entry to support virtual paging? b) What's the min number of levels for the page tables? c) If an inverted page table is used, how many entries in it? d) If the max number of processes is 1024, what's the number of bits of each entry in this inverted page table?",
            "qWant": "حجم المدخل، وعدد المستويات، وعدد مدخلات الجدول المقلوب، وبتات مدخله.",
            "qGiven": [
                "Page size: 4 MB",
                "Program virtual memory: 4 GB",
                "Physical memory: 4 GB",
                "Page table limited to one page",
                "Max processes: 1,024"
            ],
            "q": "In a system using a virtual paging: page size is 4 MB, program virtual memory size is 4 GB, physical memory size is 4 GB. It's desired to limit the page table size to one page. Answer the following questions: a) What's the size (in bytes) of a page table entry to support virtual paging? b) What's the min number of levels for the page tables? c) If an inverted page table is used, how many entries in it? d) If the max number of processes is 1024, what's the number of bits of each entry in this inverted page table?",
            "idea": "The entry size comes from the frame number bits, the levels from the page number bits over the bits each level can index, and the inverted table has one entry per frame.",
            "steps": [
                "Frames = 4 GB / 4 MB = 1,024 = 2^10 -> 10 bits, plus 2 bits (P and M) = 12 bits.",
                "Max entries in a one-page table = 4 MB / 2 bytes = 2^21, while the page number is 4 GB / 4 MB = 1,024 = 10 bits, so one level is enough.",
                "Inverted table entries = number of frames = 1,024 = 1 K.",
                "Each entry = page number 10 bits + process id 10 bits + chain index 10 bits = 30 bits."
            ],
            "answer": "a) 12 bits.\nb) 1 level.\nc) 1,024 entries.\nd) 30 bits.",
            "trap": "الجدول المقلوب مدخلاته بعدد الإطارات مش بعدد الصفحات، فمتخلطش بينهم."
        },
        {
            "n": 15,
            "qEn": "In a system using segmentation, what is the advantage of using a minimum segment size? What is the advantage of having a maximum segment size?",
            "qWant": "ليه فيه حد أدنى وحد أقصى لحجم المقطع.",
            "qGiven": [
                "Segmentation system",
                "Two questions: why a minimum segment size, and why a maximum one"
            ],
            "q": "In a system using segmentation, what is the advantage of using a minimum segment size? What is the advantage of having a maximum segment size?",
            "idea": "The minimum is about the fragmentation a segment leaves behind, and the maximum is about keeping room for other programs.",
            "steps": [
                "Minimum size: a segment never leaves a fragment too small to be used by another segment when it leaves memory.",
                "Maximum size: no single segment takes the whole memory and leaves nothing for other programs, which keeps multiprogramming possible."
            ],
            "answer": "Minimum size: keeps the leftover fragments usable, so external fragmentation hurts less.\nMaximum size: keeps memory available for other processes, so multiprogramming stays possible.",
            "trap": "الحد الأدنى بيخص الفراغ اللي المقطع بيسيبه، والأقصى بيخص إن الذاكرة تفضل فيها مساحة لعمليات تانية."
        },
        {
            "n": 16,
            "qEn": "Assume that a task is divided into four equal-sized segments and that the system builds an eight-entry page descriptor table for each segment. Thus, the system has a combination of segmentation and paging. Assume also that the page size is 2 Kbytes. 1. What is the maximum size of each segment? 2. What is the maximum logical address space for the task? 3. Assume that an element in physical location (00021ABC)16 is accessed by this task. What is the format of the logical address that the task generates for it (explain the parts of the logical address)? 4. What is the physical memory size for the system? And then what is the number of frames for the physical memory?",
            "qWant": "أقصى حجم مقطع، وأقصى مساحة منطقية، وشكل العنوان المنطقي، وحجم الذاكرة الفيزيائية وعدد إطاراتها.",
            "qGiven": [
                "Segments: 4, equal size",
                "Page descriptor table per segment: 8 entries",
                "Page size: 2 KB",
                "Physical address accessed: (00021ABC)16"
            ],
            "q": "Assume that a task is divided into four equal-sized segments and that the system builds an eight-entry page descriptor table for each segment. Thus, the system has a combination of segmentation and paging. Assume also that the page size is 2 Kbytes. 1. What is the maximum size of each segment? 2. What is the maximum logical address space for the task? 3. Assume that an element in physical location (00021ABC)16 is accessed by this task. What is the format of the logical address that the task generates for it (explain the parts of the logical address)? 4. What is the physical memory size for the system? And then what is the number of frames for the physical memory?",
            "idea": "A segment is as large as its page table can address, the logical address is segment number + page number + offset, and the physical address width comes from its hex digits.",
            "steps": [
                "Segment size = 8 entries x 2 KB = 16 KB.",
                "Max logical address space = 4 segments x 16 KB = 64 KB.",
                "Logical address = segment number + page number + offset: 4 segments -> 2 bits, 8 pages -> 3 bits, 2 KB -> 11 bits, so 16 bits in total.",
                "For (00021ABC)16 the offset is the lowest 11 bits = 010 1011 1100.",
                "The physical address is 8 hex digits = 32 bits, so physical memory = 2^32 = 4 GB, and frames = 2^32 / 2^11 = 2^21 = 2 M frames."
            ],
            "answer": "1) 16 KB.\n2) 64 KB.\n3) 2 bits segment + 3 bits page + 11 bits offset = 16 bits, and the offset here is 010 1011 1100.\n4) Physical memory 4 GB, with 2^21 = 2 M frames.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Segment (2 bits)",
                        "Page (3 bits)",
                        "Offset (11 bits)"
                    ],
                    "rows": [
                        [
                            "",
                            "",
                            "010 1011 1100"
                        ]
                    ],
                    "caption": "The logical address format for the physical address (00021ABC)16."
                }
            ],
            "trap": "الـ 16 بت دي للعنوان المنطقي؛ العنوان الفيزيائي 32 بت لأن الـ hex فيه 8 خانات، فمتخلطش بين الاتنين."
        },
        {
            "n": 17,
            "qEn": "In a system using a combined segmentation and paging: the max segment size is 4 MB, the page size is 4 KB, the process virtual memory size is 4 GB and the physical memory (RAM) size is 4 GB. It's desired to limit the page table size to one page. The free frame list is (10, 20, 30, 40, 50, 60, 70, 80). Frames allocation is done from the list head (left most). Process A with 2 segments of size 3 KB and 6 KB, respectively, will be completely loaded into RAM. 1. What's the max number of segments for each process? What's the size (in bits) of the offset field? 2. If each entry in the page table contains 12 access and permission bits (i.e. present, modified, used, ...etc.), what's the size of the page table? What's the min number of levels for the page tables? 3. For process A: what's the start address of its segment table? Construct its segment table and page tables showing the following: (Assume the 1st segment is completely loaded before the 2nd one) a. segment table fields: segment number, base and limit. b. Page table fields: page number and frame number. What's the process A virtual address that corresponds to physical address (0003C000)16?",
            "qWant": "أقصى عدد مقاطع وحجم الإزاحة، وحجم جدول الصفحات وعدد مستوياته، وجدول المقاطع والصفحات، والعنوان الوهمي المقابل للفيزيائي.",
            "qGiven": [
                "Max segment size: 4 MB",
                "Page size: 4 KB",
                "Process virtual memory: 4 GB",
                "Physical memory: 4 GB",
                "Page table limited to one page, entries carry 12 access and permission bits",
                "Free frame list: 10, 20, 30, 40, 50, 60, 70, 80, allocated from the head",
                "Process A: 2 segments of 3 KB and 6 KB, completely loaded, first segment loaded first"
            ],
            "q": "In a system using a combined segmentation and paging: the max segment size is 4 MB, the page size is 4 KB, the process virtual memory size is 4 GB and the physical memory (RAM) size is 4 GB. It's desired to limit the page table size to one page. The free frame list is (10, 20, 30, 40, 50, 60, 70, 80). Frames allocation is done from the list head (left most). Process A with 2 segments of size 3 KB and 6 KB, respectively, will be completely loaded into RAM. 1. What's the max number of segments for each process? What's the size (in bits) of the offset field? 2. If each entry in the page table contains 12 access and permission bits (i.e. present, modified, used, ...etc.), what's the size of the page table? What's the min number of levels for the page tables? 3. For process A: what's the start address of its segment table? Construct its segment table and page tables showing the following: (Assume the 1st segment is completely loaded before the 2nd one) a. segment table fields: segment number, base and limit. b. Page table fields: page number and frame number. What's the process A virtual address that corresponds to physical address (0003C000)16?",
            "idea": "The offset comes from the page size, the segment number from the max segment size over it, and the page table size from the pages a segment can hold.",
            "steps": [
                "Max segment 4 MB with 4 KB pages -> offset 12 bits, segment number 22 - 12 = 10 bits -> 1,024 segments.",
                "Page table: a 4 MB segment holds 1,024 pages, each entry 10 frame bits + 12 permission bits = 22 bits, rounded to 4 bytes -> 4 KB, which fits one page, so 1 level.",
                "Segment table starts at 10 x 4 KB = 40 KB. Segment 0 (3 KB) has its page table at 20 x 4 KB = 80 KB with page 0 in frame 30. Segment 1 (6 KB) has its table at 40 x 4 KB with pages in frames 50 and 60.",
                "Physical address (0003C000)16: offset 0xC000 = 48 KB, so frame 48, and frame 48 belongs to segment 1 page 1.",
                "That virtual address = segment 1 base (4 MB) + page 1 offset (4 KB) = 4 MB + 4 KB = (00401000)16."
            ],
            "answer": "1) 1,024 segments, offset 12 bits.\n2) Page table 4 KB, 1 level.\n3) Segment table at 40 KB, segment 0 -> base 80 KB, limit 3 KB, segment 1 -> base 40 x 4 KB, limit 6 KB; segment 0 page 0 in frame 30, segment 1 pages in frames 50 and 60.\n4) Virtual address (00401000)16 = 4 MB + 4 KB.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Segment",
                        "Base",
                        "Limit"
                    ],
                    "rows": [
                        [
                            "0",
                            "20 x 4 KB",
                            "3 KB"
                        ],
                        [
                            "1",
                            "40 x 4 KB",
                            "6 KB"
                        ]
                    ],
                    "caption": "Process A segment table."
                },
                {
                    "k": "table",
                    "head": [
                        "Page",
                        "0",
                        "1"
                    ],
                    "rows": [
                        [
                            "Frame (segment 0)",
                            "30",
                            "-"
                        ],
                        [
                            "Frame (segment 1)",
                            "50",
                            "60"
                        ]
                    ],
                    "caption": "Process A page tables: segment 0 needs one page, segment 1 needs two."
                }
            ],
            "trap": "الإزاحة 12 بت جاية من حجم الصفحة، ورقم المقطع 10 بت من أقصى حجم مقطع ÷ حجم الصفحة."
        },
    ],
};
