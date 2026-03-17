import { useCallback } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_REGISTRATIONS, GET_EVENT_DONATIONS } from "@graphql/event.graphql";
import type { Attendee, Donor } from "data/events/types";

interface UseEventRegistrationsReturn {
  attendees: Attendee[];
  donors: Donor[];
  /** True only while the initial GQL fetch is in-flight */
  loading: boolean;
  /** Whether GQL returned live attendee data (vs falling back to seed) */
  hasLiveAttendees: boolean;
  /** Whether GQL returned live donor data (vs falling back to seed) */
  hasLiveDonors: boolean;
  refetch: () => void;
}

/**
 * Fetches attendees and donors from the GraphQL backend.
 * When GQL returns results, uses ONLY those (not merged with seed data).
 * Falls back to seed data only when GQL returns nothing.
 */
export function useEventRegistrations(
  eventId: string,
  baseAttendees: Attendee[] = [],
  baseDonors: Donor[] = [],
): UseEventRegistrationsReturn {
  const {
    data: regData,
    loading: regLoading,
    refetch: refetchRegs,
  } = useQuery(GET_EVENT_REGISTRATIONS, {
    variables: { eventId },
    skip: !eventId,
  });

  const {
    data: donData,
    loading: donLoading,
    refetch: refetchDons,
  } = useQuery(GET_EVENT_DONATIONS, {
    variables: { eventId },
    skip: !eventId,
  });

  // Map GraphQL results to Attendee/Donor shapes
  const gqlAttendees: Attendee[] = (regData?.getEventRegistrations || []).map(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (r: any) => ({
      id: r._id,
      name: r.name,
      email: r.email,
      ticketType: r.ticketType,
      status: r.status || "paid",
      registeredDate: r.registeredDate,
    }),
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gqlDonors: Donor[] = (donData?.getEventDonations || []).map(
    (d: any) => ({
      id: d._id,
      name: d.name,
      amount: d.amount,
      message: d.message || "",
      date: d.date,
    }),
  );

  // When GQL returns live data, use ONLY that — don't mix with seed data.
  // Fall back to seed only when GQL has no results.
  const hasLiveAttendees = gqlAttendees.length > 0;
  const hasLiveDonors = gqlDonors.length > 0;

  const refetch = useCallback(() => {
    refetchRegs();
    refetchDons();
  }, [refetchRegs, refetchDons]);

  return {
    attendees: hasLiveAttendees ? gqlAttendees : baseAttendees,
    donors: hasLiveDonors ? gqlDonors : baseDonors,
    hasLiveAttendees,
    hasLiveDonors,
    loading: regLoading || donLoading,
    refetch,
  };
}
