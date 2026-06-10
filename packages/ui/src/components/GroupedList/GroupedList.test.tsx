import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Card } from '../Card/Card';
import { GroupedList } from './GroupedList';

test('render with child', async () => {
    render(
        <GroupedList>
            <GroupedList.Item>
                <Card>test</Card>
            </GroupedList.Item>
        </GroupedList>
    );
    expect(await screen.findByText('test')).toBeVisible();
});
