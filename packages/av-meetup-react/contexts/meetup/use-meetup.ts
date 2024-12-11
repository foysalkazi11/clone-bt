"use client";

import { useContext } from "react";
import { MeetupContext } from "./meetup.context";

export const useMeetup = () => {
  return useContext(MeetupContext);
};

export const useMeetupActions = () => {
  const { actions } = useMeetup();
  return actions;
};

export const useMeetupState = () => {
  const { state } = useMeetup();
  return state;
};

export const useMeetupService = () => {
  const { service } = useMeetup();
  return service;
};

export const useMeetupSubjects = () => {
  const { subjects } = useMeetup();
  return subjects;
};

// export const useMeetupObservers = () => {   //build error "Property 'observers' does not exist on type 'MeetupContextType'"
//   const { observers } = useMeetup();
//   return observers;
// };
