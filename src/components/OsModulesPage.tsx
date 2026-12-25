import React from 'react';
import type { OsModules } from '../content/osModules-types';
import { bidi } from '../bidi';
import { rich } from './Blocks';
import { HbBlockView } from './HandbookPage';
import { Link } from '../router';
import { AskButton, blocksText } from './AskButton';

function shortLabel(title: string) {
    return title
        .replace(/^Module\s+\d+:\s*/, '')
        .replace(/^أولاً:\s*/, '')
        .replace(/^مراجعة.*$/, 'المراجعة');
}

/** "OS — LABS EXPLAINED" → "OS" */
function ghost(titleEn: string) {
    return titleEn.split(/[—-]/)[0].trim().slice(0, 8);
}

export function OsModulesPage({ modules, subjectId, only }: { modules: OsModules; subjectId?: string; only?: string }) {
    const active = only ? modules.modules.find((m) => m.slug === only) : undefined;
    if (only && !active) {
        return (
            <article className="hb">
                <header className="hb-hero">
                    <div className="hb-hero-body">
                        <h1 className="hb-title">اللاب مش موجود</h1>
                        <p className="hb-source">الرابط اللي فتحته مش مربوط بلاب في المادة دي.</p>
                    </div>
                </header>
            </article>
        );
    }
    const shown = active ? [active] : modules.modules;
    const jump = (slug: string) => (subjectId ? `/${subjectId}/labs-guide/${slug}` : undefined);
    return (
        <article className="hb">
            <header className="hb-hero">
                <span className="hb-ghost" aria-hidden="true">{ghost(modules.titleEn)}</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">{modules.titleEn}</div>
                    <h1 className="hb-title">{modules.titleAr}</h1>
                    <p className="hb-source">{bidi(modules.intro)}</p>
                    <nav className="rv-jump" aria-label="أقسام الشرح">
                        {modules.modules.map((m, i) => {
                            const to = jump(m.slug);
                            const label = (
                                <>
                                    <b>{String(i + 1).padStart(2, '0')}</b> {shortLabel(m.title)}
                                </>
                            );
                            return to ? (
                                <Link key={m.slug} to={to} className={`rv-jumpchip${m.slug === only ? ' is-active' : ''}`}>
                                    {label}
                                </Link>
                            ) : (
                                <span key={m.slug} className="rv-jumpchip">{label}</span>
                            );
                        })}
                    </nav>
                </div>
            </header>

            {subjectId === 'network' && !only ? (
                <Link className="fn-banner" to={`/${subjectId}/commands`}>
                    <b>أوامر اللابات العملي</b>
                    <span>كل تمرين hands-on في Lab 1 لـ Lab 9 في صفحة واحدة: المطلوب، الخطوات بالترتيب، وأوامر VRP بالحرف.</span>
                </Link>
            ) : null}

            {shown.map((m) => {
                const i = modules.modules.findIndex((x) => x.slug === m.slug);
                return (
                <section className="osm-group" id={`osm-${m.slug}`} key={m.slug}>
                    <div className="osm-ghead">
                        <span className="osm-gnum">{String(i + 1).padStart(2, '0')}</span>
                        <h2 className="osm-gtitle">{m.title}</h2>
                        <AskButton title={m.title} text={blocksText([m.blocks, m.sections])} />
                    </div>

                    {m.blocks.map((b, j) => (
                        <HbBlockView key={`b${j}`} block={b} />
                    ))}

                    {m.sections.map((s, j) => (
                        <div className="osm-sec" key={`s${j}`}>
                            <h2 className="hb-h2">{rich(s.title)}</h2>
                            {s.blocks.map((b, k) => (
                                <HbBlockView key={`k${k}`} block={b} />
                            ))}
                        </div>
                    ))}
                </section>
                );
            })}

            <p className="footer-note">{modules.sourceNote}</p>
        </article>
    );
}
