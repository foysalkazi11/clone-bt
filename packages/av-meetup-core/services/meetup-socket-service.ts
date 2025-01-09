import { io, SocketOptions, ManagerOptions } from "socket.io-client";
import { Observable } from "rxjs";
import {
  AcceptRequestToJoinMeetup,
  DenyRequestToJoinMeetup,
  MeetupJoinRequest,
  MeetupSocketListener,
  MeetupSocketServiceType,
  RequestToJoinMeetup,
} from "@av-meetup-core/types";

export interface MeetupSocketServiceCredentials {
  token: string;
  tenantId: string;
}

export class MeetupSocketService {
  socket: MeetupSocketServiceType;
  constructor(credentials?: MeetupSocketServiceCredentials) {
    let options: Partial<ManagerOptions & SocketOptions> = {
      withCredentials: true,
    };
    if (credentials) {
      options.auth = {
        tenant: credentials.tenantId,
        idToken: credentials.token,
      };
    }
    this.socket = io(process.env.NEXT_PUBLIC_AV_MEETUP_URI, options);
  }

  listen<K extends keyof MeetupSocketListener>(
    event: K,
  ): Observable<Parameters<MeetupSocketListener[K]>> {
    return new Observable<Parameters<MeetupSocketListener[K]>>((subscriber) => {
      const handler = (...data: Parameters<MeetupSocketListener[K]>) => {
        subscriber.next(data);
      };
      this.socket.on(event, handler as any);
      return () => {
        this.socket.off(event, handler as any);
      };
    });
  }

  requestToJoinMeetup(request: RequestToJoinMeetup) {
    this.socket.emit("request-to-join", request);
  }

  acceptRequestToJoinMeetup(request: AcceptRequestToJoinMeetup) {
    this.socket.emit("accept-request-to-join", request);
  }

  denyRequestToJoinMeetup(request: DenyRequestToJoinMeetup) {
    this.socket.emit("deny-request-to-join", request);
  }
}
