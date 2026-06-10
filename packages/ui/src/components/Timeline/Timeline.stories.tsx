import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../Card/Card';
import { Timeline } from './Timeline';

type Story = StoryObj<typeof Timeline>;
type StoryMeta = Meta<typeof Timeline>;

const EventCard = ({ title, details }: { readonly title: string; readonly details: string }) => (
    <Card className="p-4">
        <p className="font-bold">{title}</p>
        <p className="text-gray-600 dark:text-gray-300">{details}</p>
    </Card>
);

export default {
    component: Timeline,
    parameters: {
        docs: {
            description: {
                component:
                    'Timeline for listing events in a timeline. Use `Timeline.Item` for each event and place any content withing the item.',
            },
        },
    },
} satisfies StoryMeta;

export const Default: Story = {
    render: () => (
        <Timeline>
            <Timeline.Item label="Today">
                <EventCard
                    title="Daily update"
                    details="Reviewed lab results and medication changes."
                />
                <EventCard
                    title="Follow-up request"
                    details="Requested additional explanation from care team."
                />
            </Timeline.Item>

            <Timeline.Item label="Yesterday">
                <EventCard
                    title="Consult note"
                    details="Shared a specialist note in your record."
                />
                <EventCard
                    title="Prescription"
                    details="New prescription available in your medication list."
                />
            </Timeline.Item>

            <Timeline.Item label="12-12-2025">
                <EventCard title="Intake summary" details="Initial summary document was added." />
            </Timeline.Item>

            <Timeline.Item label="Date unknown" variant="undated">
                <EventCard
                    title="Imported historical record"
                    details="This record was imported without a known event date."
                />
                <EventCard title="Legacy note" details="Older entry without complete metadata." />
            </Timeline.Item>
        </Timeline>
    ),
};
