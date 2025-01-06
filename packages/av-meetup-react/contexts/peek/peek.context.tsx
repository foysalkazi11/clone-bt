import { createContext } from "react";
import { PeekActions, PeekState } from "@av-meetup-react/types";

const defaultPeekActions: PeekActions = {
  joinPeek: async () => {
    console.warn("joinPeek action not implemented");
    return undefined;
  },
  exitPeek: () => {
    console.warn("exitPeek action not implemented");
  },
  joinPeekAsGuest: async () => {
    console.warn("joinPeekAsGuest action not implemented");
    return undefined;
  },
};

const defaultState: PeekState = {
  room: null,
  remoteParticipant: [],
};

const PeekContext = createContext<{ state: PeekState; actions: PeekActions }>({
  state: defaultState,
  actions: defaultPeekActions,
});

export default PeekContext;
