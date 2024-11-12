import {
  ApolloClient,
  ApolloError,
  ApolloLink,
  createHttpLink,
  InMemoryCache,
  split,
} from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

import {
  AddParticipantInput,
  AVMeetup,
  AVParticipant,
  FilterOptionsInput,
  CreateMeetupInput,
  MeetupUpdateInput,
  ParticipantInput,
  UpdateParticipantRoleInput,
  KickParticipantInput,
  ChangeLayoutInput,
  PinSpeakerInput,
  UnpinSpeakerInput,
} from "../types";

import {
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
  EXIT_FOR_ALL,
  ExitForAllResponse,
  ExitForAllVariables,
  GET_MEETUPS,
  GET_PARTICIPANT,
  GetMeetupsResponse,
  GetMeetupsVariables,
  GetParticipantResponse,
  GetParticipantVariables,
  JOIN_MEETUP,
  JoinMeetupResponse,
  JoinMeetupVariables,
  LIST_PARTICIPANTS,
  ListParticipantResponse,
  ListParticipantVariables,
  MEETUP_CREATED_SUBSCRIPTION,
  MEETUP_REMINDER_SUBSCRIPTION,
  MEETUP_UPDATED_SUBSCRIPTION,
  MeetupCreatedResponse,
  MeetupReminderResponse,
  MeetupUpdatedResponse,
  PIN_SPEAKER,
  PinSpeakerResponse,
  PinSpeakerVariables,
  REMOVE_PARTICIPANT,
  RemoveParticipantResponse,
  RemoveParticipantVariables,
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
import {
  KICK_PARTICIPANT,
  KickParticipantResponse,
  KickParticipantVariables,
} from "@av-meetup-core/schemas/mutations/kick-participant.graphql";
import {
  JOIN_PEEK,
  JoinPeekResponse,
  JoinPeekVariables,
} from "@av-meetup-core/schemas/mutations/join-peek.graphql";
import { WebSocketLink } from "@apollo/client/link/ws";
import { getMainDefinition } from "@apollo/client/utilities";

const serviceURL = new URL("/graphql", process.env.NEXT_PUBLIC_AV_MEETUP_URI);

const wsServiceURL = new URL(
  serviceURL.href.replace(
    /^https?/,
    serviceURL.protocol === "https:" ? "wss" : "ws",
  ),
);

export class MeetupService {
  private readonly httpLink = createHttpLink({ uri: serviceURL.href });
  private readonly authLink = setContext((_, con) => {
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
      connectionParams: {
        cognito: this.token,
        tenant_id: this.tenantId,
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

  constructor(
    private token: string,
    private tenantId: string,
  ) {}

  update(token: string, tenantId: string) {
    this.token = token;
    this.tenantId = tenantId;
  }

  async joinMeetup(
    id: string,
    spaceId: string,
  ): Promise<JoinMeetupResponse["joinMeetup"]> {
    try {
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

  async removeParticipant(
    data: ParticipantInput,
  ): Promise<RemoveParticipantResponse["removeParticipant"]> {
    try {
      const response = await this.client.mutate<
        RemoveParticipantResponse,
        RemoveParticipantVariables
      >({
        mutation: REMOVE_PARTICIPANT,
        variables: { data },
      });
      return response.data!.removeParticipant;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async listParticipants(meetupId: string): Promise<AVParticipant[]> {
    try {
      const response = await this.client.query<
        ListParticipantResponse,
        ListParticipantVariables
      >({
        query: LIST_PARTICIPANTS,
        variables: { meetupId },
      });
      return response.data.listParticipants;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getParticipant(find: ParticipantInput): Promise<AVParticipant> {
    try {
      const response = await this.client.query<
        GetParticipantResponse,
        GetParticipantVariables
      >({
        query: GET_PARTICIPANT,
        variables: { find },
      });
      return response.data!.getParticipant;
    } catch (error) {
      throw new ApolloError(error as ApolloError);
    }
  }

  async getMeetups(filter?: FilterOptionsInput): Promise<AVMeetup[]> {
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

  async exitForAll(
    meetupId: string,
  ): Promise<ExitForAllResponse["exitForAll"]> {
    try {
      const response = await this.client.mutate<
        ExitForAllResponse,
        ExitForAllVariables
      >({
        mutation: EXIT_FOR_ALL,
        variables: { meetupId }, // Ensure you are passing meetupId
      });
      console.log(response.data!.exitForAll); // Corrected case to exitForAll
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

  async onMeetupCreated(callback: (meetup: AVMeetup) => void): Promise<void> {
    this.client
      .subscribe<MeetupCreatedResponse>({
        query: MEETUP_CREATED_SUBSCRIPTION,
      })
      .subscribe({
        next(response) {
          if (response.data) {
            callback(response.data.meetupCreated);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onMeetupUpdated(callback: (meetup: AVMeetup) => void): Promise<void> {
    this.client
      .subscribe<MeetupUpdatedResponse>({
        query: MEETUP_UPDATED_SUBSCRIPTION,
      })
      .subscribe({
        next(response) {
          if (response.data) {
            callback(response.data.meetupUpdated);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }

  async onMeetupReminder(callback: (meetup: AVMeetup) => void): Promise<void> {
    this.client
      .subscribe<MeetupReminderResponse>({
        query: MEETUP_REMINDER_SUBSCRIPTION,
      })
      .subscribe({
        next(response) {
          if (response.data) {
            callback(response.data.meetupReminder);
          }
        },
        error(err) {
          console.error("Subscription error:", err);
        },
      });
  }
}
