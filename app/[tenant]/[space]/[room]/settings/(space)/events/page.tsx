"use client";
import React, { useState } from "react";
import EventList from "./partials/eventlist/List.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import EventForm from "./partials/form/Form.component";
import type { SimpleSpaceEvent } from "@type/graphql";

const Events = () => {
  const [formView, setFormView] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SimpleSpaceEvent | null>(null);

  const handleCreate = () => {
    setEditingEvent(null);
    setFormView(true);
  };

  const handleEdit = (event: SimpleSpaceEvent) => {
    setEditingEvent(event);
    setFormView(true);
  };

  const handleClose = () => {
    setEditingEvent(null);
    setFormView(false);
  };

  return (
    <SpaceWrapper>
      {formView ? (
        <EventForm hideForm={handleClose} event={editingEvent} />
      ) : (
        <EventList showForm={handleCreate} onEditEvent={handleEdit} />
      )}
    </SpaceWrapper>
  );
};

export default Events;
