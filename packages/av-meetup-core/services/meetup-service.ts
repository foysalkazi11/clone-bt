import {
  ApolloClient,
  ApolloError,
  ApolloLink,
  createHttpLink,
  InMemoryCache,
  QueryOptions,
  split,
} from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { fetchAuthSession } from "aws-amplify/auth";

import {
  AcceptGuestRequestTypes,
  AddParticipantInput,
  AVMeetup,
  AVMeetupWithSession,
  ChangeLayoutInput,
  CreateMeetupInput,
  CreatePermaLinkDto,
  DenyGuestRequestTypes,
  FilterOptionsInput,
  GetGuestMeetupInput,
  GuestRequestActionTypes,
  KickParticipantInput,
  KickTheParticipantInput,
  MeetupUpdateInput,
  NextUpcomingMeetingScheduleInput,
  ParticipantInput,
  PauseMeetupParticipantInput,
  PinSpeakerInput,
  UnpinSpeakerInput,
  UpcomingMeetupSchedule,
  UpdateParticipantRoleInput,
  CreateDirectCallDto,
  AVMeetupSession,
  MyActiveMeetupResponse,
} from "../types";

import {
  ACCEPT_GUEST_JOIN_REQUEST,
  AcceptGuestJoinRequestResponse,
  AcceptGuestJoinRequestVariables,
  ADD_PARTICIPANT,
  AddParticipantResponse,
  AddParticipantVariables,
  CHANGE_LAYOUT,
  ChangeLayoutResponse,
  ChangeLayoutVariables,
  CREATE_MEETUP,
  CreateMeetupResponse,
  CreateMeetupVariables,
  DELETE_MEETUP,
  DeleteMeetupResponse,
  DeleteMeetupVariables,
  DENY_GUEST_JOIN_REQUEST,
  DenyGuestJoinRequestResponse,
  DenyGuestJoinRequestVariables,
  EXIT_FOR_ALL,
  ExitForAllResponse,
  ExitForAllVariables,
  GET_GUEST_MEETUP,
  GET_MEETUP,
  GET_MEETUP_BY_PASSCODE,
  GET_MEETUPS,
  GET_TODAY_MEETUPS,
  GET_UPCOMING_MEETUP_SCHEDULE,
  GetGuestMeetupResponse,
  GetGuestMeetupVariables,
  GetMeetupResponse,
  GetMeetupScheduleResponse,
  GetMeetupScheduleVariables,
  GetMeetupsResponse,
  GetMeetupsVariables,
  GetMeetupVariables,
  GetTodayMeetupsResponse,
  GUEST_REQUEST_ACTION,
  GuestJoinMeetupInput,
  GuestJoinPeekInput,
  GuestRequestActionResponse,
  GuestRequestActionVariables,
  JOIN_MEETUP,
  JOIN_MEETUP_AS_GUEST,
  JOIN_PEEK,
  JOIN_PEEK_AS_GUEST,
  JoinMeetupGuestResponse,
  JoinMeetupGuestVariables,
  JoinMeetupResponse,
  JoinMeetupVariables,
  JoinPeekGuestResponse,
  JoinPeekGuestVariables,
  JoinPeekResponse,
  JoinPeekVariables,
  KICK_PARTICIPANT,
  KickParticipantResponse,
  KickParticipantVariables,
  MEETUP_CREATED_SUBSCRIPTION,
  MEETUP_DELETED_SUBSCRIPTION,
  MEETUP_REMINDER_SUBSCRIPTION,
  MEETUP_UPDATED_SUBSCRIPTION,
  MeetupCreatedResponse,
  MeetupDeletedResponse,
  MeetupReminderResponse,
  MeetupSubscriptionVariables,
  MeetupUpdatedResponse,
  NAVIGATE_TO_VIDEO_DIRECT_CALL,
  NavigateToVideoDirectCallResponse,
  NavigateToVideoDirectCallVariables,
  PAUSE_MEETUP_PARTICIPANT,
  PauseMeetupParticipantResponse,
  PauseMeetupParticipantVariables,
  PIN_SPEAKER,
  PinSpeakerResponse,
  PinSpeakerVariables,
  RE_JOIN_MEETUP,
  ReJoinMeetupResponse,
  REMOVE_PARTICIPANT,
  RemoveParticipantResponse,
  RemoveParticipantVariables,
  SESSION_ENDED_SUBSCRIPTION,
  SESSION_STARTED_SUBSCRIPTION,
  SessionEndedResponse,
  SessionStartedResponse,
  START_RECORDING,
  StartRecordingInput,
  StartRecordingResponse,
  STOP_RECORDING,
  StopRecordingInput,
  StopRecordingResponse,
  UNPIN_SPEAKER,
  UnpinSpeakerResponse,
  UnpinSpeakerVariables,
  UPDATE_MEETUP,
  UPDATE_PARTICIPANT_ROLE,
  UpdateMeetupResponse,
  UpdateMeetupVariables,
  UpdateParticipantRoleResponse,
  UpdateParticipantRoleVariables,
} from "../schemas";
import { WebSocketLink } from "@apollo/client/link/ws";
import { getMainDefinition } from "@apollo/client/utilities";
import {
  RE_SCHEDULE_MEETUP,
  ReScheduleMeetupResponse,
  ReScheduleMeetupVariables,
} from "@av-meetup-core/schemas/mutations/re-schedule-meetup.graphql";
import {
  CREATE_PERMALINK_MEETUP,
  CreatePermaLinkMeetupResponse,
  CreatePermaLinkMeetupVariables,
} from "@av-meetup-core/schemas/mutations/create-permalink-meetup.graphql";
import {
  GET_NEXT_UPCOMING_MEETUP_SCHEDULE,
  GetNextMeetupScheduleResponse,
  GetNextMeetupScheduleVariables,
} from "@av-meetup-core/schemas/quries/get-next-upcoming-meetup-schedule.graphql";
import { th } from "date-fns/locale";
import Pusher, { Channel } from "pusher-js";
import {
  GET_ACTIVE_MEETUPS,
  GetActiveMeetupsResponse,
} from "@av-meetup-core/schemas/quries/get-active-meetups.graphql";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import {
  INITIATE_DIRECT_CALL,
  InitiateDirectCallArgs,
} from "@av-meetup-core/schemas/mutations/initate-direct-call.graphql";
import {
  HOLD_DIRECT_CALL,
  HoldDirectCallArgs,
} from "@av-meetup-core/schemas/mutations/hold-direct-call.graphql";
import {
  ACCEPT_DIRECT_CALL,
  AcceptDirectCallArgs,
} from "@av-meetup-core/schemas/mutations/accept-direct-call.graphql";
import {
  REJECT_DIRECT_CALL,
  RejectDirectCallArgs,
} from "@av-meetup-core/schemas/mutations/reject-direct-call.graphql";
import {
  JOIN_SOON,
  JoinSoonArgs,
} from "@av-meetup-core/schemas/mutations/join-soon.graphql";
import {
  END_DIRECT_CALL,
  EndDirectCallArgs,
  HANGUP_DIRECT_CALL,
} from "@av-meetup-core/schemas/mutations/end-direct-call.graphql";
import {
  CREATE_DIRECT_CALL_MEETUP,
  CreateDirectCallResponse,
  CreateDirectCallVariables,
} from "@av-meetup-core/schemas/mutations/create-direct-call.graphql";
//import { CREATE_DM_MEET_MEETUP } from "@av-meetup-core/schemas/mutations/create-dm-meet.graphql";
//import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-meet-event";
import { InitiateDMMeetArgs } from "@av-meetup-core/schemas/mutations/initate-dm-meet.graphql";
import {
  HOLD_DM_MEET,
  HoldDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/hold-dm-meet.graphql";

import {
  REJECT_DM_MEET,
  RejectDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/reject-dm-meet.graphql";
import {
  DM_MEET_JOIN_SOON,
  DMMeetJoinSoonArgs,
} from "@av-meetup-core/schemas/mutations/join-soon-dm-meet.graphql";
import {
  END_DM_MEET,
  EndDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/end-dm-meet.graphql";
import {
  JOIN_DM_MEET,
  JoinDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/join-dm-meet.graphql";
import {
  RESUME_DM_MEET,
  ResumeDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/resume-dm-meet.graphql";

import {
  GET_ALL_SESSIONS,
  GetAllSessionsResponse,
  GetAllSessionsVariables,
} from "@av-meetup-core/schemas/mutations/get-all-sessions.graphql";
import {
  HANGUP_DM_MEET,
  HangupDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/hangup-dm-meet.graphql";
import {
  ACCEPT_DM_MEET,
  AcceptDMMeetArgs,
} from "@av-meetup-core/schemas/mutations/accept-dm-meet.graphql";
import {
  ACCEPT_JOIN_REQUEST,
  AcceptJoinRequestResponse,
  AuthenticateUserAcceptDto,
} from "@av-meetup-core/schemas/mutations/accept-join-request.graphql";
import {
  DENY_JOIN_REQUEST,
  DenyJoinRequestResponse,
  AuthenticateUserDenyDto,
} from "@av-meetup-core/schemas/mutations/deny-join-request.graphql";
import {
  JOIN_REQUEST_ACTION,
  JoinRequestActionResponse,
  JoinRequestActionVariables,
} from "@av-meetup-core/schemas/mutations/join-request-action.graphql";
import {
  REQUEST_MEETUP_JOIN,
  RequestMeetupJoinResponse,
  RequestMeetupJoinVariables,
} from "@av-meetup-core/schemas/mutations/request-meetup-join.graphql";
import {
  PUSHER_WHISPER_REQUEST,
  PusherWhisperRequest,
} from "@av-meetup-core/schemas/mutations/pusher-whisper-request.graphql";
import {
  GET_UPCOMING_MEETUPS,
  GetUpcomingMeetupsResponse,
} from "@av-meetup-core/schemas/quries/get-upcoming-meetups.graphql";
import {
  GET_PAST_MEETUPS,
  GetPastMeetupsResponse,
  GetPastMeetupsVariables,
} from "@av-meetup-core/schemas/quries/get-past-meetups.graphql";
import {
  GET_MY_ACTIVE_MEETUPS,
  GetMyActiveMeetupsResponse,
} from "@av-meetup-core/schemas/quries/get-my-active-meetups.graphql";
import {
  KICK_THE_MEETUP_PARTICIPANT,
  KickTheMeetupParticipantResponse,
  KickTheMeetupParticipantVariables,
} from "@av-meetup-core/schemas/mutations/kick-the-participant.graphql";
import {
  GET_MY_ACTIVE_MEETUPS_SUBSCRIPTION,
  GetMyActiveMeetupsSubscriptionResponse,
  GetMyActiveMeetupsSubscriptionVariables,
} from "@av-meetup-core/schemas/subscriptions/get-my-active-meetups-subscription.graphql";

const serviceURL = new URL("/graphql", process.env.NEXT_PUBLIC_AV_MEETUP_URI);

const wsServiceURL = new URL(
  serviceURL.href.replace(
    /^https?/,
    serviceURL.protocol === "https:" ? "wss" : "ws",
  ),
);

console.log("serviceURL => ", serviceURL);
console.log("wsServiceURL => ", wsServiceURL);

export class MeetupService {
  private token?: string;
  private tenantId?: string;
  private userId?: string;

  private readonly httpLink = createHttpLink({ uri: serviceURL.href });
  private readonly authLink = setContext(async (_, con) => {
    // Always fetch fresh token to ensure we have the latest one
    // This prevents using stale tokens after refresh
    try {
      const authSession = await fetchAuthSession();
      if (authSession.tokens?.idToken) {
        this.token = authSession.tokens.idToken.toString();
      }
    } catch (error) {
      console.warn("⚠️ Failed to fetch fresh token:", error);
      // Fall back to cached token if available
    }

    return {
      headers: {
        ...con.headers,
        Cognito: this.token,
        tenant_id: this.tenantId,
      },
    };
  });

  private readonly wsLink = new WebSocketLink({
    uri: wsServiceURL.href,
    options: {
      reconnect: true,
      connectionParams: async () => {
        // Always fetch fresh token for WebSocket connections
        try {
          const authSession = await fetchAuthSession();
          if (authSession.tokens?.idToken) {
            this.token = authSession.tokens.idToken.toString();
          }
        } catch (error) {
          console.warn("⚠️ Failed to fetch fresh token for WebSocket:", error);
        }
        return {
          cognito: this.token,
          tenant_id: this.tenantId,
        };
      },
    },
  });

  private readonly link = split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      return (
        definition.kind === "OperationDefinition" &&
        definition.operation === "subscription"
      );
    },
    this.wsLink, // Use wsLink for subscriptions
    ApolloLink.from([this.authLink, this.httpLink]), // Use HTTP link for queries/mutations
  );

  readonly client = new ApolloClient({
    link: this.link,
    cache: new InMemoryCache(),
    credentials: "include",
  });

  constructor(tenantId?: string, userId?: string) {
    this.tenantId = tenantId ?? this.tenantId;
    this.userId = userId ?? this.userId;
  }

  update(tenantId?: string, userId?: string) {
    this.tenantId = tenantId ?? this.tenantId;
    this.userId = userId ?? this.userId;
  }

  getUserId() {
    return this.userId;
  }

  async joinMeetup(
    id: string,
    spaceId: string,
  ): Promise<JoinMeetupResponse["joinMeetup"]> {
    try {
      // Validate input parameters
      if (!id || id.trim() === "") {
        throw new Error("Meetup ID is required and cannot be empty");
      }
      if (!spaceId || spaceId.trim() === "") {
        throw new Error("Space ID is required and cannot be empty");
      }

      console.log(`🔄 Joining meetup: ${id} in space: ${spaceId}`);

      const response = await this.client.mutate<
        JoinMeetupResponse,
        JoinMeetupVariables
      >({
        mutation: JOIN_MEETUP,
        variables: { id, spaceId },
      });
      if (response.data) {
        return response.data.joinMeetup;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }
  async reJoinMeetup(
    id: string,
    spaceId: string,
  ): Promise<ReJoinMeetupResponse["rejoinAMeetup"]> {
    try {
      const response = await this.client.mutate<
        ReJoinMeetupResponse,
        JoinMeetupVariables
      >({
        mutation: RE_JOIN_MEETUP,
        variables: { id, spaceId },
      });
      if (response.data) {
        return response.data.rejoinAMeetup;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async pusherWhisperRequest(data: PusherWhisperRequest) {
    try {
      const response = await this.client.mutate({
        mutation: PUSHER_WHISPER_REQUEST,
        variables: { data },
      });
      if (response.data) {
        return response.data.pusherWhisperRequest;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async guestRequestAction(
    data: GuestRequestActionTypes,
  ): Promise<GuestRequestActionResponse["guestRequestAction"]> {
    try {
      const response = await this.client.mutate<
        GuestRequestActionResponse,
        GuestRequestActionVariables
      >({
        mutation: GUEST_REQUEST_ACTION,
        variables: { data },
      });
      if (response.data) {
        return response.data.guestRequestAction;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async acceptGuestJoinRequest(
    data: AcceptGuestRequestTypes,
  ): Promise<AcceptGuestJoinRequestResponse["acceptGuestRequest"]> {
    try {
      const response = await this.client.mutate<
        AcceptGuestJoinRequestResponse,
        AcceptGuestJoinRequestVariables
      >({
        mutation: ACCEPT_GUEST_JOIN_REQUEST,
        variables: { data },
      });
      if (response.data) {
        return response.data.acceptGuestRequest;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async requestMeetupJoin(data: RequestMeetupJoinVariables): Promise<string> {
    const response = await this.client.mutate<
      RequestMeetupJoinResponse,
      RequestMeetupJoinVariables
    >({
      mutation: REQUEST_MEETUP_JOIN,
      variables: data,
    });

    if (response.data?.requestMeetupJoin) {
      return response.data.requestMeetupJoin;
    }

    throw response.errors;
  }

  async acceptJoinRequest(data: AuthenticateUserAcceptDto): Promise<string> {
    const response = await this.client.mutate<
      AcceptJoinRequestResponse,
      AuthenticateUserAcceptDto
    >({
      mutation: ACCEPT_JOIN_REQUEST,
      variables: data,
    });

    if (response.data?.acceptJoinRequest) {
      return response.data.acceptJoinRequest;
    }

    throw response.errors;
  }

  async joinRequestAction(data: JoinRequestActionVariables): Promise<string> {
    const response = await this.client.mutate<
      JoinRequestActionResponse,
      JoinRequestActionVariables
    >({
      mutation: JOIN_REQUEST_ACTION,
      variables: data,
    });

    if (response.data?.joinRequestAction) {
      return response.data.joinRequestAction;
    }

    throw response.errors;
  }

  async denyJoinRequest(data: AuthenticateUserDenyDto): Promise<string> {
    const response = await this.client.mutate<
      DenyJoinRequestResponse,
      AuthenticateUserDenyDto
    >({
      mutation: DENY_JOIN_REQUEST,
      variables: data,
    });

    if (response.data?.denyJoinRequest) {
      return response.data.denyJoinRequest;
    }

    throw response.errors;
  }

  async getAllSessions(sessionId?: string): Promise<AVMeetupSession[]> {
    try {
      // Call the GraphQL query to fetch all sessions
      const response = await this.client.query<
        GetAllSessionsResponse,
        GetAllSessionsVariables
      >({
        query: GET_ALL_SESSIONS,
        variables: { sessionId },
      });

      // Return the list of sessions
      return response.data!.getAllSessions;
    } catch (error) {
      // Handle any errors that occur during the query
      throw new ApolloError(error as ApolloError);
    }
  }

  async denyGuestJoinRequest(
    data: DenyGuestRequestTypes,
  ): Promise<DenyGuestJoinRequestResponse["denyGuestRequest"]> {
    try {
      const response = await this.client.mutate<
        DenyGuestJoinRequestResponse,
        DenyGuestJoinRequestVariables
      >({
        mutation: DENY_GUEST_JOIN_REQUEST,
        variables: { data },
      });
      if (response.data) {
        return response.data.denyGuestRequest;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async startRecording(
    data: StartRecordingInput,
  ): Promise<StartRecordingResponse["startRecording"]> {
    const response = await this.client.mutate<
      StartRecordingResponse,
      { input: StartRecordingInput }
    >({
      mutation: START_RECORDING,
      variables: { input: data },
    });

    if (response.data?.startRecording) {
      return response.data.startRecording;
    }

    throw response.errors;
  }

  async stopRecording(
    data: StopRecordingInput,
  ): Promise<StopRecordingResponse["stopRecording"]> {
    const response = await this.client.mutate<
      StopRecordingResponse,
      { input: StopRecordingInput }
    >({
      mutation: STOP_RECORDING,
      variables: { input: data },
    });

    if (response.data?.stopRecording) {
      return response.data.stopRecording;
    }

    throw response.errors;
  }

  async joinPeek(id: string): Promise<JoinPeekResponse["joinPeek"]> {
    try {
      const response = await this.client.mutate<
        JoinPeekResponse,
        JoinPeekVariables
      >({
        mutation: JOIN_PEEK,
        variables: { id },
      });

      if (response.data) {
        return response.data.joinPeek;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async joinMeetupAsGuest(
    data: GuestJoinMeetupInput,
  ): Promise<JoinMeetupGuestResponse["joinMeetupAsGuest"]> {
    try {
      const response = await this.client.mutate<
        JoinMeetupGuestResponse,
        JoinMeetupGuestVariables
      >({
        mutation: JOIN_MEETUP_AS_GUEST,
        variables: { data },
      });
      if (response.data) {
        return response.data.joinMeetupAsGuest;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async joinPeekAsGuest(
    data: GuestJoinPeekInput,
  ): Promise<JoinPeekGuestResponse["joinPeekAsGuest"]> {
    try {
      const response = await this.client.mutate<
        JoinPeekGuestResponse,
        JoinPeekGuestVariables
      >({
        mutation: JOIN_PEEK_AS_GUEST,
        variables: { data },
      });

      if (response.data) {
        return response.data.joinPeekAsGuest;
      }
      throw response.errors;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async createMeetup(data: CreateMeetupInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        CreateMeetupResponse,
        CreateMeetupVariables
      >({
        mutation: CREATE_MEETUP,
        variables: { data },
      });
      return response.data!.createMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async initiateDirectCall({
    callId,
    caller,
    receiver,
  }: InitiateDirectCallArgs): Promise<boolean> {
    try {
      const { data } = await this.client.mutate({
        mutation: INITIATE_DIRECT_CALL,
        variables: {
          callId,
          caller,
          receiver,
        },
      });

      return data?.initiateDirectCall ?? false;
    } catch (error) {
      console.error("❌ Error calling initiateDirectCall:", error);
      return false;
    }
  }

  // async holdCall({ callId, userId }: HoldCallArgs): Promise<boolean> {
  //   try {
  //     const { data } = await this.client.mutate({
  //       mutation: HOLD_CALL,
  //       variables: {
  //         callId,
  //         userId,
  //       },
  //     });

  //     return data?.holdCall ?? false;
  //   } catch (error) {
  //     console.error("❌ Error calling holdCall:", error);
  //     return false;
  //   }
  // }

  async onMeetOnHold({
    callId,
    userId,
    otherUserId,
  }: HoldDirectCallArgs): Promise<boolean> {
    if (!this.validateRequiredIds(callId, userId, otherUserId)) {
      console.warn("onMeetOnHold: missing or invalid callId/userId/otherUserId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: HOLD_DIRECT_CALL,
        variables: { callId, userId, otherUserId },
      });

      return data?.holdCall ?? false;
    } catch (error) {
      console.error("❌ Error calling on direct call hold:", error);
      return false;
    }
  }

  async navigateToVideoDirectCall({
    callId,
    userId,
    otherUserId,
  }: NavigateToVideoDirectCallVariables): Promise<boolean> {
    if (!this.validateRequiredIds(callId, userId, otherUserId)) {
      console.warn("navigateToVideoDirectCall: missing or invalid callId/userId/otherUserId");
      return false;
    }
    try {
      const { data } = await this.client.mutate<
        NavigateToVideoDirectCallResponse,
        NavigateToVideoDirectCallVariables
      >({
        mutation: NAVIGATE_TO_VIDEO_DIRECT_CALL,
        variables: {
          callId,
          userId,
          otherUserId,
        },
      });

      return data?.navigateToVideoDirectCall ?? false;
    } catch (error) {
      console.error("❌ Error calling navigateToVideoDirectCall:", error);
      return false;
    }
  }

  async acceptDirectCall({
    callId,
    receiverId,
    callerId,
  }: AcceptDirectCallArgs): Promise<boolean> {
    if (!this.validateRequiredIds(callId, callerId, receiverId)) {
      console.warn("acceptDirectCall: missing or invalid callId/callerId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: ACCEPT_DIRECT_CALL,
        variables: {
          callId,
          receiverId,
          callerId,
        },
      });

      return data?.acceptDirectCall ?? false;
    } catch (error) {
      console.error("❌ Error calling acceptDirectCall:", error);
      return false;
    }
  }

  async rejectDirectCall({
    callId,
    receiverId,
    callerId,
  }: RejectDirectCallArgs): Promise<boolean> {
    if (!this.validateRequiredIds(callId, callerId, receiverId)) {
      console.warn("rejectDirectCall: missing or invalid callId/callerId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: REJECT_DIRECT_CALL,
        variables: { callId, receiverId, callerId },
      });

      return data?.rejectDirectCall ?? false;
    } catch (error) {
      console.error("❌ Error rejecting direct call:", error);
      return false;
    }
  }

  async joinDMMeet({ meetupId, userId }: JoinDMMeetArgs): Promise<boolean> {
    try {
      const { data } = await this.client.mutate({
        mutation: JOIN_DM_MEET,
        variables: {
          meetupId,
          userId,
        },
      });

      return data?.joinDMMeet ?? false; // Assuming the response returns a boolean indicating success
    } catch (error) {
      console.error("❌ Error joining DM Meet:", error);
      return false;
    }
  }
  async resumeDMMeet({ meetupId }: ResumeDMMeetArgs): Promise<boolean> {
    try {
      const { data } = await this.client.mutate({
        mutation: RESUME_DM_MEET,
        variables: {
          meetupId,
        },
      });

      return data?.resumeDMMeet ?? false; // Assuming the response returns a boolean indicating success
    } catch (error) {
      console.error("❌ Error resuming DM Meet:", error);
      return false;
    }
  }

  async holdDMMeet({
    meetupId,
    initiatorId,
    receiverId,
  }: HoldDMMeetArgs): Promise<boolean> {
    if (!this.validateRequiredIds(meetupId, initiatorId, receiverId)) {
      console.warn("holdDMMeet: missing or invalid meetupId/initiatorId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: HOLD_DM_MEET,
        variables: {
          meetupId,
          initiatorId,
          receiverId,
        },
      });

      return data?.holdDMMeet ?? false;
    } catch (error) {
      console.error("❌ Error holding DM Meet:", error);
      return false;
    }
  }

  // async acceptDMMeet({
  //   meetupId,
  //   receiverId,
  //   callerId,
  // }: AcceptDMMeetArgs): Promise<boolean> {
  //   try {
  //     const { data } = await this.client.mutate({
  //       mutation: ACCEPT_DM_MEET,
  //       variables: {
  //         meetupId,
  //         receiverId,
  //         callerId,
  //       },
  //     });

  //     return data?.acceptDMMeet ?? false;
  //   } catch (error) {
  //     console.error("❌ Error accepting DM Meet:", error);
  //     return false;
  //   }
  // }

  async rejectDMMeet({
    meetupId,
    receiverId,
    initiatorId,
  }: RejectDMMeetArgs): Promise<boolean> {
    if (!this.validateRequiredIds(meetupId, initiatorId, receiverId)) {
      console.warn("rejectDMMeet: missing or invalid meetupId/initiatorId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: REJECT_DM_MEET,
        variables: { meetupId, receiverId, initiatorId },
      });

      return data?.rejectDMMeet ?? false;
    } catch (error) {
      console.error("❌ Error rejecting DM Meet:", error);
      return false;
    }
  }

  async joinSoonDMMeet({
    callId,
    userId,
    delayMinutes,
  }: DMMeetJoinSoonArgs): Promise<boolean> {
    try {
      const { data } = await this.client.mutate({
        mutation: DM_MEET_JOIN_SOON,
        variables: { callId, userId, delayMinutes },
      });

      return data?.joinSoonDMMeet ?? false;
    } catch (error) {
      console.error("❌ Error calling joinSoonDMMeet:", error);
      return false;
    }
  }

  async acceptDmMeet({
    meetupId,
    receiverId,
    initiatorId,
  }: AcceptDMMeetArgs): Promise<boolean> {
    if (!this.validateRequiredIds(meetupId, initiatorId, receiverId)) {
      console.warn("acceptDmMeet: missing or invalid meetupId/initiatorId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: ACCEPT_DM_MEET,
        variables: {
          meetupId,
          initiatorId,
          receiverId,
        },
      });

      return data?.onMeetAccepted ?? false;
    } catch (error) {
      console.error("❌ Error calling onMeetAccepted:", error);
      return false;
    }
  }

  async endDMMeet({
    meetupId,
    initiatorId,
    receiverId,
  }: EndDMMeetArgs): Promise<boolean> {
    if (!this.validateRequiredIds(meetupId, initiatorId, receiverId)) {
      console.warn("endDMMeet: missing or invalid meetupId/initiatorId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: END_DM_MEET,
        variables: { meetupId, initiatorId, receiverId },
      });

      return data?.endDMMeet ?? false;
    } catch (error) {
      console.error("❌ Error calling endDMMeet:", error);
      return false;
    }
  }

  async hangUpDMMeet({
    meetupId,
    initiatorId,
    receiverId,
  }: HangupDMMeetArgs): Promise<boolean> {
    if (!this.validateRequiredIds(meetupId, initiatorId, receiverId)) {
      console.warn("hangUpDMMeet: missing or invalid meetupId/initiatorId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: HANGUP_DM_MEET,
        variables: { meetupId, initiatorId, receiverId },
      });

      return data?.hangupDmMeet ?? false;
    } catch (error) {
      console.error("❌ Error calling hangupDmMeet:", error);
      return false;
    }
  }

  async joinSoon({
    callId,
    userId,
    delayMinutes,
  }: JoinSoonArgs): Promise<boolean> {
    try {
      const { data } = await this.client.mutate({
        mutation: JOIN_SOON,
        variables: { callId, userId, delayMinutes },
      });

      return data?.joinSoon ?? false;
    } catch (error) {
      console.error("❌ Error calling joinSoon:", error);
      return false;
    }
  }

  private validateRequiredIds(
    ...ids: (string | null | undefined)[]
  ): boolean {
    return ids.every(
      (id) => typeof id === "string" && id.trim().length > 0,
    );
  }

  async endDirectCall({
    callId,
    callerId,
    receiverId,
  }: EndDirectCallArgs): Promise<boolean> {
    if (!this.validateRequiredIds(callId, callerId, receiverId)) {
      console.warn("endDirectCall: missing or invalid callId/callerId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: END_DIRECT_CALL,
        variables: { callId, callerId, receiverId },
      });

      return data?.endDirectCall ?? false;
    } catch (error) {
      console.error("❌ Error calling endDirectCall:", error);
      return false;
    }
  }

  async hangupDirectCall({
    callId,
    callerId,
    receiverId,
  }: EndDirectCallArgs): Promise<boolean> {
    if (!this.validateRequiredIds(callId, callerId, receiverId)) {
      console.warn("hangupDirectCall: missing or invalid callId/callerId/receiverId");
      return false;
    }
    try {
      const { data } = await this.client.mutate({
        mutation: HANGUP_DIRECT_CALL,
        variables: { callId, callerId, receiverId },
      });

      return data?.hangup ?? false;
    } catch (error) {
      console.error("❌ Error calling hangupDirectCall:", error);
      return false;
    }
  }

  async createDirectCallMeetup(data: CreateDirectCallDto): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        CreateDirectCallResponse,
        CreateDirectCallVariables
      >({
        mutation: CREATE_DIRECT_CALL_MEETUP,
        variables: { data },
      });
      return response.data!.createDirectCallMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  //   async createDMMeetup(data: CreateMeetupInput): Promise<AVMeetup> {
  //   try {
  //     const response = await this.client.mutate<
  //       CreateMeetupResponse,
  //       CreateMeetupVariables
  //     >({
  //       mutation: CREATE_DM_MEET_MEETUP,
  //       variables: { data },
  //     });

  //     if (!response.data || !response.data.createMeetup) {
  //       throw new Error("Failed to create DM Meetup: No data returned");
  //     }

  //     return response.data.createMeetup;
  //   } catch (error) {
  //       throw new ApolloError(error as ApolloError);
  //   }
  // }

  async deleteMeetup(id: string): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        DeleteMeetupResponse,
        DeleteMeetupVariables
      >({
        mutation: DELETE_MEETUP,
        variables: { id },
      });
      return response.data!.deleteMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async reScheduleMeetup(
    id: string,
    data: MeetupUpdateInput,
  ): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        ReScheduleMeetupResponse,
        ReScheduleMeetupVariables
      >({
        mutation: RE_SCHEDULE_MEETUP,
        variables: { id, data },
      });
      return response.data!.reScheduleMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async updateMeetup(data: MeetupUpdateInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        UpdateMeetupResponse,
        UpdateMeetupVariables
      >({
        mutation: UPDATE_MEETUP,
        variables: { data },
      });
      return response.data!.updateMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async addParticipant(data: AddParticipantInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        AddParticipantResponse,
        AddParticipantVariables
      >({
        mutation: ADD_PARTICIPANT,
        variables: { data },
      });
      return response.data!.addParticipant;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getMeetups(
    filter?: FilterOptionsInput,
  ): Promise<GetMeetupsResponse["getMeetups"]> {
    try {
      const response = await this.client.query<
        GetMeetupsResponse,
        GetMeetupsVariables
      >({
        query: GET_MEETUPS,
        variables: { filter },
      });

      return response.data.getMeetups;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getPastMeetups(
    spaceId?: string,
    page?: number,
    limit?: number,
  ): Promise<GetPastMeetupsResponse["getPastMeetups"]> {
    try {
      const response = await this.client.query<
        GetPastMeetupsResponse,
        GetPastMeetupsVariables
      >({
        query: GET_PAST_MEETUPS,
        variables: { spaceId, page, limit },
      });

      return response.data.getPastMeetups;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getActiveMeetups(
    spaceId?: string,
    roomId?: string,
    getTodaysMeetup?: boolean,
  ): Promise<AVMeetup[]> {
    try {
      const response = await this.client.query<GetActiveMeetupsResponse>({
        query: GET_ACTIVE_MEETUPS,
        variables: { spaceId, roomId, getTodaysMeetup },
      });

      return response.data.getActiveMeetups;
    } catch (error) {
      console.error("Error fetching active meetups:", error);
      throw error;
    }
  }
  async getMyActiveMeetups(
    spaceId?: string,
    roomId?: string,
    queryOptions?: QueryOptions,
  ): Promise<MyActiveMeetupResponse[]> {
    try {
      const response = await this.client.query<GetMyActiveMeetupsResponse>({
        query: GET_MY_ACTIVE_MEETUPS,
        variables: { spaceId, roomId },
        fetchPolicy: "network-only",
        ...queryOptions,
      });
      //const loading = response.loading;
      return response.data?.getMyActiveMeetups ?? [];
    } catch (error) {
      console.error("Error fetching active meetups:", error);
      throw error;
    }
  }

  async getUpcomingMeetups(
    page: number,
    limit: number,
    spaceId?: string,
  ): Promise<GetUpcomingMeetupsResponse["getUpcomingMeetups"]> {
    try {
      const response = await this.client.query<GetUpcomingMeetupsResponse>({
        query: GET_UPCOMING_MEETUPS,
        variables: { spaceId, page, limit },
      });

      return response.data.getUpcomingMeetups;
    } catch (error) {
      console.error("Error fetching upcoming meetups:", error);
      throw error;
    }
  }

  async getTodayMeetups(): Promise<AVMeetup[]> {
    try {
      const response = await this.client.query<GetTodayMeetupsResponse>({
        query: GET_TODAY_MEETUPS,
        fetchPolicy: "network-only", // Ensures fresh data from the server
      });

      return response.data.getTodayMeetups;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getGuestMeetup(data: GetGuestMeetupInput) {
    try {
      const response = await this.client.query<
        GetGuestMeetupResponse,
        GetGuestMeetupVariables
      >({
        query: GET_GUEST_MEETUP,
        variables: { data },
      });
      return response.data.getGuestMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getMeetup(id: string): Promise<AVMeetup> {
    try {
      const response = await this.client.query<
        GetMeetupResponse,
        GetMeetupVariables
      >({
        query: GET_MEETUP,
        variables: { id },
      });
      return response.data.getMeetup;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async updateParticipantRole(
    data: UpdateParticipantRoleInput,
  ): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        UpdateParticipantRoleResponse,
        UpdateParticipantRoleVariables
      >({
        mutation: UPDATE_PARTICIPANT_ROLE,
        variables: { data },
      });
      return response.data!.updateParticipantRole;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async exitForAll(meetupId: string): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        ExitForAllResponse,
        ExitForAllVariables
      >({
        mutation: EXIT_FOR_ALL,
        variables: { meetupId },
      });
      console.log(response.data!.exitForAll);
      return response.data!.exitForAll;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async kickParticipant(
    data: KickParticipantInput,
  ): Promise<KickParticipantResponse["kickParticipant"]> {
    try {
      const response = await this.client.mutate<
        KickParticipantResponse,
        KickParticipantVariables
      >({
        mutation: KICK_PARTICIPANT,
        variables: { data },
      });
      console.log(response.data!.kickParticipant); // Log the response
      return response.data!.kickParticipant;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }
  async kickTheMeetupParticipant(
    data: KickTheParticipantInput,
  ): Promise<boolean> {
    try {
      const response = await this.client.mutate<
        KickTheMeetupParticipantResponse,
        KickTheMeetupParticipantVariables
      >({
        mutation: KICK_THE_MEETUP_PARTICIPANT,
        variables: {
          data:
            data.userId !== undefined && data.userId !== ""
              ? { meetupId: data.meetupId, userId: data.userId }
              : { meetupId: data.meetupId },
        },
      });
      return response.data?.kickTheParticipant === true;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async changeLayout(data: ChangeLayoutInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        ChangeLayoutResponse,
        ChangeLayoutVariables
      >({
        mutation: CHANGE_LAYOUT,
        variables: { data },
      });
      return response.data!.changeLayout;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async pauseMeetupParticipant(
    data: PauseMeetupParticipantInput,
  ): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        PauseMeetupParticipantResponse,
        PauseMeetupParticipantVariables
      >({
        mutation: PAUSE_MEETUP_PARTICIPANT,
        variables: { data },
      });
      return response.data!.pauseMeetupParticipant;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async pinSpeaker(data: PinSpeakerInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        PinSpeakerResponse,
        PinSpeakerVariables
      >({
        mutation: PIN_SPEAKER,
        variables: { data },
      });
      return response.data!.pinSpeaker;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getNextUpcomingMeetingSchedule(
    filter: NextUpcomingMeetingScheduleInput,
  ): Promise<UpcomingMeetupSchedule> {
    try {
      const response = await this.client.query<
        GetNextMeetupScheduleResponse,
        GetNextMeetupScheduleVariables
      >({
        query: GET_NEXT_UPCOMING_MEETUP_SCHEDULE,
        variables: { filter },
      });
      if (!response.data) {
        console.error("No data returned from the server");
        throw new Error("No data returned from the server");
      }
      return response.data!.getNextUpcomingMeetingSchedule;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getUpcomingMeetingSchedule(
    id: string,
  ): Promise<UpcomingMeetupSchedule> {
    try {
      const response = await this.client.query<
        GetMeetupScheduleResponse,
        GetMeetupScheduleVariables
      >({
        query: GET_UPCOMING_MEETUP_SCHEDULE,
        variables: { id },
      });
      return response.data!.getUpcomingMeetingSchedule;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async unpinSpeaker(data: UnpinSpeakerInput): Promise<AVMeetup> {
    try {
      const response = await this.client.mutate<
        UnpinSpeakerResponse,
        UnpinSpeakerVariables
      >({
        mutation: UNPIN_SPEAKER,
        variables: { data },
      });
      return response.data!.unpinSpeaker;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async onMeetupCreated(
    callback: (meetup: AVMeetup) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<MeetupCreatedResponse, MeetupSubscriptionVariables>({
        query: MEETUP_CREATED_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          // console.log("Subscription received data:", response);
          if (response.data) {
            callback(response.data.meetupCreated);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async getMeetupByPasscode(passcode: string): Promise<AVMeetup | null> {
    try {
      const { data } = await this.client.query({
        query: GET_MEETUP_BY_PASSCODE,
        variables: { passcode },
        fetchPolicy: "network-only", // Ensure fresh data
      });

      return data?.getMeetupByPasscode || null;
    } catch (error) {
      console.error("Error fetching meetup by passcode:", error);
      return null;
    }
  }

  async removeParticipant(data: ParticipantInput): Promise<AVMeetup | null> {
    try {
      const response = await this.client.mutate<
        RemoveParticipantResponse,
        RemoveParticipantVariables
      >({
        mutation: REMOVE_PARTICIPANT,
        variables: { data },
      });

      return response.data?.removeParticipant.meetup || null;
    } catch (error) {
      console.error("Error while removing participant:", error);
      return null;
    }
  }

  async getOrCreatePermanentMeeting(
    data: CreatePermaLinkDto,
  ): Promise<AVMeetup> {
    console.log("Permalink called successfully:");
    try {
      const response = await this.client.mutate<
        CreatePermaLinkMeetupResponse,
        CreatePermaLinkMeetupVariables
      >({
        mutation: CREATE_PERMALINK_MEETUP,
        variables: {
          data,
        },
      });

      return response.data!.createPermaLinkMeetup; // Return null if no data was received
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async onMyActiveMeetupsUpdated(
    callback: (meetup: MyActiveMeetupResponse[]) => void,
    variables?: GetMyActiveMeetupsSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<GetMyActiveMeetupsSubscriptionResponse>({
        query: GET_MY_ACTIVE_MEETUPS_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          //  console.log("Subscription received data:", response);
          if (response.data) {
            callback(response.data.myActiveMeetupsUpdated);
          }
        },
        error(err) {
          console.error("onMyActiveMeetupsUpdated Subscription error:", err);
        },
      });
  }

  async onMeetupUpdated(
    callback: (meetup: AVMeetup) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<MeetupUpdatedResponse>({
        query: MEETUP_UPDATED_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          //  console.log("Subscription received data:", response);
          if (response.data) {
            callback(response.data.meetupUpdated);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onMeetupDeleted(
    callback: (meetup: AVMeetup) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<MeetupDeletedResponse>({
        query: MEETUP_DELETED_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          //  console.log("Subscription received data:", response);
          if (response.data) {
            callback(response.data.meetupDeleted);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onMeetupReminder(
    callback: (meetup: AVMeetup) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<MeetupReminderResponse>({
        query: MEETUP_REMINDER_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          // console.log("Subscription received data:", response);
          if (response.data) {
            callback(response.data.meetupReminder);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onSessionStart(
    callback: (data: AVMeetupWithSession) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<SessionStartedResponse>({
        query: SESSION_STARTED_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          if (response.data) {
            callback(response.data.sessionStarted);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onSessionEnd(
    callback: (data: AVMeetupWithSession) => void,
    variables?: MeetupSubscriptionVariables,
  ): Promise<void> {
    this.client
      .subscribe<SessionEndedResponse>({
        query: SESSION_ENDED_SUBSCRIPTION,
        variables: variables || {},
      })
      .subscribe({
        next(response) {
          if (response.data) {
            callback(response.data.sessionEnded);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }
}
