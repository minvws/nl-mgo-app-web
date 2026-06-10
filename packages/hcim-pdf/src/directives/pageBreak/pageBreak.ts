import { PageBreakDirective } from '../../types/index.js';

export function pageBreak(): PageBreakDirective {
    return { kind: 'directive', type: 'page-break' };
}
