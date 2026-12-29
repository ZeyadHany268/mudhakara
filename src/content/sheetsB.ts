import type { Sheet } from './types';
import { S3 } from './sheetsB3';
import { S4 } from './sheetsB4';

export { S3 };
export { S4 };

export const sheetsB: Sheet[] = [S3, S4];
