import React, { useEffect, useMemo, useState } from "react";
import { useApolloClient } from "@apollo/client";
import { AVMeetup, MeetupOccurrenceResponse } from "@av-meetup-core/types"; // Ensure MeetupOccurrence type exists
import dayjs from "dayjs";
import { MeetupService } from "@av-meetup-core/services";
import { useMeetupContext } from "context/Meetup.context";
import { useTenant } from "context/Tenant.context";

export const RecurringMeetup: React.FC = () => {
    const client = useApolloClient();
    const tenant = useTenant();
    const tenantId = tenant.id
    const meetupService = useMemo(() => new MeetupService(tenantId), []);
    const [meetup, setMeetup] = useState<AVMeetup | null>(null);
    const { meetupId } = useMeetupContext();

    useEffect(() => {
        const fetchMeetup = async () => {
            const data = await meetupService.getMeetup(meetupId);
            if (data && Array.isArray(data.occurences)) { // Ensure occurrences is an array
                setMeetup(data);
            }
        };

        fetchMeetup();
        const interval = setInterval(fetchMeetup, 24 * 60 * 60 * 1000); // Refresh every 24 hours

        return () => clearInterval(interval);
    }, [meetupService, meetupId]); // Include meetupId in dependencies

    const nextDate = useMemo(() => {
        if (!Array.isArray(meetup?.occurences)) return null; // Validate array
        const today = dayjs();
        const upcoming = meetup.occurences
            .map((occ: MeetupOccurrenceResponse) => dayjs(occ.date))
            .find((occDate) => occDate.isAfter(today));

        return upcoming ? upcoming.format("YYYY-MM-DD") : null;
    }, [meetup]);

    return (
        <div className="p-4 border rounded shadow-lg bg-white">
            <h2 className="text-xl font-bold text-gray-800">
                {meetup?.title || "Meetup"}
            </h2>
            <p className="text-gray-600">
                {meetup?.description || "No description available."}
            </p>
            <p className="mt-2 text-blue-600 font-semibold">
                Next Meetup: {nextDate || "No upcoming meetup"}
            </p>
        </div>
    );
};

export default RecurringMeetup;
