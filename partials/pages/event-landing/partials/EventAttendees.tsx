"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_REGISTRATIONS } from "@graphql/event.graphql";
import { format, parseISO } from "date-fns";
import type { EventData, Attendee, AttendeeViewMode, AccessLevel } from "data/events/types";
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
}

const VIEW_MODE_LABELS: Record<AttendeeViewMode, string> = {
  facilitator: "Facilitator View",
  attendee: "Attendee View",
  public: "Public View",
};

const EventAttendees = ({ event, onRegisterClick, accessLevel, hasCodeAccess, onVerifyCode }: EventAttendeesProps): React.ReactElement => {
  const [viewMode, setViewMode] = useState<AttendeeViewMode>("attendee");
  const [search, setSearch] = useState("");

  // Fetch live attendee data from backend
  const { data: liveData } = useQuery(GET_EVENT_REGISTRATIONS, {
    variables: { eventId: event.id },
    fetchPolicy: "cache-and-network",
  });

  // Merge: live backend data takes priority, fall back to seed data
  const attendees = useMemo((): Attendee[] => {
    const registrations = liveData?.getEventRegistrations;
    if (registrations && registrations.length > 0) {
      return registrations.map((r: Record<string, string>) => ({
        id: r._id,
        name: r.name,
        email: r.email,
        ticketType: r.ticketType || "General",
        city: "",
        branch: "",
        relationship: "",
        registeredDate: formatDate(r.registeredDate) || "",
        status: (r.status as "paid" | "pending" | "cancelled") || "paid",
      }));
    }
    return event.attendees;
  }, [liveData, event.attendees]);

  const filteredAttendees = useMemo(() => {
    if (!search.trim()) return attendees;
    const q = search.toLowerCase();
    return attendees.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.branch.toLowerCase().includes(q)
    );
  }, [attendees, search]);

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

  return (
    <div className={styles.attendees}>
      {/* Header */}
      <div className={styles.attendees__header}>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Registered Attendees</h2>
          <p className="text-gray-600">{attendees.length} family members are coming!</p>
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
          {/* Search */}
          <div className={styles.attendees__search}>
            <input
              type="text"
              placeholder="Search by name, city, or branch..."
              className={styles.attendees__searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search attendees"
            />
          </div>

          {/* Table */}
          <div className={styles.attendees__table}>
            <div className={styles.attendees__tableHeader}>
              <div className={styles.attendees__col3}>Name</div>
              <div className={styles.attendees__col2}>Ticket Type</div>
              <div className={styles.attendees__col2}>City</div>
              <div className={styles.attendees__col2}>Branch</div>
              <div className={styles.attendees__col2}>Registered</div>
              <div className={styles.attendees__col1}>Status</div>
            </div>
            {filteredAttendees.map((attendee) => (
              <div key={attendee.id} className={styles.attendees__tableRow}>
                <div className={styles.attendees__col3}>
                  <span className="font-medium text-gray-900">{attendee.name}</span>
                </div>
                <div className={styles.attendees__col2}>
                  <span className="text-gray-700">{attendee.ticketType}</span>
                </div>
                <div className={styles.attendees__col2}>
                  <span className="text-gray-600">{attendee.city}</span>
                </div>
                <div className={styles.attendees__col2}>
                  <span className="text-gray-600">{attendee.branch}</span>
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
            {filteredAttendees.length === 0 && (
              <div className="p-8 text-center text-gray-500">No attendees match your search.</div>
            )}
          </div>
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
            {filteredAttendees.map((attendee) => (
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
            {filteredAttendees.length === 0 && (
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
