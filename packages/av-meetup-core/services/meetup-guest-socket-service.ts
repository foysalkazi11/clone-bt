import { io, SocketOptions, ManagerOptions } from "socket.io-client";
import { Observable } from "rxjs";
import { v4 as uuidV4 } from "uuid";
import {
  MeetupSocketListener,
  MeetupSocketServiceType,
  RequestToJoinMeetup,
} from "@av-meetup-core/types";

export class MeetupGuestSocketService {
  client: MeetupSocketServiceType;
  constructor(identity: string) {
    let options: Partial<ManagerOptions & SocketOptions> = {
      withCredentials: true,
    };
    options.auth = {
      identity: identity,
    };
    this.client = io(process.env.NEXT_PUBLIC_AV_MEETUP_URI, options);
  }

  static connect() {
    const identity = uuidV4();
    return new MeetupGuestSocketService(identity);
  }

  listen<K extends keyof MeetupSocketListener>(
    event: K,
  ): Observable<Parameters<MeetupSocketListener[K]>> {
    return new Observable<Parameters<MeetupSocketListener[K]>>((subscriber) => {
      const handler = (...data: Parameters<MeetupSocketListener[K]>) => {
        subscriber.next(data);
      };
      this.client.on(event, handler as any);
      return () => {
        this.client.off(event, handler as any);
      };
    });
  }

  waitForConnect(timeout = 5000): Promise<void> {
    if (this.client.connected) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("Socket connection timeout")),
        timeout,
      );
      this.client.once("connect", () => {
        clearTimeout(timer);
        resolve();
      });
      this.client.once("connect_error", (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  requestToJoinMeetup(request: RequestToJoinMeetup) {
    return this.client.emitWithAck("request-to-join", request);
  }
}
