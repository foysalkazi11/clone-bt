// graphql/mutations.ts
import { gql, TypedDocumentNode } from "@apollo/client";
import { ParticipantMetadata } from "@av-meetup-react/types";
import { MeetupWhisperPusherEventsEnum } from "@av-meetup-react/types/meetup-whisper-pusher.events";

export type PusherWhisperRequest = {
  from: string;
  to: string;
  room: string;
  event: MeetupWhisperPusherEventsEnum;
  metadata?: ParticipantMetadata;
};

export const PUSHER_WHISPER_REQUEST: TypedDocumentNode<
  {
    pusherWhisperRequest: boolean;
  },
  {
    data: PusherWhisperRequest;
  }
> = gql`
  mutation PusherWhisper($data: PusherWhisperRequest!) {
    pusherWhisper(req: $data)
  }
`;
