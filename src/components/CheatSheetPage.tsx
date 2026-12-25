import React from 'react';
import type { GitCheatsheet } from '../content/gitCheatsheet';
import { scrollToId } from '../router';

/** The lab's own number, so a card never prints index 07 above a title that says Lab 9. */
const labNo = (title: string, i: number) => {
    const m = /^\s*Lab\s*(\d+)/i.exec(title);
    return (m ? m[1] : String(i + 1)).padStart(2, '0');
};

/** Git cheat sheet for the SAAD labs: one card per lab, commands as they appear in that lab. */
export function CheatSheetPage({ sheet }: { sheet: GitCheatsheet }) {
    const total = sheet.labs.reduce((n, lab) => n + lab.commands.length, 0);
    return (
        <article className="hb">
            <header className="hb-hero">
                <span className="hb-ghost" aria-hidden="true">GIT</span>
                <div className="hb-hero-body">
                    <div className="hb-kicker">{sheet.titleEn}</div>
                    <h1 className="hb-title">{sheet.titleAr}</h1>
                    <p className="hb-source">{sheet.intro}</p>
                    <nav className="rv-jump" aria-label="لابات الشيت">
                        {sheet.labs.map((lab, i) => (
                            <button
                                key={lab.slug}
                                type="button"
                                className="rv-jumpchip"
                                onClick={() => scrollToId(`cheat-${lab.slug}`)}
                            >
                                <b>{labNo(lab.title, i)}</b> {lab.title.replace(/^Lab \d+ – /, '')}
                            </button>
                        ))}
                    </nav>
                </div>
            </header>

            <p className="cheat-count">
                {total} أمر في {sheet.labs.length} لابات
            </p>

            {sheet.labs.map((lab, i) => (
                <section className="osm-group" id={`cheat-${lab.slug}`} key={lab.slug}>
                    <div className="osm-ghead">
                        <span className="osm-gnum">{labNo(lab.title, i)}</span>
                        <h2 className="osm-gtitle">{lab.title}</h2>
                    </div>
                    <div className="cheat-table">
                        {lab.commands.map((row, j) => (
                            <div className="cheat-row" key={`${lab.slug}-${j}`}>
                                <code className="cheat-cmd" dir="ltr">{row.cmd}</code>
                                <span className="cheat-fn" dir="auto">{row.fn}</span>
                            </div>
                        ))}
                    </div>
                </section>
            ))}

            <p className="footer-note">{sheet.sourceNote}</p>
        </article>
    );
}
