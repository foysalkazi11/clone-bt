// graphql/mutations.ts
import { gql, TypedDocumentNode } from "@apollo/client";
import { ParticipantMetadata } from "@av-meetup-react/types";
import { MeetupWhisperPusherEventsEnum } from "@av-meetup-react/types/meetup-whisper-pusher.events";

export type PusherWhisperRequest = {
  from: string;
  to: string;
  meetup: string;
  answer?: RTCSessionDescriptionInit;
  candidate?: RTCIceCandidateInit;
  event: MeetupWhisperPusherEventsEnum;
  metadata?: ParticipantMetadata;
  offer?: RTCSessionDescriptionInit;
};

export const PUSHER_WHISPER_REQUEST: TypedDocumentNode<
  {
    pusherWhisperRequest: boolean;
  },
  {
    data: PusherWhisperRequest;
  }
> = gql`
  mutation PusherWhisperRequest($data: PusherWhisperRequest) {
    pusherWhisperRequest(req: $data)
  }
`;
