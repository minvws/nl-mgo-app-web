import { useIntl } from '$/intl';

function toDayDate(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function useTimelineDateLabel() {
    const { intl, formatMessage } = useIntl();

    return (date: Date) => {
        const timelineDay = toDayDate(date).getTime();
        const today = toDayDate(new Date()).getTime();
        const yesterday = today - 24 * 60 * 60 * 1000;

        if (timelineDay === today) {
            return formatMessage('common.today');
        }

        if (timelineDay === yesterday) {
            return formatMessage('common.yesterday');
        }

        return intl.formatDate(date, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };
}
