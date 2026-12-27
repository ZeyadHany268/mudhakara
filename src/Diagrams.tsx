import React from 'react';
import type { DiagramId } from './content/types';
import {
    L02Context,
    L02LockExchange,
    L02PicIdt,
    L02Printf,
    L02States5,
    L02States7,
    L02Switch,
    L02TrapEntry,
} from './DiagramsL02';
import {
    L03Fault,
    L03FreeFrames,
    L03Locality,
    L03PagingMap,
    L03Placement,
    L03SegLayout,
    L03Translate,
    L03VirtPhys,
} from './DiagramsL03';

const INK = 'var(--ds-ink)';
const INK2 = 'var(--ds-ink-2)';
const LINE = 'var(--ds-hairline)';
const TEAL = 'var(--ds-teal)';
const SAND = 'var(--ds-raised)';
const RED = 'var(--ds-red)';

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
    r?: number;
};

function Box({ x, y, w, h, label, sub, fill = '#fff', stroke = LINE, size = 13, r = 8 }: BoxProps) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={1.2} />
            <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 4} textAnchor="middle" fontSize={size} fill={INK} fontWeight={600}>
                {label}
            </text>
            {sub ? (
                <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize={size - 2} fill={INK2}>
                    {sub}
                </text>
            ) : null}
        </g>
    );
}

function Arrow({ x1, y1, x2, y2, label, dash, color = INK2 }: { x1: number; y1: number; x2: number; y2: number; label?: string; dash?: boolean; color?: string }) {
    const id = `ar-${x1}-${y1}-${x2}-${y2}`.replace(/\./g, '');
    return (
        <g>
            <defs>
                <marker id={id} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill={color} />
                </marker>
            </defs>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.3} strokeDasharray={dash ? '4 4' : undefined} markerEnd={`url(#${id})`} />
            {label ? (
                <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" fontSize={11} fill={INK2}>
                    {label}
                </text>
            ) : null}
        </g>
    );
}

function Frame({ children, h, label }: { children: React.ReactNode; h: number; label?: string }) {
    return (
        <svg viewBox={`0 0 640 ${h}`} className="os-svg" role="img" aria-label={label ?? 'diagram'}>
            {children}
        </svg>
    );
}

function OsLayers() {
    const rows = [
        { t: 'برامجك (تطبيقات)', s: 'Browser, Word, لعبتك' },
        { t: 'System libraries / APIs', s: 'POSIX, Win32, Java API' },
        { t: 'Operating System (Kernel)', s: 'abstractions + protection + scheduling' },
        { t: 'Hardware', s: 'CPU, RAM, Disk, Network, ISA' },
    ];
    return (
        <Frame h={230} label="طبقات النظام">
            {rows.map((r, i) => (
                <Box key={r.t} x={60} y={12 + i * 54} w={520} h={46} label={r.t} sub={r.s} fill={i === 2 ? '#eef6f3' : '#fff'} stroke={i === 2 ? TEAL : LINE} />
            ))}
        </Frame>
    );
}

function OsRoles() {
    return (
        <Frame h={220} label="دور نظام التشغيل">
            <Box x={20} y={20} w={280} h={170} label="" fill="#f8fbfa" stroke={TEAL} />
            <text x={160} y={48} textAnchor="middle" fontSize={14} fill={INK} fontWeight={600}>Illusionist</text>
            {['ذاكرة لا نهائية', 'جهاز لوحده لكل برنامج', 'ملفات ومستخدمين وsockets', 'تخفي حدود الهاردوير'].map((t, i) => (
                <text key={t} x={160} y={78 + i * 26} textAnchor="middle" fontSize={12} fill={INK2}>{t}</text>
            ))}
            <Box x={340} y={20} w={280} h={170} label="" fill="#fdf8f7" stroke={LINE} />
            <text x={480} y={48} textAnchor="middle" fontSize={14} fill={INK} fontWeight={600}>Governor</text>
            {['توزيع الموارد', 'حماية وعزل بين العمليات', 'منع الوصول غير المصرح', 'الضرائب = overhead'].map((t, i) => (
                <text key={t} x={480} y={78 + i * 26} textAnchor="middle" fontSize={12} fill={INK2}>{t}</text>
            ))}
        </Frame>
    );
}

function ProcessStates() {
    return (
        <Frame h={250} label="حالات العملية">
            <Box x={20} y={100} w={90} h={44} label="New" />
            <Box x={160} y={40} w={100} h={44} label="Ready" fill="#eef6f3" stroke={TEAL} />
            <Box x={160} y={160} w={100} h={44} label="Waiting" />
            <Box x={320} y={100} w={110} h={44} label="Running" fill="#eef6f3" stroke={TEAL} />
            <Box x={490} y={100} w={110} h={44} label="Terminated" />
            <Arrow x1={110} y1={116} x2={160} y2={72} label="admit" />
            <Arrow x1={260} y1={62} x2={320} y2={110} label="dispatch" />
            <Arrow x1={320} y1={140} x2={260} y2={182} label="I/O" />
            <Arrow x1={160} y1={186} x2={160} y2={92} label="I/O done" />
            <Arrow x1={375} y1={78} x2={215} y2={70} label="time slice out" dash />
            <Arrow x1={430} y1={122} x2={490} y2={122} label="exit" />
        </Frame>
    );
}

function ThreadVsProcess() {
    return (
        <Frame h={230} label="Threads مقابل Processes">
            <text x={160} y={22} textAnchor="middle" fontSize={13} fill={INK} fontWeight={600}>Process واحد + 3 Threads</text>
            <Box x={20} y={34} w={280} h={170} label="" fill="#f8fbfa" stroke={TEAL} />
            {['Thread 1', 'Thread 2', 'Thread 3'].map((t, i) => (
                <Box key={t} x={34} y={48 + i * 38} w={110} h={30} label={t} size={11} />
            ))}
            <Box x={156} y={48} w={130} h={144} label="Shared" sub="code + data + heap" size={12} />
            <text x={480} y={22} textAnchor="middle" fontSize={13} fill={INK} fontWeight={600}>3 Processes منفصلة</text>
            {['P1', 'P2', 'P3'].map((t, i) => (
                <Box key={t} x={350 + i * 95} y={50} w={85} h={140} label={t} sub="own space" size={12} />
            ))}
        </Frame>
    );
}

function MemoryMap() {
    return (
        <Frame h={300} label="خريطة الذاكرة">
            {[
                { t: 'OS kernel', s: 'محمي — user ممنوع', f: SAND },
                { t: 'Stack', s: 'ينمو لتحت', f: '#fff' },
                { t: 'Heap', s: 'ينمو لفوق', f: '#fff' },
                { t: 'Static / Global data', s: '', f: '#fff' },
                { t: 'Code (instructions)', s: '', f: '#eef6f3' },
            ].map((r, i) => (
                <g key={r.t}>
                    <rect x={140} y={14 + i * 54} width={360} height={48} fill={r.f} stroke={LINE} />
                    <text x={320} y={36 + i * 54} textAnchor="middle" fontSize={12} fill={INK} fontWeight={600}>{r.t}</text>
                    {r.s ? <text x={320} y={52 + i * 54} textAnchor="middle" fontSize={10} fill={INK2}>{r.s}</text> : null}
                </g>
            ))}
            <text x={120} y={22} textAnchor="end" fontSize={10} fill={INK2}>0xFFFFFFFF</text>
            <text x={120} y={292} textAnchor="end" fontSize={10} fill={INK2}>0x00000000</text>
        </Frame>
    );
}

function AddrTranslate() {
    return (
        <Frame h={220} label="ترجمة العنوان">
            <Box x={16} y={80} w={120} h={56} label="Virtual Address" sub="CPU" size={11} />
            <Arrow x1={136} y1={108} x2={196} y2={108} />
            <Box x={196} y={60} w={110} h={96} label="MMU" sub="PA = f(VA, params)" size={12} fill="#eef6f3" stroke={TEAL} />
            <Arrow x1={306} y1={108} x2={366} y2={108} />
            <Box x={366} y={80} w={130} h={56} label="Physical Address" sub="RAM" size={11} />
            <Box x={196} y={6} w={110} h={42} label="Page Table" size={11} />
            <Arrow x1={251} y1={48} x2={251} y2={60} />
            <Box x={520} y={60} w={104} h={44} label="OS" sub="بيظبط params" size={11} />
            <Arrow x1={520} y1={82} x2={306} y2={92} dash label="config" />
        </Frame>
    );
}

function DualMode() {
    return (
        <Frame h={200} label="User و Kernel mode">
            <Box x={40} y={110} w={200} h={60} label="User Mode" sub="صلاحيات محدودة" />
            <Box x={400} y={110} w={200} h={60} label="Kernel Mode" sub="كل الهاردوير" fill="#eef6f3" stroke={TEAL} />
            <Arrow x1={240} y1={128} x2={400} y2={128} label="syscall / interrupt / exception" />
            <Arrow x1={400} y1={158} x2={240} y2={158} label="iret / rtn" dash />
            <text x={320} y={70} textAnchor="middle" fontSize={12} fill={INK2}>التبديل محكوم ومحدد المداخل</text>
            <Box x={250} y={40} w={140} h={34} label="IDT" size={11} />
        </Frame>
    );
}

function InterruptCycle() {
    const steps = ['user code', 'trap (H/W)', 'IDT lookup', 'kernel handler', 'save regs', 'iret'];
    return (
        <Frame h={150} label="دورة النظام">
            {steps.map((s, i) => (
                <g key={s}>
                    <Box x={10 + i * 104} y={50} w={92} h={46} label={s} size={10} fill={i < 2 ? '#fff' : '#eef6f3'} stroke={i < 2 ? LINE : TEAL} />
                    {i < steps.length - 1 ? <Arrow x1={102 + i * 104} y1={73} x2={112 + i * 104} y2={73} /> : null}
                </g>
            ))}
        </Frame>
    );
}

function PcbSwitch() {
    return (
        <Frame h={220} label="context switch">
            <Box x={230} y={20} w={180} h={60} label="CPU registers" sub="PC, SP, Flags" fill="#eef6f3" stroke={TEAL} />
            <Box x={40} y={130} w={170} h={66} label="TCB للـ Thread A" sub="PC/SP محفوظين" />
            <Box x={430} y={130} w={170} h={66} label="TCB للـ Thread B" sub="PC/SP محفوظين" />
            <Arrow x1={260} y1={80} x2={140} y2={130} label="save" />
            <Arrow x1={430} y1={130} x2={380} y2={80} label="load" />
        </Frame>
    );
}

function Gantt({ data }: { data: any }) {
    const segments: { label: string; from: number; to: number; color?: string }[] = data?.segments ?? [];
    const max = Math.max(1, ...segments.map((s) => s.to));
    const W = 560;
    const scale = W / max;
    return (
        <Frame h={120} label="الجدول الزمني">
            {segments.map((s, i) => (
                <g key={i}>
                    <rect x={40 + s.from * scale} y={40} width={Math.max(2, (s.to - s.from) * scale)} height={40} fill={s.color ?? '#eef6f3'} stroke={TEAL} strokeWidth={1} />
                    <text x={40 + ((s.from + s.to) / 2) * scale} y={65} textAnchor="middle" fontSize={11} fill={INK} fontWeight={600}>{s.label}</text>
                    <text x={40 + s.from * scale} y={96} textAnchor="middle" fontSize={10} fill={INK2}>{s.from}</text>
                </g>
            ))}
            <text x={40 + max * scale} y={96} textAnchor="middle" fontSize={10} fill={INK2}>{max}</text>
            <line x1={40} y1={40} x2={40} y2={96} stroke={LINE} />
        </Frame>
    );
}

function PageTable({ data }: { data: any }) {
    const rows: { vpn: string; pfn: string }[] = data?.rows ?? [
        { vpn: '0', pfn: '5' },
        { vpn: '1', pfn: '2' },
        { vpn: '2', pfn: '9' },
        { vpn: '3', pfn: '—' },
    ];
    return (
        <Frame h={200} label="page table">
            <text x={200} y={24} textAnchor="middle" fontSize={12} fill={INK} fontWeight={600}>Page Table</text>
            {rows.map((r, i) => (
                <g key={i}>
                    <rect x={120} y={34 + i * 34} width={160} height={30} fill={i % 2 ? '#fff' : '#f8fbfa'} stroke={LINE} />
                    <text x={150} y={54 + i * 34} fontSize={11} fill={INK2}>VPN {r.vpn}</text>
                    <text x={250} y={54 + i * 34} fontSize={11} fill={INK} fontWeight={600}>PFN {r.pfn}</text>
                </g>
            ))}
            <Box x={370} y={60} w={230} h={90} label="RAM (frames)" sub="frame 5 / frame 2 / frame 9" size={12} />
        </Frame>
    );
}

function TlbPath() {
    return (
        <Frame h={220} label="TLB">
            <Box x={10} y={80} w={150} h={56} label="VA" sub="VPN | offset" size={11} />
            <Arrow x1={160} y1={108} x2={220} y2={108} />
            <Box x={220} y={40} w={140} h={60} label="TLB" sub="cache سريع" fill="#eef6f3" stroke={TEAL} />
            <Box x={220} y={130} w={140} h={60} label="Page Table" sub="في الذاكرة" />
            <Arrow x1={290} y1={100} x2={290} y2={130} label="miss" />
            <Arrow x1={360} y1={70} x2={430} y2={100} label="hit" />
            <Box x={430} y={80} w={170} h={56} label="PA" sub="frame + offset" size={11} />
        </Frame>
    );
}

function PageFault() {
    const steps = ['عنوان مش موجود', 'trap', 'OS يدور في الديسك', 'يختار frame يطرده', 'يحمّل الصفحة', 'يحدّث الجدول', 'يعيد التعليمة'];
    return (
        <Frame h={160} label="page fault">
            {steps.map((s, i) => (
                <g key={s}>
                    <Box x={6 + i * 90} y={50} w={82} h={54} label={s} size={9} fill={i === 0 || i === 6 ? '#fff' : '#eef6f3'} stroke={i === 0 || i === 6 ? LINE : TEAL} />
                </g>
            ))}
        </Frame>
    );
}

function ReplaceSteps({ data }: { data: any }) {
    const frames: string[] = data?.frames ?? ['A', 'B', 'C'];
    const incoming = data?.incoming ?? 'D';
    return (
        <Frame h={180} label="استبدال صفحة">
            {frames.map((f, i) => (
                <g key={i}>
                    <Box x={30 + i * 150} y={40} w={120} h={60} label={`Frame ${i}`} sub={f} size={11} />
                </g>
            ))}
            <Arrow x1={330} y1={120} x2={330} y2={100} />
            <Box x={250} y={120} w={160} h={44} label={`الصفحة الجديدة ${incoming}`} size={10} fill="#eef6f3" stroke={TEAL} />
        </Frame>
    );
}

function ProducerConsumer() {
    return (
        <Frame h={200} label="producer consumer">
            <Box x={20} y={70} w={120} h={60} label="Producer" size={12} />
            <Box x={260} y={70} w={120} h={60} label="Consumer" size={12} />
            <Arrow x1={140} y1={90} x2={260} y2={90} label="put" />
            <Arrow x1={260} y1={112} x2={140} y2={112} label="get" dash />
            {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={160 + i * 20} y={140} width={18} height={30} fill={i < 3 ? '#eef6f3' : '#fff'} stroke={TEAL} />
            ))}
            <text x={210} y={190} textAnchor="middle" fontSize={10} fill={INK2}>buffer بحجم ثابت</text>
        </Frame>
    );
}

function Semaphore() {
    return (
        <Frame h={200} label="semaphore">
            <Box x={20} y={70} w={140} h={60} label="P() / wait" sub="S = S - 1" size={11} />
            <Box x={250} y={70} w={140} h={60} label="Critical Section" size={11} fill="#eef6f3" stroke={TEAL} />
            <Box x={470} y={70} w={140} h={60} label="V() / signal" sub="S = S + 1" size={11} />
            <Arrow x1={160} y1={100} x2={250} y2={100} />
            <Arrow x1={390} y1={100} x2={470} y2={100} />
            <Box x={250} y={150} w={140} h={34} label="queue بتستنى" size={10} />
            <Arrow x1={90} y1={130} x2={300} y2={150} dash label="لو S=0" />
        </Frame>
    );
}

function DeadlockRag() {
    return (
        <Frame h={220} label="resource allocation graph">
            <circle cx={140} cy={70} r={26} fill="#fff" stroke={INK} />
            <text x={140} y={75} textAnchor="middle" fontSize={11} fill={INK}>P1</text>
            <circle cx={380} cy={70} r={26} fill="#fff" stroke={INK} />
            <text x={380} y={75} textAnchor="middle" fontSize={11} fill={INK}>P2</text>
            <rect x={120} y={150} width={40} height={40} fill="#eef6f3" stroke={TEAL} />
            <text x={140} y={176} textAnchor="middle" fontSize={11} fill={INK}>R1</text>
            <rect x={360} y={150} width={40} height={40} fill="#eef6f3" stroke={TEAL} />
            <text x={380} y={176} textAnchor="middle" fontSize={11} fill={INK}>R2</text>
            <Arrow x1={155} y1={88} x2={172} y2={150} label="holds" />
            <Arrow x1={368} y1={150} x2={152} y2={92} label="wants" color={RED} />
            <Arrow x1={365} y1={88} x2={348} y2={150} label="holds" />
            <Arrow x1={140} y1={150} x2={352} y2={92} label="wants" color={RED} />
        </Frame>
    );
}

function SyncHw() {
    return (
        <Frame h={200} label="test and set">
            <Box x={30} y={40} w={200} h={110} label="Thread A" sub="test&set(lock)" size={12} />
            <Box x={410} y={40} w={200} h={110} label="Thread B" sub="test&set(lock)" size={12} />
            <Box x={250} y={150} w={140} h={36} label="lock = 0/1" size={11} fill="#eef6f3" stroke={TEAL} />
            <Arrow x1={230} y1={120} x2={270} y2={150} />
            <Arrow x1={410} y1={120} x2={370} y2={150} />
            <text x={320} y={30} textAnchor="middle" fontSize={11} fill={INK2}>ذري (atomic) — الكل بيشوف نفس القيمة</text>
        </Frame>
    );
}

function ThreadCs() {
    return (
        <Frame h={200} label="critical section">
            {['Entry', 'Critical Section', 'Exit'].map((t, i) => (
                <g key={t}>
                    <Box x={60 + i * 180} y={60} w={150} h={60} label={t} size={11} fill={i === 1 ? '#eef6f3' : '#fff'} stroke={i === 1 ? TEAL : LINE} />
                    {i < 2 ? <Arrow x1={210 + i * 180} y1={90} x2={240 + i * 180} y2={90} /> : null}
                </g>
            ))}
            <text x={320} y={150} textAnchor="middle" fontSize={10} fill={INK2}>Mutual exclusion · Progress · Bounded waiting</text>
        </Frame>
    );
}

function MultiCpu({ data }: { data: any }) {
    const cores: string[] = data?.cores ?? ['Core 1', 'Core 2', 'Core 3', 'Core 4'];
    return (
        <Frame h={230} label="multi cpu">
            {cores.map((c, i) => (
                <g key={c}>
                    <Box x={20 + i * 150} y={30} w={130} h={70} label={c} sub="ready queue" size={11} fill="#eef6f3" stroke={TEAL} />
                    <Box x={40 + i * 150} y={130} w={90} h={40} label="Thread" size={10} />
                    <Arrow x1={85 + i * 150} y1={100} x2={85 + i * 150} y2={130} />
                </g>
            ))}
            <Box x={230} y={190} w={180} h={30} label="Shared memory" size={10} />
        </Frame>
    );
}

function LabThread() {
    return (
        <Frame h={200} label="threads share memory">
            <Box x={30} y={30} w={580} h={40} label="Process (shared code, heap, globals)" size={11} fill="#eef6f3" stroke={TEAL} />
            {['Thread 1', 'Thread 2', 'Thread 3'].map((t, i) => (
                <g key={t}>
                    <Box x={60 + i * 190} y={100} w={150} h={60} label={t} sub="own stack + regs" size={10} />
                    <Arrow x1={135 + i * 190} y1={70} x2={135 + i * 190} y2={100} />
                </g>
            ))}
        </Frame>
    );
}

export function Diagram({ id, data }: { id: DiagramId; data?: any }) {
    switch (id) {
        case 'os-layers':
            return <OsLayers />;
        case 'os-roles':
            return <OsRoles />;
        case 'process-states':
            return <ProcessStates />;
        case 'thread-vs-process':
            return <ThreadVsProcess />;
        case 'memory-map':
            return <MemoryMap />;
        case 'addr-translate':
            return <AddrTranslate />;
        case 'dual-mode':
            return <DualMode />;
        case 'interrupt-cycle':
            return <InterruptCycle />;
        case 'pcb-switch':
            return <PcbSwitch />;
        case 'gantt':
        case 'gantt-multi':
            return <Gantt data={data} />;
        case 'page-table':
            return <PageTable data={data} />;
        case 'tlb-path':
            return <TlbPath />;
        case 'page-fault':
            return <PageFault />;
        case 'replace-steps':
            return <ReplaceSteps data={data} />;
        case 'producer-consumer':
            return <ProducerConsumer />;
        case 'semaphore':
            return <Semaphore />;
        case 'deadlock-rag':
            return <DeadlockRag />;
        case 'sync-hw':
            return <SyncHw />;
        case 'thread-cs':
            return <ThreadCs />;
        case 'multi-cpu':
            return <MultiCpu data={data} />;
        case 'lab-thread':
            return <LabThread />;
        case 'l02-states5':
            return <L02States5 />;
        case 'l02-states7':
            return <L02States7 />;
        case 'l02-switch':
            return <L02Switch />;
        case 'l02-pic-idt':
            return <L02PicIdt />;
        case 'l02-trap-entry':
            return <L02TrapEntry />;
        case 'l02-printf':
            return <L02Printf />;
        case 'l02-context':
            return <L02Context />;
        case 'l02-lock-exchange':
            return <L02LockExchange />;
        case 'l03-virtphys':
            return <L03VirtPhys />;
        case 'l03-paging-map':
            return <L03PagingMap />;
        case 'l03-free-frames':
            return <L03FreeFrames />;
        case 'l03-seg-layout':
            return <L03SegLayout />;
        case 'l03-placement':
            return <L03Placement />;
        case 'l03-fault':
            return <L03Fault />;
        case 'l03-locality':
            return <L03Locality />;
        case 'l03-translate':
            return <L03Translate />;
        case 'bankers':
            return <PageTable data={data} />;
        default:
            return null;
    }
}
