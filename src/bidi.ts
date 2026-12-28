const LRI = '\u2066';
const PDI = '\u2069';

/**
 * A run of Latin letters/digits and the punctuation that travels with them.
 * Brackets are deliberately absent: a bracket belongs to the sentence, not to
 * the run, and is handled by isolateParens below.
 */
const RUN = /[A-Za-z0-9][A-Za-z0-9 .,:;،؛?=+\-*/[\]{}<>_%#&|~^$@!'"×÷→←≥≤]*/g;
const TRAIL = /[ ]+$/;
const PAREN_GROUP = /\(([^()]*)\)/g;

const TRAIL_AR = /[،؛]+$/;

function isolateRuns(text: string): string {
    return text.replace(RUN, (run) => {
        const body = run.replace(TRAIL, '');
        if (!body) return run;
        /* an Arabic comma or semicolon that closes the run belongs to the Arabic
           sentence, not to the Latin text: keep it outside the isolate so it keeps
           its own shape ("من 1 لـ 9، وخريطة", not "9,") */
        const tail = (TRAIL_AR.exec(body) || [''])[0];
        const core = body.slice(0, body.length - tail.length);
        if (!core) return run;
        /* a Latin run keeps Latin punctuation: an Arabic comma inside it turns
           the separators into RTL neutrals and the words come out reversed */
        const latin = core.replace(/،/g, ',').replace(/؛/g, ';');
        return `${LRI}${latin}${PDI}${tail}${run.slice(body.length)}`;
    });
}

/**
 * Wraps every Latin or numeric run in a bidi isolate, so English terms,
 * identifiers, ranges ("1 لـ 9") and the brackets around them keep their own
 * order inside an Arabic sentence instead of being reordered by the RTL
 * paragraph direction.
 *
 * A parenthetical group holding Latin text is isolated whole, brackets
 * included: inside an isolate the brackets keep their own shape, while a
 * bracket left in the RTL paragraph is mirrored and lands on the wrong side of
 * its content.
 */
export function bidi(text: string): string {
    const out: string[] = [];
    let last = 0;
    const re = new RegExp(PAREN_GROUP.source, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        out.push(isolateRuns(text.slice(last, m.index)));
        const group = m[0];
        out.push(/[A-Za-z0-9]/.test(m[1]) ? `${LRI}${isolateRuns(group)}${PDI}` : isolateRuns(group));
        last = m.index + group.length;
    }
    out.push(isolateRuns(text.slice(last)));
    /* an Arabic prefix written with a tatweel ("والـ", "لـ") belongs to the run it
       introduces: glue it with a no-break space so the row never wraps with the
       Latin fragment alone on the next line */
    return out.join('').replace(/\u0640[ ]+(?=\u2066)/g, '\u0640\u00A0');
}

const ARABIC = /[\u0600-\u06FF]/;

/**
 * The direction a string should be laid out in. `dir="auto"` looks only at the
 * first strong character, so a mostly-Arabic title that opens with an English
 * term ("Recap: الأقفال") flips the whole line to LTR and the sentence reads
 * backwards. Any Arabic letter means the line is Arabic.
 */
export function dirOf(text: string): 'rtl' | 'ltr' {
    return ARABIC.test(text) ? 'rtl' : 'ltr';
}
