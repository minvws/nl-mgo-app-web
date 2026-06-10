import { expect, test } from 'vitest';
import { pageFooter } from './pageFooter.js';

test('pageFooter', () => {
    const element = pageFooter({
        text: 'Disclaimer',
        paginationTemplate: 'Page {currentPage} of {totalPages}',
    });

    expect(element).toMatchSnapshot();
});
