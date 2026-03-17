"use client";
import React, { useState } from "react";
import EventList from "./partials/eventlist/List.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import EventForm from "./partials/form/Form.component";
import type { SimpleSpaceEvent } from "@type/graphql";
import type { EventLandingConfig } from "utils/eventConfig";

type FormMode =
  | { type: "create" }
  | { type: "edit"; event: SimpleSpaceEvent }
  | { type: "editLocal" }
  | { type: "duplicate"; event?: SimpleSpaceEvent; fromLocal?: boolean }
  | { type: "import"; config: EventLandingConfig };

const Events = () => {
  const [formMode, setFormMode] = useState<FormMode | null>(null);

  const handleCreate = () => {
    setFormMode({ type: "create" });
  };

  const handleEdit = (event: SimpleSpaceEvent) => {
    setFormMode({ type: "edit", event });
  };

  const handleEditLocal = () => {
    setFormMode({ type: "editLocal" });
  };

  const handleDuplicate = (event: SimpleSpaceEvent) => {
    setFormMode({ type: "duplicate", event });
  };

  const handleDuplicateLocal = () => {
    setFormMode({ type: "duplicate", fromLocal: true });
  };

  const handleImport = (config: EventLandingConfig) => {
    setFormMode({ type: "import", config });
  };

  const handleClose = () => {
    setFormMode(null);
  };

  const resolveMode = (): "create" | "edit" | "duplicate" | "import" => {
    if (!formMode) return "edit";
    if (formMode.type === "create") return "create";
    if (formMode.type === "duplicate") return "duplicate";
    if (formMode.type === "import") return "import";
    return "edit";
  };

  return (
    <SpaceWrapper>
      {formMode ? (
        <EventForm
          hideForm={handleClose}
          event={formMode.type === "edit" ? formMode.event : undefined}
          mode={resolveMode()}
          duplicateSource={formMode.type === "duplicate" ? formMode.event : undefined}
          duplicateFromLocal={formMode.type === "duplicate" ? formMode.fromLocal : undefined}
          importConfig={formMode.type === "import" ? formMode.config : undefined}
        />
      ) : (
        <EventList
          showForm={handleCreate}
          onEditEvent={handleEdit}
          onEditLocalEvent={handleEditLocal}
          onDuplicateEvent={handleDuplicate}
          onDuplicateLocalEvent={handleDuplicateLocal}
          onImportEvent={handleImport}
        />
      )}
    </SpaceWrapper>
  );
};

export default Events;
