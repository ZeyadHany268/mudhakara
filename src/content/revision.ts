import type { Revision } from './revision-types';
import data from './revision.json';

/**
 * The quick revision sheet: the laws of the seven tasks, the order to write
 * every function in, and his own function code. Built from the handbook source,
 * so the code is byte-identical to what the handbook shows.
 */
export const revision = data as unknown as Revision;
