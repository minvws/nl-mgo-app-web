import { uniqueId } from 'lodash-es';
import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps } from '../../transforms/index.js';
import { BaseElementProps, GroupElement, LeafElement } from '../../types/index.js';

type FooterDisclaimerElement = LeafElement<'footer-disclaimer'>;
type FooterPaginationElement = LeafElement<'footer-pagination'>;
type FooterChildElement = FooterDisclaimerElement | FooterPaginationElement;

export type PageFooterElement = GroupElement<'page-footer', FooterChildElement> & {
    children: [FooterDisclaimerElement, FooterPaginationElement];
};

export interface PageFooterProps extends PartialDeep<BaseElementProps> {
    text: string;
    paginationTemplate: string;
}

export function pageFooter({
    text,
    paginationTemplate,
    ...basePropsInput
}: PageFooterProps): PageFooterElement {
    const baseProps = normalizeBaseElementProps(basePropsInput);

    return {
        kind: 'element',
        type: 'page-footer',
        layout: 'row',
        alignItems: 'bottom',
        columnWidths: ['fill', 26],
        ...baseProps,
        children: [
            {
                kind: 'element',
                type: 'footer-disclaimer',
                ...normalizeBaseElementProps({}),
                schema: {
                    name: uniqueId('footer-disclaimer'),
                    type: 'text',
                    content: text,
                    readOnly: true,
                    fontSize: 10,
                    lineHeight: 1.2,
                    fontColor: '#6D6D6D',
                },
            },
            {
                kind: 'element',
                type: 'footer-pagination',
                ...normalizeBaseElementProps({}),
                schema: {
                    name: uniqueId('footer-pagination'),
                    type: 'text',
                    content: paginationTemplate,
                    readOnly: true,
                    alignment: 'right',
                    fontSize: 10,
                    lineHeight: 1.2,
                    fontColor: '#6D6D6D',
                },
            },
        ],
    };
}
