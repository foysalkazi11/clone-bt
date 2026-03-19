"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_REGISTRATIONS } from "@graphql/event.graphql";
import { format, parseISO } from "date-fns";
import type { EventData, Attendee, AttendeeViewMode, AccessLevel, FacilitatorSubView } from "data/events/types";
import AccessCodeGate from "./AccessCodeGate";
import styles from "./EventAttendees.module.scss";

function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    if (dateStr.includes("T") || dateStr.match(/^\d{4}-\d{2}-\d{2}/)) {
      return format(parseISO(dateStr), "MMM d, yyyy");
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

interface EventAttendeesProps {
  event: EventData;
  onRegisterClick: () => void;
  accessLevel: AccessLevel;
  hasCodeAccess: boolean;
  onVerifyCode: (code: string) => boolean;
  /** Increment to trigger re-fetch of attendee data (e.g. after new registration) */
  refetchSignal?: number;
}

const VIEW_MODE_LABELS: Record<AttendeeViewMode, string> = {
  facilitator: "Facilitator View",
  attendee: "Attendee View",
  public: "Public View",
};

type SortKey = "name" | "ticketType" | "city" | "relationship" | "registeredDate" | "status" | "payer" | "tshirtSize" | "amount";
type SortDir = "asc" | "desc";

function compareValues(a: string, b: string, dir: SortDir): number {
  const result = a.localeCompare(b, undefined, { sensitivity: "base" });
  return dir === "asc" ? result : -result;
}

const EventAttendees = ({ event, onRegisterClick, accessLevel, hasCodeAccess, onVerifyCode, refetchSignal }: EventAttendeesProps): React.ReactElement => {
  const [viewMode, setViewMode] = useState<AttendeeViewMode>("attendee");
  const [facilitatorSub, setFacilitatorSub] = useState<FacilitatorSubView>("payers");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const handleSort = useCallback((key: SortKey) => {
    setSortDir((prev) => (sortKey === key ? (prev === "asc" ? "desc" : "asc") : "asc"));
    setSortKey(key);
  }, [sortKey]);

  // Fetch live attendee data from GQL backend
  const { data: liveData, refetch: refetchGql } = useQuery(GET_EVENT_REGISTRATIONS, {
    variables: { eventId: event.id },
    fetchPolicy: "cache-and-network",
  });

  // Also fetch from Stripe REST API — this has full individual attendee details
  // (city, relationship, tshirtSize, payer) that GQL formData may not have
  const [stripeAttendees, setStripeAttendees] = useState<Attendee[]>([]);
  const [stripeFetchKey, setStripeFetchKey] = useState(0);

  useEffect(() => {
    if (!event.id) return;
    fetch(`/api/stripe/event-registrations?eventId=${encodeURIComponent(event.id)}`)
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
      })
      .catch(() => {
        // REST fetch failed — GQL/seed data will be used instead
      });
  }, [event.id, stripeFetchKey]);

  // Re-fetch both data sources when refetchSignal changes (e.g. after checkout)
  useEffect(() => {
    if (refetchSignal && refetchSignal > 0) {
      refetchGql();
      setStripeFetchKey((k) => k + 1);
    }
  }, [refetchSignal, refetchGql]);

  // Parse registrations — merge GQL, Stripe REST, and seed data
  const parsedRegistrations = useMemo((): { payers: Attendee[]; individuals: Attendee[] } => {
    // If Stripe REST returned individual attendees with full details, use them
    if (stripeAttendees.length > 0) {
      // Group by payer to build payer-level records with aggregated amount
      const payerMap = new Map<string, Attendee & { ticketSummary: string[] }>();
      for (const att of stripeAttendees) {
        const payerKey = att.payer || att.name;
        const existing = payerMap.get(payerKey);
        if (existing) {
          existing.ticketSummary.push(att.ticketType);
        } else {
          payerMap.set(payerKey, {
            ...att,
            name: payerKey,
            id: `payer-${payerKey}`,
            ticketSummary: [att.ticketType],
          });
        }
      }
      const payers: Attendee[] = Array.from(payerMap.values()).map(({ ticketSummary, ...p }) => {
        // Summarize ticket types e.g. "2 Adults, 1 Youth"
        const counts = new Map<string, number>();
        for (const t of ticketSummary) {
          counts.set(t, (counts.get(t) || 0) + 1);
        }
        return {
          ...p,
          ticketType: Array.from(counts.entries()).map(([type, count]) => `${count} ${type}`).join(", "),
        };
      });
      return { payers, individuals: stripeAttendees };
    }

    // Try GQL data with formData parsing
    const registrations = liveData?.getEventRegistrations;
    if (!registrations || registrations.length === 0) {
      // Fall back to seed data
      const individuals = event.attendees.map((a) => ({ ...a, payer: a.payer || a.name }));
      return { payers: event.attendees, individuals };
    }

    const payers: Attendee[] = [];
    const individuals: Attendee[] = [];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const r of registrations as any[]) {
      const payerName = r.name;
      const registeredDate = formatDate(r.registeredDate) || "";
      const status = (r.status as "paid" | "pending" | "cancelled") || "paid";

      // Parse formData to get per-attendee details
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
          // formData not parseable
        }
      }

      // Build payer-level record
      const firstAtt = formAttendees[0];
      payers.push({
        id: r._id,
        name: payerName,
        ticketType: r.ticketType || "General",
        city: firstAtt?.city || "",
        branch: firstAtt?.relationship || "",
        registeredDate,
        status,
        relationship: firstAtt?.relationship || "",
        tshirtSize: firstAtt?.tshirtSize || "",
      });

      // Build individual attendee records
      if (formAttendees.length > 0) {
        for (let i = 0; i < formAttendees.length; i++) {
          const att = formAttendees[i];
          individuals.push({
            id: `${r._id}-${i}`,
            name: [att.firstName, att.lastName].filter(Boolean).join(" ") || payerName,
            ticketType: att.type || r.ticketType || "General",
            city: att.city || "",
            branch: att.relationship || "",
            registeredDate,
            status,
            relationship: att.relationship || "",
            tshirtSize: att.tshirtSize || "",
            payer: payerName,
          });
        }
      } else {
        // No formData — single individual from the payer
        individuals.push({
          id: r._id,
          name: payerName,
          ticketType: r.ticketType || "General",
          city: "",
          branch: "",
          registeredDate,
          status,
          relationship: "",
          tshirtSize: "",
          payer: payerName,
        });
      }
    }

    return { payers, individuals };
  }, [liveData, event.attendees, stripeAttendees]);

  const activeList = facilitatorSub === "individuals" && viewMode === "facilitator"
    ? parsedRegistrations.individuals
    : parsedRegistrations.payers;

  const filteredAndSorted = useMemo(() => {
    let list = activeList;

    // Filter
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          (a.relationship?.toLowerCase().includes(q) ?? false) ||
          (a.payer?.toLowerCase().includes(q) ?? false),
      );
    }

    // Sort
    const getVal = (att: Attendee, key: SortKey): string => {
      switch (key) {
        case "name": return att.name;
        case "ticketType": return att.ticketType;
        case "city": return att.city;
        case "relationship": return att.relationship ?? "";
        case "registeredDate": return att.registeredDate;
        case "status": return att.status;
        case "payer": return att.payer ?? "";
        case "tshirtSize": return att.tshirtSize ?? "";
        case "amount": return String(att.amount ?? 0).padStart(10, "0");
      }
    };

    return [...list].sort((a, b) => compareValues(getVal(a, sortKey), getVal(b, sortKey), sortDir));
  }, [activeList, search, sortKey, sortDir]);

  // Gate: if access requires a code and user hasn't entered it, show the gate
  const isGated = accessLevel === "code" && !hasCodeAccess;

  if (isGated) {
    return (
      <AccessCodeGate
        onVerify={onVerifyCode}
        eventName={event.name}
        tabLabel="attendees"
      />
    );
  }

  const sortIndicator = (key: SortKey): React.ReactNode => (
    <span className={styles.attendees__sortIcon}>
      {sortKey === key ? (sortDir === "asc" ? "▲" : "▼") : "⇅"}
    </span>
  );

  return (
    <div className={styles.attendees}>
      {/* Header */}
      <div className={styles.attendees__header}>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Registered Attendees</h2>
          <p className="text-gray-600">
            {parsedRegistrations.individuals.length} family members are coming!
          </p>
        </div>
        <div className={styles.attendees__controls}>
          <label className={styles.attendees__modeLabel}>
            Preview Mode:
            <select
              className={styles.attendees__modeSelect}
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as AttendeeViewMode)}
              aria-label="Preview Mode"
            >
              {(Object.keys(VIEW_MODE_LABELS) as AttendeeViewMode[]).map((mode) => (
                <option key={mode} value={mode}>
                  {VIEW_MODE_LABELS[mode]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* ── Public View ────────────────────────────────────── */}
      {viewMode === "public" && (
        <div className={styles.attendees__publicMsg}>
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h3 className="text-xl font-bold text-gray-700 mb-2">Registration Required</h3>
          <p className="text-gray-500 mb-6">You must be registered to view the attendee list.</p>
          <button
            type="button"
            className={styles.attendees__registerBtn}
            onClick={onRegisterClick}
          >
            Register Now
          </button>
        </div>
      )}

      {/* ── Facilitator View ───────────────────────────────── */}
      {viewMode === "facilitator" && (
        <>
          {/* Sub-view toggle: Payers | Attendees */}
          <div className={styles.attendees__subToggle}>
            <button
              type="button"
              className={`${styles.attendees__subToggleBtn} ${facilitatorSub === "payers" ? styles["attendees__subToggleBtn--active"] : ""}`}
              onClick={() => setFacilitatorSub("payers")}
            >
              Payers
            </button>
            <button
              type="button"
              className={`${styles.attendees__subToggleBtn} ${facilitatorSub === "individuals" ? styles["attendees__subToggleBtn--active"] : ""}`}
              onClick={() => setFacilitatorSub("individuals")}
            >
              Attendees
            </button>
          </div>

          {/* Search */}
          <div className={styles.attendees__search}>
            <input
              type="text"
              placeholder={facilitatorSub === "payers" ? "Search by name, location, or relationship..." : "Search by name, payer, or location..."}
              className={styles.attendees__searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search attendees"
            />
          </div>

          {/* Payers Table */}
          {facilitatorSub === "payers" && (
            <div className={styles.attendees__table}>
              <div className={`${styles.attendees__tableHeader} ${styles["attendees__tableHeader--payers"]}`}>
                <button type="button" className={`${styles.attendees__col3} ${styles.attendees__sortBtn}`} onClick={() => handleSort("name")}>
                  Name {sortIndicator("name")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("ticketType")}>
                  Ticket Type {sortIndicator("ticketType")}
                </button>
                <button type="button" className={`${styles.attendees__col1} ${styles.attendees__sortBtn}`} onClick={() => handleSort("amount")}>
                  Amount {sortIndicator("amount")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("city")}>
                  Location {sortIndicator("city")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("relationship")}>
                  Relationship {sortIndicator("relationship")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("registeredDate")}>
                  Registered {sortIndicator("registeredDate")}
                </button>
                <button type="button" className={`${styles.attendees__col1} ${styles.attendees__sortBtn}`} onClick={() => handleSort("status")}>
                  Status {sortIndicator("status")}
                </button>
              </div>
              {filteredAndSorted.map((attendee) => (
                <div key={attendee.id} className={`${styles.attendees__tableRow} ${styles["attendees__tableRow--payers"]}`}>
                  <div className={styles.attendees__col3}>
                    <span className="font-medium text-gray-900">{attendee.name}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-700">{attendee.ticketType}</span>
                  </div>
                  <div className={styles.attendees__col1}>
                    <span className="text-gray-700 font-medium">
                      {attendee.amount ? `$${attendee.amount.toLocaleString()}` : "—"}
                    </span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-600">{attendee.city || "—"}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-600">{attendee.relationship || "—"}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-500 text-sm">{attendee.registeredDate}</span>
                  </div>
                  <div className={styles.attendees__col1}>
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-semibold ${
                        attendee.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : attendee.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {attendee.status.charAt(0).toUpperCase() + attendee.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
              {filteredAndSorted.length === 0 && (
                <div className="p-8 text-center text-gray-500">No attendees match your search.</div>
              )}
            </div>
          )}

          {/* Individual Attendees Table */}
          {facilitatorSub === "individuals" && (
            <div className={styles.attendees__table}>
              <div className={`${styles.attendees__tableHeader} ${styles["attendees__tableHeader--individuals"]}`}>
                <button type="button" className={`${styles.attendees__col3} ${styles.attendees__sortBtn}`} onClick={() => handleSort("name")}>
                  Name {sortIndicator("name")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("payer")}>
                  Payer {sortIndicator("payer")}
                </button>
                <button type="button" className={`${styles.attendees__col1} ${styles.attendees__sortBtn}`} onClick={() => handleSort("ticketType")}>
                  Ticket {sortIndicator("ticketType")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("city")}>
                  Location {sortIndicator("city")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("relationship")}>
                  Relationship {sortIndicator("relationship")}
                </button>
                <button type="button" className={`${styles.attendees__col1} ${styles.attendees__sortBtn}`} onClick={() => handleSort("tshirtSize")}>
                  T-shirt {sortIndicator("tshirtSize")}
                </button>
                <button type="button" className={`${styles.attendees__col2} ${styles.attendees__sortBtn}`} onClick={() => handleSort("registeredDate")}>
                  Date {sortIndicator("registeredDate")}
                </button>
              </div>
              {filteredAndSorted.map((attendee) => (
                <div key={attendee.id} className={`${styles.attendees__tableRow} ${styles["attendees__tableRow--individuals"]}`}>
                  <div className={styles.attendees__col3}>
                    <span className="font-medium text-gray-900">{attendee.name}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-600">{attendee.payer || "—"}</span>
                  </div>
                  <div className={styles.attendees__col1}>
                    <span className="text-gray-600">{attendee.ticketType}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-600">{attendee.city || "—"}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-600">{attendee.relationship || "—"}</span>
                  </div>
                  <div className={styles.attendees__col1}>
                    <span className="text-gray-600">{attendee.tshirtSize || "—"}</span>
                  </div>
                  <div className={styles.attendees__col2}>
                    <span className="text-gray-500 text-sm">{attendee.registeredDate}</span>
                  </div>
                </div>
              ))}
              {filteredAndSorted.length === 0 && (
                <div className="p-8 text-center text-gray-500">No attendees match your search.</div>
              )}
            </div>
          )}
        </>
      )}

      {/* ── Attendee View (Card Grid) ──────────────────────── */}
      {viewMode === "attendee" && (
        <>
          <div className={styles.attendees__search}>
            <input
              type="text"
              placeholder="Search attendees..."
              className={styles.attendees__searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search attendees"
            />
          </div>

          <div className={styles.attendees__cardGrid}>
            {filteredAndSorted.map((attendee) => (
              <div key={attendee.id} className={styles.attendees__card}>
                {/* Avatar placeholder */}
                <div className={styles.attendees__avatar}>
                  {attendee.name.charAt(0)}
                </div>
                <div className="font-semibold text-gray-900 text-sm">{attendee.name}</div>
                {attendee.relationship && (
                  <div className="text-xs text-gray-500">{attendee.relationship}</div>
                )}
                <div className="text-xs text-gray-400">{attendee.city}</div>
              </div>
            ))}
            {filteredAndSorted.length === 0 && (
              <div className="col-span-full p-8 text-center text-gray-500">
                No attendees match your search.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default EventAttendees;
