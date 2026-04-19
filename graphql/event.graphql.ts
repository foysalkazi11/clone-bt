/**
 * NOTE: Using gql from graphql-tag (untyped) instead of @type (codegen-typed)
 * because these operations are new and haven't been through codegen yet.
 * After running `yarn compile` with the backend schema that includes event fields,
 * switch this import to: import { gql } from "@type";
 */
import gql from "graphql-tag";

// --- Fragments ---

export const SIMPLE_EVENT_FRAGMENT = gql`
  fragment SimpleEvent on SimpleSpaceEvent {
    _id
    name
    description
    duration
    createdBy
    createdAtDateType
    createdAtStringType
    spaceId
    configJson
    tickets {
      _id
      name
      price
      quantity
      meetups
      rooms
    }
  }
`;

/**
 * Full SpaceEvent fragment — queries ALL fields including proposed extensions.
 * Fields not yet in the backend schema will return null; the mapper provides defaults.
 * As backend adds fields, they "light up" with no frontend changes.
 *
 * NOTE: After backend schema is extended, run `yarn compile` to regenerate types.
 * Until then, the codegen will only include fields the backend actually exposes.
 * The mapper in utils/events/mapSpaceEvent.ts handles the gap.
 */
export const SPACE_EVENT_FRAGMENT = gql`
  fragment SpaceEvent on SpaceEvent {
    _id
    name
    description
    duration
    createdBy
    createdAtDateType
    createdAtStringType
    spaceId
    slug
    configJson
    shopCampaignIds
    shopDataJson
    attendeeCount
    totalDonations
    tickets {
      _id
      name
      price
      quantity
      meetups
      rooms {
        _id
        name
      }
    }
  }
`;

// --- Queries ---

export const GET_SPACE_EVENT = gql`
  query GetASpaceEvent($spaceEventId: ID!) {
    getASpaceEvent(spaceEventId: $spaceEventId) {
      ...SpaceEvent
    }
  }
  ${SPACE_EVENT_FRAGMENT}
`;

export const GET_ALL_SPACE_EVENTS = gql`
  query GetAllSpaceEventsForASpace($spaceId: ID!) {
    getAllSpaceEventsForASpace(spaceId: $spaceId) {
      ...SimpleEvent
    }
  }
  ${SIMPLE_EVENT_FRAGMENT}
`;

export const GET_MY_SPACE_EVENTS = gql`
  query GetMySpaceEvents {
    getMySpaceEvents {
      ...SimpleEvent
    }
  }
  ${SIMPLE_EVENT_FRAGMENT}
`;

export const GET_SPACE_EVENT_SUGGESTIONS = gql`
  query GetAllSpaceEventSuggestions {
    getAllSpaceEventSuggestions {
      ...SimpleEvent
    }
  }
  ${SIMPLE_EVENT_FRAGMENT}
`;

export const GET_SPACE_EVENT_BY_SLUG = gql`
  query GetSpaceEventBySlug($spaceSlug: String!) {
    getSpaceEventBySlug(spaceSlug: $spaceSlug) {
      ...SpaceEvent
    }
  }
  ${SPACE_EVENT_FRAGMENT}
`;

// --- Global (Public API_KEY) Queries ---

export const GET_SPACE_EVENT_GLOBAL = gql`
  query GetASpaceEventGlobal($spaceEventId: ID!) {
    getASpaceEventGlobal(spaceEventId: $spaceEventId) {
      ...SpaceEvent
    }
  }
  ${SPACE_EVENT_FRAGMENT}
`;

export const GET_SPACE_EVENT_BY_SLUG_GLOBAL = gql`
  query GetSpaceEventBySlugGlobal($spaceSlug: String!) {
    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {
      ...SpaceEvent
    }
  }
  ${SPACE_EVENT_FRAGMENT}
`;

// Compat fragment — excludes fields not yet deployed to dev AppSync (shopDataJson).
// Used as a fallback when the full fragment fails schema validation locally.
const SPACE_EVENT_FRAGMENT_COMPAT = gql`
  fragment SpaceEventCompat on SpaceEvent {
    _id
    name
    description
    duration
    createdBy
    createdAtDateType
    createdAtStringType
    spaceId
    slug
    configJson
    shopCampaignIds
    attendeeCount
    totalDonations
    tickets {
      _id
      name
      price
      quantity
      meetups
      rooms {
        _id
        name
      }
    }
  }
`;

export const GET_SPACE_EVENT_GLOBAL_COMPAT = gql`
  query GetASpaceEventGlobalCompat($spaceEventId: ID!) {
    getASpaceEventGlobal(spaceEventId: $spaceEventId) {
      ...SpaceEventCompat
    }
  }
  ${SPACE_EVENT_FRAGMENT_COMPAT}
`;

export const GET_SPACE_EVENT_BY_SLUG_GLOBAL_COMPAT = gql`
  query GetSpaceEventBySlugGlobalCompat($spaceSlug: String!) {
    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {
      ...SpaceEventCompat
    }
  }
  ${SPACE_EVENT_FRAGMENT_COMPAT}
`;

export const GET_EVENT_REGISTRATIONS_GLOBAL = gql`
  query GetEventRegistrationsGlobal($eventId: ID!) {
    getEventRegistrationsGlobal(eventId: $eventId) {
      _id
      eventId
      name
      email
      ticketType
      paymentIntentId
      formData
      status
      registeredDate
    }
  }
`;

export const GET_EVENT_DONATIONS_GLOBAL = gql`
  query GetEventDonationsGlobal($eventId: ID!) {
    getEventDonationsGlobal(eventId: $eventId) {
      _id
      eventId
      name
      amount
      message
      paymentIntentId
      date
    }
  }
`;

// --- Global (Public API_KEY) Mutations ---

export const REGISTER_FOR_EVENT_GLOBAL = gql`
  mutation RegisterForEventGlobal($input: EventRegistrationInput!) {
    registerForEventGlobal(input: $input) {
      _id
      eventId
      name
      email
      ticketType
      paymentIntentId
      formData
      status
      registeredDate
    }
  }
`;

export const DONATE_TO_EVENT_GLOBAL = gql`
  mutation DonateToEventGlobal($input: EventDonationInput!) {
    donateToEventGlobal(input: $input) {
      _id
      eventId
      name
      amount
      message
      paymentIntentId
      date
    }
  }
`;

// --- Mutations ---

export const EDIT_SPACE_EVENT = gql`
  mutation EditASpaceEvent($input: EditSpaceEvent!) {
    editASpaceEvent(input: $input) {
      ...SimpleEvent
    }
  }
  ${SIMPLE_EVENT_FRAGMENT}
`;

export const DELETE_SPACE_EVENT = gql`
  mutation DeleteSpaceEvent($spaceEventId: ID!) {
    deleteSpaceEvent(spaceEventId: $spaceEventId)
  }
`;

// --- Payment & Access Mutations (backend Lambda + Stripe) ---

export const CREATE_PAYMENT_INTENT = gql`
  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
    createPaymentIntent(input: $input) {
      clientSecret
      paymentIntentId
    }
  }
`;

export const CONFIRM_EVENT_ACCESS = gql`
  mutation ConfirmEventAccessGlobal($input: ConfirmEventAccessInput!) {
    confirmEventAccessGlobal(input: $input) {
      granted
      ticketCode
      eventId
      type
      status
    }
  }
`;

// --- Registration & Donation Mutations ---

export const REGISTER_FOR_EVENT = gql`
  mutation RegisterForEvent($input: EventRegistrationInput!) {
    registerForEvent(input: $input) {
      _id
      eventId
      name
      email
      ticketType
      paymentIntentId
      formData
      status
      registeredDate
    }
  }
`;

export const DONATE_TO_EVENT = gql`
  mutation DonateToEvent($input: EventDonationInput!) {
    donateToEvent(input: $input) {
      _id
      eventId
      name
      amount
      message
      paymentIntentId
      date
    }
  }
`;

// --- Registration & Donation Queries ---

export const GET_EVENT_REGISTRATIONS = gql`
  query GetEventRegistrations($eventId: ID!) {
    getEventRegistrations(eventId: $eventId) {
      _id
      eventId
      name
      email
      ticketType
      paymentIntentId
      formData
      status
      registeredDate
    }
  }
`;

export const GET_EVENT_DONATIONS = gql`
  query GetEventDonations($eventId: ID!) {
    getEventDonations(eventId: $eventId) {
      _id
      eventId
      name
      amount
      message
      paymentIntentId
      date
    }
  }
`;

// --- RSVP ---
// NOTE: Operations below target the RSVPForm/RSVPResponse schema (see docs/architecture/back-front-colab.md).
// Backend is in progress — these will return null until resolvers are deployed.

export const RSVP_FORM_FRAGMENT = gql`
  fragment RSVPFormFields on RSVPForm {
    _id
    spaceId
    createdBy
    title
    description
    targetType
    targetId
    targetLabel
    targetDate
    visibility
    access
    status
    pinned
    responseCount
    createdAt
    updatedAt
  }
`;

export const RSVP_RESPONSE_FRAGMENT = gql`
  fragment RSVPResponseFields on EventRSVP {
    _id
    formId
    userId
    name
    status
    updatedAt
  }
`;

export const GET_RSVP_FORMS = gql`
  query GetRSVPForms($spaceId: ID!, $status: RSVPFormStatus) {
    getRSVPForms(spaceId: $spaceId, status: $status) {
      ...RSVPFormFields
    }
  }
  ${RSVP_FORM_FRAGMENT}
`;

export const GET_RSVP_FORM = gql`
  query GetRSVPForm($formId: ID!) {
    getRSVPForm(formId: $formId) {
      ...RSVPFormFields
    }
  }
  ${RSVP_FORM_FRAGMENT}
`;

export const GET_RSVP_RESPONSES = gql`
  query GetEventRSVPs($formId: ID!) {
    getEventRSVPs(formId: $formId) {
      ...RSVPResponseFields
    }
  }
  ${RSVP_RESPONSE_FRAGMENT}
`;

export const CREATE_RSVP_FORM = gql`
  mutation CreateRSVPForm($input: CreateRSVPFormInput!) {
    createRSVPForm(input: $input) {
      ...RSVPFormFields
    }
  }
  ${RSVP_FORM_FRAGMENT}
`;

export const UPDATE_RSVP_FORM = gql`
  mutation UpdateRSVPForm($input: UpdateRSVPFormInput!) {
    updateRSVPForm(input: $input) {
      ...RSVPFormFields
    }
  }
  ${RSVP_FORM_FRAGMENT}
`;

export const DELETE_RSVP_FORM = gql`
  mutation DeleteRSVPForm($formId: ID!) {
    deleteRSVPForm(formId: $formId)
  }
`;

export const UPDATE_RSVP_RESPONSE = gql`
  mutation UpdateEventRSVP($input: EventRSVPInput!) {
    updateEventRSVP(input: $input) {
      ...RSVPResponseFields
    }
  }
  ${RSVP_RESPONSE_FRAGMENT}
`;

// --- Activity Feed ---

export const GET_EVENT_ACTIVITY = gql`
  query GetEventActivity($input: EventFeedInput!) {
    getEventActivity(input: $input) {
      items {
        _id
        type
        actorName
        actorId
        message
        metadata
        createdAt
      }
      nextCursor
    }
  }
`;
