/** Two-digit numbering everywhere: the sidebar, the list rows and the labs guide agree. */
export function pad2(value: number | string): string {
    return String(value).padStart(2, '0');
}
