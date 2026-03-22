import { formatDistance, format } from "date-fns";
import React, { Fragment, useMemo, useState } from "react";

import styles from "./List.module.scss";
import { useSpace } from "context/Space.context";
import Options from "@atomic/molecules/options/Options.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus, faClone, faDownload, faUpload, faEllipsisV, faCheckDouble, faTrash } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { useSpaceEvents, useDeleteSpaceEvent } from "hooks/api/useEvent";
import { loadEventConfig, eventDataToConfig } from "utils/eventConfig";
import { getEventData } from "data/events/meeks-reunion";
import { exportEventConfig, readEventImportFile } from "utils/eventExport";
import type { SimpleSpaceEvent } from "@type/graphql";
import type { EventLandingConfig } from "utils/eventConfig";

/** Lightweight shape for local-only events (not yet in backend) */
interface LocalEvent {
  _id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  ticketCount: number;
  isLocal: true;
}

interface EventListProps {
  showForm: () => void;
  onEditEvent: (event: SimpleSpaceEvent) => void;
  onEditLocalEvent: () => void;
  onDuplicateEvent: (event: SimpleSpaceEvent) => void;
  onDuplicateLocalEvent: () => void;
  onImportEvent: (config: EventLandingConfig) => void;
}

const EventList = ({
  showForm,
  onEditEvent,
  onEditLocalEvent,
  onDuplicateEvent,
  onDuplicateLocalEvent,
  onImportEvent,
}: EventListProps) => {
  const { id, space } = useSpace();
  const { events, loading } = useSpaceEvents(space?._id || id);
  const { handleDeleteEvent } = useDeleteSpaceEvent();
  const spaceId = space?._id || id;

  const [toggler, setToggler] = useState(true);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

  const toggleSelect = (id: string): void => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = (): void => {
    setSelected(new Set(events.map((e) => e._id)));
  };

  const deselectAll = (): void => {
    setSelected(new Set());
  };

  const deleteSelected = async (): Promise<void> => {
    if (selected.size === 0) return;
    const count = selected.size;
    if (!window.confirm(`Delete ${count} event${count > 1 ? "s" : ""}? This cannot be undone.`)) return;
    setDeleting(true);
    for (const eventId of selected) {
      try {
        await handleDeleteEvent(eventId, spaceId);
      } catch (err) {
        console.error(`Failed to delete event ${eventId}:`, err);
      }
    }
    setSelected(new Set());
    setDeleting(false);
  };

  // Build a local event card from localStorage/mock data when no backend events exist
  const localEvent = useMemo((): LocalEvent | null => {
    if (typeof window === "undefined") return null;
    // If backend already has events, don't show the local placeholder
    if (events.length > 0) return null;

    const eventId = space.slug || space._id;
    const config = loadEventConfig(eventId);

    if (config) {
      return configToLocalEvent(eventId, config);
    }

    // Fall back to mock data
    const mockData = getEventData(eventId) || getEventData("meeks-reunion-2026");
    if (mockData) {
      return {
        _id: eventId,
        name: mockData.name,
        description: mockData.tagline,
        startDate: mockData.dates.start,
        endDate: mockData.dates.end,
        ticketCount: mockData.ticketTiers.length,
        isLocal: true,
      };
    }

    return null;
  }, [events.length, space.slug, space._id]);

  const handleDelete = async (eventId: string): Promise<void> => {
    try {
      await handleDeleteEvent(eventId, spaceId);
    } catch (err) {
      console.error("Failed to delete event:", err);
    }
  };

  // Export local event config as .bigtopa.json
  const handleExportLocal = (): void => {
    const eventId = space.slug || space._id;
    const config = loadEventConfig(eventId);
    if (config) {
      exportEventConfig(config);
    } else {
      const seedData = getEventData(eventId) || getEventData("meeks-reunion-2026");
      if (seedData) {
        exportEventConfig(eventDataToConfig(seedData));
      }
    }
  };

  // Export backend event as .bigtopa.json
  const handleExportBackend = (event: SimpleSpaceEvent): void => {
    // Try localStorage first (has richer config), fall back to basic GraphQL data
    const config = loadEventConfig(event._id);
    if (config) {
      exportEventConfig(config);
      return;
    }
    // Build minimal config from GraphQL fields
    const minimalConfig: EventLandingConfig = {
      market: { eventName: event.name || undefined },
      monetize: {
        ticketTiers: event.tickets?.map((t) => ({
          id: t._id || t.name?.toLowerCase().replace(/\s+/g, "-") || "",
          name: t.name || "",
          description: "",
          price: t.price ?? 0,
          color: "purple",
          features: [],
        })) || [],
      },
      details: {
        description: event.description || undefined,
      },
    };
    exportEventConfig(minimalConfig);
  };

  // Hidden file input ref for import
  const importInputRef = React.useRef<HTMLInputElement>(null);

  const handleImportClick = (): void => {
    importInputRef.current?.click();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const envelope = await readEventImportFile(file);
      onImportEvent(envelope.config);
    } catch (err) {
      console.error("Import failed:", err);
      alert(err instanceof Error ? err.message : "Failed to import event file");
    }
    // Reset so same file can be re-imported
    e.target.value = "";
  };

  return (
    <Fragment>
      <input
        ref={importInputRef}
        type="file"
        accept=".json,.bigtopa.json"
        style={{ display: "none" }}
        onChange={handleImportFile}
      />
      <Actionbar title="Events" onSearch={() => {}}>
        <IconButton variant="outline" icon={faUpload} onClick={handleImportClick} title="Import event" />
        <IconButton variant="outline" icon={faPlus} onClick={showForm} />
        <Menu
          items={[
            { title: selected.size === events.length && events.length > 0 ? "Deselect All" : "Select All", icon: faCheckDouble, handler: selected.size === events.length && events.length > 0 ? deselectAll : selectAll },
            { title: `Delete Selected (${selected.size})`, icon: faTrash, handler: deleteSelected, hide: selected.size === 0 },
          ]}
        >
          <IconButton variant="outline" icon={faEllipsisV} title="More actions" />
        </Menu>
      </Actionbar>
      {selected.size > 0 && (
        <div style={{ padding: "8px 16px", background: "#fef3cd", display: "flex", alignItems: "center", gap: "12px", fontSize: "0.875rem" }}>
          <span style={{ fontWeight: 600 }}>{selected.size} selected</span>
          <button type="button" onClick={deleteSelected} disabled={deleting} style={{ color: "#dc2626", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
            {deleting ? "Deleting..." : "Delete Selected"}
          </button>
          <button type="button" onClick={deselectAll} style={{ color: "#6b7280", background: "none", border: "none", cursor: "pointer" }}>
            Cancel
          </button>
        </div>
      )}
      <ToggleCard
        noRoute
        toggler={toggler}
        setTogglerFunc={setToggler}
        leftToggleHeading="Scheduled"
        rightToggleHeading="Past"
        headingStyle={{
          padding: "15px 5px",
        }}
      />
      <section className={styles.events}>
        {loading && <p style={{ padding: "16px", color: "var(--text-secondary)" }}>Loading events...</p>}

        {/* Local event (from localStorage/mock) when backend has none */}
        {localEvent && (
          <LocalEventCard
            event={localEvent}
            onEdit={onEditLocalEvent}
            onDuplicate={onDuplicateLocalEvent}
            onExport={handleExportLocal}
          />
        )}

        {/* Backend events */}
        {events.map((event) => (
          <EventCard
            key={event._id}
            event={event}
            onEdit={onEditEvent}
            onDelete={handleDelete}
            onDuplicate={onDuplicateEvent}
            onExport={handleExportBackend}
            isSelected={selected.has(event._id)}
            onToggleSelect={() => toggleSelect(event._id)}
            selectionActive={selected.size > 0}
          />
        ))}

        {!loading && events.length === 0 && !localEvent && (
          <p style={{ padding: "16px", color: "var(--text-secondary)" }}>
            No events yet. Click + to create one.
          </p>
        )}
      </section>
    </Fragment>
  );
};

// --- Backend Event Card ---

interface EventCardProps {
  event: SimpleSpaceEvent;
  onEdit: (event: SimpleSpaceEvent) => void;
  onDelete: (eventId: string) => Promise<void>;
  onDuplicate: (event: SimpleSpaceEvent) => void;
  onExport: (event: SimpleSpaceEvent) => void;
  isSelected?: boolean;
  onToggleSelect?: () => void;
  selectionActive?: boolean;
}

const EventCard = ({ event, onEdit, onDelete, onDuplicate, onExport, isSelected, onToggleSelect, selectionActive }: EventCardProps): React.ReactElement => {
  const {
    name,
    description,
    tickets = [],
    createdAtStringType,
    duration,
  } = event;

  const ticketRange = useMemo(() => {
    let lowest = Number.MAX_VALUE,
      highest = 0;

    tickets &&
      tickets !== null &&
      tickets.forEach((ticket: any) => {
        if (!ticket.price) return;
        if (ticket.price > highest) highest = ticket.price;
        if (ticket.price <= lowest) lowest = ticket.price;
      });

    if (lowest === Number.MAX_VALUE) return "$0";
    return lowest === highest ? `$${lowest}` : `$${lowest}-$${highest}`;
  }, [tickets]);

  const date = useMemo(() => {
    const eventDate = new Date(createdAtStringType!);
    const today = new Date();

    return formatDistance(eventDate, today, { addSuffix: true });
  }, [createdAtStringType]);

  return (
    <div className={styles.event} onClick={() => selectionActive ? onToggleSelect?.() : onEdit(event)} style={{ cursor: "pointer", outline: isSelected ? "2px solid var(--event-accent, #ffd700)" : undefined, borderRadius: isSelected ? "8px" : undefined }}>
      <h3>
        {selectionActive && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => { e.stopPropagation(); onToggleSelect?.(); }}
            onClick={(e) => e.stopPropagation()}
            style={{ marginRight: "8px", width: "18px", height: "18px", cursor: "pointer" }}
            aria-label={`Select ${name}`}
          />
        )}
        {name}
        <Options
          onEdit={() => onEdit(event)}
          onDelete={() => onDelete(event._id)}
          moreMenu={[
            { title: "Duplicate", icon: faClone, handler: () => onDuplicate(event) },
            { title: "Export", icon: faDownload, handler: () => onExport(event) },
          ]}
        />
      </h3>
      <p>{description}</p>
      <p style={{ fontSize: "11px", color: "#999", fontFamily: "monospace", margin: "2px 0" }}>ID: {event._id}</p>
      <time>{date}</time>
      <div className={styles.event__info}>
        <span>
          <b>Tickets</b>
          {ticketRange}
        </span>
        <span>
          <b>Duration</b>
          {duration} Days
        </span>
      </div>
    </div>
  );
};

// --- Local Event Card (localStorage/mock data, not yet in backend) ---

interface LocalEventCardProps {
  event: LocalEvent;
  onEdit: () => void;
  onDuplicate: () => void;
  onExport: () => void;
}

const LocalEventCard = ({ event, onEdit, onDuplicate, onExport }: LocalEventCardProps): React.ReactElement => {
  const dateLabel = useMemo(() => {
    if (!event.startDate) return "";
    try {
      const [y, m, d] = event.startDate.split("T")[0].split("-").map(Number);
      const start = new Date(y, m - 1, d);
      return format(start, "MMMM do, yyyy");
    } catch {
      return event.startDate;
    }
  }, [event.startDate]);

  const durationDays = useMemo(() => {
    if (!event.startDate || !event.endDate) return 0;
    const start = new Date(event.startDate);
    const end = new Date(event.endDate);
    return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  }, [event.startDate, event.endDate]);

  return (
    <div className={styles.event} onClick={onEdit} style={{ cursor: "pointer" }}>
      <h3>
        {event.name}
        <Options
          onEdit={onEdit}
          moreMenu={[
            { title: "Duplicate", icon: faClone, handler: onDuplicate },
            { title: "Export", icon: faDownload, handler: onExport },
          ]}
        />
      </h3>
      <p>{event.description}</p>
      {dateLabel && <time>{dateLabel}</time>}
      <div className={styles.event__info}>
        <span>
          <b>Tickets</b>
          {event.ticketCount} tiers
        </span>
        {durationDays > 0 && (
          <span>
            <b>Duration</b>
            {durationDays} Days
          </span>
        )}
      </div>
    </div>
  );
};

// --- Helper ---

function configToLocalEvent(eventId: string, config: EventLandingConfig): LocalEvent {
  return {
    _id: eventId,
    name: config.market?.eventName || "Untitled Event",
    description: config.market?.tagline || "",
    startDate: config.details?.startDate || "",
    endDate: config.details?.endDate || "",
    ticketCount: config.monetize?.ticketTiers?.length || 0,
    isLocal: true,
  };
}

export default EventList;
