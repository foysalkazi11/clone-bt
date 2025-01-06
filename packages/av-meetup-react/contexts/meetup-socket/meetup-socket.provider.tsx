import { PropsWithChildren, useMemo } from "react";
import {
  MeetupSocketService,
  MeetupSocketServiceCredentials,
} from "@av-meetup-core/services";
import { MeetupSocketContext } from "./meetup-socket.context";
import { PreventEmptyContext } from "@av-meetup-react/components/prevent-empty-context";

interface MeetupSocketProviderProps {
  token?: string;
  tenantId?: string;
}
export function MeetupSocketProvider(
  props: PropsWithChildren<MeetupSocketProviderProps>,
) {
  const socketService = useMemo(() => {
    let credentials: MeetupSocketServiceCredentials | undefined;
    if (props.token && props.tenantId) {
      credentials = { token: props.token, tenantId: props.tenantId };
    }
    return new MeetupSocketService(credentials);
  }, [props.tenantId, props.token]);

  return (
    <MeetupSocketContext.Provider value={socketService}>
      <PreventEmptyContext context={MeetupSocketContext}>
        {props.children}
      </PreventEmptyContext>
    </MeetupSocketContext.Provider>
  );
}
