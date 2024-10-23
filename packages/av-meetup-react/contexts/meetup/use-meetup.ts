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

export const useMeetupObservers = () => {
  const { observers } = useMeetup();
  return observers;
};
