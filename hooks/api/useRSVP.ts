"use client";

/**
 * RSVP hooks — see docs/architecture/back-front-colab.md for schema spec.
 * Backend resolvers are in progress. Hooks return empty/null until deployed.
 */
import { useQuery, useMutation } from "@apollo/client";
import {
  GET_RSVP_FORMS,
  GET_RSVP_FORM,
  GET_RSVP_RESPONSES,
  CREATE_RSVP_FORM,
  UPDATE_RSVP_FORM,
  DELETE_RSVP_FORM,
  UPDATE_RSVP_RESPONSE,
} from "@graphql/event.graphql";
import { useCallback } from "react";

// --- Local types (until codegen runs against backend schema) ---

export type RSVPTargetType = "EVENT" | "MEETUP" | "OTHER";
export type RSVPVisibility = "SPACE" | "LANDING_PAGE" | "BOTH";
export type RSVPAccess = "OPEN" | "PRIVATE";
export type RSVPFormStatus = "ACTIVE" | "CLOSED" | "ARCHIVED";
export type RSVPStatus = "ATTENDING" | "DECLINED" | "MAYBE" | "PENDING";

export interface RSVPForm {
  _id: string;
  spaceId: string;
  createdBy: string;
  title: string;
  description?: string | null;
  targetType: RSVPTargetType;
  targetId?: string | null;
  targetLabel?: string | null;
  targetDate?: string | null;
  visibility: RSVPVisibility;
  access: RSVPAccess;
  status: RSVPFormStatus;
  pinned: boolean;
  responseCount?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface RSVPResponse {
  _id: string;
  formId: string;
  userId: string;
  name: string;
  status: RSVPStatus;
  updatedAt: string;
}

export interface CreateRSVPFormInput {
  spaceId: string;
  title: string;
  description?: string;
  targetType: RSVPTargetType;
  targetId?: string;
  targetLabel?: string;
  targetDate?: string;
  visibility: RSVPVisibility;
  access: RSVPAccess;
  pinned?: boolean;
}

export interface UpdateRSVPFormInput {
  formId: string;
  title?: string;
  description?: string;
  visibility?: RSVPVisibility;
  access?: RSVPAccess;
  pinned?: boolean;
  status?: RSVPFormStatus;
}

// --- Query: all RSVP forms for a space ---
export const useRSVPForms = (spaceId: string, status?: RSVPFormStatus) => {
  const { data, loading, error, refetch } = useQuery(GET_RSVP_FORMS, {
    variables: { spaceId, ...(status ? { status } : {}) },
    skip: !spaceId,
    errorPolicy: "ignore",
  });

  return {
    forms: (data?.getRSVPForms ?? []) as RSVPForm[],
    loading,
    error,
    refetch,
  };
};

// --- Query: single RSVP form ---
export const useRSVPForm = (formId: string) => {
  const { data, loading, error, refetch } = useQuery(GET_RSVP_FORM, {
    variables: { formId },
    skip: !formId,
    errorPolicy: "ignore",
  });

  return {
    form: (data?.getRSVPForm ?? null) as RSVPForm | null,
    loading,
    error,
    refetch,
  };
};

// --- Query: responses for a form ---
export const useRSVPResponses = (formId: string) => {
  const { data, loading, error, refetch } = useQuery(GET_RSVP_RESPONSES, {
    variables: { formId },
    skip: !formId,
    errorPolicy: "ignore",
  });

  return {
    responses: (data?.getEventRSVPs ?? []) as RSVPResponse[],
    loading,
    error,
    refetch,
  };
};

// --- Mutation: create RSVP form (admin) ---
export const useCreateRSVPForm = () => {
  const [mutate, { loading, error }] = useMutation(CREATE_RSVP_FORM);

  const createForm = useCallback(
    async (input: CreateRSVPFormInput): Promise<RSVPForm | null> => {
      const { data } = await mutate({ variables: { input } });
      return (data?.createRSVPForm ?? null) as RSVPForm | null;
    },
    [mutate],
  );

  return { createForm, loading, error };
};

// --- Mutation: update RSVP form (admin) ---
export const useUpdateRSVPForm = () => {
  const [mutate, { loading, error }] = useMutation(UPDATE_RSVP_FORM);

  const updateForm = useCallback(
    async (input: UpdateRSVPFormInput): Promise<RSVPForm | null> => {
      const { data } = await mutate({ variables: { input } });
      return (data?.updateRSVPForm ?? null) as RSVPForm | null;
    },
    [mutate],
  );

  return { updateForm, loading, error };
};

// --- Mutation: delete RSVP form (admin) ---
export const useDeleteRSVPForm = () => {
  const [mutate, { loading }] = useMutation(DELETE_RSVP_FORM);

  const deleteForm = useCallback(
    async (formId: string): Promise<boolean> => {
      const { data } = await mutate({ variables: { formId } });
      return !!data?.deleteRSVPForm;
    },
    [mutate],
  );

  return { deleteForm, loading };
};

// --- Mutation: submit/update a user's RSVP response ---
export const useRespondToRSVP = () => {
  const [mutate, { loading, error }] = useMutation(UPDATE_RSVP_RESPONSE);

  const respond = useCallback(
    async (formId: string, status: RSVPStatus): Promise<RSVPResponse | null> => {
      const { data } = await mutate({ variables: { input: { formId, status } } });
      return (data?.updateEventRSVP ?? null) as RSVPResponse | null;
    },
    [mutate],
  );

  return { respond, loading, error };
};
