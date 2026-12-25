const LRI = '\u2066';
const PDI = '\u2069';

/**
 * A run of Latin letters/digits and the punctuation that travels with them.
 * Arabic letters are deliberately absent: they end the run, so an Arabic
 * sentence keeps its own direction between two English terms.
 */
const RUN = /[A-Za-z0-9][A-Za-z0-9 .,:;،؛?=+\-*/()[\]{}<>_%#&|~^$@!'"×÷→←≥≤]*/g;
const TRAIL = /[ ]+$/;

/**
 * Wraps every Latin or numeric run in a bidi isolate, so English terms,
 * identifiers, ranges ("1 لـ 9") and the brackets around them keep their own
 * order inside an Arabic sentence instead of being reordered by the RTL
 * paragraph direction.
 */
export function bidi(text: string): string {
    return text.replace(RUN, (run) => {
        const core = run.replace(TRAIL, '');
        if (!core) return run;
        return `${LRI}${core}${PDI}${run.slice(core.length)}`;
    });
}
