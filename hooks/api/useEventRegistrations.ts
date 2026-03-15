import { useState, useEffect, useCallback } from "react";
import type { Attendee, Donor } from "data/events/types";

interface RegistrationData {
  attendees: Attendee[];
  donors: Donor[];
}

interface UseEventRegistrationsReturn {
  attendees: Attendee[];
  donors: Donor[];
  loading: boolean;
  refetch: () => void;
}

/**
 * Fetches paid attendees and donors from Stripe PaymentIntents.
 * Merges with any existing mock/GraphQL data passed in.
 */
export function useEventRegistrations(
  eventId: string,
  baseAttendees: Attendee[] = [],
  baseDonors: Donor[] = [],
): UseEventRegistrationsReturn {
  const [stripeData, setStripeData] = useState<RegistrationData>({
    attendees: [],
    donors: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = useCallback(async (): Promise<void> => {
    if (!eventId) return;
    try {
      setLoading(true);
      const res = await fetch(
        `/api/stripe/event-registrations?eventId=${encodeURIComponent(eventId)}`,
      );
      if (res.ok) {
        const data: RegistrationData = await res.json();
        setStripeData(data);
      }
    } catch {
      // Silently fail — base data still shows
    } finally {
      setLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  // Merge: Stripe attendees first (most recent), then base data
  // Deduplicate by id
  const seenAttendeeIds = new Set<string>();
  const mergedAttendees: Attendee[] = [];
  for (const a of [...stripeData.attendees, ...baseAttendees]) {
    if (!seenAttendeeIds.has(a.id)) {
      seenAttendeeIds.add(a.id);
      mergedAttendees.push(a);
    }
  }

  const seenDonorIds = new Set<string>();
  const mergedDonors: Donor[] = [];
  for (const d of [...stripeData.donors, ...baseDonors]) {
    if (!seenDonorIds.has(d.id)) {
      seenDonorIds.add(d.id);
      mergedDonors.push(d);
    }
  }

  return {
    attendees: mergedAttendees,
    donors: mergedDonors,
    loading,
    refetch: fetchRegistrations,
  };
}
