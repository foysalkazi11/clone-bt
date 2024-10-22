import { gql } from "@apollo/client/core";
import { AVPermissions } from "../types";

export const JOIN_PEEK = gql(`
  mutation JoinPeek($id: String!) {
    joinPeek(id: $id) {
      tokenResponse {
        token
        serverUri
      } 
       permissions {
        canAddParticipants
        canRemoveParticipants
        canEnableCamera
        canDisableCamera
        canEnableMicrophone
        canDisableMicrophone
        canMuteParticipantAudio
        canMuteParticipantVideo 
        canPassMic
        canPassVideo
        canShareScreen
        canManageBreakoutRooms
        canCreateShelf
        canAddToShelf
        canManageLayouts
        canAddOffers
        canCreateBlog
        canCreateCanvasPages
      }
    }
  }
`);

export interface JoinPeekResponse {
  joinPeek: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
  };
}

export interface JoinPeekVariables {
  id: string;
}
