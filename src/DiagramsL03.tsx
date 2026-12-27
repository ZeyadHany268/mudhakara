import React from 'react';

/**
 * Figures for the OS L03 lecture (Virtual Memory I). Drawn from the page's own
 * theme tokens, so one plate reads on paper and on ink. Labels are kept short:
 * the explanation belongs in the caption, not inside the drawing.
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
const CORAL = 'var(--coral)';

const FONT = "'IBM Plex Sans Arabic', system-ui, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

const P_A = 'color-mix(in oklab, var(--accent) 22%, var(--surface))';
const P_B = 'color-mix(in oklab, var(--gold) 24%, var(--surface))';
const P_C = 'color-mix(in oklab, var(--mint) 28%, var(--surface))';
const P_D = 'color-mix(in oklab, var(--coral) 22%, var(--surface))';

type Anch = 'r' | 'l' | 'c';

/**
 * One label. `r` puts the right edge of the text at x (reads rightwards into
 * the plate), `l` puts its left edge at x. SVG text-anchor follows the inline
 * direction, so on an Arabic run with direction:rtl, "start" is the right edge.
 */
function T({ x, y, t, size = 11, fill = INK3, anchor = 'c', mono, weight }: { x: number; y: number; t: string; size?: number; fill?: string; anchor?: Anch; mono?: boolean; weight?: number }) {
    const rtl = /[\u0600-\u06FF]/.test(t);
    /* unicode-bidi:plaintext lets the string's own first strong character pick
       the direction, so a Latin run is LTR even inside an Arabic page: its
       right edge is text-anchor "end". */
    const a = anchor === 'c' ? 'middle' : anchor === 'r' ? (rtl ? 'start' : 'end') : rtl ? 'end' : 'start';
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

function Cell({ x, y, w, h, label, sub, fill = CARD, stroke = LINE, size = 11.5, mono }: { x: number; y: number; w: number; h: number; label: string; sub?: string; fill?: string; stroke?: string; size?: number; mono?: boolean }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={1.2} />
            <T x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 4} t={label} size={size} fill={INK} anchor="c" mono={mono} weight={600} />
            {sub ? <T x={x + w / 2} y={y + h / 2 + 14} t={sub} size={size - 2} fill={INK2} anchor="c" /> : null}
        </g>
    );
}

let seq = 0;

function Arrow({ x1, y1, x2, y2, label, dash, color = INK2, lx, ly }: { x1: number; y1: number; x2: number; y2: number; label?: string; dash?: boolean; color?: string; lx?: number; ly?: number }) {
    const id = `l3a${(seq += 1)}`;
    return (
        <g>
            <defs>
                <marker id={id} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
                    <path d="M0,0 L5.5,2.6 L0,5.2 Z" fill={color} />
                </marker>
            </defs>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.3} strokeDasharray={dash ? '4 4' : undefined} markerEnd={`url(#${id})`} />
            {label ? <T x={lx ?? (x1 + x2) / 2} y={ly ?? (y1 + y2) / 2 - 5} t={label} size={9.5} anchor="c" /> : null}
        </g>
    );
}

function Curve({ d, color = ACC, dash, lx, ly, label }: { d: string; color?: string; dash?: boolean; lx?: number; ly?: number; label?: string }) {
    const id = `l3c${(seq += 1)}`;
    return (
        <g>
            <defs>
                <marker id={id} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
                    <path d="M0,0 L5.5,2.6 L0,5.2 Z" fill={color} />
                </marker>
            </defs>
            <path d={d} fill="none" stroke={color} strokeWidth={1.3} strokeDasharray={dash ? '4 4' : undefined} markerEnd={`url(#${id})`} />
            {label && lx !== undefined && ly !== undefined ? <T x={lx} y={ly} t={label} size={9.5} anchor="c" fill={INK3} /> : null}
        </g>
    );
}

function Plate({ children, h, label }: { children: React.ReactNode; h: number; label: string }) {
    return (
        <svg viewBox={`0 0 640 ${h}`} role="img" aria-label={label}>
            {children}
        </svg>
    );
}

/* ---------- virtual space vs RAM vs disk ---------- */
export function L03VirtPhys() {
    const rows = [
        { p: 'P0', ram: 'frame 1 · P0', tone: P_A, disk: false },
        { p: 'P1', ram: 'frame 4 · فاضي', tone: P_D, disk: true },
        { p: 'P2', ram: 'frame 2 · P2', tone: P_A, disk: false },
        { p: 'P3', ram: 'frame 3 · P3', tone: P_A, disk: false },
        { p: 'P4', ram: 'frame 0 · OS', tone: P_D, disk: true },
    ];
    return (
        <Plate h={316} label="مساحة البرنامج الوهمية موزّعة بين الرام والديسك">
            <T x={620} y={26} t="virtual space بتاع البرنامج" size={10.5} anchor="r" mono />
            <T x={396} y={26} t="الرام" size={10.5} anchor="r" mono />

            <rect x={440} y={36} width={180} height={200} rx={10} fill="none" stroke={ACC_LINE} strokeDasharray="5 5" />
            <rect x={216} y={36} width={180} height={200} rx={10} fill={SOFT} stroke={LINE} />

            {rows.map((r, i) => {
                const y = 44 + i * 38;
                return (
                    <g key={r.p}>
                        <rect x={448} y={y} width={164} height={34} rx={6} fill={r.tone} stroke={LINE} />
                        <T x={600} y={y + 22} t={r.p} size={11} anchor="r" mono fill={INK} weight={700} />
                        <T x={560} y={y + 22} t={r.disk ? 'على الديسك' : 'في الرام'} size={9.5} anchor="r" />

                        <rect x={224} y={y} width={164} height={34} rx={6} fill={CARD} stroke={LINE} />
                        <T x={380} y={y + 22} t={r.ram} size={10} anchor="r" mono fill={INK} />
                    </g>
                );
            })}
            {[0, 2, 3].map((i) => {
                const y = 44 + i * 38 + 16;
                return <Arrow key={i} x1={440} y1={y} x2={404} y2={y} color={INK3} />;
            })}

            <rect x={40} y={252} width={360} height={44} rx={10} fill="none" stroke={CORAL} strokeDasharray="5 5" />
            <T x={388} y={270} t="على الديسك" size={9.5} anchor="r" fill={CORAL} />
            <rect x={48} y={262} width={96} height={26} rx={5} fill={P_D} stroke={LINE} />
            <T x={132} y={279} t="P1" size={10} anchor="r" mono fill={INK} weight={700} />
            <rect x={152} y={262} width={96} height={26} rx={5} fill={P_D} stroke={LINE} />
            <T x={236} y={279} t="P4" size={10} anchor="r" mono fill={INK} weight={700} />
            <Curve d="M 500 236 C 500 250, 450 254, 410 260" color={CORAL} dash lx={548} ly={252} label="مش في الرام" />
        </Plate>
    );
}

/* ---------- paging: pages, page table, frames ---------- */
export function L03PagingMap() {
    const rows = [
        { p: 'page 0', f: 'frame 1', y: 52 },
        { p: 'page 1', f: 'frame 3', y: 94 },
        { p: 'page 2', f: 'frame 0', y: 136 },
        { p: 'page 3', f: 'frame 5', y: 178 },
        { p: 'page 4', f: 'frame 2', y: 220 },
    ];
    return (
        <Plate h={318} label="جدول الصفحات بيربط كل صفحة بفريم">
            <T x={620} y={30} t="صفحات البرنامج" size={10.5} anchor="r" mono />
            <T x={420} y={30} t="page table" size={10.5} anchor="r" mono />
            <T x={206} y={30} t="الرام" size={10.5} anchor="r" mono />

            {rows.map((r, i) => (
                <g key={r.p}>
                    <rect x={478} y={r.y} width={142} height={34} rx={6} fill={P_A} stroke={LINE} />
                    <T x={606} y={r.y + 22} t={r.p} size={10.5} anchor="r" mono fill={INK} />
                    <T x={520} y={r.y + 22} t={`#${i}`} size={9.5} anchor="r" mono />

                    <rect x={266} y={r.y} width={154} height={34} rx={6} fill={CARD} stroke={LINE} />
                    <T x={406} y={r.y + 22} t={`#${i}`} size={10} anchor="r" mono fill={INK2} />
                    <T x={330} y={r.y + 22} t={r.f} size={10.5} anchor="r" mono fill={INK} />

                    <rect x={44} y={r.y} width={162} height={34} rx={6} fill={SOFT} stroke={LINE} />
                    <T x={192} y={r.y + 22} t={r.f} size={10.5} anchor="r" mono fill={INK} />

                    <Arrow x1={478} y1={r.y + 17} x2={436} y2={r.y + 17} color={INK3} />
                    <Arrow x1={266} y1={r.y + 17} x2={216} y2={r.y + 17} color={INK3} />
                </g>
            ))}

            <rect x={44} y={262} width={162} height={34} rx={6} fill={CARD} stroke={LINE} strokeDasharray="4 4" />
            <T x={192} y={284} t="frame 4 · فاضي" size={10} anchor="r" mono fill={INK2} />

            <rect x={266} y={262} width={154} height={34} rx={6} fill={GOLD_SOFT} stroke={GOLD} />
            <T x={406} y={284} t="free: 4 · 6" size={10.5} anchor="r" mono fill={INK} />

            <T x={620} y={312} t="الصفحة = index · المتخزّن = رقم الفريم بس" size={10} anchor="r" />
        </Plate>
    );
}

/* ---------- the free-frame-list example ---------- */
export function L03FreeFrames() {
    const owners: (string | null)[][] = [
        Array(15).fill(null),
        ['A', 'A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'C', 'C', null, null, null, null],
        ['A', 'A', 'A', 'A', 'D', 'D', 'D', 'C', 'C', 'C', 'C', 'D', 'D', null, null],
    ];
    const labels = ['البداية', 'بعد A و B و C', 'بعد D'];
    const ys = [52, 140, 228];
    const cw = 34;
    const gap = 3;
    const x0 = 58;
    const color = (o: string | null) => (o === 'A' ? P_A : o === 'B' ? P_B : o === 'C' ? P_C : o === 'D' ? P_D : CARD);
    return (
        <Plate h={292} label="مثال قائمة الإطارات الفاضية في المحاضرة">
            {owners.map((row, ri) => (
                <g key={ri}>
                    <T x={620} y={ys[ri] - 10} t={labels[ri]} size={10} anchor="r" />
                    {row.map((o, i) => (
                        <g key={i}>
                            <rect x={x0 + i * (cw + gap)} y={ys[ri]} width={cw} height={38} rx={5} fill={color(o)} stroke={LINE} />
                            <T x={x0 + i * (cw + gap) + cw / 2} y={ys[ri] + 16} t={String(i)} size={10} anchor="c" mono fill={INK} weight={700} />
                            <T x={x0 + i * (cw + gap) + cw / 2} y={ys[ri] + 31} t={o ?? '—'} size={9} anchor="c" mono fill={INK2} />
                        </g>
                    ))}
                </g>
            ))}
            <T x={320} y={288} t="D خد 4 و5 و6 وبعدين 11 و12 — الترتيب مش فارق" size={9.5} anchor="c" />
        </Plate>
    );
}

/* ---------- segmentation layout, holes, compaction ---------- */
export function L03SegLayout() {
    const s = 8.6;
    const x0 = 24;
    const bar = (y: number, parts: { mb: number; label: string; tone: string }[]) => {
        let x = x0;
        return (
            <g>
                {parts.map((p, i) => {
                    const w = p.mb * s;
                    const el = (
                        <g key={i}>
                            <rect x={x} y={y} width={w} height={40} rx={4} fill={p.tone} stroke={LINE} />
                            <T x={x + w / 2} y={y + 25} t={p.label} size={9.5} anchor="c" fill={INK} />
                        </g>
                    );
                    x += w;
                    return el;
                })}
            </g>
        );
    };
    return (
        <Plate h={330} label="تخطيط المقاطع، الفجوات، والـ compaction">
            <T x={620} y={28} t="64 ميجا: OS 8 + مقاطع 20 · 14 · 18" size={10} anchor="r" />
            {bar(38, [
                { mb: 8, label: 'OS 8', tone: SOFT },
                { mb: 20, label: 'seg1 20', tone: P_A },
                { mb: 14, label: 'seg2 14', tone: P_B },
                { mb: 18, label: 'seg3 18', tone: P_C },
                { mb: 4, label: '4', tone: 'none' },
            ])}
            <T x={620} y={102} t="seg2 خرج · دخل مقطع 8" size={10} anchor="r" />
            {bar(112, [
                { mb: 8, label: 'OS 8', tone: SOFT },
                { mb: 20, label: 'seg1 20', tone: P_A },
                { mb: 8, label: 'جديد 8', tone: P_D },
                { mb: 6, label: '6', tone: 'none' },
                { mb: 18, label: 'seg3 18', tone: P_C },
                { mb: 4, label: '4', tone: 'none' },
            ])}
            <T x={620} y={184} t="الفاضي: 6 + 6 + 4 = 16" size={10} anchor="r" />
            <rect x={24} y={194} width={52} height={38} rx={4} fill="none" stroke={CORAL} />
            <T x={50} y={218} t="6" size={10} anchor="c" fill={INK} />
            <rect x={82} y={194} width={52} height={38} rx={4} fill="none" stroke={CORAL} />
            <T x={108} y={218} t="6" size={10} anchor="c" fill={INK} />
            <rect x={140} y={194} width={34} height={38} rx={4} fill="none" stroke={CORAL} />
            <T x={157} y={218} t="4" size={10} anchor="c" fill={INK} />
            <rect x={196} y={194} width={70} height={38} rx={4} fill={GOLD_SOFT} stroke={GOLD} />
            <T x={231} y={218} t="طلب 7" size={10} anchor="c" fill={INK} />
            <Arrow x1={196} y1={200} x2={176} y2={176} dash color={CORAL} />

            <T x={620} y={264} t="بعد compaction: 16 ورا بعض" size={10} anchor="r" />
            {bar(274, [
                { mb: 8, label: 'OS 8', tone: SOFT },
                { mb: 20, label: 'seg1 20', tone: P_A },
                { mb: 8, label: 'جديد 8', tone: P_D },
                { mb: 18, label: 'seg3 18', tone: P_C },
                { mb: 7, label: '7', tone: GOLD_SOFT },
                { mb: 9, label: '9', tone: 'none' },
            ])}
        </Plate>
    );
}

/* ---------- placement strategies on the same memory ---------- */
export function L03Placement() {
    const parts = [
        { mb: 4, label: '4', tone: SOFT },
        { mb: 22, label: '22', tone: 'none' },
        { mb: 10, label: '10', tone: SOFT },
        { mb: 18, label: '18', tone: 'none' },
        { mb: 8, label: '8', tone: SOFT },
        { mb: 6, label: '6', tone: 'none' },
    ];
    const s = 6.4;
    const x0 = 24;
    const offs: number[] = [];
    {
        let x = x0;
        for (const p of parts) {
            offs.push(x);
            x += p.mb * s;
        }
    }
    const strip = (y: number, pick: number) => (
        <g>
            {parts.map((p, i) => (
                <g key={i}>
                    <rect x={offs[i]} y={y} width={p.mb * s} height={32} rx={4} fill={i === pick ? GOLD_SOFT : p.tone} stroke={i === pick ? GOLD : LINE} strokeWidth={i === pick ? 1.8 : 1} />
                    <T x={offs[i] + (p.mb * s) / 2} y={y + 21} t={p.label} size={9} anchor="c" fill={INK} />
                </g>
            ))}
        </g>
    );
    return (
        <Plate h={300} label="first-fit و next-fit و best-fit على نفس الذاكرة">
            <T x={80} y={22} t="بداية الميموري" size={9} anchor="c" mono />

            <T x={620} y={48} t="first-fit: أول فجوة تكفي" size={10} anchor="r" />
            {strip(58, 1)}

            <T x={620} y={140} t="next-fit: من آخر مكان وقف عنده" size={10} anchor="r" />
            {strip(150, 3)}
            <path d={`M ${offs[4] + 18} 196 L ${offs[3] + 18} 196`} stroke={GOLD} strokeWidth={1.6} />
            <T x={offs[4] + 26} y={210} t="يكمّل من هنا" size={8.5} anchor="l" />

            <T x={620} y={236} t="best-fit: أصغر فجوة تكفي" size={10} anchor="r" />
            {strip(246, 3)}

            <T x={320} y={294} t="الذهبي: الفجوة المختارة لطلب 16 · الرمادي مشغول · الأبيض فاضي" size={9} anchor="c" />
        </Plate>
    );
}

/* ---------- the fault handler cycle ---------- */
export function L03Fault() {
    return (
        <Plate h={320} label="دورة الـ page fault">
            <Cell x={388} y={26} w={232} h={44} label="تعليمة بتطلب عنوان" sub="virtual address" size={11.5} />
            <Cell x={388} y={90} w={232} h={44} label="page table · present bit" size={11} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Arrow x1={504} y1={70} x2={504} y2={90} color={INK3} />

            <Cell x={500} y={158} w={120} h={42} label="present = 1" sub="كمّل عادي" size={10} mono fill={P_C} />
            <Cell x={362} y={158} w={120} h={42} label="present = 0" sub="page fault" size={10} mono fill={P_D} />
            <Arrow x1={520} y1={134} x2={556} y2={158} color={INK3} label="1" lx={532} ly={150} />
            <Arrow x1={470} y1={134} x2={430} y2={158} color={CORAL} label="0" lx={462} ly={150} />

            <Cell x={180} y={158} w={164} h={42} label="exception من الهاردوير" size={10.5} fill={P_D} />
            <Cell x={180} y={222} w={164} h={42} label="handler في الـ OS" size={10.5} fill={ACC_SOFT} stroke={ACC_LINE} />
            <Cell x={40} y={158} w={120} h={42} label="الديسك" size={10.5} />
            <Cell x={40} y={222} w={120} h={42} label="فريم فاضي" size={10.5} />

            <Arrow x1={362} y1={179} x2={344} y2={179} color={CORAL} />
            <Arrow x1={262} y1={200} x2={262} y2={222} color={INK3} />
            <Arrow x1={180} y1={243} x2={160} y2={243} color={INK3} />
            <Curve d="M 100 222 C 60 190, 70 60, 388 44" color={ACC} dash lx={210} ly={52} label="حدّث الجدول وأعد نفس التعليمة" />
        </Plate>
    );
}

/* ---------- locality over time ---------- */
export function L03Locality() {
    const blocks = [
        { t: 'function 1', sub: '100–200', tone: P_A },
        { t: 'function 2', sub: '+ array', tone: P_B },
        { t: 'function 1', sub: 'رجوع', tone: P_A },
        { t: 'function 3', sub: 'recursion', tone: P_C },
    ];
    const w = 136;
    const gap = 8;
    const x0 = 40;
    return (
        <Plate h={250} label="الـ working set بيتغير مع الوقت">
            <T x={620} y={28} t="كل فترة ليها working set" size={10} anchor="r" />
            {blocks.map((b, i) => (
                <g key={i}>
                    <rect x={x0 + i * (w + gap)} y={44} width={w} height={40} rx={7} fill={b.tone} stroke={LINE} />
                    <T x={x0 + i * (w + gap) + w / 2} y={62} t={b.t} size={10} anchor="c" mono fill={INK} />
                    <T x={x0 + i * (w + gap) + w / 2} y={76} t={b.sub} size={9} anchor="c" />
                </g>
            ))}
            <rect x={x0} y={110} width={4 * (w + gap) - gap} height={7} rx={3} fill={SOFT} stroke={LINE} />
            <T x={x0 + 26} y={140} t="الوقت" size={9} anchor="c" mono />
            {[1, 2, 3].map((i) => (
                <g key={i}>
                    <Arrow x1={x0 + i * (w + gap) - gap / 2} y1={102} x2={x0 + i * (w + gap) - gap / 2} y2={86} color={CORAL} />
                    <T x={x0 + i * (w + gap) - gap / 2} y={162} t="ديسك" size={8.5} anchor="c" fill={CORAL} />
                </g>
            ))}
            <T x={620} y={196} t="الديسك بيتلمس عند الانتقال بس" size={10} anchor="r" />
            <T x={620} y={216} t="جوه الفترة: كله من الميموري" size={10} anchor="r" />
        </Plate>
    );
}

/* ---------- address translation ---------- */
export function L03Translate() {
    return (
        <Plate h={300} label="ترجمة العنوان من فيرشوال لفيزيكال">
            <T x={620} y={24} t="virtual address" size={9.5} anchor="r" mono />
            <rect x={380} y={32} width={240} height={36} rx={6} fill={ACC_SOFT} stroke={ACC_LINE} />
            <line x1={500} y1={32} x2={500} y2={68} stroke={ACC_LINE} />
            <T x={440} y={55} t="page number" size={10} anchor="c" mono fill={INK} />
            <T x={560} y={55} t="offset" size={10} anchor="c" mono fill={INK} />

            <Arrow x1={500} y1={68} x2={500} y2={94} color={INK3} />
            <Cell x={380} y={94} w={240} h={40} label="page table" sub="index = page number" size={11} />

            <Arrow x1={500} y1={134} x2={500} y2={160} color={INK3} label="frame" lx={528} ly={150} />
            <rect x={380} y={160} width={240} height={36} rx={6} fill={P_C} stroke={LINE} />
            <line x1={500} y1={160} x2={500} y2={196} stroke={LINE} />
            <T x={440} y={183} t="frame number" size={10} anchor="c" mono fill={INK} />
            <T x={560} y={183} t="offset" size={10} anchor="c" mono fill={INK} />
            <T x={620} y={214} t="physical address" size={9.5} anchor="r" mono />

            <T x={352} y={106} t="صفحة 2 كيلو" size={9.5} anchor="r" />
            <T x={352} y={126} t="VA 3KB → page 1 · offset 1KB" size={9.5} anchor="r" mono />
            <T x={352} y={176} t="frame 2 → 2×2KB + 1KB" size={9.5} anchor="r" mono />
            <T x={352} y={196} t="= 5KB" size={9.5} anchor="r" mono fill={INK} />

            <T x={620} y={252} t="الأوفست بينزل زي ما هو" size={10} anchor="r" />
            <T x={620} y={274} t="وفي الهاردوير: البتات العالية صفحة والواطية أوفست" size={10} anchor="r" />
        </Plate>
    );
}
