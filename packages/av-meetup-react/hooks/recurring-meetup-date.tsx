import { useMemo } from "react";
import { AVMeetup } from "@av-meetup-core/types";
import dayjs from "dayjs";
import { AVMeetupType } from "@av-meetup-core/enums";

export const useRecurringMeetupDate = (meetup: AVMeetup | undefined) => {
    return useMemo(() => {
        if (meetup?.type === AVMeetupType.ScheduledMeeting) {
            if (meetup.recurring) {
                const occurrences = meetup.occurences ?? [];

                // Sort occurrences by date in descending order
                const sortedOccurrences = occurrences.toSorted(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );

                // Get the latest occurrence
                const latestOccurrence = sortedOccurrences[0];

                return latestOccurrence?.date ? dayjs(latestOccurrence.date).format("YYYY-MM-DD") : null;
            } else {
                return meetup.startTime ? dayjs(meetup.startTime).format("YYYY-MM-DD") : null;
            }
        }
        return null;
    }, [meetup]);
};
