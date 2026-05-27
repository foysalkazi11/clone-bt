import { useCallback, useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_REGISTRATIONS_GLOBAL, GET_EVENT_DONATIONS_GLOBAL } from "@graphql/event.graphql";
import type { Attendee, Donor } from "data/events/types";

interface UseEventRegistrationsReturn {
  attendees: Attendee[];
  donors: Donor[];
  /** True only while the initial GQL fetch is in-flight */
  loading: boolean;
  /** Whether live data was returned (GQL or Stripe REST) vs falling back to seed */
  hasLiveAttendees: boolean;
  /** Whether live donor data was returned vs falling back to seed */
  hasLiveDonors: boolean;
  refetch: () => void;
}

/**
 * Fetches attendees and donors from multiple sources:
 *   1. GraphQL Global queries (API_KEY auth — works on public pages)
 *   2. Stripe REST API (/api/stripe/event-registrations) — source of truth for payments
 *   3. Falls back to seed/config data when neither returns results
 *
 * Priority: GQL > Stripe REST > seed data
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
  } = useQuery(GET_EVENT_REGISTRATIONS_GLOBAL, {
    variables: { eventId },
    skip: !eventId,
  });

  const {
    data: donData,
    loading: donLoading,
    refetch: refetchDons,
  } = useQuery(GET_EVENT_DONATIONS_GLOBAL, {
    variables: { eventId },
    skip: !eventId,
  });

  // Stripe REST fallback — fetches directly from Stripe PaymentIntents
  const [stripeAttendees, setStripeAttendees] = useState<Attendee[]>([]);
  const [stripeDonors, setStripeDonors] = useState<Donor[]>([]);
  const [stripeFetchKey, setStripeFetchKey] = useState(0);

  useEffect(() => {
    if (!eventId) return;
    fetch(`/api/stripe/event-registrations?eventId=${encodeURIComponent(eventId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.attendees?.length) {
          setStripeAttendees(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data.attendees.map((a: any) => ({
              id: a.id,
              name: a.name,
              ticketType: a.ticketType || "General",
              city: a.city || "",
              branch: a.branch || "",
              registeredDate: a.registeredDate || "",
              status: a.status || "paid",
              relationship: a.relationship || "",
              tshirtSize: a.tshirtSize || "",
              payer: a.payer || "",
              amount: a.amount ?? 0,
            })),
          );
        }
        if (data?.donors?.length) {
          setStripeDonors(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data.donors.map((d: any) => ({
              id: d.id || d.paymentIntentId || String(Math.random()),
              name: d.name || "Anonymous",
              amount: d.amount ?? 0,
              message: d.message || "",
              date: d.date || "",
            })),
          );
        }
      })
      .catch(() => {
        // Stripe REST unavailable — GQL/seed data will be used
      });
  }, [eventId, stripeFetchKey]);

  // Map GraphQL results to Attendee/Donor shapes
  // Each registration may contain formData with individual attendee details
  const gqlAttendees: Attendee[] = (regData?.getEventRegistrationsGlobal || []).flatMap(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (r: any) => {
      const payerName = r.name;
      const registeredDate = r.registeredDate;
      const status = r.status || "paid";

      // Try to parse formData for individual attendees
      let formAttendees: Array<{
        firstName?: string;
        lastName?: string;
        type?: string;
        city?: string;
        relationship?: string;
        tshirtSize?: string;
      }> = [];

      if (r.formData) {
        try {
          const parsed = typeof r.formData === "string" ? JSON.parse(r.formData) : r.formData;
          if (parsed.attendees && Array.isArray(parsed.attendees)) {
            formAttendees = parsed.attendees;
          }
        } catch {
          // formData not parseable — fall back to payer-level record
        }
      }

      if (formAttendees.length > 0) {
        return formAttendees.map((att, i) => ({
          id: `${r._id}-${i}`,
          name: [att.firstName, att.lastName].filter(Boolean).join(" ") || payerName,
          ticketType: att.type || r.ticketType,
          city: att.city || "",
          branch: att.relationship || "",
          registeredDate,
          status,
          relationship: att.relationship || "",
          tshirtSize: att.tshirtSize || "",
          payer: payerName,
        }));
      }

      // Fallback: single payer-level record
      return [{
        id: r._id,
        name: payerName,
        email: r.email,
        ticketType: r.ticketType,
        city: "",
        branch: "",
        registeredDate,
        status,
        relationship: "",
        tshirtSize: "",
      }];
    },
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gqlDonors: Donor[] = (donData?.getEventDonationsGlobal || []).map(
    (d: any) => ({
      id: d._id,
      name: d.name,
      amount: d.amount,
      message: d.message || "",
      date: d.date,
    }),
  );

  // Priority: GQL > Stripe REST > seed data
  const hasLiveAttendees = gqlAttendees.length > 0 || stripeAttendees.length > 0;
  const hasLiveDonors = gqlDonors.length > 0 || stripeDonors.length > 0;

  const attendees = gqlAttendees.length > 0
    ? gqlAttendees
    : stripeAttendees.length > 0
      ? stripeAttendees
      : baseAttendees;

  const donors = gqlDonors.length > 0
    ? gqlDonors
    : stripeDonors.length > 0
      ? stripeDonors
      : baseDonors;

  const refetch = useCallback(() => {
    refetchRegs();
    refetchDons();
    setStripeFetchKey((k) => k + 1);
  }, [refetchRegs, refetchDons]);

  return {
    attendees,
    donors,
    hasLiveAttendees,
    hasLiveDonors,
    loading: regLoading || donLoading,
    refetch,
  };
}
