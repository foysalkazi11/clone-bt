import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_REGISTRATIONS, GET_EVENT_DONATIONS } from "@graphql/event.graphql";
import type { Attendee, Donor } from "data/events/types";

interface UseEventRegistrationsReturn {
  attendees: Attendee[];
  donors: Donor[];
  loading: boolean;
  refetch: () => void;
}

/**
 * Fetches attendees and donors from the GraphQL backend (primary)
 * with Stripe API fallback. Merges with any base data passed in.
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
    (r: any) => ({
      id: r._id,
      name: r.name,
      email: r.email,
      ticketType: r.ticketType,
      status: r.status || "paid",
      registeredDate: r.registeredDate,
    }),
  );

  const gqlDonors: Donor[] = (donData?.getEventDonations || []).map(
    (d: any) => ({
      id: d._id,
      name: d.name,
      amount: d.amount,
      message: d.message || "",
      date: d.date,
    }),
  );

  // Merge: GraphQL data first, then base data — deduplicate by id
  const seenAttendeeIds = new Set<string>();
  const mergedAttendees: Attendee[] = [];
  for (const a of [...gqlAttendees, ...baseAttendees]) {
    if (!seenAttendeeIds.has(a.id)) {
      seenAttendeeIds.add(a.id);
      mergedAttendees.push(a);
    }
  }

  const seenDonorIds = new Set<string>();
  const mergedDonors: Donor[] = [];
  for (const d of [...gqlDonors, ...baseDonors]) {
    if (!seenDonorIds.has(d.id)) {
      seenDonorIds.add(d.id);
      mergedDonors.push(d);
    }
  }

  const refetch = useCallback(() => {
    refetchRegs();
    refetchDons();
  }, [refetchRegs, refetchDons]);

  return {
    attendees: mergedAttendees,
    donors: mergedDonors,
    loading: regLoading || donLoading,
    refetch,
  };
}
