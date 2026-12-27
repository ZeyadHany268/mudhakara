import React from 'react';

/**
 * Figures for the OS L02 lecture. They are drawn from the page's own theme
 * tokens (not fixed colours), so the same plate reads on paper and on ink.
 */

const INK = 'var(--ink)';
const INK2 = 'var(--ink-2)';
const INK3 = 'var(--ink-3)';
const LINE = 'var(--line)';
const CARD = 'var(--surface)';
const SOFT = 'var(--surface-2)';
const ACC = 'var(--accent)';
const ACC_SOFT = 'var(--accent-soft)';
const ACC_LINE = 'var(--accent-line)';
const GOLD = 'var(--gold)';
const GOLD_SOFT = 'var(--gold-soft)';
const MINT = 'var(--mint)';
const CORAL = 'var(--coral)';

const FONT = "'IBM Plex Sans Arabic', system-ui, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

type BoxProps = {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    sub?: string;
    fill?: string;
    stroke?: string;
    size?: number;
    mono?: boolean;
};

function Box({ x, y, w, h, label, sub, fill = CARD, stroke = LINE, size = 12.5, mono }: BoxProps) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={9} fill={fill} stroke={stroke} strokeWidth={1.2} />
            <text
                x={x + w / 2}
                y={sub ? y + h / 2 - 3 : y + h / 2 + 4}
                textAnchor="middle"
                fontSize={size}
                fontWeight={600}
                fill={INK}
                fontFamily={mono ? MONO : FONT}
                style={{ unicodeBidi: 'plaintext' }}
            >
                {label}
            </text>
            {sub ? (
                <text
                    x={x + w / 2}
                    y={y + h / 2 + 13}
                    textAnchor="middle"
                    fontSize={size - 2}
                    fill={INK2}
                    fontFamily={FONT}
                    style={{ unicodeBidi: 'plaintext' }}
                >
                    {sub}
                </text>
            ) : null}
        </g>
    );
}

let arrowSeq = 0;

function Arrow({
    x1,
    y1,
    x2,
    y2,
    label,
    dash,
    color = INK2,
    labelDy = -6,
}: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    label?: string;
    dash?: boolean;
    color?: string;
    labelDy?: number;
}) {
    const id = `a${(arrowSeq += 1)}`;
    return (
        <g>
            <defs>
                <marker id={id} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
                    <path d="M0,0 L5.5,2.6 L0,5.2 Z" fill={color} />
                </marker>
            </defs>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.3} strokeDasharray={dash ? '4 4' : undefined} markerEnd={`url(#${id})`} />
            {label ? (
                Math.abs(x1 - x2) < 4 ? (
                    <text
                        x={(x1 + x2) / 2 + 9}
                        y={(y1 + y2) / 2 + 3 + labelDy - 3}
                        textAnchor="start"
                        fontSize={10.5}
                        fill={INK3}
                        fontFamily={FONT}
                        style={{ unicodeBidi: 'plaintext' }}
                    >
                        {label}
                    </text>
                ) : (
                    <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2 + labelDy}
                        textAnchor="middle"
                        fontSize={10.5}
                        fill={INK3}
                        fontFamily={FONT}
                        style={{ unicodeBidi: 'plaintext' }}
                    >
                        {label}
                    </text>
                )
            ) : null}
        </g>
    );
}

function Curve({ d, label, at, dash, color = INK2 }: { d: string; label?: string; at?: [number, number]; dash?: boolean; color?: string }) {
    const id = `c${(arrowSeq += 1)}`;
    return (
        <g>
            <defs>
                <marker id={id} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
                    <path d="M0,0 L5.5,2.6 L0,5.2 Z" fill={color} />
                </marker>
            </defs>
            <path d={d} fill="none" stroke={color} strokeWidth={1.3} strokeDasharray={dash ? '4 4' : undefined} markerEnd={`url(#${id})`} />
            {label && at ? (
                <text x={at[0]} y={at[1]} textAnchor="middle" fontSize={10.5} fill={INK3} fontFamily={FONT} style={{ unicodeBidi: 'plaintext' }}>
                    {label}
                </text>
            ) : null}
        </g>
    );
}

function Txt({ x, y, t, size = 11, fill = INK3, anchor = 'middle', mono, weight }: { x: number; y: number; t: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean; weight?: number }) {
    /* text-anchor is measured along the inline direction, so on an Arabic run
       "start" is the right edge and "end" the left one. Flip them, or every
       label placed at a corner runs off the plate. */
    const rtl = /[\u0600-\u06FF]/.test(t);
    const a = rtl ? (anchor === 'start' ? 'end' : anchor === 'end' ? 'start' : 'middle') : anchor;
    return (
        <text
            x={x}
            y={y}
            fontSize={size}
            fill={fill}
            textAnchor={a}
            fontFamily={mono ? MONO : FONT}
            fontWeight={weight}
            style={{ unicodeBidi: 'plaintext', direction: rtl ? 'rtl' : 'ltr' }}
        >
            {t}
        </text>
    );
}

function Frame({ children, h, label }: { children: React.ReactNode; h: number; label: string }) {
    return (
        <svg viewBox={`0 0 640 ${h}`} role="img" aria-label={label}>
            {children}
        </svg>
    );
}

/* ---------- 5-state ---------- */
export function L02States5() {
    return (
        <Frame h={292} label="حالات العملية الخمسة وانتقالاتها">
            <Box x={16} y={112} w={86} h={44} label="New" mono />
            <Box x={158} y={112} w={96} h={44} label="Ready" mono fill={ACC_SOFT} stroke={ACC_LINE} />
            <Box x={330} y={112} w={104} h={44} label="Running" mono fill={ACC_SOFT} stroke={ACC_LINE} />
            <Box x={512} y={112} w={100} h={44} label="Exit" mono />
            <Box x={330} y={214} w={104} h={44} label="Blocked" mono />
            <Arrow x1={102} y1={134} x2={158} y2={134} label="admit" />
            <Arrow x1={254} y1={134} x2={330} y2={134} label="dispatcher" />
            <Arrow x1={434} y1={134} x2={512} y2={134} label="exit / exception" />
            <Arrow x1={382} y1={156} x2={382} y2={214} label="محتاجة device" labelDy={-4} />
            <Curve d="M 330 232 C 250 232, 214 200, 206 158" label="الـ event جهز" at={[258, 224]} />
            <Curve d="M 352 112 C 320 74, 246 74, 224 110" dash label="time slice / preemption" at={[288, 66]} />
            <Txt x={16} y={278} t="الخط المتقطع: الخروج من الـ Running مش بقرار العملية" size={10.5} anchor="start" />
        </Frame>
    );
}

/* ---------- 7-state ---------- */
export function L02States7() {
    return (
        <Frame h={352} label="حالات العملية السبعة ونقلها للديسك">
            <rect x={8} y={34} width={624} height={120} rx={12} fill={SOFT} stroke={LINE} strokeDasharray="5 5" />
            <Txt x={20} y={54} t="في الـ memory" size={10} anchor="start" mono />
            <rect x={8} y={206} width={624} height={118} rx={12} fill="none" stroke={LINE} strokeDasharray="5 5" />
            <Txt x={20} y={226} t="على الديسك (suspended)" size={10} anchor="start" mono />

            <Box x={22} y={72} w={78} h={42} label="New" mono />
            <Box x={132} y={72} w={86} h={42} label="Ready" mono fill={ACC_SOFT} stroke={ACC_LINE} />
            <Box x={262} y={72} w={96} h={42} label="Running" mono fill={ACC_SOFT} stroke={ACC_LINE} />
            <Box x={400} y={72} w={96} h={42} label="Blocked" mono />
            <Box x={532} y={72} w={84} h={42} label="Exit" mono />

            <Box x={112} y={254} w={126} h={44} label="Ready/Suspended" mono size={11.5} />
            <Box x={392} y={254} w={140} h={44} label="Blocked/Suspended" mono size={11.5} />

            <Arrow x1={100} y1={93} x2={132} y2={93} />
            <Arrow x1={218} y1={93} x2={262} y2={93} />
            <Arrow x1={358} y1={93} x2={400} y2={93} />
            <Arrow x1={496} y1={93} x2={532} y2={93} />
            <Arrow x1={448} y1={114} x2={448} y2={254} label="swap out" />
            <Arrow x1={392} y1={276} x2={238} y2={276} label="الـ event جهز" labelDy={-4} />
            <Arrow x1={175} y1={254} x2={175} y2={114} label="swap in" />
            <Arrow x1={244} y1={114} x2={244} y2={254} dash color={CORAL} label="swap out" labelDy={22} />
            <Txt x={16} y={344} t="المتقطع الأحمر: طلوع على الديسك · وفي كمان Running → Ready/Suspended و New → Ready/Suspended (نادرين)" size={10} anchor="start" />
        </Frame>
    );
}

/* ---------- the three doors into the kernel ---------- */
export function L02Switch() {
    return (
        <Frame h={262} label="أسباب التبديل بين user و kernel">
            <rect x={8} y={14} width={624} height={92} rx={12} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Txt x={620} y={34} t="USER MODE" size={10} anchor="end" mono />
            <Box x={196} y={42} w={248} h={46} label="برنامجك" sub="registers + user stack" />

            <rect x={8} y={150} width={624} height={98} rx={12} fill={SOFT} stroke={LINE} />
            <Txt x={620} y={170} t="KERNEL MODE" size={10} anchor="end" mono />
            <Box x={196} y={186} w={248} h={46} label="كود الـ kernel" sub="handler من الـ IDT" fill={CARD} stroke={ACC_LINE} />

            <Arrow x1={250} y1={88} x2={250} y2={186} label="system call" labelDy={-2} />
            <Arrow x1={320} y1={88} x2={320} y2={186} label="interrupt" labelDy={-2} />
            <Arrow x1={390} y1={88} x2={390} y2={186} label="exception" labelDy={-2} />
            <Curve d="M 460 186 C 530 186, 540 120, 460 90" dash color={ACC} label="iret" at={[548, 136]} />
            <Txt x={8} y={142} t="التلاتة بيدخلوا من نفس الباب: تبديل مود + IDT + trap frame" size={10.5} anchor="start" />
        </Frame>
    );
}

/* ---------- PIC then IDT ---------- */
export function L02PicIdt() {
    return (
        <Frame h={286} label="من المصدر لحد الـ handler">
            <Box x={12} y={38} w={128} h={58} label="مصادر" sub="keyboard · timer · disk" size={12} />
            <Box x={176} y={38} w={112} h={58} label="PIC" sub="mask · priority" mono size={12} />
            <Box x={324} y={38} w={96} h={58} label="CPU" sub="رقم الـ ID" mono size={12} />
            <Box x={456} y={38} w={170} h={58} label="IDT" sub="256 entry × 8 bytes" mono size={12} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Box x={456} y={168} w={170} h={58} label="handler" sub="offset + flags (gate)" mono size={12} />
            <Arrow x1={140} y1={67} x2={176} y2={67} label="interrupt" labelDy={-22} />
            <Arrow x1={288} y1={67} x2={324} y2={67} label="مين يعدي" labelDy={-22} />
            <Arrow x1={420} y1={67} x2={456} y2={67} label="رقم" labelDy={-22} />
            <Arrow x1={541} y1={96} x2={541} y2={168} label="offset" labelDy={-4} />
            <Curve d="M 456 197 C 300 210, 120 200, 60 120" dash color={ACC} label="iret للرجوع لليوزر" at={[210, 232]} />
            <Txt x={12} y={136} t="IDTR: register فيه بداية الجدول وحجمه" size={10.5} anchor="start" />
            <Txt x={12} y={154} t="الـ OS هو اللي بيكتب الـ entry — الـ CPU هو اللي بيقراها" size={10.5} anchor="start" />
        </Frame>
    );
}

/* ---------- interrupt entry: what lands on the kernel stack ---------- */
export function L02TrapEntry() {
    const cells = ['SS', 'SP', 'IP', 'FLAGS'];
    return (
        <Frame h={344} label="الـ trap frame على الـ kernel stack">
            <rect x={392} y={30} width={232} height={112} rx={10} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Txt x={612} y={22} t="user stack" size={10} anchor="end" mono />
            <Box x={412} y={54} w={192} h={40} label="قيم البرنامج بتاعك" sub="وهو شغال في user mode" size={11.5} />

            <Txt x={24} y={22} t="kernel stack" size={10} anchor="start" mono />
            <rect x={24} y={30} width={286} height={236} rx={10} fill={SOFT} stroke={LINE} />
            {cells.map((c, i) => (
                <g key={c}>
                    <rect x={96} y={40 + i * 30} width={196} height={26} rx={5} fill={CARD} stroke={LINE} />
                    <Txt x={194} y={58 + i * 30} t={c} size={11.5} mono fill={INK} />
                </g>
            ))}
            <rect x={96} y={160} width={196} height={52} rx={5} fill={CARD} stroke={LINE} />
            <Txt x={194} y={182} t="باقي الـ registers" size={11} fill={INK} />
            <Txt x={194} y={199} t="الـ OS هو اللي بيعملها push" size={10} />
            <path d="M 84 40 L 84 212" stroke={GOLD} strokeWidth={2} />
            <path d="M 84 40 L 92 40 M 84 212 L 92 212" stroke={GOLD} strokeWidth={2} />
            <Txt x={70} y={132} t="trap frame" size={10.5} anchor="middle" fill={GOLD} weight={700} />

            <Arrow x1={392} y1={86} x2={296} y2={60} label="push بالهاردوير" labelDy={-8} />
            <Box x={330} y={286} w={128} h={46} label="TSS" sub="مكان الـ kernel stack" mono size={11.5} />
            <Arrow x1={394} y1={286} x2={250} y2={266} label="بيدي مكان الـ stack" labelDy={10} />
            <Box x={476} y={286} w={148} h={46} label="IDT entry" sub="عنوان الـ handler" mono size={11.5} />
            <Arrow x1={476} y1={300} x2={312} y2={210} dash color={ACC} label="الـ IP الجديد" labelDy={-6} />
        </Frame>
    );
}

/* ---------- printf to iret ---------- */
export function L02Printf() {
    const steps = ['1 · syscall', '2 · IDT', '3 · handler', '4 · خدمة الشاشة', '5 · iret'];
    return (
        <Frame h={300} label="من printf لحد الرجوع">
            <rect x={8} y={16} width={624} height={96} rx={12} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Txt x={620} y={34} t="USER MODE" size={10} anchor="end" mono />
            <Box x={430} y={44} w={172} h={50} label="printf / cout" sub="برنامجك عايز يطبع" size={12} />
            <Box x={38} y={44} w={172} h={50} label="يكمل بعد iret" sub="نفس الـ instruction اللي بعدها" size={11.5} />

            <rect x={8} y={164} width={624} height={96} rx={12} fill={SOFT} stroke={LINE} />
            <Txt x={620} y={182} t="KERNEL MODE" size={10} anchor="end" mono />
            {steps.map((s, i) => (
                <Box key={s} x={430 - i * 92} y={190} w={84} h={46} label={s} size={10.5} mono fill={CARD} stroke={i === 3 ? ACC_LINE : LINE} />
            ))}
            {[0, 1, 2, 3].map((i) => (
                <Arrow key={i} x1={430 - i * 92} y1={213} x2={430 - (i + 1) * 92 - 8} y2={213} color={INK3} />
            ))}
            <Arrow x1={516} y1={94} x2={472} y2={190} label="syscall" labelDy={-2} />
            <Curve d="M 52 190 C 20 160, 20 120, 60 96" dash color={ACC} label="الرجوع" at={[26, 148]} />
            <Txt x={8} y={288} t="الهاردوير بيحفظ SS/SP/IP/flags — والـ OS بيكمل الـ trap frame ويرجّع بـ iret" size={10.5} anchor="start" />
        </Frame>
    );
}

/* ---------- context switch ---------- */
export function L02Context() {
    return (
        <Frame h={300} label="الـ context switch بين عمليتين">
            <Txt x={120} y={22} t="Process 1 kernel stack" size={10} anchor="start" mono />
            <rect x={24} y={30} width={196} height={150} rx={10} fill={SOFT} stroke={LINE} />
            <rect x={44} y={44} width={156} height={40} rx={6} fill={GOLD_SOFT} stroke={GOLD} />
            <Txt x={122} y={69} t="context (push)" size={11} fill={INK} mono />
            <rect x={44} y={94} width={156} height={40} rx={6} fill={CARD} stroke={LINE} />
            <Txt x={122} y={119} t="trap frame" size={11} fill={INK} mono />
            <Txt x={122} y={158} t="P1 متسيفة على الـ stack بتاعها" size={10} />

            <Box x={252} y={54} w={136} h={46} label="kernel thread 1" mono size={11.5} />
            <Box x={252} y={160} w={136} h={46} label="kernel thread 2" mono size={11.5} />
            <Arrow x1={320} y1={100} x2={320} y2={160} label="switch" labelDy={-2} />

            <Txt x={432} y={22} t="Process 2 kernel stack" size={10} anchor="start" mono />
            <rect x={420} y={30} width={196} height={150} rx={10} fill={SOFT} stroke={LINE} />
            <rect x={440} y={44} width={156} height={40} rx={6} fill={GOLD_SOFT} stroke={GOLD} />
            <Txt x={518} y={69} t="context (pop)" size={11} fill={INK} mono />
            <rect x={440} y={94} width={156} height={40} rx={6} fill={CARD} stroke={LINE} />
            <Txt x={518} y={119} t="trap frame" size={11} fill={INK} mono />

            <Arrow x1={240} y1={64} x2={252} y2={70} label="1" labelDy={-8} />
            <Arrow x1={388} y1={184} x2={440} y2={70} label="2" labelDy={-8} />
            <Curve d="M 518 44 C 518 16, 400 10, 340 24" dash color={ACC} label="3 · iret للـ user" at={[430, 16]} />
            <Txt x={24} y={288} t="الـ trap frame = حالة اليوزر وقت الدخول · الـ context = حالة الكيرنل وقت التبديل" size={10.5} anchor="start" />
        </Frame>
    );
}

/* ---------- the exchange walkthrough ---------- */
export function L02LockExchange() {
    const rows: { n: string; p1: string; lock: string; p2: string; tone: '' | 'in' | 'spin' }[] = [
        { n: '0', p1: '—', lock: '0', p2: '—', tone: '' },
        { n: '1', p1: 'mine = 1', lock: '0', p2: 'mine = 1', tone: '' },
        { n: '2', p1: 'لسه داخل', lock: '1', p2: 'exchange → رجع 0 · دخل', tone: 'in' },
        { n: '3', p1: 'exchange → رجع 1 · بيلف', lock: '1', p2: 'جوه الـ critical section', tone: 'spin' },
        { n: '4', p1: 'لسه بيلف', lock: '0', p2: 'release', tone: '' },
        { n: '5', p1: 'exchange → رجع 0 · دخل', lock: '1', p2: 'خرج', tone: 'in' },
    ];
    const y0 = 46;
    const rh = 38;
    return (
        <Frame h={y0 + rows.length * rh + 34} label="الـ exchange خطوة بخطوة">
            <Txt x={604} y={26} t="الخطوة" size={10} anchor="start" mono />
            <Txt x={470} y={26} t="P1" size={10} anchor="middle" mono />
            <Txt x={348} y={26} t="lock" size={10} anchor="middle" mono />
            <Txt x={196} y={26} t="P2" size={10} anchor="middle" mono />
            {rows.map((r, i) => {
                const y = y0 + i * rh;
                const fill = r.tone === 'in' ? 'color-mix(in oklab, var(--mint) 26%, var(--surface))' : r.tone === 'spin' ? 'color-mix(in oklab, var(--coral) 24%, var(--surface))' : CARD;
                return (
                    <g key={r.n}>
                        <rect x={538} y={y} width={70} height={rh - 6} rx={7} fill={SOFT} stroke={LINE} />
                        <Txt x={573} y={y + 22} t={r.n} size={11} mono fill={INK} />
                        <rect x={390} y={y} width={140} height={rh - 6} rx={7} fill={fill} stroke={LINE} />
                        <Txt x={460} y={y + 22} t={r.p1} size={10.5} fill={INK} />
                        <rect x={326} y={y} width={56} height={rh - 6} rx={7} fill={r.lock === '1' ? 'color-mix(in oklab, var(--gold) 26%, var(--surface))' : CARD} stroke={LINE} />
                        <Txt x={354} y={y + 22} t={r.lock} size={12} mono fill={INK} weight={700} />
                        <rect x={110} y={y} width={208} height={rh - 6} rx={7} fill={fill} stroke={LINE} />
                        <Txt x={214} y={y + 22} t={r.p2} size={10.5} fill={INK} />
                    </g>
                );
            })}
            <Txt x={16} y={y0 + rows.length * rh + 22} t="الأخضر: اللي دخل · الأحمر: اللي بيلف على الـ busy waiting" size={10.5} anchor="start" />
        </Frame>
    );
}
