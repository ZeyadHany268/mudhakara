import type { Sheet } from './types';

export const S1: Sheet = {
    "slug": "ram-management",
    "num": "1",
    "titleAr": "شيت 1: إدارة الرام",
    "titleEn": "Sheet I: RAM Management",
    "source": "ملف [1] SHEET - RAM Management.pdf من فولدر 3. Sheets في الدرايف",
    "covers": "Buddy System، وPaging بجدول الصفحات والعناوين، وSegmentation، وأسئلة عامة، ومحاضرة L03",
    "problems": [
        {
            "n": 1,
            "qEn": "In a system using Buddy System with initial memory size of 16 MB. Consider the following sequence of memory allocation/de-allocation. For each allocation request, indicate whether it's granted or not? If granted, what's the start address of this allocation?",
            "qWant": "كل طلب: هل ينجح ولا يترفض؟ ولو نجح، إيه عنوان البداية بالميجا؟",
            "qGiven": [
                "Initial memory size: 16 MB",
                "Requests, in order:",
                "1. Allocate 7 MB of Process A",
                "2. Allocate 1 MB of Process B",
                "3. Allocate 5 MB of Process C",
                "4. De-allocate Process A",
                "5. Allocate 3 MB of Process D"
            ],
            "q": "المعطى:\nنظام **Buddy System** بيبدأ بـ 16 ميجا.\nالطلبات اللي جت بالترتيب: تخصيص 7 ميجا لعملية A، وبعدها تخصيص 1 ميجا لعملية B، وبعدها تخصيص 5 ميجا لعملية C، وبعدها تحرير العملية A، وبعدها تخصيص 3 ميجا لعملية D.\n\nالمطلوب:\nكل طلب بيتقبل ولا لأ؟ ولو اتقبل، إيه عنوان البداية بتاعه؟",
            "idea": "**Buddy System** splits memory into power-of-two blocks. Each request takes the smallest block that fits, and a freed block merges with its own buddy only.",
            "steps": [
                "Request 1: 7 MB rounds up to 8 MB. Memory 16 MB splits into 8 + 8, and A takes the first 8 MB at address 0.",
                "Request 2: 1 MB, so the second 8 MB splits into 4 + 4, then 2 + 2, then 1 + 1. B takes the first 1 MB at address 8.",
                "Free list after that: 1 MB at 9, 2 MB at 10, 4 MB at 12.",
                "Request 3: 5 MB needs an 8 MB block. No 8 MB block is free, so the request is rejected.",
                "Request 4: freeing A returns 8 MB at address 0, but the merge fails because the second 8 MB block is not entirely free.",
                "Request 5: 3 MB needs a 4 MB block. Free blocks are 4 MB at 12 and 8 MB at 0, so it takes the smallest one that fits: 4 MB at 12."
            ],
            "answer": "A: accepted, starts at 0 MB.\nB: accepted, starts at 8 MB.\nC: rejected, no free 8 MB block.\nAfter freeing A: D is accepted and starts at 12 MB.",
            "trap": "التحرير في الـ **Buddy** بيدمج مع الـ buddy المباشر بس، ومش أي بلوك فاضي جنبه.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Request",
                        "Accepted?",
                        "Start address"
                    ],
                    "rows": [
                        [
                            "7 MB - A",
                            "yes",
                            "0 MB"
                        ],
                        [
                            "1 MB - B",
                            "yes",
                            "8 MB"
                        ],
                        [
                            "5 MB - C",
                            "no",
                            "-"
                        ],
                        [
                            "free A",
                            "-",
                            "-"
                        ],
                        [
                            "3 MB - D",
                            "yes",
                            "12 MB"
                        ]
                    ],
                    "caption": "The sheet's own answer, as a table."
                }
            ]
        },
        {
            "n": 2,
            "qEn": "Consider a paged logical address space (composed of 32 pages of 2 Kbytes each) mapped into a 1-Mbyte physical memory space.",
            "qWant": "شكل العنوان المنطقي، وطول وعرض جدول الصفحات، وإيه اللي يحصل فيه لو الذاكرة الفيزيائية اتقللت للنص.",
            "qGiven": [
                "Logical address space: 32 pages",
                "Page size: 2 KB",
                "Physical memory: 1 MB",
                "Asked: 1. format of the logical address  2. length and width of the page table, disregarding the access-rights bits  3. effect on the page table if the physical memory is reduced by half"
            ],
            "q": "المعطى:\nمساحة العناوين المنطقية فيها 32 صفحة، وكل صفحة 2 كيلو، ومربوطة بذاكرة فيزيائية 1 ميجا.\n\nالمطلوب:\n(1) شكل العنوان المنطقي.\n(2) طول **page table** وعرضه، من غير بتات الصلاحيات.\n(3) لو الذاكرة الفيزيائية اتقللت للنص، إيه اللي يحصل في الجدول؟",
            "idea": "The number of pages sets the **page number** bits, the page size sets the **offset** bits, and the physical memory size sets the **frame number** bits.",
            "steps": [
                "Page number: 32 = 2^5 -> 5 bits.",
                "Offset: 2 KB = 2^11 -> 11 bits, so the logical address is 16 bits = 5 + 11.",
                "Table length = number of entries = 32 entries.",
                "Table width = frame number bits: 1 MB / 2 KB = 2^20 / 2^11 = 2^9 = 512 frames -> 9 bits.",
                "With the physical memory halved: 2^19 / 2^11 = 2^8 = 256 frames -> 8 bits."
            ],
            "answer": "Logical address: 16 bits = 5 bits page number + 11 bits offset.\nPage table: 32 entries x 9 bits.\nWith the physical memory halved, the width drops to 8 bits and the length stays 32.",
            "trap": "طول الجدول = عدد الصفحات، وعرضه = بتات رقم الإطار؛ الاتنين مش نفس الحاجة.",
        },
        {
            "n": 3,
            "qEn": "A system using paging has a user 1 with the shown page table. If the page size is 4 Kbytes, what is the minimum possible main memory size? What is the physical address for user 1 address (10111100001010)2? - use your minimum main memory size. If a second user has a user address of 14 bits and shares with user 1 the user 1 page 3, what is its page table? The free frame list is (112, 100, 45, 102, 2, 13, 33, 98, 63, 62, 61). You may use decimal numbers inside your page table only.",
            "qWant": "أقل حجم ممكن للذاكرة الرئيسية، والعنوان الفيزيائي لعنوان المستخدم الأول، وجدول صفحات المستخدم التاني.",
            "qGiven": [
                "Page size: 4 KB",
                "User 1 page table (page -> frame): 0 -> 20, 1 -> 30, 2 -> 40, 3 -> 15, 4 -> 17, 5 -> 31, 6 -> 127, 7 -> 101",
                "User 1 address: 10111100001010",
                "Second user: 14-bit address, shares user 1 page 3",
                "Free frame list: 112, 100, 45, 102, 2, 13, 33, 98, 63, 62, 61"
            ],
            "q": "المعطى:\nنظام أقصى رقم إطار فيه 127، وحجم الصفحة 4 كيلو.\nعنوان منطقي معطى: 10111100001010 (14 بت).\nوفيه مستخدم تاني عنده عنوان 14 بت، وعايز يشارك المستخدم الأول في صفحة.\n\nالمطلوب:\nأقل حجم ممكن للذاكرة الرئيسية، والعنوان الفيزيائي، وجدول صفحات المستخدم التاني.",
            "idea": "The maximum frame number fixes the minimum number of frames. The page size gives the offset bits, and what is left splits into page number and frame number.",
            "steps": [
                "Max frame number 127 means at least 128 frames, numbered 0 to 127.",
                "Minimum main memory = 128 x 4 KB = 512 KB.",
                "Page size 4 KB -> offset 12 bits. Memory 512 KB = 2^19 -> physical address 19 bits.",
                "The printed address is 10111100001010, 14 bits: 12042. Page number = 12042 / 4096 = 2, and the offset = 12042 - 2 x 4096 = 3850 (1111 0000 1010).",
                "Page 2 -> frame 40, so the physical address is 19 bits = 0101000 (7 bits) + 1111 0000 1010 = 167,690.",
                "Second user: 14 bits = 16 KB = 4 pages, and it shares page 3 of the first user (frame 15). So frame 15 must appear in its table and the rest come from the free list."
            ],
            "answer": "Minimum main memory = 512 KB.\nAddress 10111100001010 = 12042 -> page 2, offset 3850 (1111 0000 1010).\nPhysical address 19 bits = 0101000 111100001010 = 167,690 (frame 40 + offset 3850).\nSecond user's table:\n1) page 0 -> shared frame 15\n2) page 1 -> frame 112\n3) page 2 -> frame 100\n4) page 3 -> frame 45",
            "trap": "الشيت بيقسم العنوان 3 + 12 بت ويطلّع صفحة 5، والعنوان المطبوع 14 بت بس: 12042 ÷ 4096 = صفحة 2 والباقي 3850، والصفحة 2 في الإطار 40.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "P#",
                        "0",
                        "1",
                        "2",
                        "3"
                    ],
                    "rows": [
                        [
                            "F#",
                            "15",
                            "112",
                            "100",
                            "45"
                        ]
                    ],
                    "caption": "Second user's page table as in the sheet: its page 3 points to the shared frame 15."
                }
            ]
        },
        {
            "n": 4,
            "qEn": "In a system using a virtual paging, the page size is 4 KB, the process virtual memory size is 32 KB and the physical memory (RAM) size is 1 MB. Process A has the following page table:",
            "qWant": "العنوان الفيزيائي المقابل للعنوان الوهمي، وجدول صفحات العملية B.",
            "qGiven": [
                "Page size: 4 KB",
                "Process virtual memory: 32 KB",
                "Physical memory: 1 MB",
                "Process A page table (page -> frame): 0 -> 10, 1 -> 20, 2 -> 30, 3 -> 40",
                "Asked: 1. physical address for virtual address (000 0100 0000 0000)2  2. free frame list (50, 60, 70, 80), allocation from the list head, process B is 6 KB, completely loaded, shares process A page 0 -> construct process B page table"
            ],
            "q": "المعطى:\nنظام **virtual paging**: الصفحة 4 كيلو، ومساحة العملية الوهمية 32 كيلو، والذاكرة الفيزيائية 1 ميجا.\nجدول صفحات العملية A: الصفحة 0 على الإطار 10، والصفحة 1 على 20، والصفحة 2 على 30، والصفحة 3 على 40.\nقائمة الفريمات الحرة: 50، 60، 70، 80، والتخصيص بيبدأ من أولها.\n\nالمطلوب:\n(1) العنوان الفيزيائي اللي يقابل العنوان الوهمي 000 0100 0000 0000.\n(2) العملية B حجمها 6 كيلو وبتتحمّل كاملة، وبتشارك A في صفحتها رقم 0 — اعمل جدول صفحات B.",
            "idea": "The page number comes from the leading bits of the address (8 pages -> 3 bits) and the offset from the rest. Physical address = frame number x page size + offset.",
            "steps": [
                "Process space 32 KB / 4 KB = 8 pages -> page number 3 bits, offset 12 bits (address 15 bits).",
                "Address 000 0100 0000 0000: page number 000 = 0, offset 0100 0000 0000 = 1024.",
                "Page 0 -> frame 10, so physical address = 10 x 4096 + 1024 = 41984 = 41 KB.",
                "Process B is 6 KB = 2 pages (8 KB reserved).",
                "B page 0 shares A page 0 -> same frame 10, and B page 1 takes the first free frame = 50."
            ],
            "answer": "1) Physical address = 41 KB = 0000 1010 0100 0000 0000\n2) B page table: page 0 -> frame 10, shared with A\n3) page 1 -> frame 50",
            "trap": "العنوان هنا 15 بت (3 رقم صفحة + 12 إزاحة)؛ لو حسبت الإزاحة غلط الإجابة كلها تتغير.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Process B",
                        "P# 0",
                        "P# 1"
                    ],
                    "rows": [
                        [
                            "F#",
                            "10",
                            "50"
                        ]
                    ],
                    "caption": "B's table: page 0 shared with A, page 1 from the first free frame."
                }
            ]
        },
        {
            "n": 5,
            "qEn": "A system using paging. The page size is 4 Kbytes. Its main memory is 1 Mbytes. User 1 requested 14 Kbytes. His page table is shown.",
            "qWant": "عدد الفريمات، ونوع التجزئة وحجمها، والعنوان الفيزيائي للعنوان المنطقي، وجدول صفحات المستخدم 2.",
            "qGiven": [
                "Page size: 4 KB",
                "Main memory: 1 MB",
                "User 1 requested: 14 KB",
                "User 1 page table (page -> frame): 0 -> 31, 1 -> 12, 2 -> 60, 3 -> 4",
                "Asked: i) number of page frames  ii) type and size of the fragmentation  iii) physical address for logical address 01010101010111  iv) user 2 page table, 16 KB, shares user 1 page 2, all other page frames are free"
            ],
            "q": "المعطى:\nنظام بيستخدم **paging**، وحجم الصفحة 4 كيلو، والذاكرة الرئيسية 1 ميجا.\nالمستخدم 1 طلب 14 كيلو، وجدول صفحاته: 0→31، و1→12، و2→60، و3→4.\n\nالمطلوب:\n(i) عدد الفريمات.\n(ii) نوع التجزئة اللي حصلت، وحجمها.\n(iii) العنوان الفيزيائي اللي يقابل العنوان المنطقي 01010101010111.\n(iv) جدول صفحات المستخدم 2، اللي بيشارك المستخدم 1 في صفحته رقم 2، وحجمه 16 كيلو، وباقي الفريمات حرة.",
            "idea": "Memory / page size = number of frames. If the requested size is not a multiple of the page size, the extra is reserved and never used: **internal fragmentation**.",
            "steps": [
                "Number of frames = 1 MB / 4 KB = 256 frames.",
                "14 KB needs 4 pages = 16 KB reserved, so 2 KB is lost inside the last page -> **internal fragmentation** of 2 KB.",
                "The printed address is 010101010111, 12 bits, value 1367, and it is smaller than one 4 KB page, so it is page 0 with offset 1367. Padding it to the 14-bit user address (00 010101010111) gives the same split: page 0, offset 1367.",
                "Page 0 -> frame 31, so address = 31 x 4096 + 1367 = 128,343 = 0011111 0101 0101 0111 (19 bits: 7-bit frame + 12-bit offset).",
                "User 2 has 16 KB = 4 pages. Its page 2 must point to the same frame as user 1 (60), and the rest are free frames."
            ],
            "answer": "(i) 256 frames.\n(ii) **internal fragmentation** of 2 KB.\n(iii) page 0, frame 31: 128,343 = 0011111 0101 0101 0111\n(iv) User 2 table: page 2 -> shared frame 60, and pages 0, 1, 3 take the first free frames (0, 1, 3 if the lowest free frames are used).",
            "trap": "العنوان المطبوع 12 بت = 1367، أصغر من صفحة واحدة، فهو صفحة 0 مش صفحة 1: الإطار 31 مش 12.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "P#",
                        "0",
                        "1",
                        "2",
                        "3"
                    ],
                    "rows": [
                        [
                            "F#",
                            "1",
                            "2",
                            "60",
                            "3"
                        ]
                    ],
                    "caption": "User 2 table: page 2 is the one shared with user 1 (frame 60), the rest are free frames."
                }
            ]
        },
        {
            "n": 6,
            "qEn": "7.12. Consider a memory-management system based on paging. The total size of the physical memory is 2 GB, laid out over pages of size 8 KB. The logical address space of each process has been limited to 256 MB.",
            "qWant": "عدد بتات العنوان الفيزيائي، وبتات رقم الإطار والإزاحة، وعدد الفريمات، وشكل العنوان المنطقي.",
            "qGiven": [
                "Physical memory: 2 GB",
                "Page size: 8 KB",
                "Logical address space per process: 256 MB",
                "Asked: a) total bits in the physical address  b) bits for page replacement and bits for page frame number  c) number of page frames  d) logical address layout"
            ],
            "q": "المعطى:\nنظام **paging**، الذاكرة الفيزيائية 2 جيجا ومقسّمة على صفحات 8 كيلو، ومساحة العناوين المنطقية لكل عملية 256 ميجا بس.\n\nالمطلوب:\n(a) عدد بتات العنوان الفيزيائي.\n(b) عدد بتات رقم الإطار، وعدد بتات الـ **offset**.\n(c) عدد الفريمات.\n(d) شكل العنوان المنطقي.",
            "idea": "Everything is a power of two: bits = log2(size), and frame number = memory / page size.",
            "steps": [
                "(a) 2 GB = 2^31 -> physical address 31 bits.",
                "(b) Offset = 8 KB = 2^13 -> 13 bits, so frame number = 31 - 13 = 18 bits.",
                "(c) Number of frames = 2^18 = 262144 frames.",
                "(d) 256 MB / 8 KB = 2^28 / 2^13 = 2^15 -> page number 15 bits + offset 13 bits = 28 bits."
            ],
            "answer": "(a) 31 bits.\n(b) 18 bits for the frame number and 13 bits for the offset.\n(c) 262144 frames.\n(d) Logical address 28 bits = 15 bits page number + 13 bits offset.",
            "trap": "الـ 256 ميجا مساحة منطقية → 28 بت، مش 31؛ الـ 31 بت للعنوان الفيزيائي.",
        },
        {
            "n": 7,
            "qEn": "7.13. Write the binary translation of the logical address 0011000000110011 under the following hypothetical memory management schemes, and explain your answer: a. A paging system with a 512-address page size, using a page table in which the frame number happens to be half of the page number.",
            "qWant": "الترجمة الثنائية للعنوان، مع شرح كل خطوة.",
            "qGiven": [
                "Logical address: 0011000000110011",
                "Page size: 512 addresses",
                "Frame number = half of the page number"
            ],
            "q": "المعطى:\nعنوان منطقي: 0011000000110011.\nنظام **paging**، وحجم الصفحة فيه 512 عنوان، وجدول الصفحات رقم الإطار فيه بيطلع نص رقم الصفحة بالظبط.\n\nالمطلوب:\nالترجمة الثنائية للعنوان، مع شرح كل خطوة.",
            "idea": "Page size 512 = 2^9 -> offset 9 bits, and the page number is the remaining bits. The frame number here is not a division of the page number: the problem states it is simply half of it.",
            "steps": [
                "Logical address 16 bits = 0011 0000 0011 0011.",
                "Offset 9 bits -> last 9 bits: 000110011 = 51.",
                "Page number 7 bits -> first 7 bits: 0011000 = 24.",
                "Frame number = 24 / 2 = 12 = 0001100 (7 bits).",
                "Physical address = 0001100 + 000110011 = 0001 1000 0011 0011 = 0x1833."
            ],
            "answer": "Split: 0011000 | 000110011 -> page 24, offset 51.\nFrame 12, physical address 0001100 000110011 = 0x1833.",
            "trap": "الإطار هنا نص رقم الصفحة، مش رقم الصفحة × حجم الصفحة.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Part",
                        "Bits",
                        "Value"
                    ],
                    "rows": [
                        [
                            "Page number",
                            "0011000 (7 bits)",
                            "24"
                        ],
                        [
                            "Offset",
                            "000110011 (9 bits)",
                            "51"
                        ],
                        [
                            "Frame number",
                            "0001100 (7 bits)",
                            "12"
                        ],
                        [
                            "Physical address",
                            "0001100000110011",
                            "0x1833"
                        ]
                    ],
                    "caption": "Each part on its own."
                }
            ]
        },
        {
            "n": 8,
            "qEn": "Consider a simple segmentation system that has the following segment table. For each of the following logical addresses (seg#, offset), determine the physical address or indicate if a segment fault occurs.",
            "qWant": "العنوان الفيزيائي لكل عنوان منطقي أو segment fault، وأقل عدد بتات ممكن للإزاحة.",
            "qGiven": [
                "Segment table (segment -> start, length in bytes): 0 -> 660, 248  |  1 -> 1752, 422  |  2 -> 222, 198  |  3 -> 996, 604",
                "1. 0, 198?   a) 660  b) 858  c) 446  d) Segment fault",
                "2. 2, 156?   a) 198  b) 222  c) 378  d) Segment fault",
                "3. 1, 530?   a) 2282  b) 1752  c) 952  d) Segment fault",
                "4. Min possible number of bits for the offset field?   a) 10  b) 32  c) 11  d) 12  e) 8  f) None"
            ],
            "q": "المعطى:\nنظام **segmentation** بسيط، وجدول المقاطع: المقطع 0 بدايته 660 وطوله 248، والمقطع 1 بدايته 1752 وطوله 422، والمقطع 2 بدايته 222 وطوله 198، والمقطع 3 بدايته 996 وطوله 604.\n\nالمطلوب:\nلكل عنوان منطقي (رقم المقطع، الإزاحة): العنوان الفيزيائي، أو **segment fault** لو العنوان مش قانوني.",
            "idea": "Physical address = segment base + offset, valid only while offset < segment length. If offset >= length -> **segment fault**.",
            "steps": [
                "1) (0, 198): 198 < 248 -> physical = 660 + 198 = 858.",
                "2) (2, 156): 156 < 198 -> physical = 222 + 156 = 378.",
                "3) (1, 530): 530 > 422 -> **segment fault**.",
                "4) Bits needed for the offset: the longest segment is 604 bytes, and 604 < 2^10 = 1024 -> 10 bits."
            ],
            "answer": "1) 858 -> (b)\n2) 378 -> (c)\n3) **segment fault** -> (d)\n4) 10 bits for the offset -> (a)",
            "trap": "الإزاحة ≥ طول المقطع = **segment fault**، حتى لو الناتج طلع رقم معقول.",
        },
        {
            "n": 9,
            "qEn": "For the shown segment table (segment #, start address and length), show a view of the logical and physical memory (assume this is one user). Are the 2 logical addresses (0101000111) and (1010001111) legal?! If so, obtain the corresponding physical address?!",
            "qWant": "شكل الذاكرة المنطقية والفيزيائية، وهل العنوانين قانونيين، ولو أيوه إيه العنوان الفيزيائي.",
            "qGiven": [
                "Segment table (segment -> start, length): 0 -> 1024, 512  |  1 -> 0, 128  |  2 -> 256, 512  |  3 -> 2048, 2048",
                "Logical addresses: 0101000111 and 1010001111",
                "One user"
            ],
            "q": "المعطى:\nجدول المقاطع: المقطع 0 بدايته 1024 وطوله 512، والمقطع 1 بدايته 0 وطوله 128، والمقطع 2 بدايته 256 وطوله 512، والمقطع 3 بدايته 2048 وطوله 2048.\nوعنوانين منطقيين: 0101000111 و1010001111.\n\nالمطلوب:\nشكل الذاكرة المنطقية والفيزيائية. وهل العنوانين قانونيين؟ ولو أيوه، إيه العنوان الفيزيائي؟",
            "idea": "The segment number comes from the number of segments and the offset from the largest segment, then the offset is checked against the segment length.",
            "steps": [
                "4 segments -> segment number 2 bits. Largest segment 2048 -> offset 11 bits, so the logical address is 13 bits.",
                "First address 0101000111 -> 000 01,0100,0111: segment 00 = 0, offset 001 0100 0111 = 327.",
                "Segment 0 length = 512 and offset 327 is inside it -> valid, address = 1024 + 327 = 1351.",
                "Second address 1010001111 -> 000 10,1000,1111: segment 00 = 0, offset 0 1010 0011 11 = 655.",
                "655 > 512 -> outside segment 0 -> not valid."
            ],
            "answer": "1) First address valid: segment 0, offset 327, physical address 1351.\n2) Second address not valid: segment 0, offset 655 is larger than the segment length 512.",
            "trap": "لازم تكمّل العنوان لـ 13 بت (2 مقطع + 11 إزاحة) قبل ما تفصل المقطع.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "#",
                        "Bits after padding",
                        "Segment",
                        "Offset",
                        "Verdict",
                        "Physical address"
                    ],
                    "rows": [
                        [
                            "1",
                            "000 01,0100,0111",
                            "0",
                            "327",
                            "valid",
                            "1351"
                        ],
                        [
                            "2",
                            "000 10,1000,1111",
                            "0",
                            "655",
                            "not valid",
                            "-"
                        ]
                    ],
                    "caption": "The check for each address: segment, offset, verdict."
                }
            ]
        },
        {
            "n": 10,
            "qEn": "7.13. Write the binary translation of the logical address 0011000000110011 under the following hypothetical memory management schemes, and explain your answer: b. A segmentation system with a 2K-address maximum segment size, using a segment table in which bases happen to be regularly placed at real addresses: segment # + 20 + offset + 4,096.",
            "qWant": "الترجمة الثنائية للعنوان، مع شرح كل خطوة.",
            "qGiven": [
                "Logical address: 0011000000110011",
                "Maximum segment size: 2K addresses",
                "Bases placed at: segment # + 20 + offset + 4,096"
            ],
            "q": "المعطى:\nعنوان منطقي: 0011000000110011.\nنظام **segmentation**، وأقصى حجم مقطع فيه 2048 عنوان، وجدول المقاطع بيحط القواعد على عناوين حقيقية منتظمة بالصيغة اللي تحت.\n\nالمطلوب:\nالترجمة الثنائية للعنوان، مع شرح كل خطوة.",
            "idea": "Maximum segment size 2048 = 2^11 -> offset 11 bits, and the segment number is the remaining bits. Physical address = segment base + offset.",
            "steps": [
                "Logical address 16 bits = 0011 0000 0011 0011.",
                "Offset 11 bits -> last 11 bits: 00000110011 = 51.",
                "Segment number 5 bits -> first 5 bits: 00110 = 6.",
                "The bases are laid out regularly: base = 20 + 4,096 x segment number. The sheet prints that line garbled as \"segment # + 20 + offset + 4,096\", which reads the same way: 20 is a constant offset and 4,096 is the gap between consecutive bases.",
                "Base of segment 6 = 20 + 4,096 x 6 = 24,596, and physical address = base + offset = 24,596 + 51 = 24,647 = 0110 0000 0100 0111."
            ],
            "answer": "Split: 00110 | 00000110011 -> segment 6, offset 51.\nBase of segment 6 = 20 + 4,096 x 6 = 24,596.\nPhysical address = 24,596 + 51 = 24,647 = 0110 0000 0100 0111.",
            "trap": "الصيغة في الشيت مطبوعة مقلوبة: القاعدة = 20 + 4096 × رقم المقطع، يعني 4096 بتتضرب في رقم المقطع مش بتتجمع معاه.",
            "qBlocks": [
                {
                    "k": "code",
                    "t": "segment # + 20 + offset + 4,096",
                    "caption": "نص الصيغة زي ما هي في السؤال: رقم المقطع + 20 + الإزاحة + 4,096. الـ 20 والـ 4,096 جزء من ترتيب القواعد في السؤال، مش محسوبين من العنوان."
                }
            ],
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Part",
                        "Bits",
                        "Value"
                    ],
                    "rows": [
                        [
                            "Segment number",
                            "00110 (5 bits)",
                            "6"
                        ],
                        [
                            "Offset",
                            "00000110011 (11 bits)",
                            "51"
                        ],
                        [
                            "Base",
                            "6 + 20 + 4096",
                            "4122"
                        ],
                        [
                            "Physical address",
                            "1000001001101",
                            "4173"
                        ]
                    ],
                    "caption": "Each part on its own."
                }
            ]
        },
        {
            "n": 11,
            "qEn": "7.6. This diagram shows an example of memory configuration under dynamic partitioning, after a number of placement and swapping-out operations have been carried out. Addresses go from left to right; gray areas indicate blocks occupied by processes; white areas indicate free memory blocks. The last process placed is 2 Mbytes and is marked with an X. Only one process was swapped out after that.",
            "qWant": "أكبر حجم للعملية اللي اتخرجت، وحجم البلوك الفاضي قبل ما X يقسّمه، ومكان الطلب الجديد في الأربع خوارزميات.",
            "qGiven": [
                "Memory strip, left to right: # | 4M | # | 1M | X 2M | 5M | # | 8M | # | 2M | # | 4M | # | 3M | #",
                "Gray blocks are occupied, white blocks are free",
                "Last process placed: 2 MB (X), only one process swapped out after that",
                "Asked: a) maximum size of the swapped-out process  b) size of the free block just before X partitioned it  c) intervals for a new 3 MB request under best-fit, first-fit, next-fit, worst-fit"
            ],
            "q": "المعطى:\nالشكل بيمثل ذاكرة مقسّمة **dynamic partitioning** بعد عمليات تحميل وإخراج. العناوين من الشمال لليمين، والرمادي محجوز والأبيض فاضي.\nآخر عملية اتحطت حجمها 2 ميجا ومعلّمة بـ X، وبعدها عملية واحدة بس خرجت من الذاكرة.\n\nالمطلوب:\n(a) أكبر حجم ممكن للعملية اللي خرجت.\n(b) حجم البلوك الفاضي قبل ما X يقسّمه.\n(c) لو جه طلب جديد 3 ميجا، هيتحط فين مع **best-fit** و**first-fit** و**next-fit** و**worst-fit**؟",
            "idea": "Each algorithm picks a different free block: **best-fit** the smallest that fits, **first-fit** the first from the left, **next-fit** the first after the last allocation, and **worst-fit** the largest.",
            "steps": [
                "Free blocks left to right: 4, 1, 5, 8, 2, 4, 3 MB.",
                "X is 2 MB. An allocation takes from the start of a free block and leaves the remainder after it, so the block X split = 2 + 5 = 7 MB.",
                "The largest free block in the figure is 8 MB, the most a single process that left could have released.",
                "**best-fit** for a 3 MB request: the smallest block >= 3 is 3 itself -> taken whole, 0 left.",
                "**first-fit**: the first block >= 3 from the left is 4 -> 1 left. **worst-fit**: the largest is 8 -> 5 left.",
                "**next-fit**: after the last allocation (at X) the first block >= 3 is 5 -> 2 left."
            ],
            "answer": "The sheet gives no answer for this question, so what follows is read from the strip itself.\nLargest process that left: the largest free block is 8 MB, and since only one process left after X, that is the most it could have released.\nBlock X split: an allocation takes from the start of the block and leaves the rest after it, and X sits just before a free 5 MB block, so the block was 2 + 5 = 7 MB. If allocations took from the end of the block it would be 2 + 1 = 3 MB, and the figure alone does not say which happened.\nNew 3 MB request:\n1) **best-fit** -> the 3 MB block\n2) **first-fit** -> the 4 MB block (1 left)\n3) **next-fit** -> the 5 MB block (2 left)\n4) **worst-fit** -> the 8 MB block (5 left)",
            "trap": "الشكل لوحده مش بيقول التخصيص من أول البلوك ولا من آخره — اذكر افتراضك.",
            "qBlocks": [
                {
                    "k": "code",
                    "t": "|#|4M|#|1M|X2M|5M|#|8M|#|2M|#|4M|#|3M|#|",
                    "caption": "الستريب من الشمال لليمين بالترتيب: # محجوز بعملية، والأرقام بلوكات فاضية بحجمها بالميجا. الخانة الخامسة هي العملية X اللي آخر واحدة اتحطت، وحجمها 2 ميجا، فهي محجوزة زي باقي الرمادي."
                }
            ],
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Algorithm",
                        "Block chosen",
                        "Left over"
                    ],
                    "rows": [
                        [
                            "best-fit",
                            "3 MB",
                            "0"
                        ],
                        [
                            "first-fit",
                            "4 MB",
                            "1 MB"
                        ],
                        [
                            "next-fit",
                            "5 MB",
                            "2 MB"
                        ],
                        [
                            "worst-fit",
                            "8 MB",
                            "5 MB"
                        ]
                    ],
                    "caption": "Where the new 3 MB request goes under each algorithm."
                }
            ]
        },
        {
            "n": 12,
            "qEn": "Fill the following table by YES/NO?",
            "qWant": "املأ الجدول بـ YES/NO للتلات صفوف، للـ Paging والـ Segmentation.",
            "qGiven": [
                "Method: Paging vs Segmentation",
                "Rows: Support overall process protection?  |  Need compaction?  |  Number of loaded processes is fixed?"
            ],
            "q": "المعطى:\nجدول فيه تلات أسئلة على طريقتين لإدارة الذاكرة: **Paging** و**Segmentation**.\n\nالمطلوب:\nجاوب بـ نعم/لأ: هل الطريقة بتدعم حماية العملية ككل؟ هل محتاجة **compaction**؟ هل عدد العمليات المحمّلة ثابت؟",
            "idea": "**Paging** splits a process into scattered pages, so it needs no compaction but does not protect the process as a whole. **Segmentation** keeps each segment as one entity, so it protects the process but needs compaction.",
            "steps": [
                "**Paging** protects at page level, not process level, and needs no **compaction** because pages are scattered anyway.",
                "**Segmentation** protects the process as a whole because segments are logical entities, and it needs **compaction** because blocks become fragmented.",
                "Neither has a fixed number of loaded processes, because memory is handed out by size."
            ],
            "answer": "**Paging**: no process-level protection / no compaction / no fixed number.\n**Segmentation**: yes process-level protection / yes compaction / no fixed number.",
            "trap": "**Paging** بيحمي على مستوى الصفحة مش العملية ككل، ومش محتاج **compaction**.",
            "answerBlocks": [
                {
                    "k": "table",
                    "head": [
                        "Method",
                        "Process-level protection",
                        "Compaction",
                        "Fixed number of processes"
                    ],
                    "rows": [
                        [
                            "Paging",
                            "no",
                            "no",
                            "no"
                        ],
                        [
                            "Segmentation",
                            "yes",
                            "yes",
                            "no"
                        ]
                    ],
                    "caption": "The sheet's own table."
                }
            ]
        }
    ]
};
