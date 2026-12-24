export type NeStep = {
    text: string;
    cmds?: string[];
    note?: string;
};

export type NeQuestion = {
    id: string;
    label: string;
    title: string;
    topics: string[];
    image: { src: string; alt: string; w: number; h: number };
    summary: string;
    steps: NeStep[];
    notes?: string[];
};

export type NeDoc = {
    titleAr: string;
    titleEn: string;
    intro: string;
    sourceNote: string;
    questions: NeQuestion[];
};

export const networkExams: NeDoc = {
    titleAr: 'امتحانات العملي — السنة اللي فاتت',
    titleEn: 'Network — past practical exams',
    intro:
        'سبع أسئلة من امتحان العملي بتاع السنة اللي فاتت، زي ما هي في الورق بالظبط. تحت كل سؤال الحل كامل بالأوامر، مرتب على نفس ترقيم المطلوب، فتقدر تقرا المطلوب من الصورة وتنفّذ من تحت على طول. الصور مكبّرة وواضحة، ودوس على أي صورة تفتحها بحجمها الكامل.',
    sourceNote: 'الصور من ملف الامتحان اللي بعته. الحلول مكتوبة هنا خطوة بخطوة، مش من الدكتور.',
    questions: [
        {
            id: 'q9',
            label: 'Question 9',
            title: 'FTP server و Telnet بين راوترين',
            topics: ['FTP', 'Telnet', 'AAA', 'Clock'],
            image: { src: './netExams/q9.webp', alt: 'Question 9 — FTP client و FTP server', w: 1500, h: 2182 },
            summary:
                'FTP Client على 172.16.1.2/24 و FTP Server على 172.16.1.1/24 على نفس الشبكة. المطلوب تجهيز الاتنين، تعمل يوزر Bob بباسورد 123 وصلاحيات محددة، تسحب ملف VRP.cc، تفتح Telnet بباسورد 321، وتظبط الساعة.',
            steps: [
                {
                    text: '**الأسماء:** على السيرفر `sysname FTP-Server` وعلى الكلاينت `sysname FTP-Client`.',
                    cmds: [
                        '<Huawei> system-view',
                        '[Huawei] sysname FTP-Server',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname FTP-Client',
                    ],
                },
                {
                    text: '**عناوين الـ IP** على الإنترفيس المتوصلة ببعض، وبعدها اتأكد بالـ ping.',
                    cmds: [
                        '[FTP-Server] interface GigabitEthernet 0/0/0',
                        '[FTP-Server-GigabitEthernet0/0/0] ip address 172.16.1.1 24',
                        '[FTP-Server-GigabitEthernet0/0/0] quit',
                        '[FTP-Server] display ip interface brief',
                        '',
                        '[FTP-Client] interface GigabitEthernet 0/0/0',
                        '[FTP-Client-GigabitEthernet0/0/0] ip address 172.16.1.2 24',
                        '[FTP-Client-GigabitEthernet0/0/0] quit',
                        '[FTP-Client] ping 172.16.1.1',
                    ],
                },
                {
                    text: '**تشغيل الـ FTP** وتحديد الفولدر الافتراضي، وبعدها اليوزر Bob بكل صلاحياته: باسورد 123، access-limit 50، idle-timeout 5 دقايق، privilege level 5.',
                    cmds: [
                        '[FTP-Server] ftp server enable',
                        '[FTP-Server] set default ftp-directory flash:/',
                        '[FTP-Server] aaa',
                        '[FTP-Server-aaa] local-user Bob password cipher 123',
                        '[FTP-Server-aaa] local-user Bob service-type ftp',
                        '[FTP-Server-aaa] local-user Bob ftp-directory flash:/',
                        '[FTP-Server-aaa] local-user Bob access-limit 50',
                        '[FTP-Server-aaa] local-user Bob idle-timeout 5 0',
                        '[FTP-Server-aaa] local-user Bob privilege level 5',
                        '[FTP-Server-aaa] quit',
                        '[FTP-Server] display ftp-server',
                    ],
                    note: '`access-limit 50` معناها 50 مستخدم في نفس الوقت، و `idle-timeout 5 0` معناها 5 دقايق و0 ثانية. لو نسخة VRP عندك بترفض `password cipher` اكتب بدالها `password irreversible-cipher`.',
                },
                {
                    text: '**الدخول من الكلاينت وتنزيل الملف:** بعد تسجيل الدخول حوّل الـ mode لـ binary، شوف الملفات، ونزّل VRP.cc.',
                    cmds: [
                        '<FTP-Client> ftp 172.16.1.1',
                        'User(172.16.1.1:(none)): Bob',
                        'Enter password: 123',
                        '[FTP-Client-ftp] binary',
                        '[FTP-Client-ftp] dir',
                        '[FTP-Client-ftp] get VRP.cc',
                        '[FTP-Client-ftp] quit',
                        '<FTP-Client> dir',
                    ],
                    note: 'لو `get` رفض والملف مش في الـ `dir`، يبقى مفيش VRP.cc على السيرفر من الأساس. في eNSP ملف الإعدادات اسمه `vrpcfg.zip`، فقبل الـ FTP اعمل على السيرفر: `save` ثم `copy vrpcfg.zip VRP.cc` ثم `dir` تتأكد إنه بقى موجود.',
                },
                {
                    text: '**Telnet على السيرفر** بباسورد 321، وبعدها ادخل عليه من الكلاينت.',
                    cmds: [
                        '[FTP-Server] telnet server enable',
                        '[FTP-Server] user-interface vty 0 4',
                        '[FTP-Server-ui-vty0-4] authentication-mode password',
                        '[FTP-Server-ui-vty0-4] set authentication password cipher 321',
                        '[FTP-Server-ui-vty0-4] user privilege level 5',
                        '[FTP-Server-ui-vty0-4] quit',
                        '',
                        '<FTP-Client> telnet 172.16.1.1',
                    ],
                    note: '`user-interface vty 0 4` معناها 5 جلسات Telnet في نفس الوقت (من 0 لـ 4). لما يطلب Password اكتب 321.',
                },
                {
                    text: '**جدول التوجيه** بتاع السيرفر.',
                    cmds: ['[FTP-Server] display ip routing-table'],
                },
                {
                    text: '**الساعة:** الـ timezone الأول (UTC+2) وبعدها التاريخ والوقت، عشان الوقت اللي بتكتبه بيتحسب بالتوقيت الجديد.',
                    cmds: [
                        '<FTP-Server> clock timezone UTC+2',
                        '<FTP-Server> clock datetime 11:00:00 2025-12-01',
                        '<FTP-Server> display clock',
                    ],
                },
            ],
        },
        {
            id: 'q10',
            label: 'Question 10',
            title: 'R1 و R3: DHCP بـ interface pool و global pool',
            topics: ['DHCP', 'Console', 'Header', 'Clock'],
            image: { src: './netExams/q10.webp', alt: 'Question 10 — R1 و R3 DHCP server', w: 1500, h: 2128 },
            summary:
                'R1 على 10.0.13.1/24 و R3 على 10.0.13.3/24 على نفس الشبكة. R3 بيبقى DHCP server مرتين: مرة interface pool بـ DNS و lease يومين، ومرة global pool اسمه p1 بـ gateway 10.0.13.4.',
            steps: [
                {
                    text: '**الأسماء:** `sysname R1` و `sysname R3`.',
                    cmds: ['<Huawei> system-view', '[Huawei] sysname R1', '', '<Huawei> system-view', '[Huawei] sysname R3'],
                },
                {
                    text: '**عناوين الـ IP** على G0/0/0 في الراوترين.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 10.0.13.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/0',
                        '[R3-GigabitEthernet0/0/0] ip address 10.0.13.3 24',
                        '[R3-GigabitEthernet0/0/0] quit',
                    ],
                },
                {
                    text: '**باسورد الـ console** على الراوترين.',
                    cmds: [
                        '[R1] user-interface console 0',
                        '[R1-ui-console0] authentication-mode password',
                        '[R1-ui-console0] set authentication password cipher huawei@123',
                        '[R1-ui-console0] quit',
                        '',
                        '[R3] user-interface console 0',
                        '[R3-ui-console0] authentication-mode password',
                        '[R3-ui-console0] set authentication password cipher huawei@123',
                        '[R3-ui-console0] quit',
                    ],
                    note: 'الباسورد مش محدد في الورقة، أي باسورد تكتبه هو اللي هيتطلب منك عند الدخول على الـ console.',
                },
                {
                    text: '**جدول توجيه R3**.',
                    cmds: ['[R3] display ip routing-table'],
                },
                {
                    text: '**الـ header messages** على الراوترين: `header login` بيظهر قبل تسجيل الدخول، و `header shell` بيظهر بعد الدخول.',
                    cmds: [
                        '[R1] header login information "Authorized access only"',
                        '[R1] header shell information "Welcome to R1"',
                        '',
                        '[R3] header login information "Authorized access only"',
                        '[R3] header shell information "Welcome to R3"',
                    ],
                },
                {
                    text: '**تشغيل خدمة DHCP** على R3 الأول.',
                    cmds: ['[R3] dhcp enable'],
                },
                {
                    text: '**الـ interface pool:** تختار الـ interface نفسها كمصدر للعناوين، وتحط الـ DNS و lease يومين.',
                    cmds: [
                        '[R3] interface GigabitEthernet 0/0/0',
                        '[R3-GigabitEthernet0/0/0] dhcp select interface',
                        '[R3-GigabitEthernet0/0/0] dhcp server dns-list 10.0.13.2',
                        '[R3-GigabitEthernet0/0/0] dhcp server lease day 2',
                        '[R3-GigabitEthernet0/0/0] quit',
                        '[R3] display ip pool',
                    ],
                },
                {
                    text: '**الـ global pool p1:** الشبكة 10.0.13.0/24 والـ gateway 10.0.13.4 زي ما الورقة طالبة.',
                    cmds: [
                        '[R3] ip pool p1',
                        '[R3-ip-pool-p1] network 10.0.13.0 mask 255.255.255.0',
                        '[R3-ip-pool-p1] gateway-list 10.0.13.4',
                        '[R3-ip-pool-p1] quit',
                        '[R3] display ip pool name p1',
                    ],
                    note: 'عشان الـ global pool يخدم العناوين فعلاً، الـ interface تبقى `dhcp select global` بدل `dhcp select interface`. الاتنين مينفعوش مع بعض على نفس الإنترفيس، فالورقة طالبة الاتنين كمطلوبين منفصلين.',
                },
            ],
        },
        {
            id: 'q3',
            label: 'Question 3',
            title: 'R1 و R3: history و console و FTP server',
            topics: ['History', 'Console', 'Header', 'FTP', 'Clock'],
            image: { src: './netExams/q3.webp', alt: 'Question 3 — R1 و R3 مع FTP server', w: 1500, h: 2128 },
            summary:
                'نفس الوصلة بين R1 (10.0.13.1/24) و R3 (10.0.13.3/24). المطلوب هنا إعدادات الـ console والـ history، و FTP server على R3 تسحب منه ملف VRP.cc من R1.',
            steps: [
                {
                    text: '**الأسماء:** `sysname R1` و `sysname R3`.',
                    cmds: ['<Huawei> system-view', '[Huawei] sysname R1', '', '<Huawei> system-view', '[Huawei] sysname R3'],
                },
                {
                    text: '**عناوين الـ IP** على الراوترين.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 10.0.13.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/0',
                        '[R3-GigabitEthernet0/0/0] ip address 10.0.13.3 24',
                        '[R3-GigabitEthernet0/0/0] quit',
                        '[R3] ping 10.0.13.1',
                    ],
                },
                {
                    text: '**حجم الـ history** على الـ console يبقى 25 أمر.',
                    cmds: [
                        '[R1] user-interface console 0',
                        '[R1-ui-console0] history-command max-size 25',
                        '[R1-ui-console0] quit',
                        '[R1] display history-command',
                    ],
                    note: 'ده عدد الأوامر اللي بتتخزن وتتحرك بينها بالأسهم، والافتراضي 10.',
                },
                {
                    text: '**باسورد الـ console** على الراوترين.',
                    cmds: [
                        '[R1] user-interface console 0',
                        '[R1-ui-console0] authentication-mode password',
                        '[R1-ui-console0] set authentication password cipher huawei@123',
                        '[R1-ui-console0] quit',
                        '',
                        '[R3] user-interface console 0',
                        '[R3-ui-console0] authentication-mode password',
                        '[R3-ui-console0] set authentication password cipher huawei@123',
                        '[R3-ui-console0] quit',
                    ],
                },
                {
                    text: '**الـ header messages** على الراوترين.',
                    cmds: [
                        '[R1] header login information "Authorized access only"',
                        '[R1] header shell information "Welcome to R1"',
                        '',
                        '[R3] header login information "Authorized access only"',
                        '[R3] header shell information "Welcome to R3"',
                    ],
                },
                {
                    text: '**الساعة على R1:** timezone بعدها datetime.',
                    cmds: [
                        '<R1> clock timezone UTC+2',
                        '<R1> clock datetime 11:00:00 2025-12-01',
                        '<R1> display clock',
                    ],
                },
                {
                    text: '**FTP server على R3**، وبعدها الدخول عليه من R1 وتنزيل VRP.cc.',
                    cmds: [
                        '[R3] ftp server enable',
                        '[R3] set default ftp-directory flash:/',
                        '[R3] aaa',
                        '[R3-aaa] local-user admin password cipher admin@123',
                        '[R3-aaa] local-user admin service-type ftp',
                        '[R3-aaa] local-user admin ftp-directory flash:/',
                        '[R3-aaa] local-user admin privilege level 3',
                        '[R3-aaa] quit',
                        '[R3] display ftp-server',
                        '',
                        '<R1> ftp 10.0.13.3',
                        'User(10.0.13.3:(none)): admin',
                        'Enter password: admin@123',
                        '[R1-ftp] binary',
                        '[R1-ftp] dir',
                        '[R1-ftp] get VRP.cc',
                        '[R1-ftp] quit',
                        '<R1> dir',
                    ],
                    note: 'اسم اليوزر والباسورد مش محددين في الورقة، أي حساب FTP تعمله مقبول. لو VRP.cc مش موجود في الـ `dir` اعمل على R3: `save` ثم `copy vrpcfg.zip VRP.cc`.',
                },
            ],
        },
        {
            id: 'q4',
            label: 'Question 4',
            title: 'تلات راوترات: عناوين و Loopbacks و static routes',
            topics: ['IP', 'Loopback', 'Static route', 'Ping'],
            image: { src: './netExams/q4.webp', alt: 'Question 4 — مثلث R1 R2 R3', w: 1500, h: 2128 },
            summary:
                'مثلث: 10.0.12.0/24 بين R1 و R2، و 10.0.23.0/24 بين R2 و R3، و 10.0.13.0/24 بين R1 و R3، وكل راوتر عنده Loopback0. المطلوب static routes من R1 لشبكة 10.0.23.0 ومن R3 لشبكة 10.0.12.0.',
            steps: [
                {
                    text: '**الأسماء:** R1 و R2 و R3.',
                    cmds: [
                        '<Huawei> system-view',
                        '[Huawei] sysname R1',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R2',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R3',
                    ],
                },
                {
                    text: '**عناوين الـ IP** للتوبولوجي كله: R1 عنده G0/0/1 ناحية R2 و G0/0/0 ناحية R3، و R2 عنده G0/0/1 ناحية R1 و G0/0/2 ناحية R3، و R3 عنده G0/0/0 ناحية R1 و G0/0/2 ناحية R2.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/1',
                        '[R1-GigabitEthernet0/0/1] ip address 10.0.12.1 24',
                        '[R1-GigabitEthernet0/0/1] quit',
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 10.0.13.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '',
                        '[R2] interface GigabitEthernet 0/0/1',
                        '[R2-GigabitEthernet0/0/1] ip address 10.0.12.2 24',
                        '[R2-GigabitEthernet0/0/1] quit',
                        '[R2] interface GigabitEthernet 0/0/2',
                        '[R2-GigabitEthernet0/0/2] ip address 10.0.23.2 24',
                        '[R2-GigabitEthernet0/0/2] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/0',
                        '[R3-GigabitEthernet0/0/0] ip address 10.0.13.3 24',
                        '[R3-GigabitEthernet0/0/0] quit',
                        '[R3] interface GigabitEthernet 0/0/2',
                        '[R3-GigabitEthernet0/0/2] ip address 10.0.23.3 24',
                        '[R3-GigabitEthernet0/0/2] quit',
                    ],
                },
                {
                    text: '**الـ Loopback interfaces** (بتحاكي شبكة داخلية جوه كل راوتر).',
                    cmds: [
                        '[R1] interface LoopBack 0',
                        '[R1-LoopBack0] ip address 10.0.1.1 24',
                        '[R1-LoopBack0] quit',
                        '',
                        '[R2] interface LoopBack 0',
                        '[R2-LoopBack0] ip address 10.0.2.2 24',
                        '[R2-LoopBack0] quit',
                        '',
                        '[R3] interface LoopBack 0',
                        '[R3-LoopBack0] ip address 10.0.3.3 24',
                        '[R3-LoopBack0] quit',
                    ],
                },
                {
                    text: '**ملخص R1 بس:** IP والـ physical والـ protocol لكل الإنترفيسات.',
                    cmds: ['[R1] display ip interface brief'],
                    note: 'الأعمدة المطلوبة هي Interface و Physical و Protocol و IP Address، وده اللي الـ `brief` بيوريهم كلهم في سطر واحد.',
                },
                {
                    text: '**الـ static routes:** R1 يشوف 10.0.23.0/24 عن طريق R2، و R3 يشوف 10.0.12.0/24 عن طريق R2.',
                    cmds: [
                        '[R1] ip route-static 10.0.23.0 24 10.0.12.2',
                        '[R3] ip route-static 10.0.12.0 24 10.0.23.2',
                    ],
                    note: 'لو عايز R1 يوصل للوباك بتاع R3 كمان زوّد `ip route-static 10.0.3.0 24 10.0.12.2`. الورقة بتطلب الشبكة بس، فالسطرين اللي فوق كافيين.',
                },
                {
                    text: '**جداول التوجيه** للراوترين.',
                    cmds: ['[R1] display ip routing-table', '', '[R3] display ip routing-table'],
                },
                {
                    text: '**التأكد من الوصول** بالـ ping في الاتجاهين.',
                    cmds: ['[R1] ping 10.0.23.2', '', '[R3] ping 10.0.12.1'],
                },
            ],
        },
        {
            id: 'q5',
            label: 'Question 5',
            title: 'مثلث 172.25: static routes و floating static',
            topics: ['IP', 'Static route', 'Floating static', 'Clock'],
            image: { src: './netExams/q5.webp', alt: 'Question 5 — مثلث 172.25 static routes', w: 1500, h: 2128 },
            summary:
                'مثلث بشبكات 172.25.10.0/24 بين R1 و R2، و 172.25.20.0/24 بين R2 و R3، و 172.25.30.0/24 بين R1 و R3. المطلوب static routes للتلاتة، وواحد منهم floating static، والتأكد من الوصول لـ 172.25.20.2 ومن R3 لـ 172.25.10.1.',
            steps: [
                {
                    text: '**الأسماء:** R1 و R2 و R3.',
                    cmds: [
                        '<Huawei> system-view',
                        '[Huawei] sysname R1',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R2',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R3',
                    ],
                },
                {
                    text: '**الساعة على R1:** UTC+2 و 1 ديسمبر 2025 الساعة 11.',
                    cmds: [
                        '<R1> clock timezone UTC+2',
                        '<R1> clock datetime 11:00:00 2025-12-01',
                        '<R1> display clock',
                    ],
                },
                {
                    text: '**عناوين الـ IP** للتوبولوجي كله.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 172.25.10.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '[R1] interface GigabitEthernet 0/0/1',
                        '[R1-GigabitEthernet0/0/1] ip address 172.25.30.1 24',
                        '[R1-GigabitEthernet0/0/1] quit',
                        '',
                        '[R2] interface GigabitEthernet 0/0/0',
                        '[R2-GigabitEthernet0/0/0] ip address 172.25.10.2 24',
                        '[R2-GigabitEthernet0/0/0] quit',
                        '[R2] interface GigabitEthernet 0/0/2',
                        '[R2-GigabitEthernet0/0/2] ip address 172.25.20.2 24',
                        '[R2-GigabitEthernet0/0/2] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/2',
                        '[R3-GigabitEthernet0/0/2] ip address 172.25.20.3 24',
                        '[R3-GigabitEthernet0/0/2] quit',
                        '[R3] interface GigabitEthernet 0/0/1',
                        '[R3-GigabitEthernet0/0/1] ip address 172.25.30.3 24',
                        '[R3-GigabitEthernet0/0/1] quit',
                    ],
                },
                {
                    text: '**الـ static routes للتلاتة:** كل راوتر بيعرف الشبكة اللي هو مش متوصل بيها مباشرة.',
                    cmds: [
                        '[R1] ip route-static 172.25.20.0 24 172.25.10.2',
                        '[R2] ip route-static 172.25.30.0 24 172.25.10.1',
                        '[R3] ip route-static 172.25.10.0 24 172.25.20.2',
                    ],
                },
                {
                    text: '**Floating static route** في R1: مسار احتياطي لنفس الشبكة عن طريق R3، بـ preference أعلى من الـ 60 الافتراضية، فمبيظهرش غير لو المسار الأساسي وقع.',
                    cmds: ['[R1] ip route-static 172.25.20.0 24 172.25.30.3 preference 70'],
                    note: 'الـ static العادي preference بتاعه 60. أي رقم أكبر منه بيخليه مسار احتياطي. تقدر تعمل نفس الفكرة على R2 أو R3 لو حبيت.',
                },
                {
                    text: '**جداول التوجيه** للتلاتة.',
                    cmds: [
                        '[R1] display ip routing-table',
                        '',
                        '[R2] display ip routing-table',
                        '',
                        '[R3] display ip routing-table',
                    ],
                },
                {
                    text: '**التأكد من الوصول.**',
                    cmds: ['[R1] ping 172.25.20.2', '', '[R3] ping 172.25.10.1'],
                },
            ],
        },
        {
            id: 'q6',
            label: 'Question 6',
            title: 'نفس المثلث: OSPF area 0',
            topics: ['IP', 'OSPF', 'Routing table'],
            image: { src: './netExams/q6.webp', alt: 'Question 6 — مثلث 172.25 OSPF', w: 1500, h: 2128 },
            summary:
                'نفس توبولوجي 172.25 بس التوجيه هنا بـ OSPF بدل static، مع عرض ملخص العناوين للتلاتة وجداول التوجيه والتأكد من الوصول.',
            steps: [
                {
                    text: '**الأسماء:** R1 و R2 و R3.',
                    cmds: [
                        '<Huawei> system-view',
                        '[Huawei] sysname R1',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R2',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R3',
                    ],
                },
                {
                    text: '**الساعة على R1** لـ 1 ديسمبر 2025 الساعة 11 (الورقة مش طالبة timezone هنا).',
                    cmds: ['<R1> clock datetime 11:00:00 2025-12-01', '<R1> display clock'],
                },
                {
                    text: '**عناوين الـ IP** لكل الإنترفيسات المتوصلة في التلاتة.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 172.25.10.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '[R1] interface GigabitEthernet 0/0/1',
                        '[R1-GigabitEthernet0/0/1] ip address 172.25.30.1 24',
                        '[R1-GigabitEthernet0/0/1] quit',
                        '',
                        '[R2] interface GigabitEthernet 0/0/0',
                        '[R2-GigabitEthernet0/0/0] ip address 172.25.10.2 24',
                        '[R2-GigabitEthernet0/0/0] quit',
                        '[R2] interface GigabitEthernet 0/0/2',
                        '[R2-GigabitEthernet0/0/2] ip address 172.25.20.2 24',
                        '[R2-GigabitEthernet0/0/2] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/2',
                        '[R3-GigabitEthernet0/0/2] ip address 172.25.20.3 24',
                        '[R3-GigabitEthernet0/0/2] quit',
                        '[R3] interface GigabitEthernet 0/0/1',
                        '[R3-GigabitEthernet0/0/1] ip address 172.25.30.3 24',
                        '[R3-GigabitEthernet0/0/1] quit',
                    ],
                },
                {
                    text: '**ملخص العناوين** للتلاتة.',
                    cmds: [
                        '[R1] display ip interface brief',
                        '',
                        '[R2] display ip interface brief',
                        '',
                        '[R3] display ip interface brief',
                    ],
                },
                {
                    text: '**OSPF** في area 0، وكل راوتر يعلن الشبكات المتوصلة بيه بـ wildcard mask (الـ subnet mask مقلوبة).',
                    cmds: [
                        '[R1] ospf 1 router-id 1.1.1.1',
                        '[R1-ospf-1] area 0',
                        '[R1-ospf-1-area-0.0.0.0] network 172.25.10.0 0.0.0.255',
                        '[R1-ospf-1-area-0.0.0.0] network 172.25.30.0 0.0.0.255',
                        '[R1-ospf-1-area-0.0.0.0] quit',
                        '',
                        '[R2] ospf 1 router-id 2.2.2.2',
                        '[R2-ospf-1] area 0',
                        '[R2-ospf-1-area-0.0.0.0] network 172.25.10.0 0.0.0.255',
                        '[R2-ospf-1-area-0.0.0.0] network 172.25.20.0 0.0.0.255',
                        '[R2-ospf-1-area-0.0.0.0] quit',
                        '',
                        '[R3] ospf 1 router-id 3.3.3.3',
                        '[R3-ospf-1] area 0',
                        '[R3-ospf-1-area-0.0.0.0] network 172.25.20.0 0.0.0.255',
                        '[R3-ospf-1-area-0.0.0.0] network 172.25.30.0 0.0.0.255',
                        '[R3-ospf-1-area-0.0.0.0] quit',
                    ],
                    note: 'الـ wildcard لشبكة /24 هو `0.0.0.255`، يعني الـ mask مقلوبة (255.255.255.255 ناقص 255.255.255.0). الصيغة اللي بتشتغل في eNSP هي `network 172.25.10.0 0.0.0.255`، وبعض النسخ بتقبل الـ mask العادي كمان.',
                },
                {
                    text: '**جداول التوجيه** بعد ما الـ OSPF يجمع الجيران (خد ثانية أو اتنين).',
                    cmds: [
                        '[R1] display ip routing-table',
                        '',
                        '[R2] display ip routing-table',
                        '',
                        '[R3] display ip routing-table',
                    ],
                },
                {
                    text: '**التأكد من الوصول.**',
                    cmds: ['[R1] ping 172.25.20.2', '', '[R3] ping 172.25.10.1'],
                },
            ],
        },
        {
            id: 'q7',
            label: 'Question 7',
            title: 'R1–R2–R3: OSPF و command privilege',
            topics: ['IP', 'OSPF', 'Command privilege', 'Clock'],
            image: { src: './netExams/q7.webp', alt: 'Question 7 — R1 R2 R3 OSPF', w: 1500, h: 2128 },
            summary:
                'تلات راوترات على خط واحد: 2.2.2.0/24 بين R1 و R2، و 3.3.3.0/24 بين R2 و R3. المطلوب كمان إن أمر save في user view يبقى مستواه 3، والتأكد إن R1 بيوصل R3.',
            steps: [
                {
                    text: '**الأسماء:** R1 و R2 و R3.',
                    cmds: [
                        '<Huawei> system-view',
                        '[Huawei] sysname R1',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R2',
                        '',
                        '<Huawei> system-view',
                        '[Huawei] sysname R3',
                    ],
                },
                {
                    text: '**الساعة على R1:** UTC+2 و 1 ديسمبر 2025 الساعة 11.',
                    cmds: [
                        '<R1> clock timezone UTC+2',
                        '<R1> clock datetime 11:00:00 2025-12-01',
                        '<R1> display clock',
                    ],
                },
                {
                    text: '**مستوى أمر save:** في R1 خلّي الأمر `save` اللي في user view محتاج command level 3 قبل ما يشتغل.',
                    cmds: [
                        '[R1] command-privilege level 3 view user save',
                        '[R1] display command-privilege view user',
                    ],
                    note: 'معنى ده إن أي حد مستواه أقل من 3 مش هيقدر ينفّذ `save`. الـ `view user` هو الـ user view اللي بتكتب فيه أوامر زي `save` و `display`.',
                },
                {
                    text: '**عناوين الـ IP:** R1 ناحية R2 على 2.2.2.0/24، و R2 عنده إنترفيسين (واحد لكل شبكة)، و R3 على 3.3.3.0/24.',
                    cmds: [
                        '[R1] interface GigabitEthernet 0/0/0',
                        '[R1-GigabitEthernet0/0/0] ip address 2.2.2.1 24',
                        '[R1-GigabitEthernet0/0/0] quit',
                        '',
                        '[R2] interface GigabitEthernet 0/0/0',
                        '[R2-GigabitEthernet0/0/0] ip address 2.2.2.2 24',
                        '[R2-GigabitEthernet0/0/0] quit',
                        '[R2] interface GigabitEthernet 0/0/1',
                        '[R2-GigabitEthernet0/0/1] ip address 3.3.3.3 24',
                        '[R2-GigabitEthernet0/0/1] quit',
                        '',
                        '[R3] interface GigabitEthernet 0/0/0',
                        '[R3-GigabitEthernet0/0/0] ip address 3.3.3.1 24',
                        '[R3-GigabitEthernet0/0/0] quit',
                    ],
                    note: 'أرقام الإنترفيسات في الورقة مش مكتوبة لـ R3، فخد اللي طالع عندك في eNSP. المهم العناوين: .1 على R1 و .2/.3 على R2 و .1 على R3.',
                },
                {
                    text: '**OSPF single area** على التلاتة، كله في area 0.',
                    cmds: [
                        '[R1] ospf 1 router-id 1.1.1.1',
                        '[R1-ospf-1] area 0',
                        '[R1-ospf-1-area-0.0.0.0] network 2.2.2.0 0.0.0.255',
                        '[R1-ospf-1-area-0.0.0.0] quit',
                        '',
                        '[R2] ospf 1 router-id 2.2.2.2',
                        '[R2-ospf-1] area 0',
                        '[R2-ospf-1-area-0.0.0.0] network 2.2.2.0 0.0.0.255',
                        '[R2-ospf-1-area-0.0.0.0] network 3.3.3.0 0.0.0.255',
                        '[R2-ospf-1-area-0.0.0.0] quit',
                        '',
                        '[R3] ospf 1 router-id 3.3.3.3',
                        '[R3-ospf-1] area 0',
                        '[R3-ospf-1-area-0.0.0.0] network 3.3.3.0 0.0.0.255',
                        '[R3-ospf-1-area-0.0.0.0] quit',
                    ],
                },
                {
                    text: '**جداول التوجيه** للتلاتة.',
                    cmds: [
                        '[R1] display ip routing-table',
                        '',
                        '[R2] display ip routing-table',
                        '',
                        '[R3] display ip routing-table',
                    ],
                },
                {
                    text: '**التأكد إن R1 بيوصل R3** (عنوان R3 هو 3.3.3.1).',
                    cmds: ['[R1] ping 3.3.3.1'],
                },
            ],
        },
    ],
};
