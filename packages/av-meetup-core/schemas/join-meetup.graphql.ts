import { gql } from "@apollo/client/core";
import { AVPermissions } from "../types";

export const JOIN_MEETUP = gql(`
  mutation JoinMeetup($id: String!, $spaceId: String!) {
    joinMeetup(id: $id, spaceId: $spaceId) {
      tokenResponse {
        token
        serverUri
      }
       permissions {
        canAddParticipants
        canRemoveParticipants
        canCloseMeetForAll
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

export interface JoinMeetupResponse {
  joinMeetup: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
  };
}

export interface JoinMeetupVariables {
  id: string;
  spaceId: string;
}
