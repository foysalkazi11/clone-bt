import type { Socket } from "socket.io-client";

export interface RequestToJoinMeetup {
  meetup: string;
  email: string;
  session: string;
}

export interface MeetupJoinRequestAccepted {
  meetup: string;
  session: string;
  pid: string;
  email: string;
  token: string;
  message: string;
}

export interface MeetupJoinRequestDenied {
  meetup: string;
  message: string;
}

export interface RequestToJoinMeetupResponse {
  success: boolean;
  message: string;
}

export interface MeetupSocketEmitter {
  "request-to-join": (
    value: RequestToJoinMeetup,
    data: (response: RequestToJoinMeetupResponse) => void,
  ) => void;
}

export interface MeetupSocketListener {
  "join-request-accepted": (...args: MeetupJoinRequestAccepted[]) => void;
  "join-request-denied": (...args: MeetupJoinRequestDenied[]) => void;
}

export type MeetupSocketServiceType = Socket<
  MeetupSocketListener,
  MeetupSocketEmitter
>;
