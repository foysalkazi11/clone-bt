import React, { useMemo, HTMLProps } from "react";
import { AVMeetup } from "@av-meetup-core/types";
import dayjs from "dayjs";
import { AVMeetupType } from "@av-meetup-core/enums";

interface Props extends Omit<HTMLProps<HTMLSpanElement>, "children"> {
    meetup: AVMeetup;
}

export const RecurringMeetupDate = (props: Props) => {
    const { meetup, ...restProps } = props;

    const date = useMemo(() => {
        if (meetup.type === AVMeetupType.ScheduledMeeting) {
            if (meetup.recurring) {
                const occurrences = meetup.occurrences ?? [];

                // Sort occurrences by date in descending order
                const sortedOccurrences = occurrences.toSorted(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );

                // Get the latest occurrence
                const latestOccurrence = sortedOccurrences[0];

                return latestOccurrence?.date 
                    ? dayjs(latestOccurrence.date).format(", dddd, MMM DD, YYYY") 
                    : null;
            } else {
                return meetup.startTime 
                    ? dayjs(meetup.startTime).format(", dddd, MMM DD, YYYY")
                    : null;
            }
        }
        return null;
    }, [meetup]);

    if (!date) {
        return null;
    }

    return <span {...restProps}>{date}</span>;
};
