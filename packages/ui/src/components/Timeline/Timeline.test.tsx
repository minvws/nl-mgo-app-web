import { faker } from '@faker-js/faker';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Timeline } from './Timeline';

test('renders timeline labels and content', () => {
    const firstLabel = faker.word.words();
    const secondLabel = faker.word.words();
    const firstContent = faker.lorem.sentence();
    const secondContent = faker.lorem.sentence();

    render(
        <Timeline>
            <Timeline.Item label={firstLabel}>
                <div>{firstContent}</div>
            </Timeline.Item>
            <Timeline.Item label={secondLabel}>
                <div>{secondContent}</div>
            </Timeline.Item>
        </Timeline>
    );

    expect(screen.getByText(firstLabel)).toBeVisible();
    expect(screen.getByText(secondLabel)).toBeVisible();
    expect(screen.getByText(firstContent)).toBeVisible();
    expect(screen.getByText(secondContent)).toBeVisible();
});

test('renders undated variant label and content', () => {
    const undatedLabel = faker.word.words();
    const undatedContent = faker.lorem.sentence();
    const datedLabel = faker.word.words();
    const datedContent = faker.lorem.sentence();

    render(
        <Timeline>
            <Timeline.Item label={undatedLabel} variant="undated">
                <p>{undatedContent}</p>
            </Timeline.Item>
            <Timeline.Item label={datedLabel}>
                <p>{datedContent}</p>
            </Timeline.Item>
        </Timeline>
    );

    expect(screen.getByText(undatedLabel)).toBeVisible();
    expect(screen.getByText(undatedContent)).toBeVisible();
    expect(screen.getByText(datedLabel)).toBeVisible();
    expect(screen.getByText(datedContent)).toBeVisible();
});

test('throws for non Timeline.Item child', () => {
    expect(() =>
        render(
            <Timeline>
                <div>{faker.lorem.sentence()}</div>
            </Timeline>
        )
    ).toThrow('Timeline only accepts Timeline.Item as children.');
});
