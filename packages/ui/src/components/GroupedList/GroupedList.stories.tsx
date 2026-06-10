import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../Card/Card';
import { GroupedList } from './GroupedList';

type Story = StoryObj<typeof GroupedList>;
type StoryMeta = Meta<typeof GroupedList>;

export default {
    component: GroupedList,
} satisfies StoryMeta;

export const Default: Story = {
    render: () => (
        <GroupedList>
            <GroupedList.Item>
                <Card>Item 1</Card>
            </GroupedList.Item>
            <GroupedList.Item>
                <Card>Item 2</Card>
            </GroupedList.Item>
            <GroupedList.Item>
                <Card>Item 3</Card>
            </GroupedList.Item>
        </GroupedList>
    ),
};
