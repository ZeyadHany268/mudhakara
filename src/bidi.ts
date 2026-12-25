const LRI = '\u2066';
const PDI = '\u2069';

/**
 * Wraps every Latin run in a bidi isolate so English terms, command names and
 * numbers keep their own order inside an Arabic sentence instead of being
 * reordered by the RTL paragraph direction.
 */
export function bidi(text: string): string {
    return text.replace(/[A-Za-z][A-Za-z0-9_.+#/:-]*[.!?]?/g, (run) => `${LRI}${run}${PDI}`);
}
