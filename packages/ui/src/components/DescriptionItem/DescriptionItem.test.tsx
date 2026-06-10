import { faker } from '@faker-js/faker';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { DescriptionItem, type DescriptionItemProps } from './DescriptionItem';

test('render item', () => {
    const props = {
        term: faker.word.sample(),
        details: faker.word.sample(),
    } satisfies DescriptionItemProps;

    render(<DescriptionItem {...props} />);
    expect(screen.getByTestId('description-term')).toHaveTextContent(props.term as string);
    expect(screen.getByTestId('description-details')).toHaveTextContent(props.details as string);
    expect(screen.getByText(':')).toHaveClass('sr-only');
});

test('render item with undefined term', () => {
    const props = {
        term: undefined,
        details: faker.word.sample(),
    } satisfies DescriptionItemProps;

    render(<DescriptionItem {...props} />);
    expect(screen.getByTestId('description-details')).toHaveTextContent(props.details);
});

test('render item with undefined details', () => {
    const props = {
        term: faker.word.sample(),
        details: undefined,
    } satisfies DescriptionItemProps;
    render(<DescriptionItem {...props} />);
    expect(screen.getByTestId('description-term')).toHaveTextContent(props.term as string);
    expect(screen.getByTestId('description-details')).toBeEmptyDOMElement();
});
