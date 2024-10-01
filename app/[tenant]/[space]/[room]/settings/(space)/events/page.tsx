"use client";
import React, { useState } from "react";
import EventList from "./partials/eventlist/List.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import EventForm from "./partials/form/Form.component";

const Events = () => {
  const [formView, setFormView] = useState(false);
  return (
    <SpaceWrapper>
      {formView ? <EventForm hideForm={() => setFormView(false)} /> : <EventList showForm={() => setFormView(true)} />}
    </SpaceWrapper>
  );
};

export default Events;
