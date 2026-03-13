import { useQuery, useLazyQuery, useMutation } from "@apollo/client";
import {
  GET_SPACE_EVENT,
  GET_ALL_SPACE_EVENTS,
  GET_MY_SPACE_EVENTS,
  EDIT_SPACE_EVENT,
  DELETE_SPACE_EVENT,
} from "@graphql/event.graphql";
import type {
  CreateEditSpaceEvent,
  EditSpaceEvent,
  SpaceEvent as GqlSpaceEvent,
  SimpleSpaceEvent,
} from "@type/graphql";
import { useCallback } from "react";

// --- Query: single event by ID ---
export const useSpaceEvent = (spaceEventId: string) => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_EVENT, {
    variables: { spaceEventId },
    skip: !spaceEventId,
  });

  return {
    event: (data?.getASpaceEvent ?? null) as GqlSpaceEvent | null,
    loading,
    error,
    refetch,
  };
};

// --- Query: all events for a space ---
export const useSpaceEvents = (spaceId: string) => {
  const { data, loading, error, refetch } = useQuery(GET_ALL_SPACE_EVENTS, {
    variables: { spaceId },
    skip: !spaceId,
  });

  return {
    events: (data?.getAllSpaceEventsForASpace ?? []) as SimpleSpaceEvent[],
    loading,
    error,
    refetch,
  };
};

// --- Query: my events across all spaces ---
export const useMySpaceEvents = () => {
  const { data, loading, error, refetch } = useQuery(GET_MY_SPACE_EVENTS);

  return {
    events: data?.getMySpaceEvents ?? [],
    loading,
    error,
    refetch,
  };
};

// --- Lazy query: fetch single event on demand ---
export const useLazySpaceEvent = () => {
  const [fetchEvent, { data, loading, error }] = useLazyQuery(GET_SPACE_EVENT);

  const getEvent = useCallback(
    (spaceEventId: string) => {
      return fetchEvent({ variables: { spaceEventId } });
    },
    [fetchEvent],
  );

  return {
    getEvent,
    event: data?.getASpaceEvent ?? null,
    loading,
    error,
  };
};

// --- Mutation: create or edit event (upsert) ---
export const useEditSpaceEvent = () => {
  const [editEvent, state] = useMutation(EDIT_SPACE_EVENT);

  const handleCreateEvent = useCallback(
    async (spaceId: string, eventData: CreateEditSpaceEvent) => {
      const result = await editEvent({
        variables: {
          input: {
            editId: "", // empty = create new
            editableObject: { ...eventData, spaceId },
          } as EditSpaceEvent,
        },
      });
      return result.data?.editASpaceEvent;
    },
    [editEvent],
  );

  const handleEditEvent = useCallback(
    async (eventId: string, eventData: CreateEditSpaceEvent) => {
      const result = await editEvent({
        variables: {
          input: {
            editId: eventId,
            editableObject: eventData,
          } as EditSpaceEvent,
        },
      });
      return result.data?.editASpaceEvent;
    },
    [editEvent],
  );

  return { handleCreateEvent, handleEditEvent, ...state };
};

// --- Mutation: delete event ---
export const useDeleteSpaceEvent = () => {
  const [deleteEvent, state] = useMutation(DELETE_SPACE_EVENT);

  const handleDeleteEvent = useCallback(
    async (spaceEventId: string) => {
      await deleteEvent({
        variables: { spaceEventId },
      });
    },
    [deleteEvent],
  );

  return { handleDeleteEvent, ...state };
};
